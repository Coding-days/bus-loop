// node tools/release.js "What changed, in one short line"
// Stamps a new version so every phone is offered the update. Run before each push.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f));
const notes = process.argv[2];
if (!notes) { console.error('Say what changed: node tools/release.js "Added three levels"'); process.exit(1); }
const h = crypto.createHash('sha256'), sw = read('sw.js').toString().replace(/const VERSION = '.*?'/, "const VERSION = ''");
for (const f of ['index.html', 'manifest.webmanifest', ...['icons', 'fonts'].flatMap(d => fs.readdirSync(path.join(root, d)).sort().map(x => d + '/' + x))]) h.update(read(f));
const v = new Date().toISOString().slice(0, 10) + '-' + h.update(sw).digest('hex').slice(0, 7);
fs.writeFileSync(path.join(root, 'sw.js'), sw.replace("const VERSION = ''", `const VERSION = '${v}'`));
fs.writeFileSync(path.join(root, 'version.json'), JSON.stringify({version: v, notes}, null, 2) + '\n');
console.log('Version', v);
