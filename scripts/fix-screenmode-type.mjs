import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replace(
  "type ScreenMode = 'light' | 'dark';",
  "type ScreenMode = 'light' | 'dark' | 'solar';"
);

fs.writeFileSync(path, code, 'utf8');
console.log('ScreenMode tipi xavfsiz moslashtirildi!');
