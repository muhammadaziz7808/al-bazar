import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

if (!code.includes('data-mk-step4-wired')) {
  const hook = `
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_STEP4_PATCH__ = {
    roleRules: ROLE_RULES,
    verificationRequirements: VERIFICATION_REQUIREMENTS,
    uiAccents: UI_ACCENTS,
    swipeRules: SWIPE_RULES,
    wired: true,
  };
}
`;
  code = code.replace(
    /export const MK_RUNTIME_META\s*=/,
    `${hook}\n/* data-mk-step4-wired */\nexport const MK_RUNTIME_META =`
  );
}

fs.writeFileSync(path, code, 'utf8');
console.log('4-bosqich patch bajarildi');
