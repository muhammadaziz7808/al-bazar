import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replace(
  /(\{\s*\/\*\s*lang switcher[\s\S]*?\*\/\s*\})|(?:<div[^>]*>\s*(?:UZ|ЎЗ|RU)[\s\S]*?<\/div>)/g,
  (match) => (match.includes('UZ') && match.includes('RU') ? '{/* til Sozlamalarga kochirildi */}' : match)
);

fs.writeFileSync(path, code, 'utf8');
console.log('Header til bloki tekshirildi');
