import type { BuiltinThemeType, TimezoneOption } from '@vben-core/typings';

interface BuiltinThemePreset {
  color: string;
  darkPrimaryColor?: string;
  primaryColor?: string;
  type: BuiltinThemeType;
}

const BUILT_IN_THEME_PRESETS: BuiltinThemePreset[] = [
  {
    color: 'hsl(212 100% 45%)',
    type: 'default',
  },
  {
    color: 'hsl(245 82% 67%)',
    type: 'violet',
  },
  {
    color: 'hsl(347 77% 60%)',
    type: 'pink',
  },
  {
    color: 'hsl(42 84% 61%)',
    type: 'yellow',
  },
  {
    color: 'hsl(231 98% 65%)',
    type: 'sky-blue',
  },
  {
    color: 'hsl(161 90% 43%)',
    type: 'green',
  },
  {
    color: 'hsl(240 5% 26%)',
    darkPrimaryColor: 'hsl(0 0% 98%)',
    primaryColor: 'hsl(240 5.9% 10%)',
    type: 'zinc',
  },
  {
    color: 'hsl(181 84% 32%)',
    type: 'deep-green',
  },
  {
    color: 'hsl(211 91% 39%)',
    type: 'deep-blue',
  },
  {
    color: 'hsl(18 89% 40%)',
    type: 'orange',
  },
  {
    color: 'hsl(0 75% 42%)',
    type: 'rose',
  },
  {
    color: 'hsl(0 0% 25%)',
    darkPrimaryColor: 'hsl(0 0% 98%)',
    primaryColor: 'hsl(240 5.9% 10%)',
    type: 'neutral',
  },
  {
    color: 'hsl(215 25% 27%)',
    darkPrimaryColor: 'hsl(0 0% 98%)',
    primaryColor: 'hsl(240 5.9% 10%)',
    type: 'slate',
  },
  {
    color: 'hsl(217 19% 27%)',
    darkPrimaryColor: 'hsl(0 0% 98%)',
    primaryColor: 'hsl(240 5.9% 10%)',
    type: 'gray',
  },
  {
    color: '',
    type: 'custom',
  },
];

/**
 * 时区选项
 */
const DEFAULT_TIME_ZONE_OPTIONS: TimezoneOption[] = [
  {
    offset: -5,
    timezone: 'America/New_York',
    label: 'America/New_York(GMT-5)',
  },
  {
    offset: 0,
    timezone: 'Europe/London',
    label: 'Europe/London(GMT0)',
  },
  {
    offset: 8,
    timezone: 'Asia/Shanghai',
    label: 'Asia/Shanghai(GMT+8)',
  },
  {
    offset: 9,
    timezone: 'Asia/Tokyo',
    label: 'Asia/Tokyo(GMT+9)',
  },
  {
    offset: 9,
    timezone: 'Asia/Seoul',
    label: 'Asia/Seoul(GMT+9)',
  },
];

const SYSTEM_FONT_FAMILY =
  "-apple-system, blinkmacsystemfont, 'Segoe UI', roboto, 'Helvetica Neue', arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'";

const CJK_SANS_FALLBACK = "'PingFang SC', 'Microsoft YaHei', sans-serif";

const FONT_FAMILY_STYLESHEET_ID = 'vben-font-family-webfont';

const ALIBABA_PUHUITI_FONT_CSS = `
@font-face {
  font-family: 'Alibaba PuHuiTi 3.0';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/npm/@pinhai/ali-fonts@1.0.4/fonts/AlibabaPuHuiTi-3-55-Regular.woff2') format('woff2');
}
@font-face {
  font-family: 'Alibaba PuHuiTi 3.0';
  font-style: normal;
  font-weight: 500 700;
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/npm/@pinhai/ali-fonts@1.0.4/fonts/AlibabaPuHuiTi-3-65-Medium.woff2') format('woff2');
}
`;

interface FontFamilyPreset {
  css: string;
  cssText?: string;
  href?: string;
  value: string;
}

const FONT_FAMILY_PRESETS: FontFamilyPreset[] = [
  { css: SYSTEM_FONT_FAMILY, value: 'system' },
  { css: 'Arial, helvetica, sans-serif', value: 'arial' },
  {
    css: "'Microsoft YaHei UI', 'Microsoft YaHei', 'PingFang SC', sans-serif",
    value: 'microsoftYahei',
  },
  {
    css: "'LXGW WenKai', serif",
    href: 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css',
    value: 'lxgwWenKai',
  },
  {
    css: `'Smiley Sans Oblique', ${CJK_SANS_FALLBACK}`,
    href: 'https://cdn.jsdelivr.net/npm/cn-fontsource-smiley-sans-oblique-regular@1.0.1/font.css',
    value: 'smileySans',
  },
  {
    css: `'Alibaba PuHuiTi 3.0', ${CJK_SANS_FALLBACK}`,
    cssText: ALIBABA_PUHUITI_FONT_CSS,
    value: 'alibabaPuHuiTi',
  },
];

function resolveFontFamilyCss(value: string): string {
  for (const item of FONT_FAMILY_PRESETS) {
    if (item.value === value) {
      return item.css;
    }
  }
  return SYSTEM_FONT_FAMILY;
}

function loadFontFamilyStylesheet(value: string) {
  let cssText: string | undefined;
  let href: string | undefined;
  for (const item of FONT_FAMILY_PRESETS) {
    if (item.value === value) {
      cssText = item.cssText;
      href = item.href;
      break;
    }
  }

  const existing = document.getElementById(FONT_FAMILY_STYLESHEET_ID);
  if (!cssText && !href) {
    existing?.remove();
    return;
  }
  if (existing?.dataset.fontFamily === value) {
    return;
  }
  existing?.remove();

  if (cssText) {
    const style = document.createElement('style');
    style.id = FONT_FAMILY_STYLESHEET_ID;
    style.dataset.fontFamily = value;
    style.textContent = cssText;
    document.head.append(style);
    return;
  }

  if (href) {
    const link = document.createElement('link');
    link.id = FONT_FAMILY_STYLESHEET_ID;
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.fontFamily = value;
    document.head.append(link);
  }
}

export const COLOR_PRESETS = [...BUILT_IN_THEME_PRESETS].slice(0, 7);

export {
  BUILT_IN_THEME_PRESETS,
  DEFAULT_TIME_ZONE_OPTIONS,
  FONT_FAMILY_PRESETS,
  loadFontFamilyStylesheet,
  resolveFontFamilyCss,
};

export type { BuiltinThemePreset };
