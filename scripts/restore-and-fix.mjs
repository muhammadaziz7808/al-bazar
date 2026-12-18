import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replace(
  "import { UZBEKISTAN_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';",
  "import { UZBEKISTAN_REGIONS as MK_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';"
);
code = code.replaceAll('regions: UZBEKISTAN_REGIONS,', 'regions: MK_REGIONS,');
code = code.replaceAll('regionsCount: UZBEKISTAN_REGIONS.length,', 'regionsCount: MK_REGIONS.length,');

if (typeof code === 'string' && !code.includes('MK_HIDE_SOLAR_UI')) {
  code = code.replace(
    "export const MK_RUNTIME_META =",
    "export const MK_HIDE_SOLAR_UI = true;\nexport const MK_RUNTIME_META ="
  );
}

fs.writeFileSync(path, code, 'utf8');
console.log('App.tsx xavfsiz tiklandi va import konflikti tozalandi!');
