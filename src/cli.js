'use strict';

const advanced = require('./advanced.js');
const fs = require('fs');

const args = process.argv.slice(2);
const command = args[0];

function printUsage() {
  console.log('flowscope - Offline Data Flow & Pipeline Analyzer');
  console.log('');
  console.log('Usage:');
  console.log('  flowscope analyze <file.json>   Analyze a pipeline config');
  console.log('  flowscope profile <file.json>   Profile data from file');
  console.log('  flowscope serve [port]          Start HTTP server');
  console.log('  flowscope test                  Run test suite');
  console.log('');
}

if (command === 'analyze') {
  const file = args[1];
  if (!file) { console.error('Please provide a file'); process.exit(1); }
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const report = advanced.generateFlowReport(data);
  console.log(JSON.stringify(report, null, 2));
} else if (command === 'profile') {
  const file = args[1];
  if (!file) { console.error('Please provide a file'); process.exit(1); }
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(JSON.stringify(advanced.profileData(data), null, 2));
} else if (command === 'serve') {
  const port = args[1] || 3456;
  process.env.PORT = port;
  require('./server.js');
} else if (command === 'test') {
  require('../tests/run.js');
} else {
  printUsage();
}
