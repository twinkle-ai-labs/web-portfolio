#!/usr/bin/env node
// 포트폴리오 문구 검사 — 과장 낱말 · ko/en 짝 · 공개하면 안 되는 꼴을 센다.
//
//   node scripts/check-copy.mjs
//
// 왜 사람이 아니라 스크립트인가: «과장하지 않는다»(2026-11-08, Founder «단, 과장되게 쓰지 말것»)는
// 쓰는 사람이 지키겠다고 하는 것으로 끝나지 않는다. 여러 사이클이 차례로 문구를 고치면
// 한 사이클이 넣은 «대폭» 하나를 다음 사이클이 모른 채 지나간다 — 그래서 매 사이클이 이 검사를 지난다.
// 통과한 규칙은 «✔ 이름» 으로 찍는다 — 사이클 실행기가 이름 집합으로 센다.
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
// 프로젝트를 나눠도 새 파일이 검사 밖으로 빠지지 않도록 하위 폴더까지 찾는다.
const findProjectFiles = directory => readdirSync(join(root, directory), {withFileTypes: true})
    .flatMap(entry => {
        const file = join(directory, entry.name);
        return entry.isDirectory() ? findProjectFiles(file) : /\.tsx?$/.test(entry.name) ? [file] : [];
    }).sort();
const projectModules = findProjectFiles('src/data/projects');
const projectFiles = ['src/data/project.tsx', ...projectModules];
const files = [
    ...['config.tsx', 'career.tsx', 'project.tsx', 'link.tsx', 'files.ts', 'i18n.ts'].map(f => join('src/data', f)),
    ...projectModules,
    'src/components/project/diagram.tsx',
    'src/pages/main/components/console/index.tsx',
    ...readdirSync(join(root, 'src/pages/main/section')).filter(f => /\.tsx?$/.test(f)).map(f => join('src/pages/main/section', f)),
];
const text = Object.fromEntries(files.map(f => [f, readFileSync(join(root, f), 'utf8')]));
const projectText = projectFiles.map(f => text[f]).join('\n');

// 크기를 형용사로 말하는 낱말. 숫자로 말할 자리다.
const HYPE = [
    '혁신', '획기적', '압도적', '완벽', '극적', '대폭', '비약적', '탁월', '최고의', '세계 최초', '독보적', '엄청난', '놀라운',
    'revolutionary', 'dramatic', 'massive', 'world-class', 'cutting-edge', 'seamless', 'perfect', 'best-in-class',
    'game-chang', 'unparalleled', 'tremendous', 'incredible', 'state-of-the-art',
];
// 공개 저장소에 서면 안 되는 꼴 — 값 목록이 아니라 꼴만 둔다(값 목록 자체가 공개되면 안 되므로).
const LEAK = [
    {name: '회사 메일 주소', re: /[\w.+-]+@inavi\.(kr|com)/i},
    {name: '사설 IP', re: /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/},
    {name: '키 꼴', re: /\b(AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|xox[bp]-[A-Za-z0-9-]{10,})\b/},
];

const failures = [];
const pass = name => console.log(`✔ ${name}`);
const fail = (name, lines) => { failures.push(name); console.log(`✖ ${name}`); lines.forEach(l => console.log(`    ${l}`)); };

// 1. 과장 낱말 — 주석은 세지 않는다(왜 쓰지 않는지 설명할 수 있어야 하므로)
for (const word of HYPE) {
    const hits = [];
    for (const [f, t] of Object.entries(text)) {
        t.split('\n').forEach((line, i) => {
            const code = line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
            if (code.toLowerCase().includes(word.toLowerCase())) hits.push(`${f}:${i + 1}: ${line.trim().slice(0, 120)}`);
        });
    }
    hits.length ? fail(`과장 낱말 없음: ${word}`, hits) : pass(`과장 낱말 없음: ${word}`);
}

// 2. ko/en 짝 — 데이터 파일에서 ko: 와 en: 의 수가 같아야 한다. 한쪽만 고친 흔적을 잡는다
// 기존 진입점 규칙은 전체 프로젝트를 세고, 파일별 검사도 더해 서로의 누락을 상쇄하지 못하게 한다.
for (const f of ['src/data/project.tsx', 'src/data/career.tsx', 'src/data/config.tsx', 'src/data/files.ts', 'src/pages/main/components/console/index.tsx', 'src/components/project/diagram.tsx', ...projectModules]) {
    const t = f === 'src/data/project.tsx' ? projectText : text[f];
    const ko = (t.match(/\bko:\s/g) || []).length;
    const en = (t.match(/\ben:\s/g) || []).length;
    ko === en ? pass(`ko/en 짝: ${f}`) : fail(`ko/en 짝: ${f}`, [`ko ${ko} · en ${en}`]);
}

// 3. 공개 금지 꼴
for (const {name, re} of LEAK) {
    const hits = [];
    for (const [f, t] of Object.entries(text)) t.split('\n').forEach((line, i) => { if (re.test(line)) hits.push(`${f}:${i + 1}`); });
    hits.length ? fail(`공개 금지 꼴 없음: ${name}`, hits) : pass(`공개 금지 꼴 없음: ${name}`);
}

// 4. 근거 주석 — 막지는 않고 센다. 장(chapter)의 출처가 어디인지 다음 사람이 알 수 있게
// 파일 분리로 들여쓰기 깊이가 달라져도 장마다 있는 blocks 필드로 센다.
const chapters = (projectText.match(/^\s+blocks:\s*\[/gm) || []).length;
const sources = (projectText.match(/\/\*\s*근거:/g) || []).length;
console.log(`ℹ 근거 주석 ${sources}개 (장 후보 ${chapters}개)`);

if (failures.length) { console.log(`\n${failures.length}개 규칙 실패`); process.exit(1); }
console.log('\n문구 검사 통과');
