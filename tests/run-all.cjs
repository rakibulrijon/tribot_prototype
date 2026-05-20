const { readdirSync } = require('fs');
const { join } = require('path');
const { spawnSync } = require('child_process');

const testsDirectory = __dirname;
const testFiles = readdirSync(testsDirectory)
  .filter((fileName) => fileName.endsWith('.cjs') && fileName !== 'run-all.cjs')
  .sort();

if (testFiles.length === 0) {
  console.log('No test files found in tests/');
  process.exit(0);
}

let failedCount = 0;

for (const testFile of testFiles) {
  const testPath = join(testsDirectory, testFile);
  console.log(`\n▶ ${testFile}\n`);

  const result = spawnSync(process.execPath, [testPath], {
    stdio: 'inherit',
    env: process.env,
  });

  if (result.status !== 0) {
    failedCount += 1;
  }
}

console.log(`\n${testFiles.length - failedCount}/${testFiles.length} passed`);

if (failedCount > 0) {
  process.exit(1);
}
