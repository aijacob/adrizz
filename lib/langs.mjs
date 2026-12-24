// One entry per language. To add one: add a line here, add copy/<code>.json, and give each style a face if its script is new.
const L = (name, english, script, rtl = false, metrics) => ({ name, english, script, rtl, metrics });
export const LANGS = {
  en: L('English', 'English', 'latin'), ar: L('العربية', 'Arabic', 'arabic', true), hi: L('हिन्दी', 'Hindi', 'devanagari'), ur: L('اردو', 'Urdu', 'nastaliq', true),
  ml: L('മലയാളം', 'Malayalam', 'malayalam'), ta: L('தமிழ்', 'Tamil', 'tamil'), te: L('తెలుగు', 'Telugu', 'telugu'), kn: L('ಕನ್ನಡ', 'Kannada', 'kannada'),
  bn: L('বাংলা', 'Bengali', 'bengali'), mr: L('मराठी', 'Marathi', 'devanagari'), gu: L('ગુજરાતી', 'Gujarati', 'gujarati'), pa: L('ਪੰਜਾਬੀ', 'Punjabi', 'gurmukhi'),
  fil: L('Filipino', 'Filipino', 'latin'), id: L('Bahasa Indonesia', 'Indonesian', 'latin'), vi: L('Tiếng Việt', 'Vietnamese', 'latin', false, { h: 1.16 }) /* stacked accents need room */, th: L('ไทย', 'Thai', 'thai'),
  zh: L('中文', 'Chinese', 'han'), ja: L('日本語', 'Japanese', 'kana'), ko: L('한국어', 'Korean', 'hangul'),
  fr: L('Français', 'French', 'latin'), es: L('Español', 'Spanish', 'latin'), pt: L('Português', 'Portuguese', 'latin'), it: L('Italiano', 'Italian', 'latin'),
  de: L('Deutsch', 'German', 'latin'), nl: L('Nederlands', 'Dutch', 'latin'), sv: L('Svenska', 'Swedish', 'latin'), pl: L('Polski', 'Polish', 'latin'), ro: L('Română', 'Romanian', 'latin'),
  tr: L('Türkçe', 'Turkish', 'latin'), el: L('Ελληνικά', 'Greek', 'greek'), ru: L('Русский', 'Russian', 'cyrillic'), uk: L('Українська', 'Ukrainian', 'cyrillic'),
  fa: L('فارسی', 'Persian', 'arabic', true), he: L('עברית', 'Hebrew', 'hebrew', true), sw: L('Kiswahili', 'Swahili', 'latin')
};
// s: body size factor, b: body line height, h: headline line height (null keeps the style's own), track: allow letter-spacing
// slack: how far line boxes may cross before letters touch, within one headline and between two texts
const m = (s, b, h, track = false, slack = [track ? .2 : .32, .04]) => ({ s, b, h, track, slack });
export const METRICS = {
  latin: m(1, 1.34, null, true), cyrillic: m(.94, 1.36, null, true), greek: m(.95, 1.36, null, true),
  arabic: m(1.02, 1.52, 1.24), nastaliq: m(.94, 1.95, 1.7, false, [.5, .34]) /* slanted lines interlock */, hebrew: m(1, 1.4, 1.1),
  devanagari: m(1.02, 1.48, 1.24), bengali: m(1, 1.5, 1.24), gujarati: m(1, 1.48, 1.24), gurmukhi: m(1, 1.5, 1.26),
  malayalam: m(.87, 1.55, 1.34), tamil: m(.86, 1.5, 1.3), telugu: m(.96, 1.6, 1.42), kannada: m(.93, 1.55, 1.36), thai: m(.98, 1.5, 1.36),
  han: m(.96, 1.5, 1.18), kana: m(.92, 1.5, 1.18), hangul: m(.95, 1.48, 1.18)
};
