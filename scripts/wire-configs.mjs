import fs from 'fs';

const filePath = 'src/App.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const importBlock = `import { ROLE_RULES, VERIFICATION_REQUIREMENTS, normalizeUsername } from './rulesConfig';
import { UZBEKISTAN_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';
import { THEME_CONFIG, UI_ACCENTS, SWIPE_RULES } from './uiConfig';
`;

if (!content.includes('./rulesConfig')) {
  content = content.replace(
    "import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';",
    "import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';\n" + importBlock
  );
}

const metaMarker = 'export const MK_RUNTIME_META =';
if (!content.includes(metaMarker)) {
  content += `\n${metaMarker} {\n  rulesCount: Object.keys(ROLE_RULES).length,\n  verificationRulesCount: VERIFICATION_REQUIREMENTS.length,\n  regionsCount: UZBEKISTAN_REGIONS.length,\n  giftOptionsCount: GIFT_OPTIONS.length,\n  maxImages: MAX_LISTING_IMAGES,\n  formMessages: FORM_MESSAGES,\n  themeConfig: THEME_CONFIG,\n  uiAccents: UI_ACCENTS,\n  swipeRules: SWIPE_RULES,\n  normalizeUsername,\n} as const;\n`;
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('App.tsx yangilandi!');
