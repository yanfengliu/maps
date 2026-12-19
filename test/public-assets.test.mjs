import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {publicAsset} from '../src/public-assets.ts';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BINARY_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.ico', '.woff', '.woff2', '.ttf', '.otf', '.bin', '.glb', '.pbf']);
const FORBIDDEN_APPLE_PATTERNS = [
  [/https?:\/\/[^\s'"`)]*(?:maps\.apple\.com|apple-mapkit\.com|ls\.apple\.com|apple\.com\/maps)/i, 'Apple Maps/MapKit URL'],
  [/\b(?:apple-mapkit\.com|maps\.apple\.com|gspe\d*-ssl\.ls\.apple\.com|sat-cdn\d*\.apple-mapkit|mapkit\.js)\b/i, 'Apple imagery or MapKit host/SDK'],
  [/\b(?:APPLE_MAPS|MAPKIT)_(?:TOKEN|KEY|SECRET|JWT|TEAM_ID|KEY_ID)\b/i, 'Apple Maps/MapKit credential'],
  [/\bmapkit\.init\s*\(/i, 'MapKit initialization'],
];

function walkTextFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkTextFiles(full));
    } else if (entry.isFile() && !BINARY_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files.sort();
}

test('public data, worker inputs, artwork and source links resolve under root and project deployments',()=>{
  for(const path of ['data/stanford-surfaces.geojson','data/stanford-buildings.geojson','data/stanford-campus.geojson','data/stanford-environment.geojson','data/stanford-sculptures.geojson','textures/church-nave.jpg','textures/church-chancel.jpg','textures/ATTRIBUTION.md','data/stanford-provenance.json']){
    assert.equal(new URL(publicAsset(path,'/'), 'https://example.org/').pathname,`/${path}`);
    assert.equal(new URL(publicAsset(path,'/maps/'),'https://example.org/maps/').pathname,`/maps/${path}`);
    assert.equal(publicAsset('/'+path,'/maps/'),`/maps/${path}`);
  }
});

test('src/ and public/ never reference Apple imagery, Apple Maps/MapKit URLs, or Apple credentials', () => {
  const files = [
    ...walkTextFiles(path.join(REPO_ROOT, 'src')),
    ...walkTextFiles(path.join(REPO_ROOT, 'public')),
  ];
  assert.ok(files.length >= 10, `expected at least 10 text files under src/ and public/, found ${files.length}`);

  const hits = [];
  for (const absPath of files) {
    const relPath = path.relative(REPO_ROOT, absPath).replace(/\\/g, '/');
    const lines = readFileSync(absPath, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      for (const [pattern, label] of FORBIDDEN_APPLE_PATTERNS) {
        if (pattern.test(lines[i])) {
          hits.push(`${relPath}:${i + 1} (${label}): ${lines[i].trim()}`);
        }
      }
    }
  }
  assert.deepEqual(hits, [], 'Apple imagery/Maps URLs or credentials found in shipped files');
});
