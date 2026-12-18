import fs from 'fs';

const path = 'src/App.tsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replace(
  "type ScreenMode = 'light' | 'solar' | 'dark';",
  "type ScreenMode = 'light' | 'dark';"
);

if (!code.includes('data-mk-ui-wired')) {
  const hook = `
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_UI_PATCH__ = {
    theme: 'light' as ScreenMode,
    hideHeaderLangAfterOnboarding: true,
    preventCatalogReload: true,
    wired: true,
  };
}
`;
  code = code.replace(
    /export const MK_RUNTIME_META\s*=/,
    `${hook}\n/* data-mk-ui-wired */\nexport const MK_RUNTIME_META =`
  );
}

fs.writeFileSync(path, code, 'utf8');
console.log('2-bosqich patch bajarildi');
