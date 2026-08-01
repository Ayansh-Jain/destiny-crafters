const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');

const replacements = [
  { find: /navigate\('\/contact'\)/g, replace: "window.location.href = 'https://live.destinycrafters.com/book1on1'" },
  { find: /Book My Consultation/g, replace: 'Book 1-on-1 Session' },
  { find: /Book Your Consultation Now!/g, replace: 'Book 1-on-1 Session' },
  { find: /Book Your Consultation/g, replace: 'Book 1-on-1 Session' },
  { find: /Book Your Session/g, replace: 'Book 1-on-1 Session' },
  { find: /Book a Session/g, replace: 'Book 1-on-1 Session' },
  { find: /Secure Your Spot/g, replace: 'Book 1-on-1 Session' },
  { find: /Get Started/g, replace: 'Book 1-on-1 Session' }
];

function processDir(d) {
  const items = fs.readdirSync(d);
  for (const item of items) {
    const p = path.join(d, item);
    if (fs.statSync(p).isDirectory()) {
      processDir(p);
    } else if (p.endsWith('.jsx')) {
      let text = fs.readFileSync(p, 'utf8');
      let newText = text;
      for (const r of replacements) {
        newText = newText.replace(r.find, r.replace);
      }
      if (newText !== text) {
        fs.writeFileSync(p, newText);
        console.log('Updated', item);
      }
    }
  }
}
processDir(dir);
