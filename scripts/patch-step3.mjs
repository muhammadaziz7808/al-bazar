import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

if (!code.includes('data-mk-step3-wired')) {
  const hook = `
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_STEP3_PATCH__ = {
    maxImages: MAX_LISTING_IMAGES,
    regions: UZBEKISTAN_REGIONS,
    giftOptions: GIFT_OPTIONS,
    postalCodeOptional: true,
    formMessages: FORM_MESSAGES,
    wired: true,
  };
}
`;
  code = code.replace(
    /export const MK_RUNTIME_META\s*=/,
    `${hook}\n/* data-mk-step3-wired */\nexport const MK_RUNTIME_META =`
  );
}

fs.writeFileSync(path, code, 'utf8');
console.log('3-bosqich patch bajarildi');
