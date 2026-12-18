import fs from 'fs';

const appPath = 'src/App.tsx';
if (fs.existsSync(appPath)) {
  let content = fs.readFileSync(appPath, 'utf8');
  const importBlock = [
    "import { ROLE_RULES, VERIFICATION_REQUIREMENTS, normalizeUsername } from './rulesConfig';",
    "import { UZBEKISTAN_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';",
    "import { THEME_CONFIG, UI_ACCENTS, SWIPE_RULES } from './uiConfig';",
  ].join('\n');

  if (!content.includes('./rulesConfig')) {
    content = content.replace(
      /import React[^;]*;\s*/,
      (m) => `${m}\n${importBlock}\n`
    );
  }

  const metaMarker = 'export const MK_RUNTIME_META =';
  if (!content.includes(metaMarker)) {
    content += `\n${metaMarker} {\n  rulesCount: Object.keys(ROLE_RULES).length,\n  verificationRulesCount: VERIFICATION_REQUIREMENTS.length,\n  regionsCount: UZBEKISTAN_REGIONS.length,\n  giftOptionsCount: GIFT_OPTIONS.length,\n  maxImages: MAX_LISTING_IMAGES,\n  formMessages: FORM_MESSAGES,\n  themeConfig: THEME_CONFIG,\n  uiAccents: UI_ACCENTS,\n  swipeRules: SWIPE_RULES,\n  normalizeUsername,\n} as const;\n`;
  }

  fs.writeFileSync(appPath, content, 'utf8');
  console.log('src/App.tsx ulangan.');
}

const cssPath = 'src/index.css';
if (fs.existsSync(cssPath)) {
  let css = fs.readFileSync(cssPath, 'utf8');
  if (!css.includes('.mk-swipe-zone')) {
    css += `\n/* Mahalla Katalogi - swipe va rang aksentlari */\n.mk-swipe-zone {\n  touch-action: pan-y;\n  overscroll-behavior-x: contain;\n  will-change: transform;\n}\n.mk-notif-badge {\n  background-color: #ef4444;\n  color: #ffffff;\n}\n.mk-info-question {\n  color: #f97316;\n  font-weight: 700;\n}\n.mk-bookmark-active {\n  color: #eab308;\n}\n`;
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('src/index.css yangilangan.');
  }
}
