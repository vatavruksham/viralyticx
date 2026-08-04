/**
 * Viralyticx — Image Inventory Check
 * Run: node scripts/check-images.mjs
 */
import { existsSync } from 'fs';
import { join } from 'path';

const PUBLIC_DIR = join(process.cwd(), 'public');
const required = [
  'images/hero/growth-scheduling-studio.jpg',
  'images/features/smart-scheduling.jpg',
  'images/features/auto-publish.jpg',
  'images/features/growth-insights.jpg',
  'images/features/cross-post.jpg',
  'images/features/content-queue.jpg',
  'images/features/best-time-ai.jpg',
];

console.log('Checking Viralyticx local images...');
let missing = 0;
for (const rel of required) {
  const filepath = join(PUBLIC_DIR, rel);
  if (existsSync(filepath)) console.log(`  ✓ ${rel}`);
  else {
    console.error(`  ✗ missing: ${rel}`);
    missing += 1;
  }
}
if (missing) {
  console.error(`\n${missing} image(s) missing. See IMAGE-GUIDE.md.`);
  process.exit(1);
}
console.log('\nAll local images present.');
