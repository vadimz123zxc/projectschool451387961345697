// БитТренер: генератор КЕГЭ-2027 (81 подвид по всем 27 номерам)
const $ = s => document.querySelector(s);
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[r(0, a.length - 1)];
const shuf = a => [...a].sort(() => Math.random() - 0.5);
const b8 = n => n.toString(2).padStart(8, '0');
const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
const norm = s => String(s).trim().replace(',', '.').replace(/\s+/g, ' ').toLowerCase();
const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const tbl = (head, rows) => `<table class="g"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(x => '<tr>' + x.map(v => `<td>${v}</td>`).join('') + '</tr>').join('')}</table>`;
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => (a * b) / gcd(a, b);

// 4 разных полностью асимметричных графа для Задания 1 (6 и 7 вершин)
const GRAPHS = [
  {
    names: ['А', 'Б', 'В', 'Г', 'Д', 'Е'],
    edges: [[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,5],[4,5]],
    coords: [[40,80],[110,30],[110,130],[195,30],[195,130],[260,80]]
  },
  {
    names: ['А', 'Б', 'В', 'Г', 'Д', 'Е'],
    edges: [[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,5],[3,5]],
    coords: [[95,35],[160,85],[95,135],[235,35],[40,85],[235,135]]
  },
  {
    names: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж'],
    edges: [[0,1],[0,2],[0,3],[1,2],[1,4],[2,4],[2,5],[3,6],[4,6],[5,6]],
    coords: [[45,80],[115,30],[120,130],[115,175],[195,80],[200,145],[265,115]],
    h: 195
  },
  {
    names: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж'],
    edges: [[0,1],[0,2],[0,3],[1,3],[2,3],[2,4],[3,5],[4,5],[4,6],[5,6]],
    coords: [[45,50],[45,135],[125,30],[125,115],[205,30],[205,115],[270,70]],
    h: 165
  }
];

function makeGraphTask(mode) {
  const G = pick(GRAPHS);
  const N = G.names.length;
  const weights = {};
  G.edges.forEach(([u, v]) => {
    const w = r(12, 58);
    weights[`${u}-${v}`] = weights[`${v}-${u}`] = w;
  });
  const pMap = shuf(Array.from({length: N}, (_, i) => i));
  const tableData = Array.from({length: N}, (_, i) => {
    const row = Array(N).fill('');
    for (let j = 0; j < N; j++) if (i !== j && weights[`${pMap[i]}-${pMap[j]}`]) row[j] = weights[`${pMap[i]}-${pMap[j]}`];
    return [`<b>П${i + 1}</b>`, ...row];
  });
  const svgH = G.h || 160;
  const svgLines = G.edges.map(([u, v]) => `<line x1="${G.coords[u][0]}" y1="${G.coords[u][1]}" x2="${G.coords[v][0]}" y2="${G.coords[v][1]}" stroke="#1b3a8a" stroke-width="2"/>`).join('');
  const svgNodes = G.coords.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#1b3a8a" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Consolas" font-weight="bold" font-size="14" fill="#1b3a8a">${G.names[i]}</text>`).join('');
  const svg = `<div style="text-align:center;margin:10px 0;"><svg width="310" height="${svgH}" viewBox="0 0 310 ${svgH}">${svgLines}${svgNodes}</svg></div>`;
  const degList = G.names.map((nm, i) => `${nm}(${G.edges.filter(e => e.includes(i)).length})`).join(', ');
  const headers = ['', ...Array.from({length: N}, (_, i) => `П${i + 1}`)];

  if (mode === 'edge') {
    const e = pick(G.edges);
    const u = G.names[e[0]], v = G.names[e[1]];
    const ans = weights[`${e[0]}-${e[1]}`];
    return {
      q: `На рисунке схема дорог района изображена в виде графа, в таблице указаны длины дорог (в км). Нумерация пунктов в таблице не связана с буквами на графе. Определите длину дороги между пунктами <b>${u}</b> и <b>${v}</b>.${svg}${tbl(headers, tableData)}`,
      a: String(ans),
      s: `Степени вершин на графе: ${degList}.\nВсе вершины однозначно определяются по степеням и связям с соседями.\nДлина дороги ${u}—${v} равна ${ans}.`
    };
  }
  if (mode === 'sum') {
    const e1 = pick(G.edges);
    let e2;
    do { e2 = pick(G.edges); } while (e2 === e1);
    const ans = weights[`${e1[0]}-${e1[1]}`] + weights[`${e2[0]}-${e2[1]}`];
    const p1 = `${G.names[e1[0]]} и ${G.names[e1[1]]}`, p2 = `${G.names[e2[0]]} и ${G.names[e2[1]]}`;
    return {
      q: `На рисунке схема дорог района изображена в виде графа, а в таблице — длины дорог (в км). Определите <b>сумму длин дорог</b> между пунктами <b>${p1}</b> и между пунктами <b>${p2}</b>.${svg}${tbl(headers, tableData)}`,
      a: String(ans),
      s: `Степени вершин: ${degList}.\nНаходим дороги по таблице: ${weights[`${e1[0]}-${e1[1]}`]} + ${weights[`${e2[0]}-${e2[1]}`]} = ${ans}.`
    };
  }
  let uIdx, vIdx;
  do { uIdx = r(0, N - 1); vIdx = r(0, N - 1); } while (uIdx === vIdx || weights[`${uIdx}-${vIdx}`]);
  const dist = Array(N).fill(1e9); dist[uIdx] = 0;
  const used = Array(N).fill(false);
  for (let it = 0; it < N; it++) {
    let cur = -1;
    for (let i = 0; i < N; i++) if (!used[i] && (cur === -1 || dist[i] < dist[cur])) cur = i;
    if (dist[cur] === 1e9) break;
    used[cur] = true;
    for (let j = 0; j < N; j++) if (weights[`${cur}-${j}`]) dist[j] = Math.min(dist[j], dist[cur] + weights[`${cur}-${j}`]);
  }
  return {
    q: `По схеме и таблице дорог определите <b>длину кратчайшего пути</b> из пункта <b>${G.names[uIdx]}</b> в пункт <b>${G.names[vIdx]}</b>. Передвигаться можно только по указанным дорогам.${svg}${tbl(headers, tableData)}`,
    a: String(dist[vIdx]),
    s: `Степени вершин: ${degList}.\nПосле сопоставления таблицы и графа перебираем маршруты от ${G.names[uIdx]} до ${G.names[vIdx]}. Кратчайший путь равен ${dist[vIdx]}.`
  };
}

function makeTTTask(targetF) {
  const O = {'∧': (a, b) => a & b, '∨': (a, b) => a | b, '→': (a, b) => (1 - a) | b, '≡': (a, b) => +(a === b)};
  const ok = Object.keys(O), cv = perms(['x', 'y', 'z', 'w']);
  const all = Array.from({length: 16}, (_, i) => [i >> 3 & 1, i >> 2 & 1, i >> 1 & 1, i & 1]);
  for (let t = 0; t < 25000; t++) {
    const v = pick(cv), o = [pick(ok), pick(ok), pick(ok)], n1 = r(0, 1), n3 = r(0, 1), col = pick(cv);
    const F = e => O[o[1]](O[o[0]](n1 ? 1 - e[v[0]] : e[v[0]], e[v[1]]), O[o[2]](n3 ? 1 - e[v[2]] : e[v[2]], e[v[3]]));
    const val = (row, p) => { const e = {}; p.forEach((c, j) => e[c] = row[j]); return F(e); };
    if (targetF === null) {
      const rows = shuf(all).slice(0, 4).map(x => x.concat(val(x, col)));
      if (cv.filter(p => rows.every(x => val(x, p) === x[4])).length !== 1) continue;
      const ex = `(${n1 ? '¬' : ''}${v[0]} ${o[0]} ${v[1]}) ${o[1]} (${n3 ? '¬' : ''}${v[2]} ${o[2]} ${v[3]})`;
      return {q: `Логическая функция F задана выражением ${ex}. Дан фрагмент таблицы истинности функции F. Определите, какому столбцу соответствует каждая из переменных x, y, z, w.` + tbl(['Перем. 1', 'Перем. 2', 'Перем. 3', 'Перем. 4', 'F'], rows),
        a: col.join(''), s: `Единственная подходящая расстановка переменных: ${col.join('')}.`};
    } else {
      const pool = all.filter(row => val(row, col) === targetF);
      if (pool.length < 3 || pool.length > 7) continue;
      const chosen = shuf(pool).slice(0, 3);
      const masked = chosen.map(row => row.map(c => c));
      for (let m = 0; m < 3; m++) masked[r(0, 2)][r(0, 3)] = '';
      const validP = cv.filter(p => (function backtrack(ri, taken) {
        if (ri === masked.length) return true;
        for (const fr of all) {
          const key = fr.join('');
          if (taken.has(key) || val(fr, p) !== targetF) continue;
          if (masked[ri].every((mv, j) => mv === '' || mv === fr[j])) {
            taken.add(key);
            if (backtrack(ri + 1, taken)) return true;
            taken.delete(key);
          }
        }
        return false;
      })(0, new Set()));
      if (validP.length !== 1) continue;
      const rows = masked.map(x => x.concat(targetF));
      const ex = `(${n1 ? '¬' : ''}${v[0]} ${o[0]} ${v[1]}) ${o[1]} (${n3 ? '¬' : ''}${v[2]} ${o[2]} ${v[3]})`;
      return {q: `Логическая функция F задана выражением ${ex}. Дан частично заполненный фрагмент таблицы истинности, содержащий неповторяющиеся строки, где F = ${targetF}. Определите порядок столбцов переменных.` + tbl(['Перем. 1', 'Перем. 2', 'Перем. 3', 'Перем. 4', 'F'], rows),
        a: col.join(''), s: `Перебором строк таблицы при F = ${targetF} в Python получаем единственную подходящую расстановку: ${col.join('')}.`};
    }
  }
}

function makeDbTask(mode) {
  const shops = [
    {id: 'M1', dist: 'Заречный', addr: 'ул. Мира, 14'},
    {id: 'M2', dist: 'Центральный', addr: 'пр. Ленина, 5'},
    {id: 'M3', dist: 'Октябрьский', addr: 'ул. Гагарина, 22'},
    {id: 'M4', dist: 'Заречный', addr: 'ул. Победы, 8'},
    {id: 'M5', dist: 'Центральный', addr: 'ул. Советская, 31'},
    {id: 'M6', dist: 'Октябрьский', addr: 'пр. Мира, 47'}
  ];
  const goods = [
    {id: 1, name: 'Молоко 3.2%', dept: 'Молочные', price: r(60, 90)},
    {id: 2, name: 'Кефир 2.5%', dept: 'Молочные', price: r(55, 80)},
    {id: 3, name: 'Сыр Российский', dept: 'Молочные', price: r(180, 260)},
    {id: 4, name: 'Чай черный 100г', dept: 'Бакалея', price: r(90, 150)},
    {id: 5, name: 'Сахар-песок 1кг', dept: 'Бакалея', price: r(60, 85)},
    {id: 6, name: 'Масло подсолнечное', dept: 'Бакалея', price: r(110, 160)},
    {id: 7, name: 'Рис круглозерный', dept: 'Бакалея', price: r(80, 130)}
  ];
  const targetDist = pick(['Заречный', 'Центральный', 'Октябрьский']);
  const targetDept = pick(['Молочные', 'Бакалея']);
  const targetGood = pick(goods);
  const dStart = r(1, 8), dEnd = dStart + r(8, 14);

  const ops = [];
  let revSum = 0, supCount = 0, diffCount = 0;
  for (let i = 0; i < 150; i++) {
    const day = r(1, 28);
    const sh = pick(shops);
    const gd = pick(goods);
    const op = Math.random() < 0.45 ? 'Поступление' : 'Продажа';
    const count = op === 'Поступление' ? r(25, 70) : r(10, 40);
    ops.push({day, shopId: sh.id, goodId: gd.id, op, count});
    if (sh.dist === targetDist && day >= dStart && day <= dEnd) {
      if (op === 'Продажа' && gd.dept === targetDept) revSum += count * gd.price;
      if (op === 'Поступление' && gd.id === targetGood.id) supCount += count;
      if (gd.dept === targetDept) diffCount += (op === 'Поступление' ? count : -count);
    }
  }
  if (mode === 'diff' && diffCount < 0) return makeDbTask('diff');

  const xml = `<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n<Worksheet ss:Name="Движение товаров"><Table>\n<Row><Cell><Data ss:Type="String">Дата (день)</Data></Cell><Cell><Data ss:Type="String">ID магазина</Data></Cell><Cell><Data ss:Type="String">Артикул</Data></Cell><Cell><Data ss:Type="String">Тип операции</Data></Cell><Cell><Data ss:Type="String">Количество упаковок, шт.</Data></Cell></Row>\n${ops.map(o => `<Row><Cell><Data ss:Type="Number">${o.day}</Data></Cell><Cell><Data ss:Type="String">${o.shopId}</Data></Cell><Cell><Data ss:Type="Number">${o.goodId}</Data></Cell><Cell><Data ss:Type="String">${o.op}</Data></Cell><Cell><Data ss:Type="Number">${o.count}</Data></Cell></Row>`).join('\n')}\n</Table></Worksheet>\n<Worksheet ss:Name="Товар"><Table>\n<Row><Cell><Data ss:Type="String">Артикул</Data></Cell><Cell><Data ss:Type="String">Отдел</Data></Cell><Cell><Data ss:Type="String">Наименование товара</Data></Cell><Cell><Data ss:Type="String">Цена, руб.</Data></Cell></Row>\n${goods.map(g => `<Row><Cell><Data ss:Type="Number">${g.id}</Data></Cell><Cell><Data ss:Type="String">${g.dept}</Data></Cell><Cell><Data ss:Type="String">${g.name}</Data></Cell><Cell><Data ss:Type="Number">${g.price}</Data></Cell></Row>`).join('\n')}\n</Table></Worksheet>\n<Worksheet ss:Name="Магазин"><Table>\n<Row><Cell><Data ss:Type="String">ID магазина</Data></Cell><Cell><Data ss:Type="String">Район</Data></Cell><Cell><Data ss:Type="String">Адрес</Data></Cell></Row>\n${shops.map(s => `<Row><Cell><Data ss:Type="String">${s.id}</Data></Cell><Cell><Data ss:Type="String">${s.dist}</Data></Cell><Cell><Data ss:Type="String">${s.addr}</Data></Cell></Row>`).join('\n')}\n</Table></Worksheet>\n</Workbook>`;
  const file = {name: '3.xls', text: xml, mime: 'application/vnd.ms-excel;charset=utf-8;'};

  if (mode === 'rev') {
    return {file, q: `Используя базу данных (файл 3.xls), определите общую выручку (в рублях) от продажи (операция «Продажа») товаров отдела «${targetDept}» в магазинах района «${targetDist}» за период с ${dStart} по ${dEnd} число включительно.`, a: String(revSum),
      s: `1. Формулой =ВПР() подтягиваем Район, Отдел и Цену на лист «Движение товаров».\n2. Фильтруем: Район «${targetDist}», Отдел «${targetDept}», Тип «Продажа», даты ${dStart}..${dEnd}.\n3. Суммируем Количество · Цена = ${revSum} руб.`};
  }
  if (mode === 'sup') {
    return {file, q: `По базе данных (файл 3.xls) определите, сколько всего упаковок товара «${targetGood.name}» поступило (операция «Поступление») в магазины района «${targetDist}» с ${dStart} по ${dEnd} число включительно.`, a: String(supCount),
      s: `Подтягиваем Район и Наименование через =ВПР(), фильтруем по «Поступление», товару «${targetGood.name}», району «${targetDist}» и датам ${dStart}..${dEnd}. Итог: ${supCount}.`};
  }
  return {file, q: `По информации из базы данных (файл 3.xls) определите, на сколько упаковок увеличилось количество товаров отдела «${targetDept}» в магазинах района «${targetDist}» за период с ${dStart} по ${dEnd} число включительно (Поступление минус Продажа).`, a: String(diffCount),
    s: `Находим сумму упаковок по операции «Поступление» и вычитаем сумму по операции «Продажа» для отдела «${targetDept}» и района «${targetDist}». Разница: ${diffCount}.`};
}

function fanoFreeNodes(codes, node = '') {
  if (codes.includes(node)) return [];
  if (codes.some(c => c.startsWith(node) && c.length > node.length)) {
    return [...fanoFreeNodes(codes, node + '0'), ...fanoFreeNodes(codes, node + '1')];
  }
  return [node];
}

function minLenSumForK(codes, k) {
  let leaves = fanoFreeNodes(codes);
  while (leaves.length < k) {
    leaves.sort((a, b) => a.length - b.length);
    const smallest = leaves.shift();
    leaves.push(smallest + '0', smallest + '1');
  }
  leaves.sort((a, b) => a.length - b.length);
  return leaves.slice(0, k).reduce((s, x) => s + x.length, 0);
}

function makeRobTask(mode) {
  const size = 10;
  const m = Array.from({length: size}, () => Array.from({length: size}, () => r(10, 85)));
  const walls = [];
  const usedR = new Set(), usedC = new Set();
  for (let k = 0; k < 3; k++) {
    const col = r(1, size - 3), rowStart = r(1, size - 4), len = r(2, 3);
    if (!usedC.has(col) && !usedC.has(col - 1) && !usedC.has(col + 1)) {
      usedC.add(col);
      for (let i = rowStart; i < rowStart + len; i++) walls.push({r: i, c: col, type: 'R'});
    }
  }
  for (let k = 0; k < 3; k++) {
    const row = r(1, size - 3), colStart = r(1, size - 4), len = r(2, 3);
    if (!usedR.has(row) && !usedR.has(row - 1) && !usedR.has(row + 1)) {
      usedR.add(row);
      for (let j = colStart; j < colStart + len; j++) walls.push({r: row, c: j, type: 'B'});
    }
  }
  if (mode === 'dead') {
    walls.push({r: 2, c: 7, type: 'R'}, {r: 2, c: 7, type: 'B'});
    walls.push({r: 7, c: 2, type: 'R'}, {r: 7, c: 2, type: 'B'});
  }
  const hasR = (i, j) => walls.some(w => w.r === i && w.c === j && w.type === 'R');
  const hasB = (i, j) => walls.some(w => w.r === i && w.c === j && w.type === 'B');

  const dpMax = Array.from({length: size}, () => Array(size).fill(-1e9));
  const dpMin = Array.from({length: size}, () => Array(size).fill(1e9));
  if (mode === 'lu') {
    dpMax[size - 1][size - 1] = dpMin[size - 1][size - 1] = m[size - 1][size - 1];
    for (let i = size - 1; i >= 0; i--) {
      for (let j = size - 1; j >= 0; j--) {
        if (i === size - 1 && j === size - 1) continue;
        let bMax = -1e9, bMin = 1e9;
        if (i < size - 1 && !hasB(i, j)) { bMax = Math.max(bMax, dpMax[i + 1][j]); bMin = Math.min(bMin, dpMin[i + 1][j]); }
        if (j < size - 1 && !hasR(i, j)) { bMax = Math.max(bMax, dpMax[i][j + 1]); bMin = Math.min(bMin, dpMin[i][j + 1]); }
        if (bMax > -1e8) dpMax[i][j] = m[i][j] + bMax;
        if (bMin < 1e8) dpMin[i][j] = m[i][j] + bMin;
      }
    }
  } else {
    dpMax[0][0] = dpMin[0][0] = m[0][0];
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        if (i === 0 && j === 0) continue;
        let bMax = -1e9, bMin = 1e9;
        if (i > 0 && !hasB(i - 1, j)) { bMax = Math.max(bMax, dpMax[i - 1][j]); bMin = Math.min(bMin, dpMin[i - 1][j]); }
        if (j > 0 && !hasR(i, j - 1)) { bMax = Math.max(bMax, dpMax[i][j - 1]); bMin = Math.min(bMin, dpMin[i][j - 1]); }
        if (bMax > -1e8) dpMax[i][j] = m[i][j] + bMax;
        if (bMin < 1e8) dpMin[i][j] = m[i][j] + bMin;
      }
    }
  }

  let tableHtml = '<div style="overflow-x:auto;"><table class="g" style="margin:14px auto; font-size:13px;">';
  for (let i = 0; i < size; i++) {
    tableHtml += '<tr>';
    for (let j = 0; j < size; j++) {
      const st = [];
      if (hasR(i, j)) st.push('border-right:4px solid #d02438;');
      if (hasB(i, j)) st.push('border-bottom:4px solid #d02438;');
      tableHtml += `<td style="${st.join(' ')}; width:28px; height:28px; padding:2px;">${m[i][j]}</td>`;
    }
    tableHtml += '</tr>';
  }
  tableHtml += '</table></div>';

  let xmlRows = '';
  for (let i = 0; i < size; i++) {
    xmlRows += '<Row>';
    for (let j = 0; j < size; j++) {
      const wR = hasR(i, j), wB = hasB(i, j);
      const sid = wR && wB ? 'wRB' : (wR ? 'wR' : (wB ? 'wB' : 'Default'));
      xmlRows += `<Cell ss:StyleID="${sid}"><Data ss:Type="Number">${m[i][j]}</Data></Cell>`;
    }
    xmlRows += '</Row>';
  }
  const xml = `<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n<Styles>\n<Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/></Style>\n<Style ss:ID="wR"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Borders><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/></Borders></Style>\n<Style ss:ID="wB"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/></Borders></Style>\n<Style ss:ID="wRB"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Borders><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/></Borders></Style>\n</Styles>\n<Worksheet ss:Name="Лист1"><Table>${xmlRows}</Table></Worksheet>\n</Workbook>`;
  const file = {name: '18.xls', text: xml, mime: 'application/vnd.ms-excel;charset=utf-8;'};

  if (mode === 'lu') {
    const aMax = dpMax[0][0], aMin = dpMin[0][0];
    return {file, q: `Квадрат 10×10 содержит внутренние стены (файл 18.xls). Робот начинает путь в <b>правой нижней</b> клетке и движется только <b>влево или вверх</b> до левой верхней клетки. Определите максимальную и минимальную денежные суммы через пробел.${tableHtml}`,
      a: `${aMax} ${aMin}`, s: `Идем в таблице от правого нижнего угла к левому верхнему, учитывая стены. Максимум: ${aMax}, минимум: ${aMin}.`};
  }
  if (mode === 'dead') {
    const deads = [];
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        const canR = j < size - 1 && !hasR(i, j);
        const canB = i < size - 1 && !hasB(i, j);
        if (!canR && !canB && dpMax[i][j] > -1e8) deads.push({i, j, mx: dpMax[i][j], mn: dpMin[i][j]});
      }
    }
    const aMax = Math.max(...deads.map(d => d.mx));
    const aMin = Math.min(...deads.map(d => d.mn));
    return {file, q: `Робот начинает движение из левой верхней клетки квадрата 10×10 (файл 18.xls), выполняя команды «вправо» или «вниз». Конечными считаются все угловые клетки, из которых нельзя сделать шаг ни вправо, ни вниз (тупики перед стенами или правый нижний угол). Определите максимальную и минимальную суммы среди всех возможных конечных клеток (через пробел).${tableHtml}`,
      a: `${aMax} ${aMin}`, s: `Находим все тупиковые клетки (${deads.length} шт.) и берем максимум (${aMax}) и минимум (${aMin}) среди них.`};
  }
  const aMax = dpMax[size - 1][size - 1], aMin = dpMin[size - 1][size - 1];
  return {file, q: `Квадрат разлинован на клетки 10×10 (файл 18.xls). Робот перемещается из левой верхней клетки в правую нижнюю командами «вправо» или «вниз», не проходя сквозь стены. Укажите максимальную и минимальную денежные суммы через пробел.${tableHtml}`,
    a: `${aMax} ${aMin}`, s: `Строим ДП-таблицы в Calc/Excel для максимума и минимума с учетом стен. Ответ: ${aMax} ${aMin}.`};
}

function makeGamesTask(n, kind) {
  for (let attempt = 0; attempt < 200; attempt++) {
    if (kind === 'sub') {
      const a = pick([1, 2, 3]), M = r(12, 22), maxS = 70;
      const mv = s => {
        const res = [s - a];
        if (s > 1) res.push(Math.floor(s / 2));
        return res.filter(x => x >= 0);
      };
      const win = s => s <= M;
      const W = (s, k) => k > 0 && mv(s).some(m => win(m) || mv(m).every(x => !win(x) && W(x, k - 1)));
      const V = (s, k) => mv(s).every(m => !win(m) && W(m, k));
      const Ss = Array.from({length: maxS - M}, (_, i) => M + 1 + i);
      const head = `Игра в одну кучу камней на уменьшение. Ходы: −${a} или ÷2 (с округлением вниз до целого). Победа при ≤ ${M} камнях. В куче S > ${M} камней. `;
      if (n === 19) {
        const x = Ss.filter(s => !W(s, 1) && V(s, 1));
        if (!x.length) continue;
        const ans = Math.min(...x);
        return {q: head + 'Найдите минимальное S, при котором Ваня выигрывает своим первым ходом при любой игре Пети.', a: String(ans), s: `Перебором позиций минимальное S = ${ans}.`};
      }
      if (n === 20) {
        const x = Ss.filter(s => W(s, 2) && !W(s, 1));
        if (x.length < 2) continue;
        const ans = `${x[0]} ${x[1]}`;
        return {q: head + 'Найдите два наименьших значения S, при которых Петя выигрывает вторым ходом. Запишите их через пробел.', a: ans, s: `Два наименьших значения: ${ans}.`};
      }
      const x = Ss.filter(s => V(s, 2) && !V(s, 1));
      if (!x.length) continue;
      const ans = Math.min(...x);
      return {q: head + 'Найдите минимальное S, при котором у Вани есть стратегия победы 1-м или 2-м ходом, но нет гарантированной победы 1-м ходом.', a: String(ans), s: `Минимальное S = ${ans}.`};
    }

    const two = kind === 'two';
    const a = pick([1, 2]), N = two ? r(48, 68) : r(40, 70), h = r(6, 12);
    const mv = two ? s => [[s[0] + a, s[1]], [s[0], s[1] + a], [s[0] * 2, s[1]], [s[0], s[1] * 2]] : s => [[s[0] + a], [s[0] * 2]];
    const win = s => s.reduce((x, y) => x + y, 0) >= N;
    const W = (s, k) => k > 0 && mv(s).some(m => win(m) || mv(m).every(x => !win(x) && W(x, k - 1)));
    const V = (s, k) => mv(s).every(m => !win(m) && W(m, k));
    const st = S => two ? [h, S] : [S];
    const Ss = Array.from({length: two ? N - h - 1 : N - 1}, (_, i) => i + 1);
    const head = two
      ? `Два игрока играют в две кучи камней (порог победы ≥ ${N}). Ходы: +${a} или ×2. В первой куче ${h} камней, во второй — S. `
      : `Игра в одну кучу камней (порог победы ≥ ${N}). Ходы: +${a} или ×2. В куче S камней. `;
    if (n === 19) {
      const x = Ss.filter(s => !W(st(s), 1) && V(st(s), 1));
      if (!x.length) continue;
      const ans = Math.max(...x);
      return {q: head + 'Найдите наибольшее значение S, при котором Ваня выигрывает первым ходом при любой игре Пети.', a: String(ans), s: `Наибольшее S = ${ans}.`};
    }
    if (n === 20) {
      const x = Ss.filter(s => W(st(s), 2) && !W(st(s), 1));
      if (x.length < 2) continue;
      const ans = `${x[0]} ${x[1]}`;
      return {q: head + 'Найдите два наименьших значения S, при которых Петя выигрывает вторым ходом. Запишите через пробел.', a: ans, s: `Значения S: ${ans}.`};
    }
    const x = Ss.filter(s => V(st(s), 2) && !V(st(s), 1));
    if (!x.length) continue;
    const ans = Math.min(...x);
    return {q: head + 'Найдите наименьшее S, при котором Ваня выигрывает первым или вторым ходом, но не гарантированно первым.', a: String(ans), s: `Минимальное S = ${ans}.`};
  }
}

function findUniqueCenter(cluster) {
  const sums = cluster.map((p, i) => {
    let s = 0;
    for (let j = 0; j < cluster.length; j++) {
      if (i !== j) s += Math.hypot(p[0] - cluster[j][0], p[1] - cluster[j][1]);
    }
    return {p, s};
  }).sort((a, b) => a.s - b.s);
  if (sums.length > 1 && sums[1].s - sums[0].s < 0.02) return null;
  return sums[0].p;
}

const T = [
  // Задание 1
  {id: 'dist_edge', name: 'Длина одной дороги', n: 1, h: 'Сопоставьте степени вершин и связи на графе и в таблице.', g: () => makeGraphTask('edge')},
  {id: 'dist_sum', name: 'Сумма длин двух дорог', n: 1, h: 'Определите каждую вершину по уникальным степеням соседей и сложите длины.', g: () => makeGraphTask('sum')},
  {id: 'dist_path', name: 'Кратчайший путь по графу', n: 1, h: 'Сначала расшифруйте номера всех пунктов, затем найдите самый короткий маршрут.', g: () => makeGraphTask('path')},

  // Задание 2
  {id: 'tt_mix', name: 'Полный фрагмент (F=0 и 1)', n: 2, h: 'Переберите перестановки переменных в Python.', g: () => makeTTTask(null)},
  {id: 'tt_one', name: 'Пропуски при F = 1', n: 2, h: 'Постройте таблицу истинности для F = 1 в Python и сопоставьте строки.', g: () => makeTTTask(1)},
  {id: 'tt_zero', name: 'Пропуски при F = 0', n: 2, h: 'Отоберите в Python только строки, где F = 0, и восстановите пропуски.', g: () => makeTTTask(0)},

  // Задание 3
  {id: 'db_rev', name: 'Выручка от продаж (3.xls)', n: 3, f: 1, h: 'Свяжите листы формулой =ВПР() и отфильтруйте операцию «Продажа».', g: () => makeDbTask('rev')},
  {id: 'db_sup', name: 'Поступления товара (3.xls)', n: 3, f: 1, h: 'Отфильтруйте район, нужный товар и операцию «Поступление».', g: () => makeDbTask('sup')},
  {id: 'db_diff', name: 'Изменение остатков (3.xls)', n: 3, f: 1, h: 'Посчитайте сумму поступлений и вычтите сумму продаж за указанный период.', g: () => makeDbTask('diff')},

  // Задание 4
  {id: 'fano_sum', name: 'Суммарная длина кодов', n: 4,
   h: 'Рисуйте двоичное дерево, закрывая ветки занятых кодов и выбирая самые верхние свободные узлы.',
   g() {
     const presets = [['00','01','10'], ['00','10','110'], ['000','01','10'], ['01','10','111'], ['00','100','11']];
     const given = pick(presets);
     const ans = minLenSumForK(given, 2);
     return {q: `Для передачи сообщений из пяти букв А, Б, В, Г, Д используется двоичный код, удовлетворяющий условию Фано: А — ${given[0]}, Б — ${given[1]}, В — ${given[2]}. Какова наименьшая возможная суммарная длина кодовых слов для букв Г и Д?`,
       a: String(ans), s: `Свободные узлы в дереве дают минимальную сумму длин для двух оставшихся букв, равную ${ans}.`};
   }},
  {id: 'fano_one', name: 'Поиск кратчайшего кода', n: 4,
   h: 'Найдите самый короткий свободный узел в двоичном дереве (при равенстве — наименьший как число).',
   g() {
     const presets = [['00','01','100','11'], ['000','001','01','10'], ['00','10','110','111'], ['010','011','10','11']];
     const given = pick(presets);
     const free = fanoFreeNodes(given).sort((a, b) => a.length - b.length || a.localeCompare(b));
     const ans = free[0];
     return {q: `Для кодирования пяти букв А, Б, В, Г, Д используется префиксный код (прямое условие Фано): А — ${given[0]}, Б — ${given[1]}, В — ${given[2]}, Г — ${given[3]}. Укажите кратчайшее кодовое слово для буквы Д, а если таких несколько — с наименьшим числовым значением.`,
       a: ans, s: `Свободные узлы дерева: ${free.join(', ')}. Подходящий кратчайший код: ${ans}.`};
   }},
  {id: 'fano_word', name: 'Минимальная длина слова', n: 4,
   h: 'Более частой букве назначайте более короткий свободный узел дерева.',
   g() {
     const words = ['КАКАО', 'БАНАН', 'МОЛОКО', 'СОРОКА', 'ТАТАРА'];
     const w = pick(words), freq = {};
     for (const ch of w) freq[ch] = (freq[ch] || 0) + 1;
     const letters = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
     const fixL = letters[letters.length - 1], fixCode = pick(['00', '11', '01']);
     let leaves = fanoFreeNodes([fixCode]);
     const need = letters.length - 1;
     while (leaves.length < need) {
       leaves.sort((a, b) => a.length - b.length);
       const sm = leaves.shift();
       leaves.push(sm + '0', sm + '1');
     }
     leaves.sort((a, b) => a.length - b.length);
     const rest = letters.filter(c => c !== fixL);
     let bits = freq[fixL] * fixCode.length;
     rest.forEach((c, i) => bits += freq[c] * leaves[i].length);
     return {q: `Все буквы слова «${w}» кодируются двоичным кодом, удовлетворяющим условию Фано. Для буквы ${fixL} задан код ${fixCode}. Какое наименьшее количество бит потребуется для кодирования всего слова «${w}»?`,
       a: String(bits), s: `Выдаём самым частым буквам самые короткие свободные ветки дерева. Минимальная длина: ${bits} бит.`};
   }},

  // Задание 5
  {id: 'alg_bin_par', name: 'Двоичный автомат (чётность)', n: 5,
   h: 'Переберите N циклом в Python.',
   g() {
     const X = r(120, 320);
     const R = n => { let s = n.toString(2); s += [...s].filter(c => c === '1').length % 2; s += [...s].filter(c => c === '1').length % 2; return parseInt(s, 2); };
     let N = 1; while (R(N) <= X) N++;
     return {q: `На вход алгоритма подаётся натуральное число N. Алгоритм строит R: 1) Строится двоичная запись N. 2) Дописывается справа сумма цифр mod 2. 3) Шаг 2 повторяется ещё раз. Укажите наименьшее N, для которого R > ${X}.`,
       a: String(N), s: `Перебором находим наименьшее N = ${N} (даёт R = ${R(N)}).`};
   }},
  {id: 'alg_bin_cond', name: 'Двоичный автомат (ветвление)', n: 5,
   h: 'Опишите функцию на Python с проверкой N % 2 == 0.',
   g() {
     const X = r(100, 260);
     const R = n => parseInt(n % 2 === 0 ? '1' + n.toString(2) + '0' : '11' + n.toString(2) + '11', 2);
     let bestR = 1e9;
     for (let n = 1; n <= 200; n++) { const v = R(n); if (v > X && v < bestR) bestR = v; }
     return {q: `На вход алгоритма подаётся число N. Строится его двоичная запись. Если N чётное, слева дописывается 1, а справа 0. Если N нечётное, слева дописывается 11, а справа 11. Найдите минимальное число R > ${X}, которое может получиться в результате работы алгоритма.`,
       a: String(bestR), s: `Проверяя N от 1 до 200, получаем минимальное R > ${X}, равное ${bestR}.`};
   }},
  {id: 'alg_tern', name: 'Троичный автомат', n: 5,
   h: 'Напишите функцию перевода в троичную систему счисления.',
   g() {
     const X = r(90, 220);
     const R = n => {
       let s = n.toString(3);
       if (n % 3 === 0) s += s.slice(-2).padStart(2, s[0]);
       else s += ((n % 3) * 3).toString(3);
       return parseInt(s, 3);
     };
     let bestR = 1e9;
     for (let n = 3; n <= 120; n++) { const v = R(n); if (v > X && v < bestR) bestR = v; }
     return {q: `Алгоритм строит троичную запись натурального N (N ≥ 3). Если N делится на 3, к этой записи дописываются две её последние троичные цифры; иначе остаток от деления N на 3 умножается на 3, переводится в троичную запись и дописывается в конец. Найдите минимальное R > ${X}, полученное этим алгоритмом.`,
       a: String(bestR), s: `Перебирая N ≥ 3 в Python, находим минимальное R > ${X}, равное ${bestR}.`};
   }},

  // Задание 6
  {id: 'trt_rect', name: 'Прямоугольник (с границами/без)', n: 6,
   h: 'Включая границы: (a+1)*(b+1). Не включая границы: (a-1)*(b-1).',
   g() {
     const a = r(6, 12), b = r(7, 15), inc = Math.random() < 0.5;
     const pts = inc ? (a + 1) * (b + 1) : (a - 1) * (b - 1);
     return {q: `Исполнитель Черепаха выполнил алгоритм:\nПовтори 2 [Вперёд ${a} Направо 90 Вперёд ${b} Направо 90]\nОпределите количество целочисленных точек внутри полученного прямоугольника, <b>${inc ? 'включая границы' : 'не включая линии границы'}</b>.`,
       a: String(pts), s: `Стороны ${a} и ${b}. Количество точек: ${inc ? `(${a}+1)·(${b}+1)` : `(${a}-1)·(${b}-1)`} = ${pts}.`};
   }},
  {id: 'trt_two', name: 'Два прямоугольника (объединение/пересечение)', n: 6,
   h: 'Нарисуйте фигуры на координатной сетке и посчитайте общую или пересекающуюся область.',
   g() {
     const w1 = r(6, 10), h1 = r(6, 10), dx = r(2, 4), dy = r(2, 4), w2 = r(6, 10), h2 = r(6, 10);
     const isUnion = Math.random() < 0.5;
     let cnt = 0;
     for (let x = 0; x <= Math.max(w1, dx + w2); x++) {
       for (let y = 0; y <= Math.max(h1, dy + h2); y++) {
         const in1 = x >= 0 && x <= w1 && y >= 0 && y <= h1;
         const in2 = x >= dx && x <= dx + w2 && y >= dy && y <= dy + h2;
         if (isUnion ? (in1 || in2) : (in1 && in2)) cnt++;
       }
     }
     return {q: `Черепаха начинает в (0, 0), хвост опущен. Выполняется алгоритм:\nПовтори 2 [Вперёд ${h1} Направо 90 Вперёд ${w1} Направо 90]\nПоднять хвост\nВперёд ${dy} Направо 90 Вперёд ${dx} Налево 90\nОпустить хвост\nПовтори 2 [Вперёд ${h2} Направо 90 Вперёд ${w2} Направо 90]\nОпределите количество целочисленных точек в <b>${isUnion ? 'объединении' : 'пересечении'}</b> этих фигур, включая границы.`,
       a: String(cnt), s: `Первый прямоугольник [0..${w1}]×[0..${h1}], второй [${dx}..${dx+w2}]×[${dy}..${dy+h2}]. Точек в ${isUnion ? 'объединении' : 'пересечении'}: ${cnt}.`};
   }},
  {id: 'trt_rhomb', name: 'Ромб под углом 60°/120°', n: 6,
   h: 'Используйте библиотеку turtle в Python для проверки или запишите уравнения сторон.',
   g() {
     const a = r(7, 13), rad = Math.PI / 3;
     const sx = a * Math.sin(rad), cx = a * Math.cos(rad);
     let cnt = 0;
     for (let x = 1; x < Math.ceil(sx); x++) {
       for (let y = 1; y < Math.ceil(a + cx); y++) {
         const yLow = x / Math.sqrt(3);
         if (x > 1e-7 && x < sx - 1e-7 && y > yLow + 1e-7 && y < yLow + a - 1e-7) cnt++;
       }
     }
     return {q: `Исполнитель Черепаха с опущенным хвостом (начало в (0,0), голова вдоль оси Y) выполнил алгоритм:\nПовтори 2 [Вперёд ${a} Направо 60 Вперёд ${a} Направо 120]\nСколько точек с целочисленными координатами находится <b>внутри</b> области (линии границы не учитывать)?`,
       a: String(cnt), s: `При переборе координат внутри ромба со стороной ${a} (острый угол 60°) получаем ровно ${cnt} целых точек.`};
   }},

  // Задание 7
  {id: 'pic_base', name: 'Изображения (базовое)', n: 7,
   h: 'I = X · Y · i (бит). 2^i = C. Результат переведите в Кбайты.',
   g() {
     let w, h, c, k, v;
     do { w = pick([512, 640, 1024]); h = pick([256, 480, 768]); c = pick([16, 64, 256]); k = Math.log2(c); v = w * h * k / 8 / 1024; } while (v % 1 || v < 1);
     return {q: `Растровое изображение размером ${w}×${h} пикселей сохранено без сжатия с палитрой из ${c} цветов. Сколько Кбайт памяти занимает этот файл?`,
       a: String(v), s: `2^i = ${c} => i = ${k} бит. I = (${w} · ${h} · ${k}) / 8 / 1024 = ${v} Кбайт.`};
   }},
  {id: 'snd_base', name: 'Аудиозапись (базовое)', n: 7,
   h: 'I = f · b · t · k. Частота в Гц (кГц умножайте на 1000).',
   g() {
     let f, b, t, ch, v;
     do {
       f = pick([16000, 24000, 32000, 48000]); b = pick([16, 24]); t = pick([16, 24, 32, 48]); ch = pick([1, 2]);
       v = (f * b * t * ch) / 8 / 1024;
     } while (v % 1 !== 0);
     return {q: `Производится ${ch === 1 ? 'одноканальная (моно)' : 'двухканальная (стерео)'} звукозапись с частотой ${f / 1000} кГц и ${b}-битным разрешением. Запись длится ${t} секунд. Определите размер файла в Кбайтах.`,
       a: String(v), s: `I = (${f} · ${b} · ${t} · ${ch}) / 8 / 1024 = ${v} Кбайт.`};
   }},
  {id: 'snd_ratio', name: 'Перезапись звука (сравнение)', n: 7,
   h: 'Стерео в моно уменьшает размер в 2 раза. Умножьте на рост разрешения и поделите на спад частоты.',
   g() {
     const fRatio = pick([2, 4]), bRatio = pick([2, 3]), mult = r(3, 12);
     const origSize = 2 * fRatio * mult;
     const newSize = (origSize / 2 / fRatio) * bRatio;
     return {q: `Музыкальный фрагмент был записан в формате стерео и занял ${origSize} Мбайт. Затем его перезаписали в формате моно с разрешением в ${bRatio} раза выше и частотой дискретизации в ${fRatio} раза ниже. Укажите новый размер файла в Мбайт.`,
       a: String(newSize), s: `${origSize} / 2 / ${fRatio} · ${bRatio} = ${newSize} Мбайт.`};
   }},
  {id: 'dpi_scan', name: 'Сканирование (DPI)', n: 7,
   h: 'Число пикселей меняется пропорционально (DPI_2 / DPI_1)^2.',
   g() {
     const origMb = r(12, 30) * 3, newMb = (origMb * 4) / 3;
     return {q: `Документ отсканировали с разрешением 300 dpi и 24-битной глубиной цвета — файл занял ${origMb} Мбайт. Затем документ отсканировали с разрешением 600 dpi и палитрой из 256 цветов. Определите размер нового файла в Мбайт.`,
       a: String(newMb), s: `Разрешение выросло в (600/300)² = 4 раза, глубина цвета упала с 24 до 8 бит (в 3 раза). Итог: ${origMb} · 4 / 3 = ${newMb} Мбайт.`};
   }},
  {id: 'net_trans', name: 'Передача по каналу связи', n: 7,
   h: 'Время = Объем (в битах) / Скорость (в бит/с).',
   g() {
     const speed = pick([32768, 65536, 131072]), timeSec = r(15, 45);
     const totalKb = (speed * timeSec) / 8 / 1024;
     return {q: `Файл объёмом ${totalKb} Кбайт передаётся по каналу связи со скоростью ${speed} бит/с. Сколько секунд длилась передача?`,
       a: String(timeSec), s: `Объем в битах: ${totalKb} · 8192 = ${speed * timeSec}. Время: ${timeSec} сек.`};
   }},

  // Задание 8
  {id: 'prm_pos', name: 'Позиция слова в списке', n: 8,
   h: 'Замените буквы на цифры в системе счисления с основанием N и прибавьте 1.',
   g() {
     const sets = [['А','В','Е','И','К'], ['Б','Д','К','О','Т'], ['А','О','У','Э'], ['К','Л','М','Н','Р']];
     const alpha = pick(sets).sort();
     const len = alpha.length === 4 ? 5 : 4;
     const targetL = alpha[r(1, alpha.length - 1)];
     const idx = alpha.indexOf(targetL);
     const pos = idx * (alpha.length ** (len - 1)) + 1;
     return {q: `Все ${len}-буквенные слова из букв ${alpha.join(', ')} записаны в алфавитном порядке и пронумерованы с 1. Под каким номером идёт первое слово, которое начинается с буквы «${targetL}»?`,
       a: String(pos), s: `Перед буквой «${targetL}» стоят ${idx} группы по ${alpha.length}^${len - 1} слов. Номер слова: ${idx} · ${alpha.length ** (len - 1)} + 1 = ${pos}.`};
   }},
  {id: 'prm_cnt', name: 'Комбинаторика с ограничениями', n: 8,
   h: 'Зафиксируйте позицию обязательной буквы и перемножьте число вариантов для остальных позиций.',
   g() {
     const len = r(4, 6), nLet = r(4, 5);
     const letters = ['А','К','О','Р','У'].slice(0, nLet);
     const target = letters[nLet - 1];
     const ans = len * ((nLet - 1) ** (len - 1));
     return {q: `Сколько существует ${len}-буквенных слов, составленных из букв ${letters.join(', ')}, в которых буква «${target}» встречается ровно 1 раз (остальные буквы могут повторяться)?`,
       a: String(ans), s: `Для «${target}» есть ${len} позиций, на остальных ${len - 1} местах любая из ${nLet - 1} букв: ${len} · ${nLet - 1}^${len - 1} = ${ans}.`};
   }},
  {id: 'prm_num', name: 'Числа в системе счисления', n: 8,
   h: 'Первая цифра не может быть нулем. Напишите перебор на Python (itertools.product).',
   g() {
     const base = pick([6, 7]), len = 4;
     let cnt = 0;
     for (let n = base ** (len - 1); n < base ** len; n++) {
       const digits = []; let x = n;
       for (let i = 0; i < len; i++) { digits.push(x % base); x = Math.floor(x / base); }
       let ok = true;
       for (let i = 0; i < len - 1; i++) if ((digits[i] % 2) === (digits[i + 1] % 2)) { ok = false; break; }
       if (ok) cnt++;
     }
     return {q: `Сколько существует ${len}-значных чисел в системе счисления с основанием ${base}, в записи которых никакие две чётные и никакие две нечётные цифры не стоят рядом?`,
       a: String(cnt), s: `Перебором в Python всех ${len}-значных ${base}-ричных чисел с проверкой чередования чётности получаем ${cnt}.`};
   }},

  // Задание 9
  {id: 'ex9_pair', name: 'Повтор дважды + среднее (9.csv)', n: 9, f: 1,
   h: 'Используйте СЧЁТЕСЛИ в Calc/Excel или Counter в Python.',
   g() {
     const rows = []; let count = 0;
     for (let i = 0; i < 320; i++) {
       let row;
       if (Math.random() < 0.28) {
         const p = r(15, 28), u = shuf([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0, 4);
         row = shuf([p, p, ...u]);
       } else row = Array.from({length: 6}, () => r(1, 25));
       rows.push(row);
       const cnt = {}; row.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
       const twos = Object.keys(cnt).filter(k => cnt[k] === 2).map(Number);
       const ones = Object.keys(cnt).filter(k => cnt[k] === 1).map(Number);
       if (twos.length === 1 && ones.length === 4 && twos[0] >= ones.reduce((s, x) => s + x, 0) / 4) count++;
     }
     return {file: {name: '9.csv', text: rows.map(x => x.join(';')).join('\n')},
       q: `Скачайте таблицу 9.csv (6 натуральных чисел в строке). Определите количество строк, где ровно одно число повторяется дважды, остальные 4 различны, и повторяющееся число не меньше среднего арифметического неповторяющихся.`,
       a: String(count), s: `Проверяем оба условия в таблице или Python. Подходит строк: ${count}.`};
   }},
  {id: 'ex9_tri', name: 'Повтор трижды (9.csv)', n: 9, f: 1,
   h: 'Сравните количество уникальных чисел (должно быть 4) и максимальную частоту (3).',
   g() {
     const rows = []; let count = 0;
     for (let i = 0; i < 300; i++) {
       let row;
       if (Math.random() < 0.25) {
         const t = r(12, 24), u = shuf([1,2,3,4,5,6,7,8,9,10]).slice(0, 3);
         row = shuf([t, t, t, ...u]);
       } else row = Array.from({length: 6}, () => r(1, 24));
       rows.push(row);
       const cnt = {}; row.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
       const threes = Object.keys(cnt).filter(k => cnt[k] === 3).map(Number);
       const ones = Object.keys(cnt).filter(k => cnt[k] === 1).map(Number);
       if (threes.length === 1 && ones.length === 3 && threes[0] > ones.reduce((s, x) => s + x, 0) / 3) count++;
     }
     return {file: {name: '9.csv', text: rows.map(x => x.join(';')).join('\n')},
       q: `Скачайте файл 9.csv. Найдите количество строк, в которых одно число повторяется трижды, остальные три числа различны, и повторяющееся число больше среднего арифметического остальных.`,
       a: String(count), s: `В Python проверяем Counter(row): 3 одинаковых и 3 различных, плюс сравнение со средним. Ответ: ${count}.`};
   }},
  {id: 'ex9_diff', name: 'Все различны + сумма (9.csv)', n: 9, f: 1,
   h: 'Отсортируйте числа строки: 2*(row[0] + row[5]) <= сумма средних четырех чисел.',
   g() {
     const rows = []; let count = 0;
     for (let i = 0; i < 320; i++) {
       const row = Array.from({length: 6}, () => r(1, 35));
       rows.push(row);
       const s = [...row].sort((a, b) => a - b);
       if (new Set(s).size === 6 && 2 * (s[0] + s[5]) <= s[1] + s[2] + s[3] + s[4]) count++;
     }
     return {file: {name: '9.csv', text: rows.map(x => x.join(';')).join('\n')},
       q: `В каждой строке файла 9.csv записаны 6 чисел. Найдите количество строк, где все 6 чисел различны, и удвоенная сумма минимального и максимального чисел не превышает сумму четырёх остальных.`,
       a: String(count), s: `Сортируя каждую строку, проверяем len(set(row))==6 и 2*(a[0]+a[5]) <= sum(a[1:5]). Ответ: ${count}.`};
   }},

  // Задание 10
  {id: 'wd_whole', name: 'Слово целиком (без регистра)', n: 10, f: 1,
   h: 'Включите параметр «Только слово целиком» и отключите «Учитывать регистр».',
   g() {
     const packs = [
       {w: 'ветер', d1: 'ветреный', d2: 'ветерок', s: 'Дует сильный ветер. Ветер гонит листья, а ветреный вечер несет ветерок и свежий Ветер.'},
       {w: 'лес', d1: 'лесной', d2: 'перелесок', s: 'Старый лес шумит. Лес укрывает тропу, а лесной зверь ушел в перелесок через Лес.'},
       {w: 'дом', d1: 'домовой', d2: 'бездомный', s: 'У дороги стоял дом. Дом светился окнами, будто домовой и бездомный кот берегли Дом.'},
       {w: 'свет', d1: 'светлый', d2: 'рассвет', s: 'В окне горел свет. Свет падал на стол, светлый луч встречал рассвет, и вновь сиял Свет.'}
     ];
     const pk = pick(packs), nSent = r(12, 26);
     const filler = 'Путник шел по тихой дороге мимо высоких деревьев. На небе собирались редкие облака. ';
     let txt = '';
     for (let i = 0; i < nSent; i++) txt += (i % 2 === 0 ? pk.s + ' ' : filler);
     const re = new RegExp(`(?<![а-яё])${pk.w}(?![а-яё])`, 'gi');
     const ans = (txt.match(re) || []).length;
     return {file: {name: '10.txt', text: txt},
       q: `В файле 10.txt определите, сколько раз встречается слово «${pk.w}» (с прописной или строчной буквы). Однокоренные слова («${pk.d1}», «${pk.d2}») учитывать не нужно.`,
       a: String(ans), s: `Поиск слова «${pk.w}» с галочкой «Слово целиком» (без регистра) дает ${ans}.`};
   }},
  {id: 'wd_case', name: 'Слово целиком (с учётом регистра)', n: 10, f: 1,
   h: 'Включите оба параметра поиска: «Только слово целиком» и «Учитывать регистр».',
   g() {
     const packs = [
       {w: 'город', cap: 'Город', d1: 'городской', s: 'Город просыпался рано. Этот тихий город знал многие тайны, а городской парк украшал город.'},
       {w: 'море', cap: 'Море', d1: 'морской', s: 'Море спокойно блестело. Ночью море шумело тише, и морской бриз остужал море.'},
       {w: 'снег', cap: 'Снег', d1: 'снежный', s: 'Снег укрыл крыши. Мягкий снег скрипел под ногами, а снежный вихрь кружил снег.'}
     ];
     const pk = pick(packs), nSent = r(10, 22);
     let txt = '';
     for (let i = 0; i < nSent; i++) txt += pk.s + ' Вдали мерцали огни фонарей. ';
     const re = new RegExp(`(?<![а-яёА-ЯЁ])${pk.w}(?![а-яёА-ЯЁ])`, 'g');
     const ans = (txt.match(re) || []).length;
     return {file: {name: '10.txt', text: txt},
       q: `В тексте файла 10.txt найдите количество вхождений слова «${pk.w}» только со <b>строчной буквы</b> (форма «${pk.cap}» с заглавной буквы и однокоренные слова вроде «${pk.d1}» не считаются).`,
       a: String(ans), s: `Поиск «${pk.w}» с параметрами «Слово целиком» и «Учитывать регистр» находит ${ans} слов.`};
   }},

  // Задание 11
  {id: 'pw_mem', name: 'Объём памяти для N объектов', n: 11,
   h: 'Бит на символ: 2^i >= N. Байт на пароль: округление вверх.',
   g() {
     const alpha = pick([26, 36, 52, 64]), L = r(11, 16), extra = r(15, 35), users = r(50, 120);
     const i = Math.ceil(Math.log2(alpha)), bPass = Math.ceil(L * i / 8), total = (bPass + extra) * users;
     return {q: `Каждому объекту присваивается идентификатор из ${L} символов (алфавит из ${alpha} символов), кодируемый посимвольно минимальным числом бит и хранящийся в минимальном целом числе байт. На дополнительные сведения отведено ${extra} байт на объект. Сколько байт нужно для хранения сведений о ${users} объектах?`,
       a: String(total), s: `i = ${i} бит, на код: ceil(${L}·${i}/8) = ${bPass} байт. Итого: (${bPass} + ${extra}) · ${users} = ${total} байт.`};
   }},
  {id: 'pw_alpha', name: 'Максимальная мощность алфавита', n: 11,
   h: 'Найдите максимальное число байт на один идентификатор, переведите в биты и разделите на длину пароля.',
   g() {
     const L = r(12, 18), extra = r(10, 24), users = r(60, 120), iTrue = r(4, 6);
     const bPass = Math.ceil((L * iTrue) / 8);
     const maxTotalBytes = (bPass + extra) * users + r(0, users - 1);
     const maxBytesPerPass = Math.floor(maxTotalBytes / users) - extra;
     const maxBitsPerChar = Math.floor((maxBytesPerPass * 8) / L);
     const ans = 2 ** maxBitsPerChar;
     return {q: `Идентификатор состоит из ${L} символов, кодируется посимвольно минимальным числом бит и занимает минимальное целое число байт. Доп. сведения занимают ${extra} байт на пользователя. Для хранения данных о ${users} пользователях потребовалось не более ${maxTotalBytes} байт. Найдите максимально возможную мощность алфавита.`,
       a: String(ans), s: `На 1 пользователя ≤ ${Math.floor(maxTotalBytes / users)} байт, на пароль ≤ ${maxBytesPerPass} байт = ${maxBytesPerPass * 8} бит. На символ ≤ ${maxBitsPerChar} бит => мощность 2^${maxBitsPerChar} = ${ans}.`};
   }},
  {id: 'pw_two', name: 'Комбинированный серийный номер', n: 11,
   h: 'Посчитайте биты отдельно для буквенной и цифровой частей, затем сложите и переведите в байты.',
   g() {
     const letA = pick([12, 18, 26]), nLet = r(4, 6), nDig = r(5, 8), objects = r(40, 90);
     const bLet = Math.ceil(Math.log2(letA)), bits = nLet * bLet + nDig * 4;
     const bytesOne = Math.ceil(bits / 8), ans = bytesOne * objects;
     return {q: `Серийный номер состоит из ${nLet} букв (алфавит ${letA} букв) и ${nDig} десятичных цифр. Каждый символ кодируется минимальным числом бит, а весь номер занимает целое число байт. Сколько байт нужно для хранения ${objects} номеров?`,
       a: String(ans), s: `На букву ${bLet} бит, на цифру 4 бита. На номер: ${bits} бит = ${bytesOne} байт. Итог: ${bytesOne} · ${objects} = ${ans}.`};
   }},

  // Задание 12
  {id: 'ed_sum', name: 'Редактор строк (сумма цифр)', n: 12,
   h: 'Запустите цикл while в Python.',
   g() {
     const n = r(45, 85); let s = '1'.repeat(n);
     while (s.includes('111') || s.includes('222')) s = s.includes('111') ? s.replace('111', '2') : s.replace('222', '1');
     const sum = [...s].reduce((acc, c) => acc + Number(c), 0);
     return {q: `Программа для Редактора:\nПОКА нашлось(111) ИЛИ нашлось(222)\n  ЕСЛИ нашлось(111) ТО заменить(111, 2)\n  ИНАЧЕ заменить(222, 1)\nКОНЕЦ ПОКА\nНайдите сумму цифр строки, получившейся из ${n} единиц.`,
       a: String(sum), s: `Итоговая строка: ${s}, сумма цифр: ${sum}.`};
   }},
  {id: 'ed_min', name: 'Редактор (поиск минимального n)', n: 12,
   h: 'Переберите n в цикле от 1 вверх, пока не выполнится условие на итог.',
   g() {
     const targetSum = pick([29, 31, 37, 41, 43]);
     let foundN = -1;
     for (let n = 5; n < 150; n++) {
       let s = '0' + '1'.repeat(n) + '2'.repeat(10);
       while (s.includes('01') || s.includes('02')) {
         if (s.includes('01')) s = s.replace('01', '20');
         if (s.includes('02')) s = s.replace('02', '110');
       }
       const sum = [...s].reduce((a, b) => a + Number(b), 0);
       if (sum >= targetSum) { foundN = n; break; }
     }
     return {q: `Дана программа для Редактора:\nПОКА нашлось(01) ИЛИ нашлось(02)\n  ЕСЛИ нашлось(01) ТО заменить(01, 20)\n  ЕСЛИ нашлось(02) ТО заменить(02, 110)\nКОНЕЦ ПОКА\nНа вход подаётся строка: «0», затем n единиц, затем 10 двоек. При каком наименьшем n сумма цифр полученной строки будет ≥ ${targetSum}?`,
       a: String(foundN), s: `Перебором n в Python находим, что при n = ${foundN} сумма цифр впервые достигает ${targetSum}.`};
   }},
  {id: 'tm_12', name: 'Машина Тьюринга (КЕГЭ-2027)', n: 12,
   h: 'Проследите логику работы по состояниям q0, q1, q2: машина заменяет биты, затем прибавляет единицу.',
   g() {
     const L = r(12, 18), bits = Array.from({length: L}, () => r(0, 1));
     const tape = ['λ', ...bits.map(String), 'λ'];
     let pos = 0, st = 'q0', steps = 0;
     while (steps < 500) {
       steps++;
       const ch = tape[pos] ?? 'λ';
       if (st === 'q0') { pos++; st = 'q1'; }
       else if (st === 'q1') {
         if (ch === '0') { tape[pos] = '1'; pos++; }
         else if (ch === '1') { tape[pos] = '0'; pos++; }
         else { pos--; st = 'q2'; }
       } else {
         if (ch === '1') { tape[pos] = '0'; pos--; }
         else { tape[pos] = '1'; break; }
       }
     }
     const onesAfter = tape.filter(c => c === '1').length;
     const tableProg = tbl(
       ['Символ \\ Сост.', 'q0', 'q1', 'q2'],
       [['λ', 'λ, П, q1', 'λ, Л, q2', '1, С, STOP'], ['0', '—', '1, П, q1', '1, С, STOP'], ['1', '—', '0, П, q1', '0, Л, q2']]
     );
     return {q: `На ленте машины Тьюринга записана последовательность из ${L} цифр: <b>${bits.join('')}</b>, слева и справа — пустые ячейки λ. Головка стоит на ячейке λ сразу слева от числа в состоянии q0. Команды (записать, сдвиг П/Л/С, новое состояние) заданы таблицей:${tableProg}Сколько <b>единиц</b> окажется на ленте после остановки машины?`,
       a: String(onesAfter), s: `q1 инвертирует все биты (${bits.map(b => 1 - b).join('')}), а q2 прибавляет 1 справа. Итоговое число единиц: ${onesAfter}.`};
   }},

  // Задание 13
  {id: 'ip_net', name: 'Байт адреса сети', n: 13,
   h: 'Выполните поразрядное И между байтами IP и маски.',
   g() {
     const m = pick([192, 224, 240, 248]), ip3 = r(140, 230), net3 = ip3 & m;
     return {q: `Узел имеет IP-адрес 192.168.${ip3}.68 и маску 255.255.${m}.0. Определите значение третьего слева байта адреса сети.`,
       a: String(net3), s: `${ip3} & ${m} = ${net3}.`};
   }},
  {id: 'ip_mask', name: 'Поиск байта маски для двух узлов', n: 13,
   h: 'Переведите третьи байты обоих IP в двоичный вид и найдите длину общего префикса.',
   g() {
     const netBase = r(10, 14) * 16, ip1 = netBase + r(1, 7), ip2 = netBase + r(8, 14);
     let mask = 255;
     for (let k = 8; k >= 0; k--) {
       const cand = (255 << (8 - k)) & 255;
       if ((ip1 & cand) === (ip2 & cand)) { mask = cand; break; }
     }
     return {q: `Два узла с IP-адресами 172.16.${ip1}.12 и 172.16.${ip2}.54 находятся в одной сети. Какое наибольшее возможное значение может принимать третий слева байт маски этой сети?`,
       a: String(mask), s: `В двоичном виде ${b8(ip1)} и ${b8(ip2)} совпадают до первой различающейся позиции. Наибольший 3-й байт маски: ${mask}.`};
   }},
  {id: 'ip_cnt', name: 'Подсчёт IP-адресов с условием', n: 13,
   h: 'Посчитайте число единиц в префиксе сети и примените сочетания C(n, k) для оставшихся бит.',
   g() {
     const m4 = pick([240, 248, 224]), hostBits = 8 - b8(m4).split('1').length + 1;
     const ip3 = r(128, 220), ip4 = r(10, 240), netBase4 = ip4 & m4, isEven = Math.random() < 0.5;
     let cnt = 0; const size = 2 ** hostBits;
     for (let h = 0; h < size; h++) {
       const ones = (b8(192) + b8(168) + b8(ip3) + b8(netBase4 + h)).split('1').length - 1;
       if (isEven ? ones % 2 === 0 : ones % 3 === 0) cnt++;
     }
     return {q: `В терминологии сетей TCP/IP маска 255.255.255.${m4} задаёт сеть для узла 192.168.${ip3}.${ip4}. Сколько в этой сети IP-адресов, для которых количество единиц в двоичной записи IP-адреса <b>${isEven ? 'чётно' : 'кратно 3'}</b>?`,
       a: String(cnt), s: `В этой сети ${size} адресов (последние ${hostBits} бит свободны). Модуль ipaddress в Python: сумма единиц ${isEven ? 'чётна' : 'кратна 3'} у ${cnt} адресов.`};
   }},

  // Задание 14
  {id: 'cc_pow', name: 'Выражение со степенями', n: 14,
   h: 'Вычислите выражение на Python и подсчитайте цифры через % base.',
   g() {
     const p = pick([3, 4, 5, 7]), a = r(11, 19), b = r(8, 14), c = r(2, 5);
     const val = (BigInt(p) ** BigInt(2 * a)) + (BigInt(p) ** BigInt(b)) - BigInt(c);
     const s = val.toString(p), count = [...s].filter(ch => ch === String(p - 1)).length;
     return {q: `Значение выражения ${p * p}^${a} + ${p}^${b} − ${c} записали в системе с основанием ${p}. Сколько цифр «${p - 1}» содержится в этой записи?`,
       a: String(count), s: `Переводим число в систему ${p}. Цифра ${p - 1} встречается ${count} раз.`};
   }},
  {id: 'cc_eq', name: 'Уравнение с неизвестной цифрой', n: 14,
   h: 'Переберите цифру x в цикле и проверьте остаток от деления на делитель.',
   g() {
     const b = pick([12, 14, 15, 16]), xVal = r(1, b - 1), d = pick([11, 13, 17, 19]);
     const n1 = 2 * b * b + 3, n2 = 5 * b * b + 7;
     const c = (d - ((n1 + n2 + xVal * 2 * b) % d)) % d;
     let minX = -1, ans = 0;
     for (let x = 0; x < b; x++) {
       const val = n1 + n2 + x * 2 * b + c;
       if (val % d === 0) { minX = x; ans = val / d; break; }
     }
     return {q: `В выражении 2x3_${b} + 5x7_${b} + ${c} переменная x — цифра ${b}-ричной системы. Найдите наименьшее x, при котором сумма кратна ${d}, и укажите в ответе частное от деления суммы на ${d}.`,
       a: String(ans), s: `Подходящее наименьшее x = ${minX}. Частное от деления на ${d} равно ${ans}.`};
   }},
  {id: 'cc_findx', name: 'Поиск x по числу нулей', n: 14,
   h: 'Напишите цикл for x in range(1, 2000) и переводите выражение в нужную систему.',
   g() {
     const p = pick([4, 5, 6, 7]), a = r(10, 14), b = r(6, 8), targetX = r(30, 180);
     const calcZ = x => {
       const val = (BigInt(p) ** BigInt(a)) + (BigInt(p) ** BigInt(b)) - BigInt(x);
       return [...val.toString(p)].filter(c => c === '0').length;
     };
     const K = calcZ(targetX);
     let minX = 1; while (calcZ(minX) !== K) minX++;
     return {q: `Значение выражения ${p}^${a} + ${p}^${b} − x (где x — натуральное число) записали в системе с основанием ${p}. При каком наименьшем x в этой записи содержится ровно ${K} нулей?`,
       a: String(minX), s: `Перебором натуральных x от 1 вверх первое совпадение с ${K} нулями даёт x = ${minX}.`};
   }},

  // Задание 15
  {id: 'lg_bit', name: 'Поразрядная конъюнкция', n: 15,
   h: 'Используйте all() в Python для перебора A и x.',
   g() {
     let p, q; do { p = r(10, 45); q = r(10, 45); } while (!(p & (63 ^ q)));
     const A = p & (63 ^ q);
     return {q: `Для какого наименьшего натурального A формула ((x & ${p} ≠ 0) → ((x & ${q} == 0) → (x & A ≠ 0))) тождественно истинна при любом натуральном x?`,
       a: String(A), s: `Наименьшее натуральное A = ${A}.`};
   }},
  {id: 'lg_seg', name: 'Числовые отрезки', n: 15,
   h: 'Отрезок A должен полностью покрывать пересечение P и Q.',
   g() {
     const p1 = r(10, 25), p2 = p1 + r(15, 25), q1 = r(20, 35), q2 = q1 + r(15, 25);
     const len = Math.max(0, Math.min(p2, q2) - Math.max(p1, q1));
     return {q: `На прямой даны отрезки P = [${p1}, ${p2}] и Q = [${q1}, ${q2}]. Укажите наименьшую возможную длину отрезка A, чтобы формула (x ∈ P) → (((x ∈ Q) ∧ ¬(x ∈ A)) → ¬(x ∈ P)) была истинна при любом x.`,
       a: String(len), s: `Пересечение P и Q: [${Math.max(p1, q1)}, ${Math.min(p2, q2)}]. Минимальная длина A равна ${len}.`};
   }},
  {id: 'lg_div', name: 'Делимость чисел', n: 15,
   h: 'Выразите условие для x, кратных сразу обоим числам (через НОК).',
   g() {
     const b = pick([12, 15, 18, 20]), c = pick([16, 21, 24, 28]), ans = lcm(b, c);
     return {q: `Обозначим за ДЕЛ(n, m) утверждение «n делится на m без остатка». Для какого наибольшего натурального A формула\n¬ДЕЛ(x, A) → (ДЕЛ(x, ${b}) → ¬ДЕЛ(x, ${c}))\nтождественно истинна при любом натуральном x?`,
       a: String(ans), s: `Чтобы формула выполнялась, A должно делить НОК(${b}, ${c}) = ${ans}. Наибольшее такое A: ${ans}.`};
   }},
  {id: 'lg_plane', name: 'Неравенства на плоскости', n: 15,
   h: 'Найдите максимальное значение выражения при нарушении остальных скобок (x <= K, y <= M).',
   g() {
     const k = r(12, 26), m = r(10, 22), coeff = pick([2, 3]), ans = k + coeff * m + 1;
     return {q: `Для какого наименьшего целого неотрицательного числа A выражение\n(x + ${coeff}·y < A) ∨ (x > ${k}) ∨ (y > ${m})\nтождественно истинно при любых целых неотрицательных x и y?`,
       a: String(ans), s: `При x = ${k} и y = ${m} вторые две скобки ложны, значит A > ${k} + ${coeff}·${m} = ${k + coeff * m}. Наименьшее целое A = ${ans}.`};
   }},

  // Задание 16
  {id: 'rec_branch', name: 'Рекурсия с ветвлением', n: 16,
   h: 'Запишите функцию F(n) в Python с @lru_cache(None).',
   g() {
     const k = r(2, 3), d = r(2, 4), n = r(8, 12), f = [0, 1];
     for (let i = 2; i <= n; i++) f[i] = i % 2 === 0 ? k * f[i - 1] + i : f[i - 1] + d * i;
     return {q: `Функция F(n) задана соотношениями:\nF(1) = 1;\nF(n) = ${k}·F(n−1) + n, если n чётно;\nF(n) = F(n−1) + ${d}·n, если n > 1 и нечётно.\nЧему равно F(${n})?`,
       a: String(f[n]), s: `Пошагово вычисляя до n = ${n}, получаем F(${n}) = ${f[n]}.`};
   }},
  {id: 'rec_big', name: 'Большие значения F(n)', n: 16,
   h: 'Замените рекурсию циклом for на Python.',
   g() {
     const n1 = 2025, n2 = 2022, step = pick([1, 2, 3]), a = r(2, 5);
     const f = new Array(n1 + 1).fill(0n);
     f[1] = 1n; f[2] = 2n; f[3] = 3n;
     for (let i = 4; i <= n1; i++) f[i] = BigInt(a) * BigInt(i) + f[i - step];
     const ans = f[n1] - f[n2];
     return {q: `Алгоритм вычисления функции F(n):\nF(n) = n при n ≤ 3;\nF(n) = ${a}·n + F(n − ${step}) при n > 3.\nЧему равно значение выражения F(${n1}) − F(${n2})?`,
       a: ans.toString(), s: `Заменяем рекурсию циклом for от 4 до ${n1}. Разность F(${n1}) − F(${n2}) = ${ans}.`};
   }},
  {id: 'rec_fg', name: 'Взаимная рекурсия F(n) и G(n)', n: 16,
   h: 'Опишите обе функции F(n) и G(n) на Python.',
   g() {
     const n = r(6, 9), c1 = r(2, 3), F = [0, 1], G = [0, 1];
     for (let i = 2; i <= n; i++) { F[i] = F[i - 1] + c1 * G[i - 1]; G[i] = G[i - 1] + F[i - 1] + i; }
     return {q: `Функции F(n) и G(n) заданы так:\nF(1) = 1, G(1) = 1;\nF(n) = F(n−1) + ${c1}·G(n−1) при n > 1;\nG(n) = G(n−1) + F(n−1) + n при n > 1.\nЧему равно F(${n}) + G(${n})?`,
       a: String(F[n] + G[n]), s: `F(${n}) = ${F[n]}, G(${n}) = ${G[n]}. Сумма: ${F[n] + G[n]}.`};
   }},

  // Задание 17
  {id: 'f17_pair', name: 'Пары: делимость и сумма (17.txt)', n: 17, f: 1,
   h: 'Прочитайте файл в список и проверьте соседние пары.',
   g() {
     const n = r(220, 350), k = pick([3, 5, 7]), M = r(900, 1300), d = Array.from({length: n}, () => r(20, 1000));
     let c = 0, mx = -1;
     for (let i = 0; i < n - 1; i++) {
       if ((d[i] % k === 0 || d[i + 1] % k === 0) && (d[i] + d[i + 1] <= M)) { c++; mx = Math.max(mx, d[i] + d[i + 1]); }
     }
     return {file: {name: '17.txt', text: d.join('\n')},
       q: `В файле 17.txt записаны ${n} чисел. Рассматриваются пары соседних элементов, где хотя бы одно число делится на ${k}, а их сумма ≤ ${M}. Запишите через пробел <b>количество таких пар</b> и <b>максимальную из их сумм</b>.`,
       a: `${c} ${mx}`, s: `Найдено пар: ${c}, макс. сумма: ${mx}. Ответ: ${c} ${mx}.`};
   }},
  {id: 'f17_max', name: 'Пары с макс. элементом (17.txt)', n: 17, f: 1,
   h: 'Сначала найдите максимум среди элементов, кратных k, затем перебирайте пары.',
   g() {
     const n = r(250, 350), k = pick([11, 13, 17, 19]), d = Array.from({length: n}, () => r(100, 9999));
     const maxK = Math.max(...d.filter(x => x % k === 0));
     let c = 0, mn = 1e9;
     for (let i = 0; i < n - 1; i++) {
       if (d[i] > maxK || d[i + 1] > maxK) { c++; mn = Math.min(mn, d[i] + d[i + 1]); }
     }
     return {file: {name: '17.txt', text: d.join('\n')},
       q: `В файле 17.txt записаны ${n} натуральных чисел. Найдите пары соседних элементов, в которых хотя бы один элемент больше максимального элемента последовательности, кратного ${k}. Укажите через пробел <b>количество пар</b> и <b>минимальную из их сумм</b>.`,
       a: `${c} ${mn}`, s: `Максимум, кратный ${k}, равен ${maxK}. Количество пар: ${c}, мин. сумма: ${mn}.`};
   }},
  {id: 'f17_tri', name: 'Тройки соседних чисел (17.txt)', n: 17, f: 1,
   h: 'Проверяйте срез из трех соседних элементов [a[i], a[i+1], a[i+2]].',
   g() {
     const n = r(240, 340), d = Array.from({length: n}, () => r(50, 2000)), lim = r(2200, 3200);
     let c = 0, mx = -1;
     for (let i = 0; i < n - 2; i++) {
       const tr = [d[i], d[i + 1], d[i + 2]], threeDig = tr.filter(x => x >= 100 && x <= 999).length, sum = tr[0] + tr[1] + tr[2];
       if (threeDig === 2 && sum <= lim) { c++; mx = Math.max(mx, sum); }
     }
     return {file: {name: '17.txt', text: d.join('\n')},
       q: `В файле 17.txt даны ${n} чисел. Рассматриваются тройки идущих подряд элементов, в которых ровно два числа трёхзначные, а сумма всех трёх чисел не больше ${lim}. Запишите через пробел <b>количество троек</b> и <b>максимальную сумму</b>.`,
       a: `${c} ${mx}`, s: `Перебором троек в Python получаем: ${c} ${mx}.`};
   }},

  // Задание 18
  {id: 'rob_rd', name: 'Вправо и вниз (динамические стены)', n: 18, f: 1, h: 'Откройте 18.xls и постройте ДП-таблицы для максимума и минимума, не проходя через красные границы.', g: () => makeRobTask('rd')},
  {id: 'rob_lu', name: 'Влево и вверх (обратный обход)', n: 18, f: 1, h: 'Начинайте формулы в правом нижнем углу 18.xls и тяните влево и вверх.', g: () => makeRobTask('lu')},
  {id: 'rob_dead', name: 'Сбор суммы по всем тупикам', n: 18, f: 1, h: 'После заполнения таблицы отметьте клетки, справа и снизу от которых либо стена, либо край поля.', g: () => makeRobTask('dead')},

  // Задания 19–21
  {id: 'g19_one', name: 'Одна куча (увеличение)', n: 19, h: 'Промоделируйте ходы в Python.', g: () => makeGamesTask(19, 'one')},
  {id: 'g19_two', name: 'Две кучи (увеличение)', n: 19, h: 'Проверяйте 4 возможных хода в двух кучах.', g: () => makeGamesTask(19, 'two')},
  {id: 'g19_sub', name: 'Одна куча (уменьшение)', n: 19, h: 'Условие победы здесь s <= M, а ходы уменьшают камни.', g: () => makeGamesTask(19, 'sub')},

  {id: 'g20_one', name: 'Одна куча (увеличение)', n: 20, h: 'Петя должен выиграть 2-м ходом (не 1-м).', g: () => makeGamesTask(20, 'one')},
  {id: 'g20_two', name: 'Две кучи (увеличение)', n: 20, h: 'Ищите первые два подходящих S через цикл.', g: () => makeGamesTask(20, 'two')},
  {id: 'g20_sub', name: 'Одна куча (уменьшение)', n: 20, h: 'Используйте функцию f(s, m) с шагами s - a и s // 2.', g: () => makeGamesTask(20, 'sub')},

  {id: 'g21_one', name: 'Одна куча (увеличение)', n: 21, h: 'Ваня выигрывает 1-м или 2-м ходом (но не только 1-м).', g: () => makeGamesTask(21, 'one')},
  {id: 'g21_two', name: 'Две кучи (увеличение)', n: 21, h: 'Проверьте all() для ходов Пети на глубине 2 и 4.', g: () => makeGamesTask(21, 'two')},
  {id: 'g21_sub', name: 'Одна куча (уменьшение)', n: 21, h: 'Рекурсивный перебор в Python от S = M + 1 вверх.', g: () => makeGamesTask(21, 'sub')},

  // Задание 22
  {id: 'proc_total', name: 'Время завершения всех процессов', n: 22,
   h: 'Время окончания = длительность + max времени окончания зависимостей.',
   g() {
     const P = [];
     for (let i = 0; i < 8; i++) P.push({d: r(2, 9), dep: i ? [...new Set(Array.from({length: r(0, 2)}, () => r(1, i)))].sort((a, b) => a - b) : []});
     const e = []; P.forEach((p, i) => e[i] = p.d + Math.max(0, ...p.dep.map(k => e[k - 1])));
     const ans = Math.max(...e);
     return {q: 'В таблице даны длительности процессов (в мс) и их зависимости. Найдите минимальное время завершения всей совокупности процессов.' + tbl(['ID', 'Длительность', 'Зависит от'], P.map((p, i) => [i + 1, p.d, p.dep.join(', ') || '–'])),
       a: String(ans), s: `Самая длинная цепочка зависимостей завершается на ${ans} мс.`};
   }},
  {id: 'proc_par', name: 'Параллельное выполнение ≥ 3 процессов', n: 22,
   h: 'Постройте временную диаграмму по миллисекундам и посчитайте время, когда активны сразу 3 или больше процессов.',
   g() {
     let P, sT, eT, ans;
     for (let attempt = 0; attempt < 50; attempt++) {
       P = [];
       for (let i = 0; i < 8; i++) P.push({d: r(3, 8), dep: i >= 3 ? [...new Set(Array.from({length: r(0, 2)}, () => r(1, i)))].sort((a, b) => a - b) : []});
       sT = []; eT = [];
       P.forEach((p, i) => { sT[i] = Math.max(0, ...p.dep.map(k => eT[k - 1])); eT[i] = sT[i] + p.d; });
       const mx = Math.max(...eT); let cnt = 0;
       for (let t = 0; t < mx; t++) if (P.filter((_, i) => sT[i] <= t && t < eT[i]).length >= 3) cnt++;
       if (cnt > 0) { ans = cnt; break; }
     }
     return {q: 'В таблице указаны процессы (в мс) и их зависимости. Считайте, что каждый процесс стартует сразу после завершения процессов, от которых зависит (независимые начинают в 0 мс). Сколько миллисекунд одновременно выполнялось <b>не менее 3 процессов</b>?' + tbl(['ID', 'Длительность', 'Зависит от'], P.map((p, i) => [i + 1, p.d, p.dep.join(', ') || '–'])),
       a: String(ans), s: `Отмечая интервалы работы каждого процесса [старт; финиш), находим сумму мс с ≥ 3 процессами: ${ans}.`};
   }},

  // Задание 23 (утверждённая модель КЕГЭ-2027)
  {id: 'prg_inc', name: 'Прямые команды (+1, +2, *2)', n: 23,
   h: 'Перемножьте количество программ от старта до обязательной точки и от неё до конца, не заходя в запрещённую.',
   g() {
     const st = r(2, 5), must = r(9, 14), end = r(22, 32), mul = pick([2, 3]);
     let ban; do { ban = r(st + 2, end - 2); } while (ban === must);
     const dp = (a, b) => a > b || a === ban ? 0 : (a === b ? 1 : dp(a + 1, b) + dp(a + 2, b) + dp(a * mul, b));
     const ans = dp(st, must) * dp(must, end);
     return {q: `У исполнителя три команды: 1) Прибавить 1; 2) Прибавить 2; 3) Умножить на ${mul}. Сколько существует программ, которые преобразуют число ${st} в число ${end}, при этом траектория вычислений <b>содержит число ${must}</b> и <b>не содержит число ${ban}</b>?`,
       a: String(ans), s: `f(${st}, ${must}) · f(${must}, ${end}) = ${dp(st, must)} · ${dp(must, end)} = ${ans}.`};
   }},
  {id: 'prg_dec', name: 'Обратные команды (-1, -2, //2)', n: 23,
   h: 'Идите рекурсией от большего числа к меньшему, проверяя условие выхода.',
   g() {
     const end = r(2, 4), must = r(7, 11), st = r(24, 34);
     let ban; do { ban = r(end + 2, st - 2); } while (ban === must);
     const dp = (a, b) => a < b || a === ban ? 0 : (a === b ? 1 : dp(a - 1, b) + dp(a - 2, b) + dp(Math.floor(a / 2), b));
     const ans = dp(st, must) * dp(must, end);
     return {q: `Исполнитель выполняет команды: 1) Вычесть 1; 2) Вычесть 2; 3) Найти целую часть от деления на 2. Сколько существует программ, переводящих ${st} в ${end}, если траектория <b>содержит ${must}</b> и <b>не содержит ${ban}</b>?`,
       a: String(ans), s: `f(${st}, ${must}) · f(${must}, ${end}) = ${dp(st, must)} · ${dp(must, end)} = ${ans}.`};
   }},
  {id: 'prg_two', name: 'Две обязательные вершины', n: 23,
   h: 'Разбейте маршрут на три участка: start -> m1 -> m2 -> end.',
   g() {
     const st = r(1, 3), m1 = r(6, 9), m2 = r(14, 18), end = r(24, 34);
     const dp = (a, b) => a > b ? 0 : (a === b ? 1 : dp(a + 1, b) + dp(a + 3, b) + dp(a * 2, b));
     const ans = dp(st, m1) * dp(m1, m2) * dp(m2, end);
     return {q: `Команды исполнителя: +1, +3, ×2. Сколько программ преобразуют ${st} в ${end}, если траектория вычислений <b>содержит числа ${m1} и ${m2}</b>?`,
       a: String(ans), s: `f(${st}, ${m1}) · f(${m1}, ${m2}) · f(${m2}, ${end}) = ${dp(st, m1)} · ${dp(m1, m2)} · ${dp(m2, end)} = ${ans}.`};
   }},

  // Задание 24
  {id: 's24_forb', name: 'Без запрещённой пары (24.txt)', n: 24, f: 1,
   h: 'Замените запрещённую пару на разделение и найдите максимальную длину фрагмента.',
   g() {
     const L = r(2200, 3800), chars = ['A', 'B', 'C', 'D'], pair = pick(['AB', 'BC', 'CD', 'CA']);
     const s = Array.from({length: L}, () => pick(chars)).join('');
     let best = 1, curLen = 1;
     for (let i = 1; i < L; i++) {
       if (s[i - 1] + s[i] === pair) { best = Math.max(best, curLen); curLen = 1; }
       else curLen++;
     }
     best = Math.max(best, curLen);
     return {file: {name: '24.txt', text: s},
       q: `Текстовый файл 24.txt содержит строку из символов A, B, C, D (длина ${L}). Найдите максимальную длину подстроки, не содержащей сочетания букв «${pair}».`,
       a: String(best), s: `Проходом по строке с учётом разрыва на границе «${pair}» получаем ${best}.`};
   }},
  {id: 's24_exact', name: 'Ровно K вхождений символа (24.txt)', n: 24, f: 1,
   h: 'Используйте метод двух указателей или сплит по целевому символу.',
   g() {
     const L = r(2000, 3500), target = pick(['T', 'X', 'Z']), K = r(15, 35);
     const pool = ['A', 'B', 'C', 'D', 'E', target];
     const s = Array.from({length: L}, () => Math.random() < 0.14 ? target : pick(pool.slice(0, 5))).join('');
     const parts = s.split(target);
     let best = 0;
     if (parts.length - 1 >= K) {
       for (let i = 0; i + K < parts.length; i++) {
         let len = K;
         for (let j = i; j <= i + K; j++) len += parts[j].length;
         best = Math.max(best, len);
       }
     }
     return {file: {name: '24.txt', text: s},
       q: `В файле 24.txt записана строка длиной ${L}. Определите максимальную длину подстроки, в которой буква «${target}» встречается <b>ровно ${K} раз</b>.`,
       a: String(best), s: `После s.split('${target}') берём окно из ${K + 1} соседних кусков + ${K}. Максимум: ${best}.`};
   }},
  {id: 's24_expr', name: 'Длина корректного выражения (24.txt)', n: 24, f: 1,
   h: 'Два знака + или * не могут стоять подряд, и выражение начинается и заканчивается цифрой.',
   g() {
     const L = r(2500, 3800), alph = ['1','2','3','4','5'];
     const s = Array.from({length: L}, () => Math.random() < 0.72 ? pick(alph) : pick(['+','*'])).join('');
     let best = 0, cur = 0;
     for (let i = 0; i < L; i++) {
       const isOp = s[i] === '+' || s[i] === '*';
       if (!isOp) { cur++; best = Math.max(best, cur); }
       else if (cur > 0 && s[i - 1] !== '+' && s[i - 1] !== '*') cur++;
       else cur = 0;
     }
     return {file: {name: '24.txt', text: s},
       q: `В файле 24.txt записана строка из цифр 1–5 и знаков «+» и «*» (длина ${L}). Найдите максимальную длину корректного арифметического выражения (без двух знаков подряд, начинающегося и заканчивающегося цифрой).`,
       a: String(best), s: `Линейным проходом по строке в Python максимальная длина выражения равна ${best}.`};
   }},

  // Задание 25
  {id: 'mask25', name: 'Маска числа (динамическая)', n: 25,
   h: 'Используйте fnmatch в Python с шагом делителя.',
   g() {
     const configs = [
       {mask: '12?4*5', re: /^12\d4.*5$/, div: pick([1917, 2024, 3123]), lim: 1500000},
       {mask: '2?45*1', re: /^2\d45.*1$/, div: pick([137, 211, 419]), lim: 1200000},
       {mask: '3*1?7', re: /^3.*1\d7$/, div: pick([143, 307, 521]), lim: 1200000},
       {mask: '4?8*2', re: /^4\d8.*2$/, div: pick([198, 314, 712]), lim: 1200000}
     ];
     const cfg = pick(configs), matches = [];
     for (let n = cfg.div; n <= cfg.lim; n += cfg.div) {
       if (cfg.re.test(String(n))) matches.push(Math.floor(n / cfg.div));
       if (matches.length === 4) break;
     }
     const ans = matches.join(' ');
     return {q: `Найдите первые четыре натуральных числа (до ${cfg.lim}), соответствующие маске <b>${cfg.mask}</b> и делящиеся на <b>${cfg.div}</b> без остатка. Запишите через пробел <b>результаты деления этих чисел на ${cfg.div}</b> в порядке возрастания.`,
       a: ans, s: `В Python (fnmatch с шагом ${cfg.div}) первые результаты деления: ${ans}.`};
   }},
  {id: 'div25_two', name: 'Два нетривиальных делителя', n: 25,
   h: 'Перебирайте делители до квадратного корня из n.',
   g() {
     const start = r(1500, 4500), res = [];
     for (let n = start + 1; res.length < 4; n++) {
       const divs = [];
       for (let d = 2; d * d <= n; d++) {
         if (n % d === 0) { divs.push(d); if (d !== n / d) divs.push(n / d); if (divs.length > 2) break; }
       }
       if (divs.length === 2) res.push(n);
     }
     const ans = res.join(' ');
     return {q: `Найдите первые 4 натуральных числа, больших ${start}, у которых ровно 2 нетривиальных делителя (кроме 1 и самого числа). Запишите найденные числа в порядке возрастания через пробел.`,
       a: ans, s: `Перебором делителей до √n находим первые 4 числа: ${ans}.`};
   }},
  {id: 'div25_sum', name: 'Сумма мин. и макс. делителей', n: 25,
   h: 'Находите наименьший делитель d > 1, тогда M = d + n // d.',
   g() {
     const start = r(400000, 700000), endDigit = pick([4, 6, 8]), res = [];
     for (let n = start + 1; res.length < 4; n++) {
       let minD = 0;
       for (let d = 2; d * d <= n; d++) if (n % d === 0) { minD = d; break; }
       if (minD > 0) {
         const M = minD + n / minD;
         if (M % 10 === endDigit) res.push(n);
       }
     }
     const ans = res.join(' ');
     return {q: `Пусть M — сумма минимального и максимального нетривиальных делителей числа (или 0, если их нет). Найдите первые 4 числа > ${start}, у которых M ≠ 0 и оканчивается на цифру ${endDigit}. Запишите эти числа через пробел.`,
       a: ans, s: `Ищем первый делитель d ≤ √n и проверяем (d + n//d) % 10 == ${endDigit}. Ответ: ${ans}.`};
   }},

  // Задание 26
  {id: 'dsk_greedy', name: 'Диск и пользователи (26.txt)', n: 26, f: 1,
   h: 'Отсортируйте размеры по возрастанию, наберите максимум, затем замените последний файл.',
   g() {
     const n = r(200, 320), S = r(7, 13) * 1000, d = Array.from({length: n}, () => r(20, 350));
     const sorted = [...d].sort((a, b) => a - b);
     let sum = 0, count = 0;
     while (count < n && sum + sorted[count] <= S) { sum += sorted[count]; count++; }
     const rem = S - (sum - sorted[count - 1]);
     let maxLast = sorted[count - 1];
     for (let i = count - 1; i < n; i++) if (sorted[i] <= rem) maxLast = sorted[i];
     return {file: {name: '26.txt', text: `${S} ${n}\n` + d.join('\n')},
       q: `В первой строке файла 26.txt даны объём диска S (${S} Мб) и число пользователей N (${n}), далее — размеры их файлов. Укажите через пробел <b>наибольшее число пользователей</b> и <b>максимальный размер файла</b>, который ещё можно сохранить при этом.`,
       a: `${count} ${maxLast}`, s: `Жадный алгоритм: ${count} файлов. Максимальный заменяющий файл: ${maxLast}.`};
   }},
  {id: 'dsk_conf', name: 'Заявки на мероприятия (26.txt)', n: 26, f: 1,
   h: 'Сортируйте заявки по времени окончания (второе число) по возрастанию.',
   g() {
     const n = r(120, 200), ev = Array.from({length: n}, () => { const s = r(10, 1200); return [s, s + r(15, 140)]; });
     const sorted = [...ev].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
     const picked = []; let lastEnd = 0;
     for (const x of sorted) if (x[0] >= lastEnd) { picked.push(x); lastEnd = x[1]; }
     const prevEnd = picked.length >= 2 ? picked[picked.length - 2][1] : 0;
     let maxEnd = lastEnd;
     for (const x of sorted) if (x[0] >= prevEnd) maxEnd = Math.max(maxEnd, x[1]);
     return {file: {name: '26.txt', text: `${n}\n` + ev.map(x => `${x[0]} ${x[1]}`).join('\n')},
       q: `В файле 26.txt даны N (${n}) заявок на проведение мероприятий (время начала и время окончания в минутах). Одно мероприятие начинается не раньше окончания предыдущего. Укажите через пробел <b>максимальное количество мероприятий</b> и <b>самое позднее время окончания последнего</b> из них.`,
       a: `${picked.length} ${maxEnd}`, s: `Сортируем по окончанию: максимум ${picked.length} мероприятий. Перебирая замену последнего, max конец = ${maxEnd}.`};
   }},
  {id: 'dsk_cells', name: 'Камера хранения (26.txt)', n: 26, f: 1,
   h: 'Сортируйте пассажиров по времени сдачи багажа и храните массив времени освобождения K ячеек.',
   g() {
     const K = r(18, 30), n = r(140, 220), pax = Array.from({length: n}, () => { const s = r(1, 1300); return [s, s + r(30, 220)]; });
     const sorted = [...pax].sort((a, b) => a[0] - b[0]), cells = Array(K).fill(0);
     let served = 0, lastCell = 0;
     for (const [st, en] of sorted) {
       for (let j = 0; j < K; j++) if (cells[j] < st) { cells[j] = en; served++; lastCell = j + 1; break; }
     }
     return {file: {name: '26.txt', text: `${K}\n${n}\n` + pax.map(x => `${x[0]} ${x[1]}`).join('\n')},
       q: `В файле 26.txt: строка 1 — число ячеек камеры хранения K (${K}), строка 2 — число пассажиров N (${n}), далее время сдачи и время получения багажа (багаж кладут в свободную ячейку с наименьшим номером; ячейка освобождается через 1 мин после выдачи). Запишите через пробел <b>количество обслуженных пассажиров</b> и <b>номер ячейки для последнего обслуженного</b>.`,
       a: `${served} ${lastCell}`, s: `Моделируем занятость ячеек по отсортированному времени прихода: обслужено ${served}, последняя ячейка ${lastCell}.`};
   }},

  // Задание 27 (утверждённый формат КЕГЭ-2027: 1 файл 27.txt и 2 числа в строку)
  {id: 's27_2cl', name: '2 кластера (поиск центров)', n: 27, f: 1,
   h: 'Центр кластера — точка ИЗ кластера с минимальной суммой расстояний до остальных точек того же кластера.',
   g() {
     for (let attempt = 0; attempt < 40; attempt++) {
       const n1 = r(35, 50), n2 = r(35, 50), c1x = r(2, 6), c1y = r(3, 7), c2x = r(18, 24), c2y = r(16, 22);
       const cl1 = Array.from({length: n1}, () => [Number((c1x + (Math.random() - 0.5) * 3.5).toFixed(3)), Number((c1y + (Math.random() - 0.5) * 3.5).toFixed(3))]);
       const cl2 = Array.from({length: n2}, () => [Number((c2x + (Math.random() - 0.5) * 3.5).toFixed(3)), Number((c2y + (Math.random() - 0.5) * 3.5).toFixed(3))]);
       const p1 = findUniqueCenter(cl1), p2 = findUniqueCenter(cl2);
       if (!p1 || !p2) continue;
       const q1 = Math.floor(((p1[0] + p2[0]) / 2) * 10000), q2 = Math.floor(((p1[1] + p2[1]) / 2) * 10000);
       const pts = shuf([...cl1, ...cl2]).map(p => `${p[0]} ${p[1]}`);
       return {file: {name: '27.txt', text: pts.join('\n')},
         q: `В файле 27.txt даны координаты точек (X, Y), образующих ровно 2 чётко разделённых кластера. Центром кластера называется точка этого кластера, сумма расстояний от которой до остальных его точек минимальна. Запишите через пробел <b>целую часть среднего значения X центров × 10 000</b> и <b>целую часть среднего значения Y центров × 10 000</b>.`,
         a: `${q1} ${q2}`, s: `Центры кластеров: (${p1[0]}, ${p1[1]}) и (${p2[0]}, ${p2[1]}). Ответ: ${q1} ${q2}.`};
     }
   }},
  {id: 's27_3cl', name: '3 кластера и выбросы (аномалии)', n: 27, f: 1,
   h: 'Сначала отбросьте изолированные точки-выбросы (у которых нет соседей в радиусе 2), затем найдите центры 3 кластеров.',
   g() {
     for (let attempt = 0; attempt < 40; attempt++) {
       const centers = [[3, 3], [18, 4], [10, 19]];
       const clusters = centers.map(([cx, cy]) =>
         Array.from({length: r(28, 38)}, () => [Number((cx + (Math.random() - 0.5) * 2.8).toFixed(3)), Number((cy + (Math.random() - 0.5) * 2.8).toFixed(3))])
       );
       const found = clusters.map(cl => findUniqueCenter(cl));
       if (found.some(x => !x)) continue;
       const outliers = [[11, 10], [25, 18], [-4, 15], [26, -2]];
       const q1 = Math.floor(((found[0][0] + found[1][0] + found[2][0]) / 3) * 10000);
       const q2 = Math.floor(((found[0][1] + found[1][1] + found[2][1]) / 3) * 10000);
       const pts = shuf([...clusters.flat(), ...outliers]).map(p => `${p[0]} ${p[1]}`);
       return {file: {name: '27.txt', text: pts.join('\n')},
         q: `В файле 27.txt даны координаты точек (X, Y) трёх кластеров и нескольких аномальных точек-выбросов, находящихся далеко (более чем в 4 единицах) от любого кластера. Отбросьте аномалии и найдите центры 3 кластеров (точки с мин. суммой расстояний). Запишите через пробел <b>целую часть среднего X центров × 10 000</b> и <b>целую часть среднего Y центров × 10 000</b>.`,
         a: `${q1} ${q2}`, s: `Отфильтровав 4 выброса по алгоритму поиска соседей, находим центры 3 кластеров. Ответ: ${q1} ${q2}.`};
     }
   }}
];

const LV = [[0, 'Бит'], [10, 'Байт'], [30, 'Килобайт'], [70, 'Мегабайт'], [120, 'Гигабайт'], [200, 'Терабайт']];

let S;
try { S = JSON.parse(localStorage.getItem('bt1')); } catch (e) { S = null; }
S = S || {st: {}, streak: 0, last: '', sp: 0, best: 0};
const save = () => { try { localStorage.setItem('bt1', JSON.stringify(S)); } catch (e) {} };
const day = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const total = () => Object.values(S.st).reduce((s, x) => s + x.ok, 0);

let mode = 'train', topic = 'all', subtopic = 'all', cur = null, done = false, q = [], qi = 0, score = 0, left = 600, timer = null, miss = [];
let lastLv = '', lastBlobUrl = null;

function toast(m) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

function head() {
  const n = total(); let i = LV.length - 1;
  while (LV[i][0] > n) i--;
  const nx = LV[i + 1];
  if (lastLv && lastLv !== LV[i][1]) toast('Новый уровень: ' + LV[i][1]);
  lastLv = LV[i][1];
  $('#lvn').textContent = 'Уровень: ' + LV[i][1];
  $('#xp').style.width = (nx ? (n - LV[i][0]) / (nx[0] - LV[i][0]) * 100 : 100) + '%';
  $('#lvt').textContent = nx ? `до уровня «${nx[1]}» осталось ${nx[0] - n}` : 'высший уровень';
  $('#stk').textContent = S.streak ? 'дней подряд: ' + S.streak : '';
}

function rec(id, ok) {
  const x = S.st[id] || (S.st[id] = {ok: 0, all: 0});
  x.all++; if (ok) x.ok++;
  const t = day(new Date());
  if (S.last !== t) { S.streak = S.last === day(new Date(Date.now() - 864e5)) ? S.streak + 1 : 1; S.last = t; }
  save(); head();
}

const gen = t => Object.assign({t}, t.g());
const pickTopic = () => {
  if (topic === 'all') return pick(T);
  const list = T.filter(x => String(x.n) === topic);
  if (subtopic !== 'all') {
    const exact = list.find(x => x.id === subtopic);
    if (exact) return exact;
  }
  return pick(list);
};

function renderSubtopics() {
  const box = $('#subtopics');
  if (mode !== 'train' || topic === 'all') { box.hidden = true; return; }
  const list = T.filter(x => String(x.n) === topic);
  if (list.length < 2) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = `<button data-sub="all" class="${subtopic === 'all' ? 'on' : ''}">Все подвиды (${list.length})</button>` +
    list.map(t => `<button data-sub="${t.id}" class="${subtopic === t.id ? 'on' : ''}">${t.name}</button>`).join('');
}

function show(c) {
  cur = c; done = false;
  $('#tag').textContent = `Задание ${c.t.n} в КЕГЭ, ${c.t.name}`;
  $('#q').innerHTML = c.q;
  $('#fl').hidden = !c.file;
  if (lastBlobUrl) { URL.revokeObjectURL(lastBlobUrl); lastBlobUrl = null; }
  if (c.file) {
    const mime = c.file.mime || (c.file.name.endsWith('.csv') ? 'text/csv;charset=utf-8;' : 'text/plain;charset=utf-8;');
    lastBlobUrl = URL.createObjectURL(new Blob([c.file.text], {type: mime}));
    $('#fl').innerHTML = `<a href="${lastBlobUrl}" download="${c.file.name}">Скачать файл ${c.file.name}</a>`;
  }
  const cd = $('#card'); cd.classList.remove('in', 'shake'); void cd.offsetWidth; cd.classList.add('in');
  $('#ans').value = ''; $('#ans').disabled = false; $('#chk').disabled = false;
  ['#hn', '#fb', '#sol'].forEach(s => $(s).hidden = true);
  $('#hint').hidden = mode !== 'train';
  $('#nxt').hidden = mode !== 'train';
  $('#nxt').textContent = 'Другое задание';
  $('#card').hidden = false;
  $('#ans').focus();
}

function check() {
  if (done) return;
  const v = $('#ans').value;
  if (!v.trim()) return;
  done = true;
  const ok = norm(v) === norm(cur.a);
  rec(cur.t.id, ok);
  if (mode === 'sprint') { if (ok) score++; else miss.push(cur.t.name); }
  if (!ok) $('#card').classList.add('shake');
  $('#fb').hidden = false;
  $('#fb').innerHTML = ok ? '<span class="tick">✓</span>Верно' : `<s>${esc(v)}</s> Неверно, должно быть ${esc(cur.a)}`;
  $('#sol').hidden = false;
  $('#sol').innerHTML = '<b>Как решать.</b> ' + cur.s;
  $('#ans').disabled = true; $('#chk').disabled = true;
  $('#nxt').hidden = false;
  $('#nxt').textContent = mode === 'train' ? 'Другое задание' : (qi >= 7 ? 'Показать оценку' : 'Дальше');
}

function next() {
  if (mode === 'train') {
    if (subtopic !== 'all') return show(gen(cur.t));
    const o = T.filter(t => t !== cur.t && (topic === 'all' || t.n === cur.t.n));
    return show(gen(o.length ? pick(o) : cur.t));
  }
  qi++;
  if (qi >= 8) return fin();
  $('#cnt').textContent = `Задание ${qi + 1} из 8`;
  show(q[qi]);
}

function fin() {
  clearInterval(timer);
  $('#card').hidden = true; $('#bar').hidden = true;
  const g = score >= 7 ? 5 : score >= 5 ? 4 : score >= 3 ? 3 : 2;
  S.sp++; S.best = Math.max(S.best, score); save();
  const rep = miss.length ? `Стоит повторить: ${[...new Set(miss)].join(', ')}.` : 'Без ошибок, отлично.';
  $('#res').hidden = false;
  $('#res').innerHTML = `<div class="mark">${g}</div><p>Верно решено ${score} из 8. Времени потрачено ${fmt(600 - left)}.</p><p class="red">${rep}</p><button id="again">Ещё один спринт</button>`;
  $('#again').onclick = () => tab('sprint');
}

function stats() {
  const all = Object.values(S.st).reduce((s, x) => s + x.all, 0);
  const w = T.filter(t => S.st[t.id] && S.st[t.id].all >= 3)
    .sort((a, b) => S.st[a.id].ok / S.st[a.id].all - S.st[b.id].ok / S.st[b.id].all)[0];
  $('#stat').innerHTML = '<article class="sheet"><h2>Моя тетрадь</h2>' +
    `<p>Верно решено ${total()} из ${all}. Спринтов пройдено: ${S.sp}, лучший результат ${S.best} из 8.</p>` +
    (w ? `<p class="red">Хуже всего получается тема «${w.name}». Потренируйте её.</p>` : '') +
    Array.from({length: 27}, (_, i) => i + 1).map(n => {
      const x = T.filter(t => t.n === n).reduce((s, t) => { const y = S.st[t.id] || {ok: 0, all: 0}; return {ok: s.ok + y.ok, all: s.all + y.all}; }, {ok: 0, all: 0}), p = x.all ? Math.round(x.ok / x.all * 100) : 0;
      return `<div class="tp"><span>Задание ${n}</span><span class="bar"><i style="width:${p}%"></i></span><span>${x.all ? p + '% (' + x.ok + ' из ' + x.all + ')' : 'пока пусто'}</span></div>`;
    }).join('') + '<p><button id="rs" class="ghost">Стереть прогресс</button></p></article>';
  $('#rs').onclick = () => {
    if (confirm('Стереть весь прогресс?')) { S = {st: {}, streak: 0, last: '', sp: 0, best: 0}; lastLv = ''; save(); head(); stats(); }
  };
}

function tab(t) {
  clearInterval(timer); mode = t;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  $('#topics').hidden = t !== 'train'; $('#intro').hidden = t !== 'sprint';
  $('#stat').hidden = t !== 'stat';
  ['#bar', '#card', '#res', '#ng', '#subtopics'].forEach(s => $(s).hidden = true);
  if (t === 'train') {
    topic = 'all'; subtopic = 'all';
    document.querySelectorAll('#topics button').forEach(x => x.classList.toggle('on', x.dataset.id === 'all'));
    show(gen(pickTopic()));
  }
  if (t === 'stat') stats();
}

$('#go').onclick = () => {
  q = [...new Set(T.filter(t => !t.f).map(t => t.n))].sort(() => Math.random() - .5).slice(0, 8).map(n => gen(pick(T.filter(t => t.n === n && !t.f))));
  qi = 0; score = 0; miss = []; left = 600;
  $('#intro').hidden = true; $('#bar').hidden = false;
  $('#cnt').textContent = 'Задание 1 из 8'; $('#tm').textContent = fmt(left);
  timer = setInterval(() => { left--; $('#tm').textContent = fmt(left); if (left <= 0) fin(); }, 1000);
  show(q[0]);
};

const FIPI = 'https://ege.fipi.ru/bank/index.php?proj=B9ACA5BBB2E19E434CD6BEC25284C67F';
$('#topics').innerHTML = '<button data-id="all" class="on">Все</button>' + Array.from({length: 27}, (_, i) => i + 1)
  .map(n => `<button data-id="${n}"${T.some(t => t.n === n) ? '' : ' class="fp"'}>${n}</button>`).join('');

$('#topics').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  topic = b.dataset.id; subtopic = 'all';
  document.querySelectorAll('#topics button').forEach(x => x.classList.toggle('on', x === b));
  renderSubtopics();
  const none = topic !== 'all' && !T.some(t => String(t.n) === topic);
  $('#ng').hidden = !none; $('#card').hidden = none;
  if (none) $('#ng').innerHTML = `Для задания ${topic} генератора пока нет. Смотрите <a href="${FIPI}" target="_blank" rel="noopener">открытый банк ФИПИ</a>.`;
  else show(gen(pickTopic()));
};

$('#subtopics').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  subtopic = b.dataset.sub;
  renderSubtopics();
  show(gen(pickTopic()));
};

$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };
$('#chk').onclick = check;
$('#nxt').onclick = next;
$('#hint').onclick = () => { $('#hn').hidden = false; $('#hn').textContent = 'Подсказка: ' + cur.t.h; };
$('#ans').addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && done && e.target.id !== 'ans' && e.target.tagName !== 'BUTTON') next(); });

head();
tab('train');
