const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data.json');

function read() {
  if (!fs.existsSync(file)) {
    return { customers: [], loans: [], reminders: [] };
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function write(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

module.exports = { read, write };