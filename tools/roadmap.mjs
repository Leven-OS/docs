// Checks docs/roadmap and rebuilds its overview: node tools/roadmap.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
const dir = path.resolve(import.meta.dirname, '../docs/roadmap'), order = 'ABNCDEFGR';
const states = ['done', 'partial', 'not started'], reasons = ['work', 'computer', 'owner', 'people', 'outside'];
const errors = [], stages = [], seen = new Set();
const read = f => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');
const validDate = d => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
for (const f of files) for (const [, link] of read(f).matchAll(/\]\(([^)#]+)[^)]*\)/g))
    if (!/^\w+:/.test(link) && !fs.existsSync(path.join(dir, link))) errors.push(`${f}: broken link ${link}`);
for (const letter of order) {
    const found = files.filter(f => f.startsWith(letter + '-'));
    if (found.length !== 1) { errors.push(`stage ${letter}: expected one file, found ${found.length}`); continue; }
    const file = found[0], text = read(file), field = n => text.match(new RegExp(`^\\*\\*${n}:\\*\\* (.+)$`, 'm'))?.[1];
    const stage = { letter, file, title: text.match(/^# \w\. (.+)$/m)?.[1], goal: field('Goal'), gate: field('Gate'), items: [] };
    if (!stage.title || !stage.goal || !stage.gate) errors.push(`${file}: title, Goal or Gate is missing`);
    for (const line of text.split('\n').filter(l => l.startsWith('|') && !/^\|(\s*ID\s*\||[\s|:-]+$)/.test(l))) {
        const cells = line.split('|').slice(1, -1).map(c => c.trim()), [id, what, when, state, date] = cells;
        const bad = m => errors.push(`${file}: ${id}: ${m}`);
        if (cells.length !== 6) { bad(`${cells.length} columns instead of 6`); continue; }
        if (!new RegExp(`^${letter}\\d+[a-z]?$`).test(id)) bad('wrong ID');
        if (seen.has(id)) bad('ID used twice');
        seen.add(id);
        if (!what || !when) bad('What or Done when is empty');
        if (!states.includes(state)) bad(`unknown status "${state}"`);
        const waits = date.match(/^waits: (.+)$/)?.[1].split(', ');
        if (state === 'done' ? !validDate(date) : !(waits?.every(w => reasons.includes(w)) || /^estimate: .+ \(.+\)$/.test(date))) bad(`"${date}" does not fit status "${state}"`);
        stage.items.push({ id, what: what.replace(/\*\*/g, ''), state, date, waits: waits ?? [] });
    }
    stages.push(stage);
}
const count = (items, s) => items.filter(i => i.state === s).length;
const finished = items => items.length && items.every(i => i.state === 'done') ? items.map(i => i.date).sort().at(-1) : 'not finished';
const row = (name, items, goal, gate, end) => `| ${name} | ${goal} | ${items.length ? states.map(s => count(items, s)).join(' | ') : '– | – | –'} | ${items.length || '–'} | ${end} | ${gate} |`;
const all = stages.flatMap(s => s.items), open = all.filter(i => i.state !== 'done');
const overview = [
    '| Stage | Goal | Done | Partial | Not started | Items | Finished | Gate to the next stage |', '|---|---|---|---|---|---|---|---|',
    ...stages.map(s => row(`[${s.letter}. ${s.title}](${s.file})`, s.items, s.goal, s.gate, s.items.length ? finished(s.items) : 'runs all the time')),
    row('**Total**', all, '', '', finished(all)), '',
    `**Open items by what they wait for** (an item can wait for more things): ${reasons.map(r => `${r} ${open.filter(i => i.waits.includes(r)).length}`).join(', ')}.`, '',
    `**Finished items:** ${all.filter(i => i.state === 'done').sort((a, b) => b.date.localeCompare(a.date)).map(i => `${i.id} (${i.date})`).join(', ')}.`,
].join('\n');
const old = read('README.md'), block = /(<!-- overview:start[^\n]*-->\n)[\s\S]*?(<!-- overview:end -->)/;
if (!block.test(old)) errors.push('README.md: overview markers are missing');
const fresh = old.replace(block, (_, a, b) => `${a}${overview}\n${b}`);
if (process.argv.includes('--check')) { if (fresh !== old) errors.push('README.md: overview is out of date, run node tools/roadmap.mjs'); }
else if (!errors.length && fresh !== old) fs.writeFileSync(path.join(dir, 'README.md'), fresh);
for (const e of errors) console.log(e);
console.log(errors.length ? `Problems: ${errors.length}` : `Roadmap in order: ${all.length} items, ${count(all, 'done')} done`);
process.exit(errors.length ? 1 : 0);
