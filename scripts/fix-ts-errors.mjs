import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

// 1. UZBEKISTAN_REGIONS import konfliktini bartaraf etish (alias bilan)
code = code.replace(
  "import { UZBEKISTAN_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';",
  "import { UZBEKISTAN_REGIONS as MK_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';"
);
code = code.replaceAll('regions: UZBEKISTAN_REGIONS,', 'regions: MK_REGIONS,');
code = code.replaceAll('regionsCount: UZBEKISTAN_REGIONS.length,', 'regionsCount: MK_REGIONS.length,');

// 2. 'solar' tekshiruvlari va toggle'larni tozalash
code = code.replaceAll("saved === 'light' || saved === 'solar' || saved === 'dark'", "saved === 'light' || saved === 'dark'");
code = code.replace(/if \(screenMode === 'solar'\) \{[\s\S]*?\n\s*\}/g, "if (screenMode === 'dark') { /* solar olib tashlandi */ }");
code = code.replaceAll("screenMode === 'solar' ? 'dark' : 'light'", "screenMode === 'dark' ? 'light' : 'dark'");
code = code.replaceAll(": screenMode === 'solar'", ": false");
code = code.replaceAll(
  "setScreenMode((m) => (m === 'light' ? 'solar' : m === 'solar' ? 'dark' : 'light'))",
  "setScreenMode((m) => (m === 'light' ? 'dark' : 'light'))"
);
code = code.replaceAll("m === 'solar' ? 'dark' : 'light'", "m === 'dark' ? 'light' : 'light'");
code = code.replaceAll("{screenMode === 'solar' && <Contrast className=\"h-3.5 w-3.5\" />}", "");
code = code.replaceAll("{mode === 'solar' && <Contrast className=\"h-3.5 w-3.5\" />}", "");

fs.writeFileSync(path, code, 'utf8');
console.log('TS xatolari tozalandi!');
