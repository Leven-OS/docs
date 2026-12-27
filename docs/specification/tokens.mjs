// Ověří tokens.json a vygeneruje sample-sheet.html. Spuštění: node docs/specification/tokens.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
const dir = new URL('.', import.meta.url);
const t = JSON.parse(readFileSync(new URL('tokens.json', dir)));
const rgba = h => [1, 3, 5, 7].map(i => i < h.length ? parseInt(h.slice(i, i + 2), 16) : 255).map((v, i) => i === 3 ? v / 255 : v);
const over = (h, base) => { const [r, g, b, a] = rgba(h); return [r, g, b].map((v, i) => v * a + base[i] * (1 - a)); };
const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
let bad = 0; const worst = {};
const rule0 = (ok, msg) => { bad += !ok; console.log(`${ok ? 'OK ' : 'ERROR'} ${msg}`); };
const need = (mode, what, value, min) => { const k = `${mode}: ${what}`; if (!(k in worst) || value < worst[k][0]) worst[k] = [value, min]; };
// Barevné sady: v prostoru OKLCH otočíme odstín a pak dorovnáme jas, aby zůstala stejná čitelnost
const doLin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, zLin = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
const lab = ([r, g, b]) => { const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
const rgb = ([L, a, b]) => { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; };
const brightness = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], fits = c => c.every(v => v >= -1e-4 && v <= 1.0001);
const plochyRole = ['topSurface', 'bottomSurface', 'sidebarSurface', 'panel', 'overlay', 'backdrop', 'sidebar', 'raised', 'lockscreen', 'lowered', 'text2'];
function preber(h, [offset, akcentu, ploch], role) {
  const saturation = plochyRole.includes(role) ? ploch : akcentu;
  if (!offset && saturation === 1) return h;
  const sourceRef = rgba(h).slice(0, 3).map(doLin), [, a, b] = lab(sourceRef), angle = Math.atan2(b, a) + offset * Math.PI / 180, goal = brightness(sourceRef);
  for (let C = Math.hypot(a, b) * saturation; ; C *= .96) {
    let lo = 0, hi = 1; const k = L => rgb([L, C * Math.cos(angle), C * Math.sin(angle)]);
    for (let i = 0; i < 40; i++) { const L = (lo + hi) / 2; brightness(k(L)) < goal ? lo = L : hi = L; }
    if (fits(k(lo)) || C < 1e-4) return '#' + k(lo).map(v => Math.round(Math.min(255, Math.max(0, zLin(Math.max(0, v))))).toString(16).padStart(2, '0')).join('') + h.slice(7);
  }
}
// Barvy pro vlastní tapetu: každých 20 stupňů jeden odstín, program pak jen vybere nejbližší (design/src/hue.cpp)
const zeleny = (() => { const [, a, b] = lab(rgba(t.tint.dark.fill).slice(0, 3).map(doLin)); return Math.atan2(b, a) * 180 / Math.PI; })(), zTapety = t.colors.wallpaper;
const odstiny = [...Object.entries(t.colors).filter(([k]) => k !== '$description' && k !== 'wallpaper'), ...Array.from({ length: 360 / zTapety.step }, (_, i) => ['t' + i * zTapety.step, [i * zTapety.step - zeleny, zTapety.saturation, zTapety.areas]])];
const fixed = ['error', 'warning', 'success', 'closeAction'];   // význam se s barvou prostředí nemění
const sets = Object.fromEntries(odstiny.map(([n, p]) => [n, Object.fromEntries(Object.entries(t.tint).map(([m, c]) => [m, Object.fromEntries(Object.entries(c).map(([k, v]) => [k, fixed.includes(k) ? v : preber(v, p, k)]))]))]));
const contrasting = Object.fromEntries(Object.entries(t.contrast).filter(([k]) => k !== '$description'));
const zkousene = Object.values(sets).flatMap(m => Object.entries(m).flatMap(([theme, c]) => [[theme, c], [theme + ' s vysokým kontrastem', { ...c, ...contrasting[theme] }]]));
rule0(Object.values(contrasting).every(c => Object.keys(c).every(k => k in t.tint.dark)), 'vysoký kontrast přepisuje jen známé role');
// QML reads a name like onSomething as a signal handler and drops the value
rule0(Object.keys(t.tint.dark).every(k => !/^on[A-Z]/.test(k)), 'no color role starts with "on"');
for (const [mode, c] of zkousene) {
  if (mode.includes('contrast')) for (const k of ['topSurface', 'sidebarSurface', 'overlay', 'panel', 'raised', 'button']) for (const s of ['text', 'text2']) need(mode, s + ' na ploše', con(rgba(c[s]).slice(0, 3), rgba(c[k]).slice(0, 3)), 12);
  // Plocha: rozmazaná tapeta je v nejhorším případě úplně bílá nebo úplně černá, stačí norma 4,5.
  // Vlastní krytý podklad: tam držíme přísnějších 7.
  // Pruhy, pole a výběr leží na ploše, proto se zkouší i ony.
  const kraje = [[255, 255, 255], [0, 0, 0]], areas = [c.topSurface, c.bottomSurface, c.overlay].flatMap(p => kraje.map(w => over(p, w)));
  const above = [...areas, ...[c.bar, c.lowered, c.card, c.button, c.activeField].flatMap(v => areas.map(b => over(v, b))), ...kraje.map(w => over(c.panel, w)), ...kraje.map(w => over(c.is_active, over(c.panel, w)))], opaque = [c.backdrop, c.sidebar, c.raised, c.lockscreen, c.topSurface.slice(0, 7), c.bottomSurface.slice(0, 7)].map(h => over(h, [0, 0, 0]));
  for (const b of [...above, ...opaque]) {
    for (const st of ['greenHover']) {
      need(mode, above.includes(b) ? 'text nad tapetou' : 'text v okně', con(over(c.text, b), over(c[st], b)), above.includes(b) ? 4.5 : 7);
      need(mode, 'vedlejší text', con(over(c.text2, b), over(c[st], b)), 4.5);
    }
    for (const s of ['error', 'warning', 'success', 'accent']) need(mode, s + ' jako text', con(over(c[s], b), b), 4.5);
    need(mode, 'okraj pole', con(over(c.fieldMargin, b), b), 3);
  }
  // Vybraná věc je krytá plocha, leží na ní jen text a znaky v jeho barvě
  for (const st of ['greenHover']) for (const k of ['text', 'text2']) need(mode, k + ' na vybraném', con(over(c[k], over(c.chosenCount, [0, 0, 0])), over(c[st], over(c.chosenCount, [0, 0, 0]))), 4.5);
  for (const w of kraje) need(mode, 'text v boku', con(over(c.text, [0, 0, 0]), over(c.sidebarSurface, w)), 4.5);
  need(mode, 'znak v kolečku okna', con(over(c.wheelText, [0, 0, 0]), over(c.wheelTurn, over(c.backdrop, [0, 0, 0]))), 4.5);
  for (const [i, b] of t.terminal[mode.split(' ')[0]].entries()) need(mode, 'barva terminálu ' + (i + 1), con(rgba(b).slice(0, 3), rgba(c.backdrop).slice(0, 3)), 4.5);
  need(mode, 'text na výplni', con(over(c.fillText, [0, 0, 0]), over(c.fill, [0, 0, 0])), 4.5);
}
for (const [k, [v, m]] of Object.entries(worst)) { const ok = v >= m; bad += !ok; console.log(`${ok ? 'OK ' : 'ERROR'} ${k}: ${v.toFixed(2)} (nutno ${m})`); }
const rule = rule0;
rule(Object.values(t.space).every(v => v % 4 === 0), 'mezery jsou násobky 4');
rule(Object.keys(t.zaobleni).length === 1 && t.zaobleni.everything === t.nastavitelne.corners.defaults, 'zaoblení je jen jedno');
rule(Object.values(t.tint).every(b => b.topSurface === b.bottomSurface), 'plochy nemají přechod');
rule(Object.entries(t.size).filter(([k]) => /tlac|row|ovlad/.test(k)).every(([, v]) => v >= t.size.targetMin), 'ovládací prvky mají aspoň nejmenší cíl');
const qml = new URL('../../', dir), foreign = ['shell', 'design', 'settings', 'app'].filter(d => existsSync(new URL(d, qml))).flatMap(d => readdirSync(new URL(d, qml), { recursive: true }).filter(f => !f.includes('target')).map(f => d + '/' + f)).filter(f => f.endsWith('.qml') && !f.endsWith('Tokens.qml') && /["']#[0-9a-f]{3,8}["']/i.test(readFileSync(new URL(f.replaceAll('\\', '/'), qml), 'utf8')));
rule(!foreign.length, 'žádná barva v QML mimo tokeny' + (foreign.length ? ': ' + foreign.join(', ') : ''));
rule(t.motion.large <= 300, 'žádná animace nepřesahuje 300 ms');

// Do jaké průhlednosti zůstane hlavní text čitelný (4,5) i nad úplně bílou nebo černou tapetou. Dál Nastavení upozorní.
const legibleUpTo = theme => { const s = t.nastavitelne.transparency; let p = s.defaults; for (; p < s.most; p++) { const ok = Object.values(sets).every(m => ['topSurface', 'bottomSurface', 'panel', 'overlay'].every(k => { const c = m[theme], a = Math.max(.05, 1 - (1 - rgba(c[k])[3]) * (p + 1) / s.defaults), h = c[k].slice(0, 7) + Math.round(a * 255).toString(16).padStart(2, '0'); return [[255, 255, 255], [0, 0, 0]].every(w => con(rgba(c.text).slice(0, 3), over(h, w)) >= 4.5); })); if (!ok) break; } return p; };

// Převod do QML: role barev se přepínají podle motivu, QML píše průhlednost dopředu (#aarrggbb)
const q = h => JSON.stringify(h.length > 7 ? '#' + h.slice(7) + h.slice(1, 7) : h), V = n => n[0].toUpperCase() + n.slice(1);
const without = (o, ...k) => Object.fromEntries(Object.entries(o).filter(([j]) => !k.includes(j)));
const ploche = (o, pre) => Object.entries(o).filter(([, v]) => typeof v === 'number').map(([k, v]) => `    readonly property ${Number.isInteger(v) ? 'int' : 'real'} ${pre}${V(k)}: ${v}`);
writeFileSync(new URL('../../design/Tokens.qml', dir), `// Generated from docs/specification/tokens.json. Do not edit, run node docs/specification/tokens.mjs
pragma Singleton
import QtQuick
import Design.Core

QtObject {
    // Changed by the user in Settings
    readonly property bool dark: Settings.dark
    readonly property bool reduceMotion: Settings.reduceMotion
    readonly property bool contrast: Settings.contrast
    // Borderless elements get one only in high contrast
    readonly property int frame: contrast ? 1 : 0
    readonly property bool spaces: Settings.spaces            // everything floating, or everything docked to the edges
    readonly property string tint: Settings.palette
    readonly property int transparency: Settings.transparency
    readonly property int corners: Settings.corners
    // The whole panel changes height, icons and buttons with it
    readonly property int panelDimension: Settings.panelSize
    readonly property int panelButtonWidth: panelDimension + ${t.size.tlacitkoPaneluSirka - t.size.panel}
    readonly property int menuButtonWidth: panelDimension + ${t.size.tlacitkoMenuSirka - t.size.panel}
    readonly property int panelIcon: 2 * Math.round(panelDimension * ${t.icon.panel / t.size.panel} / 2)

    readonly property int space: spaces ? ${t.size.space} : 0
    readonly property int desktopRadius: spaces ? radiusL : 0
    readonly property int radiusXs: corners
    readonly property int radiusS: corners
    readonly property int radiusM: radiusS
    readonly property int radiusL: corners

    readonly property var palettes: (${JSON.stringify(Object.fromEntries(Object.entries(sets).map(([n, m]) => [n, Object.fromEntries(Object.entries(m).map(([k, c]) => [k, Object.fromEntries(Object.entries(c).map(([r, v]) => [r, JSON.parse(q(v))]))]))])), null, 1).replace(/\n {3,}/g, ' ').replace(/\n  \}/g, ' }').replace(/\n/g, '\n    ')})
    readonly property string wallpaper: "qrc:/Design/wallpapers/" + (${JSON.stringify(Object.keys(t.colors).filter(k => k !== '$description' && k !== 'wallpaper'))}.includes(tint) ? tint : "mint") + ".jpg"
    readonly property var fonts: (${JSON.stringify(Object.entries(t.fonts).filter(([k]) => k !== '$description').map(([id, p]) => ({ id, ...p })))})
    readonly property var fontOption: fonts.find(p => p.id === Settings.font) || fonts[0]
    readonly property string fontFamily: fontOption.text
    readonly property string strongFont: fontOption.accentFamily
    readonly property var contrasting: (${JSON.stringify(Object.fromEntries(Object.entries(contrasting).map(([m, c]) => [m, Object.fromEntries(Object.entries(c).map(([r, v]) => [r, JSON.parse(q(v))]))])))})
    readonly property var basic: (palettes[tint] || palettes.mint)[dark ? "dark" : "light"]
    readonly property var pack: contrast ? Object.assign({}, basic, contrasting[dark ? "dark" : "light"]) : basic
    // For surfaces dark in both themes (the island)
    readonly property var darkAreas: contrast ? Object.assign({}, (palettes[tint] || palettes.mint).dark, contrasting.dark) : (palettes[tint] || palettes.mint).dark
    readonly property int legibleUpTo: dark ? ${legibleUpTo('dark')} : ${legibleUpTo('light')}
    // Slider middle = approved design, left end = fully opaque surface
    function translucency(tint) { const b = Qt.color(tint); return Qt.rgba(b.r, b.g, b.b, Math.max(0.05, 1 - (1 - b.a) * transparency / ${t.nastavitelne.transparency.defaults})) }

${Object.keys(t.tint.dark).map(k => `    readonly property color ${k}: ${/^area|^panel$|^overlay$|^sidebarSurface$/.test(k) ? `translucency(pack.${k})` : `pack.${k}`}`).join('\n')}

${[...ploche(t.space, 'space'), ...ploche(without(t.icon, 'panel'), 'icon'), ...ploche(without(t.size, 'panel', 'tlacitkoPaneluSirka', 'tlacitkoMenuSirka'), 'size'), ...ploche(t.focus, 'focus'), ...ploche(t.depth, 'depth'), '    readonly property int shadowOverhang: depthShadowOverhang'].join('\n')}
${Object.entries(t.font).filter(([, v]) => v.size).map(([k, v]) => `    readonly property int font${V(k)}: ${v.size}\n    readonly property int weight${V(k)}: ${v.weight}`).join('\n')}

${Object.entries(t.motion).filter(([, v]) => typeof v === 'number').map(([k, v]) => k === 'entranceOffset' || k === 'slideOut' ? `    readonly property int ${k}: reduceMotion ? 0 : ${v}` : `    readonly property int duration${V(k)}: ${k === 'reduced' ? v : `reduceMotion ? Math.min(${v}, ${t.motion.reduced}) : ${v}`}`).join('\n')}
${Object.entries(t.motion).filter(([, v]) => Array.isArray(v)).map(([k, v]) => `    readonly property var ${k}: [${[...v, 1, 1].join(', ')}]`).join('\n')}
}
`);

writeFileSync(new URL('../../design/src/bounds.h', dir), `// Generated from docs/specification/tokens.json. Do not edit, run node docs/specification/tokens.mjs
#pragma once
struct Bound { int least, most, defaults; };
${Object.entries(t.nastavitelne).filter(([k]) => k !== '$description').map(([k, m]) => `inline constexpr Bound Bound${V(k)}{${m.least}, ${m.most}, ${m.defaults}};`).join('\n')}
`);

writeFileSync(new URL('../../design/src/fonts.h', dir), `// Generated from docs/specification/tokens.json. Do not edit, run node docs/specification/tokens.mjs
#pragma once
struct FontSet { const char *id, *text, *accentFamily; };
inline constexpr FontSet FontSets[] = {
${Object.entries(t.fonts).filter(([k]) => k !== '$description').map(([id, p]) => `    {"${id}", "${p.text}", "${p.accentFamily}"},`).join('\n')}
};
`);

const argb = h => '0x' + (h.length > 7 ? h.slice(7) : 'ff') + h.slice(1, 7), role = Object.keys(t.tint.dark);
writeFileSync(new URL('../../design/src/colors.h', dir), `// Generated from docs/specification/tokens.json. Do not edit, run node docs/specification/tokens.mjs
#pragma once
#include <QColor>
#include <QStringView>
#include <algorithm>
// Same colors as Tokens.qml for parts without QML: window frames and colors of other apps
namespace Colors {
struct Pack { QRgb ${role.join(', ')}; };
inline constexpr int WallpaperStep = ${t.colors.wallpaper.step};
inline const Pack &basic(QStringView tint, bool dark)
{
    static constexpr struct { const char16_t *name; Pack darkSet, lightSet; } sets[] = {
${Object.entries(sets).map(([n, m]) => `        {u"${n}", {${role.map(r => argb(m.dark[r])).join(', ')}},\n            {${role.map(r => argb(m.light[r])).join(', ')}}},`).join('\n')}
    };
    for (const auto &s : sets)
        if (tint == QStringView(s.name))
            return dark ? s.darkSet : s.lightSet;
    return dark ? sets[0].darkSet : sets[0].lightSet;
}
inline Pack pack(QStringView tint, bool dark, bool contrast)
{
    Pack s = basic(tint, dark);
    if (contrast && dark) {
${Object.entries(contrasting.dark).map(([k, v]) => `        s.${k} = ${argb(v)};`).join('\n')}
    } else if (contrast) {
${Object.entries(contrasting.light).map(([k, v]) => `        s.${k} = ${argb(v)};`).join('\n')}
    }
    return s;
}
inline QColor translucency(QRgb tint, int transparency)
{
    QColor b = QColor::fromRgba(tint);
    b.setAlphaF(std::max(0.05f, 1 - (1 - b.alphaF()) * transparency / ${t.nastavitelne.transparency.defaults}));
    return b;
}
// Terminal: red, green, yellow, blue, purple, cyan
inline constexpr QRgb Terminal[2][6] = {{${t.terminal.light.map(argb).join(', ')}}, {${t.terminal.dark.map(argb).join(', ')}}};
// Windows with a light left strip: window class suffix, strip width, minimum window width
inline constexpr struct { const char *className; int breadth, od; } SideWindows[] = {
${Object.entries(t.bokOken).filter(([k]) => k !== '$description').map(([k, b]) => `    {".${k}", ${b.breadth}, ${b.od}},`).join('\n')}
};
inline constexpr int TitleBar = ${t.size.titleBar}, WheelTurn = ${t.size.windowButton}, ShadowOverhang = ${t.depth.shadowOverhang}, Space = ${t.size.space};
inline constexpr double Scrim = ${t.depth.scrim}, Saturation = ${t.depth.saturation};
}
`);

const vars = m => Object.entries(t.tint[m]).map(([k, v]) => `--${k}:${v}`).join(';') ;
const p = t.font;
const page = m => `<section class="${m}"><h1>${m === 'dark' ? 'Tmavý' : 'Světlý'} theme</h1>
<div class="two"><div><h2>Zaoblení</h2><div class="rs">${Object.entries(t.zaobleni).map(([k, v]) => `<figure><i style="border-radius:${Math.min(v, 36)}px"></i><figcaption><b>${k}</b>${v > 99 ? "" : " " + v}</figcaption></figure>`).join('')}</div>
<h2>Mezery</h2><div class="sp">${Object.values(t.space).map(v => `<figure><i style="width:${v}px"></i><figcaption>${v}</figcaption></figure>`).join('')}</div></div>
<div><h2>Písmo ${p.household}</h2>${['display', 'large', 'heading', 'strong', 'text', 'small'].map(k => `<p style="font:${p[k].weight} ${p[k].size}px/${p[k].row}px Sora">${k === 'display' ? '14:32' : 'Příliš žluťoučký kůň'} <small>${k} ${p[k].size}/${p[k].row}</small></p>`).join('')}</div></div>
<h2>Prvky</h2><div class="ui"><button class="pri">Uložit</button><button class="sec">Zrušit</button><button class="sec foc">Fokus z klávesnice</button><input value="Hledat aplikace" aria-label="Ukázka pole"><label class="tg"><input type="checkbox" checked><i></i>Wi-Fi</label><span class="er">Heslo nesouhlasí</span></div></section>`;
const face = [['latin-ext', 'U+0100-02BA,U+1E00-1E9F'], ['latin', 'U+0000-00FF,U+2000-206F,U+2212']].map(([f, r]) => `@font-face{font-family:"Albert Sans";font-weight:200 900;src:url(data:font/woff2;base64,${readFileSync(new URL(`../navrhy/src/fonts/albert-sans-${f}.woff2`, dir)).toString('base64')});unicode-range:${r}}`).join('');
writeFileSync(new URL('sample-sheet.html', dir), `<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Vzorník design systému</title><style>
${face}*{box-sizing:border-box;margin:0}body{font:450 14px/20px Albert Sans,sans-serif}
section{padding:32px max(24px,calc(50vw - 520px)) 48px;background:var(--backdrop);color:var(--text)}.dark{${vars('dark')}}.light{${vars('light')}}
h1{font:600 24px/32px Albert Sans}h2{font:600 14px/20px Albert Sans;margin:24px 0 12px;color:var(--text2)}.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:0 48px}small{font:450 13px/18px Albert Sans;color:var(--text2);margin-left:8px}.two p{margin-bottom:8px}
figure{display:grid;gap:8px;justify-items:center;font-size:13px}.rs,.sp,.aks,.ui{display:flex;flex-wrap:wrap;gap:16px;align-items:end}.rs i{width:72px;height:72px;background:var(--raised);border:1px solid var(--fieldMargin)}.sp i{height:24px;background:var(--accent)}
button,input{font:inherit;color:inherit;border:0;background:none}.good button{display:block;width:100%;height:40px;border-radius:8px;text-align:left;padding:0 12px}.sel{background:var(--chosenCount)!important}
.ak{padding:8px 16px;border-radius:8px;font-weight:600}.ui{align-items:center}.ui>button{height:36px;padding:0 16px;border-radius:8px;font-weight:600}.pri{background:var(--fill)!important;color:var(--fillText)}.sec{background:var(--chosenCount)!important}.foc{outline:2px solid var(--accent);outline-offset:2px}
.ui>input{height:36px;border-radius:8px;padding:0 12px;border:1px solid var(--fieldMargin)}.tg{display:flex;gap:8px;align-items:center}.tg input{position:absolute;opacity:0}.tg i{width:40px;height:24px;border-radius:99px;background:var(--fieldMargin);padding:4px}.tg i:before{content:"";display:block;width:16px;height:16px;border-radius:50%;background:var(--backdrop)}.tg :checked+i{background:var(--accent)}.tg :checked+i:before{margin-left:16px}.tg :focus-visible+i{outline:2px solid var(--accent);outline-offset:2px}.er{color:var(--error);font-weight:600}
</style>${page('light')}${page('dark')}</html>`);
console.log(bad ? `\n${bad} chyb` : '\nVše v pořádku, sample-sheet.html a Tokens.qml vytvořeny'); process.exit(bad ? 1 : 0);
