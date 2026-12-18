// БитТренер: генератор КЕГЭ-2027 (86 подвидов по всем 27 номерам)
const $ = s => document.querySelector(s);
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[r(0, a.length - 1)];
const shuf = a => [...a].sort(() => Math.random() - 0.5);
const b8 = n => n.toString(2).padStart(8, '0');
const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
const norm = s => String(s).trim().replace(',', '.').replace(/\s+/g, ' ').toLowerCase();
const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const tbl = (h, rs) => '<table class="g"><tr>' + h.map(x => '<th>' + x + '</th>').join('') + '</tr>' +
  rs.map(x => '<tr>' + x.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</table>';
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => (a * b) / gcd(a, b);
const pad2 = n => String(n).padStart(2, '0');
const fmtTime = sec => pad2(Math.floor(sec / 3600)) + ':' + pad2(Math.floor((sec % 3600) / 60)) + ':' + pad2(sec % 60);
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

const GRAPHS = [
  {names:['А','Б','В','Г','Д','Е'], edges:[[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,5],[4,5]], coords:[[40,80],[110,30],[110,130],[195,30],[195,130],[260,80]]},
  {names:['А','Б','В','Г','Д','Е'], edges:[[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,5],[3,5]], coords:[[95,35],[160,85],[95,135],[235,35],[40,85],[235,135]]},
  {names:['А','Б','В','Г','Д','Е','Ж'], edges:[[0,1],[0,2],[0,3],[1,2],[1,4],[2,4],[2,5],[3,6],[4,6],[5,6]], coords:[[45,80],[115,30],[120,130],[115,175],[195,80],[200,145],[265,115]], h:195},
  {names:['А','Б','В','Г','Д','Е','Ж'], edges:[[0,1],[0,2],[0,3],[1,3],[2,3],[2,4],[3,5],[4,5],[4,6],[5,6]], coords:[[45,50],[45,135],[125,30],[125,115],[205,30],[205,115],[270,70]], h:165}
];

function makeGraphTask(mode) {
  const G = pick(GRAPHS), N = G.names.length, w = {};
  G.edges.forEach(([u, v]) => w[u + '-' + v] = w[v + '-' + u] = r(12, 58));
  const pMap = shuf(Array.from({length: N}, (_, i) => i));
  const tData = Array.from({length: N}, (_, i) => ['<b>П' + (i + 1) + '</b>', ...Array.from({length: N}, (_, j) => (i !== j && w[pMap[i] + '-' + pMap[j]]) || '')]);
  const svgH = G.h || 160;
  const lines = G.edges.map(([u, v]) => '<line x1="' + G.coords[u][0] + '" y1="' + G.coords[u][1] + '" x2="' + G.coords[v][0] + '" y2="' + G.coords[v][1] + '" stroke="#1b3a8a" stroke-width="2"/>').join('');
  const nodes = G.coords.map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#fff" stroke="#1b3a8a" stroke-width="2"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-family="Consolas" font-weight="bold" font-size="14" fill="#1b3a8a">' + G.names[i] + '</text>').join('');
  const svg = '<div style="text-align:center;margin:10px 0;"><svg width="310" height="' + svgH + '" viewBox="0 0 310 ' + svgH + '">' + lines + nodes + '</svg></div>';
  const degs = G.names.map((nm, i) => nm + '(' + G.edges.filter(e => e.includes(i)).length + ')').join(', ');
  const hdr = ['', ...Array.from({length: N}, (_, i) => 'П' + (i + 1))];
  const pre = 'На рисунке схема дорог Н-ского района изображена в виде графа, в таблице указаны длины дорог (в км). Нумерация пунктов в таблице не связана с буквами на графе.';
  if (mode === 'edge') {
    const e = pick(G.edges), u = G.names[e[0]], v = G.names[e[1]], ans = w[e[0] + '-' + e[1]];
    return {q: pre + ' Определите длину дороги из пункта <b>' + u + '</b> в пункт <b>' + v + '</b>.' + svg + tbl(hdr, tData), a: String(ans), s: 'Степени вершин: ' + degs + '. Длина ' + u + '-' + v + ': ' + ans + '.'};
  }
  if (mode === 'sum') {
    const e1 = pick(G.edges); let e2; do { e2 = pick(G.edges); } while (e2 === e1);
    const ans = w[e1[0] + '-' + e1[1]] + w[e2[0] + '-' + e2[1]];
    return {q: pre + ' Определите <b>сумму длин дорог</b> из <b>' + G.names[e1[0]] + '</b> в <b>' + G.names[e1[1]] + '</b> и из <b>' + G.names[e2[0]] + '</b> в <b>' + G.names[e2[1]] + '</b>.' + svg + tbl(hdr, tData), a: String(ans), s: 'Степени вершин: ' + degs + '. Сумма: ' + ans + '.'};
  }
  let uI, vI; do { uI = r(0, N - 1); vI = r(0, N - 1); } while (uI === vI || w[uI + '-' + vI]);
  const dist = Array(N).fill(1e9); dist[uI] = 0; const used = Array(N).fill(false);
  for (let it = 0; it < N; it++) {
    let c = -1; for (let i = 0; i < N; i++) if (!used[i] && (c === -1 || dist[i] < dist[c])) c = i;
    if (dist[c] === 1e9) break; used[c] = true;
    for (let j = 0; j < N; j++) if (w[c + '-' + j]) dist[j] = Math.min(dist[j], dist[c] + w[c + '-' + j]);
  }
  return {q: pre + ' Определите <b>длину кратчайшего пути</b> между <b>' + G.names[uI] + '</b> и <b>' + G.names[vI] + '</b>.' + svg + tbl(hdr, tData), a: String(dist[vI]), s: 'Степени вершин: ' + degs + '. Кратчайший путь: ' + dist[vI] + '.'};
}

function makeTTTask(targetF) {
  const O = {'∧': (a, b) => a & b, '∨': (a, b) => a | b, '→': (a, b) => (1 - a) | b, '≡': (a, b) => +(a === b)};
  const ok = Object.keys(O), cv = perms(['x', 'y', 'z', 'w']), all = Array.from({length: 16}, (_, i) => [i >> 3 & 1, i >> 2 & 1, i >> 1 & 1, i & 1]);
  for (let t = 0; t < 25000; t++) {
    const v = pick(cv), o = [pick(ok), pick(ok), pick(ok)], n1 = r(0, 1), n3 = r(0, 1), col = pick(cv);
    const F = e => O[o[1]](O[o[0]](n1 ? 1 - e[v[0]] : e[v[0]], e[v[1]]), O[o[2]](n3 ? 1 - e[v[2]] : e[v[2]], e[v[3]]));
    const val = (row, p) => { const e = {}; p.forEach((c, j) => e[c] = row[j]); return F(e); };
    const ex = '(' + (n1 ? '¬' : '') + v[0] + ' ' + o[0] + ' ' + v[1] + ') ' + o[1] + ' (' + (n3 ? '¬' : '') + v[2] + ' ' + o[2] + ' ' + v[3] + ')';
    if (targetF === null) {
      const rows = shuf(all).slice(0, 4).map(x => x.concat(val(x, col)));
      if (cv.filter(p => rows.every(x => val(x, p) === x[4])).length !== 1) continue;
      return {q: 'Логическая функция F задана выражением ' + ex + '. Определите, какому столбцу соответствует каждая переменная x, y, z, w.' + tbl(['1', '2', '3', '4', 'F'], rows), a: col.join(''), s: 'Единственная перестановка: ' + col.join('') + '.'};
    }
    const pool = all.filter(row => val(row, col) === targetF);
    if (pool.length < 3 || pool.length > 7) continue;
    const masked = shuf(pool).slice(0, 3).map(row => [...row]);
    for (let m = 0; m < 3; m++) masked[r(0, 2)][r(0, 3)] = '';
    const validP = cv.filter(p => (function bt(ri, taken) {
      if (ri === masked.length) return true;
      for (const fr of all) {
        const k = fr.join(''); if (taken.has(k) || val(fr, p) !== targetF) continue;
        if (masked[ri].every((mv, j) => mv === '' || mv === fr[j])) { taken.add(k); if (bt(ri + 1, taken)) return true; taken.delete(k); }
      }
      return false;
    })(0, new Set()));
    if (validP.length !== 1) continue;
    return {q: 'Логическая функция F = ' + ex + '. Дан фрагмент с тремя различными строками при F = ' + targetF + '. Определите порядок столбцов w, x, y, z.' + tbl(['1', '2', '3', '4', 'F'], masked.map(x => x.concat(targetF))), a: col.join(''), s: 'При F = ' + targetF + ' единственная расстановка: ' + col.join('') + '.'};
  }
  return {q: 'Логическая функция F = (x → y) ∧ (z ≡ ¬w). Определите столбцы переменных.' + tbl(['1', '2', '3', '4', 'F'], [[1,0,0,1,1],[0,1,1,0,1],[1,1,0,0,0]]), a: 'xyzw', s: 'Единственная расстановка: xyzw.'};
}

function makeDbTask(mode) {
  const shops = [{id:'M1',dist:'Заречный',addr:'ул. Мира, 14'},{id:'M2',dist:'Центральный',addr:'пр. Ленина, 5'},{id:'M3',dist:'Октябрьский',addr:'ул. Гагарина, 22'},{id:'M4',dist:'Заречный',addr:'ул. Победы, 8'},{id:'M5',dist:'Центральный',addr:'ул. Советская, 31'},{id:'M6',dist:'Октябрьский',addr:'пр. Мира, 47'}];
  const goods = [{id:1,name:'Молоко 3.2%',dept:'Молочные',price:r(60,90)},{id:2,name:'Кефир 2.5%',dept:'Молочные',price:r(55,80)},{id:3,name:'Сыр Российский',dept:'Молочные',price:r(180,260)},{id:4,name:'Чай черный 100г',dept:'Бакалея',price:r(90,150)},{id:5,name:'Сахар-песок 1кг',dept:'Бакалея',price:r(60,85)},{id:6,name:'Масло подсолнечное',dept:'Бакалея',price:r(110,160)},{id:7,name:'Рис круглозерный',dept:'Бакалея',price:r(80,130)}];
  const tDist = pick(['Заречный','Центральный','Октябрьский']), tDept = pick(['Молочные','Бакалея']), tGood = pick(goods), d1 = r(1,8), d2 = d1 + r(8,14), ops = [];
  let rev = 0, sup = 0, diff = 0;
  for (let i = 0; i < 150; i++) {
    const day = r(1,28), sh = pick(shops), gd = pick(goods), op = Math.random() < 0.45 ? 'Поступление' : 'Продажа', cnt = op === 'Поступление' ? r(25,70) : r(10,40);
    ops.push({day, sId: sh.id, gId: gd.id, op, cnt});
    if (sh.dist === tDist && day >= d1 && day <= d2) {
      if (op === 'Продажа' && gd.dept === tDept) rev += cnt * gd.price;
      if (op === 'Поступление' && gd.id === tGood.id) sup += cnt;
      if (gd.dept === tDept) diff += (op === 'Поступление' ? cnt : -cnt);
    }
  }
  if (mode === 'diff' && diff < 0) return makeDbTask('diff');
  const rx = c => '<Row>' + c.map(([t,v]) => '<Cell><Data ss:Type="' + t + '">' + v + '</Data></Cell>').join('') + '</Row>';
  const sh1 = [rx([['String','Дата'],['String','ID магазина'],['String','Артикул'],['String','Операция'],['String','Количество']]), ...ops.map(o => rx([['Number',o.day],['String',o.sId],['Number',o.gId],['String',o.op],['Number',o.cnt]]))].join('\n');
  const sh2 = [rx([['String','Артикул'],['String','Отдел'],['String','Товар'],['String','Цена']]), ...goods.map(g => rx([['Number',g.id],['String',g.dept],['String',g.name],['Number',g.price]]))].join('\n');
  const sh3 = [rx([['String','ID магазина'],['String','Район'],['String','Адрес']]), ...shops.map(s => rx([['String',s.id],['String',s.dist],['String',s.addr]]))].join('\n');
  const xml = '<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n<Worksheet ss:Name="Движение товаров"><Table>\n' + sh1 + '\n</Table></Worksheet>\n<Worksheet ss:Name="Товар"><Table>\n' + sh2 + '\n</Table></Worksheet>\n<Worksheet ss:Name="Магазин"><Table>\n' + sh3 + '\n</Table></Worksheet>\n</Workbook>';
  const file = {name:'3.xls', text:xml, mime:'application/vnd.ms-excel;charset=utf-8;'};
  const info = 'В файле 3.xls три связанные таблицы: «Движение товаров», «Товар» и «Магазин».';
  if (mode === 'rev') return {file, q: info + ' Определите общую выручку (в рублях) от продажи (операция «Продажа») товаров отдела «' + tDept + '» в магазинах района «' + tDist + '» с ' + d1 + ' по ' + d2 + ' число включительно.', a:String(rev), s:'Через =ВПР() подтягиваем Район, Отдел и Цену и фильтруем. Ответ: ' + rev + '.'};
  if (mode === 'sup') return {file, q: info + ' Определите, сколько упаковок товара «' + tGood.name + '» поступило («Поступление») в магазины района «' + tDist + '» с ' + d1 + ' по ' + d2 + ' число включительно.', a:String(sup), s:'Через =ВПР() фильтруем «Поступление», «' + tGood.name + '», район «' + tDist + '» и даты. Ответ: ' + sup + '.'};
  return {file, q: info + ' На сколько упаковок увеличилось количество товаров отдела «' + tDept + '» в районе «' + tDist + '» с ' + d1 + ' по ' + d2 + ' число (Поступление минус Продажа)?', a:String(diff), s:'Вычитаем сумму продаж из суммы поступлений. Разность: ' + diff + '.'};
}

function fanoFree(codes, node = '') {
  if (codes.includes(node)) return [];
  if (codes.some(c => c.startsWith(node) && c.length > node.length)) return [...fanoFree(codes, node + '0'), ...fanoFree(codes, node + '1')];
  return [node];
}
function minLenSumK(codes, k) {
  let l = fanoFree(codes);
  while (l.length < k) { l.sort((a,b) => a.length - b.length); const s = l.shift(); l.push(s + '0', s + '1'); }
  return l.sort((a,b) => a.length - b.length).slice(0, k).reduce((s, x) => s + x.length, 0);
}

function renderTape(tape, startIdx, stName) {
  const cells = tape.map((ch, i) => {
    const st = i === startIdx ? 'background:#fff1a8;border:2px solid #d02438;font-weight:bold;color:#d02438;' : '';
    return '<td style="' + st + 'min-width:26px;height:30px;padding:0 4px;">' + ch + '</td>';
  }).join('');
  const arrows = tape.map((_, i) => '<td style="border:0;background:transparent;font-size:12px;color:#d02438;height:20px;padding:0;">' + (i === startIdx ? '▲ ' + stName : '') + '</td>').join('');
  return '<div style="overflow-x:auto;margin:10px 0;"><table class="g" style="margin:0 auto;font-size:15px;"><tr><td>...</td>' + cells + '<td>...</td></tr><tr><td style="border:0;background:transparent;"></td>' + arrows + '<td style="border:0;background:transparent;"></td></tr></table></div>';
}

function makeRobTask(mode) {
  const sz = 10, m = Array.from({length:sz}, () => Array.from({length:sz}, () => r(10,85))), walls = [], uR = new Set(), uC = new Set();
  for (let k = 0; k < 3; k++) { const c = r(1,7), rs = r(1,6), ln = r(2,3); if (!uC.has(c) && !uC.has(c-1) && !uC.has(c+1)) { uC.add(c); for (let i=rs;i<rs+ln;i++) walls.push({r:i,c,t:'R'}); } }
  for (let k = 0; k < 3; k++) { const rw = r(1,7), cs = r(1,6), ln = r(2,3); if (!uR.has(rw) && !uR.has(rw-1) && !uR.has(rw+1)) { uR.add(rw); for (let j=cs;j<cs+ln;j++) walls.push({r:rw,c:j,t:'B'}); } }
  if (mode === 'dead') walls.push({r:2,c:7,t:'R'},{r:2,c:7,t:'B'},{r:7,c:2,t:'R'},{r:7,c:2,t:'B'});
  const hR = (i,j) => walls.some(w => w.r===i && w.c===j && w.t==='R'), hB = (i,j) => walls.some(w => w.r===i && w.c===j && w.t==='B');
  const dMx = Array.from({length:sz}, () => Array(sz).fill(-1e9)), dMn = Array.from({length:sz}, () => Array(sz).fill(1e9));
  if (mode === 'lu') {
    dMx[9][9] = dMn[9][9] = m[9][9];
    for (let i=9;i>=0;i--) for (let j=9;j>=0;j--) if (i<9||j<9) {
      let b1=-1e9, b2=1e9;
      if (i<9 && !hB(i,j)) { b1=Math.max(b1,dMx[i+1][j]); b2=Math.min(b2,dMn[i+1][j]); }
      if (j<9 && !hR(i,j)) { b1=Math.max(b1,dMx[i][j+1]); b2=Math.min(b2,dMn[i][j+1]); }
      if (b1>-1e8) dMx[i][j]=m[i][j]+b1; if (b2<1e8) dMn[i][j]=m[i][j]+b2;
    }
  } else {
    dMx[0][0] = dMn[0][0] = m[0][0];
    for (let i=0;i<sz;i++) for (let j=0;j<sz;j++) if (i>0||j>0) {
      let b1=-1e9, b2=1e9;
      if (i>0 && !hB(i-1,j)) { b1=Math.max(b1,dMx[i-1][j]); b2=Math.min(b2,dMn[i-1][j]); }
      if (j>0 && !hR(i,j-1)) { b1=Math.max(b1,dMx[i][j-1]); b2=Math.min(b2,dMn[i][j-1]); }
      if (b1>-1e8) dMx[i][j]=m[i][j]+b1; if (b2<1e8) dMn[i][j]=m[i][j]+b2;
    }
  }
  const tHtml = '<div style="overflow-x:auto;"><table class="g" style="margin:14px auto;font-size:13px;">' + m.map((rw,i) => '<tr>'+rw.map((v,j) => '<td style="'+(hR(i,j)?'border-right:4px solid #d02438;':'')+(hB(i,j)?'border-bottom:4px solid #d02438;':'')+'width:28px;height:28px;padding:2px;">'+v+'</td>').join('')+'</tr>').join('') + '</table></div>';
  const xRows = m.map((rw,i) => '<Row>'+rw.map((v,j) => '<Cell ss:StyleID="'+(hR(i,j)&&hB(i,j)?'wRB':(hR(i,j)?'wR':(hB(i,j)?'wB':'Default')))+'"><Data ss:Type="Number">'+v+'</Data></Cell>').join('')+'</Row>').join('\n');
  const bR = '<Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/>', bB = '<Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="3" ss:Color="#D02438"/>', al = '<Alignment ss:Horizontal="Center" ss:Vertical="Center"/>';
  const xml = '<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n<Styles>\n<Style ss:ID="Default" ss:Name="Normal">' + al + '</Style>\n<Style ss:ID="wR">' + al + '<Borders>' + bR + '</Borders></Style>\n<Style ss:ID="wB">' + al + '<Borders>' + bB + '</Borders></Style>\n<Style ss:ID="wRB">' + al + '<Borders>' + bR + bB + '</Borders></Style>\n</Styles>\n<Worksheet ss:Name="Лист1"><Table>\n' + xRows + '\n</Table></Worksheet>\n</Workbook>';
  const file = {name:'18.xls', text:xml, mime:'application/vnd.ms-excel;charset=utf-8;'};
  if (mode === 'lu') return {file, inputs:'pair', q:'Квадрат 10×10 содержит внутренние стены (файл 18.xls). Робот движется командами «влево» или «вверх» из правой нижней клетки в левую верхнюю. Определите макс. и мин. суммы монет.' + tHtml, a: dMx[0][0] + ' ' + dMn[0][0], s:'ДП от правого нижнего угла: ' + dMx[0][0] + ' и ' + dMn[0][0] + '.'};
  if (mode === 'dead') {
    const ds = []; for (let i=0;i<sz;i++) for (let j=0;j<sz;j++) if (!(j<9&&!hR(i,j)) && !(i<9&&!hB(i,j)) && dMx[i][j]>-1e8) ds.push({mx:dMx[i][j],mn:dMn[i][j]});
    const a1 = Math.max(...ds.map(d=>d.mx)), a2 = Math.min(...ds.map(d=>d.mn));
    return {file, inputs:'pair', q:'Квадрат 10×10 со стенами (файл 18.xls). Робот движется из левой верхней клетки «вправо» или «вниз». Конечными считаются все угловые тупики (нет шага ни вправо, ни вниз). Найдите макс. и мин. суммы по всем конечным клеткам.' + tHtml, a: a1 + ' ' + a2, s:'Тупиков: ' + ds.length + '. Макс. ' + a1 + ', мин. ' + a2 + '.'};
  }
  return {file, inputs:'pair', q:'Квадрат 10×10 со стенами (файл 18.xls). Робот движется «вправо» или «вниз» из левой верхней клетки в правую нижнюю. Определите макс. и мин. денежные суммы.' + tHtml, a: dMx[9][9] + ' ' + dMn[9][9], s:'Таблицы ДП с учётом стен: ' + dMx[9][9] + ' и ' + dMn[9][9] + '.'};
}

function makeGamesTask(n, kind) {
  for (let at = 0; at < 200; at++) {
    if (kind === 'sub') {
      const a = pick([1,2,3]), M = r(12,22), mv = s => [s-a, s>1 ? Math.floor(s/2) : -1].filter(x => x >= 0);
      const win = s => s <= M, W = (s,k) => k>0 && mv(s).some(m => win(m) || mv(m).every(x => !win(x) && W(x,k-1))), V = (s,k) => mv(s).every(m => !win(m) && W(m,k));
      const Ss = Array.from({length:70-M}, (_,i) => M+1+i), hd = 'Два игрока (первый ход - Петя) играют в кучу камней. Ходы: убрать <b>' + a + '</b> или уменьшить в <b>2 раза</b> (вниз). Победа при ≤ <b>' + M + '</b> камнях. В начале S > ' + M + '.\n';
      if (n===19) { const x=Ss.filter(s=>!W(s,1)&&V(s,1)); if (!x.length) continue; return {q:hd+'Минимальное S, при котором Ваня выигрывает 1-м ходом при любом ходе Пети.', a:String(Math.min(...x)), s:'Ответ: ' + Math.min(...x) + '.'}; }
      if (n===20) { const x=Ss.filter(s=>W(s,2)&&!W(s,1)); if (x.length<2) continue; return {inputs:'pair', q:hd+'Два наименьших S, при которых Петя выигрывает 2-м ходом (не 1-м).', a: x[0] + ' ' + x[1], s:'Ответ: ' + x[0] + ' и ' + x[1] + '.'}; }
      const x=Ss.filter(s=>V(s,2)&&!V(s,1)); if (!x.length) continue; return {q:hd+'Минимальное S, при котором Ваня выигрывает 1-м или 2-м ходом, но не гарантированно 1-м.', a:String(Math.min(...x)), s:'Ответ: ' + Math.min(...x) + '.'};
    }
    const two = kind === 'two', a = pick([1,2]), N = two ? r(48,68) : r(40,70), h = r(6,12);
    const mv = two ? s => [[s[0]+a,s[1]],[s[0],s[1]+a],[s[0]*2,s[1]],[s[0],s[1]*2]] : s => [[s[0]+a],[s[0]*2]];
    const win = s => s.reduce((x,y) => x+y, 0) >= N, W = (s,k) => k>0 && mv(s).some(m => win(m) || mv(m).every(x => !win(x) && W(x,k-1))), V = (s,k) => mv(s).every(m => !win(m) && W(m,k));
    const st = S => two ? [h,S] : [S], Ss = Array.from({length: two ? N-h-1 : N-1}, (_,i) => i+1);
    const hd = two ? 'Играют в две кучи (первый ход - Петя). Ходы: +<b>' + a + '</b> или ×<b>2</b>. Победа при сумме ≥ <b>' + N + '</b>. В 1-й куче ' + h + ' камней, во 2-й - S.\n' : 'Играют в одну кучу (первый ход - Петя). Ходы: +<b>' + a + '</b> или ×<b>2</b>. Победа при ≥ <b>' + N + '</b>. В куче S (1 ≤ S < ' + N + ').\n';
    if (n===19) { const x=Ss.filter(s=>!W(st(s),1)&&V(st(s),1)); if (!x.length) continue; return {q:hd+'Наибольшее S, при котором Ваня выигрывает 1-м ходом при любой игре Пети.', a:String(Math.max(...x)), s:'Ответ: ' + Math.max(...x) + '.'}; }
    if (n===20) { const x=Ss.filter(s=>W(st(s),2)&&!W(st(s),1)); if (x.length<2) continue; return {inputs:'pair', q:hd+'Два наименьших S, при которых Петя выигрывает 2-м ходом (не 1-м).', a: x[0] + ' ' + x[1], s:'Ответ: ' + x[0] + ' и ' + x[1] + '.'}; }
    const x=Ss.filter(s=>V(st(s),2)&&!V(st(s),1)); if (!x.length) continue; return {q:hd+'Минимальное S, при котором Ваня выигрывает 1-м или 2-м ходом, но не гарантированно 1-м.', a:String(Math.min(...x)), s:'Ответ: ' + Math.min(...x) + '.'};
  }
  return {q:'Игра в одну кучу (+1 или ×2, победа при ≥ 42 камнях). Найдите нужное значение S.', a: n===20 ? '10 20' : '20', inputs: n===20 ? 'pair' : undefined, s:'Резервный вариант.'};
}

function findUniqueCenter(cl) {
  const s = cl.map((p,i) => ({p, s: cl.reduce((acc,q,j) => i===j ? acc : acc + Math.hypot(p[0]-q[0], p[1]-q[1]), 0)})).sort((a,b) => a.s - b.s);
  return (s.length > 1 && s[1].s - s[0].s < 0.005) ? null : s[0].p;
}
function findUniqueEnergyCenter(cl) {
  const s = cl.map((p,i) => ({p, s: cl.reduce((acc,q,j) => i===j ? acc : acc + Math.abs(p.e - q.e), 0)})).sort((a,b) => a.s - b.s);
  return (s.length > 1 && s[1].s - s[0].s < 0.04) ? null : s[0].p;
}

const T = [
  {id:'dist_edge', name:'Длина одной дороги', n:1, h:'Сравните степени вершин на графе и в таблице.', g:()=>makeGraphTask('edge')},
  {id:'dist_sum', name:'Сумма длин двух дорог', n:1, h:'Определите вершины по степеням соседей и сложите длины.', g:()=>makeGraphTask('sum')},
  {id:'dist_path', name:'Кратчайший путь по графу', n:1, h:'Расшифруйте номера пунктов и найдите кратчайший маршрут.', g:()=>makeGraphTask('path')},

  {id:'tt_mix', name:'Полный фрагмент (F=0 и 1)', n:2, h:'Переберите перестановки в Python.', g:()=>makeTTTask(null)},
  {id:'tt_one', name:'Пропуски при F = 1', n:2, h:'Отоберите строки при F = 1.', g:()=>makeTTTask(1)},
  {id:'tt_zero', name:'Пропуски при F = 0', n:2, h:'Отоберите строки при F = 0.', g:()=>makeTTTask(0)},

  {id:'db_rev', name:'Выручка от продаж (3.xls)', n:3, f:1, h:'Через =ВПР() и фильтр «Продажа».', g:()=>makeDbTask('rev')},
  {id:'db_sup', name:'Поступления товара (3.xls)', n:3, f:1, h:'Фильтр по «Поступление», району и товару.', g:()=>makeDbTask('sup')},
  {id:'db_diff', name:'Изменение остатков (3.xls)', n:3, f:1, h:'Сумма поступлений минус сумма продаж.', g:()=>makeDbTask('diff')},

  {id:'fano_sum', name:'Суммарная длина кодов', n:4, h:'Стройте двоичное дерево по условию Фано.', g(){
    const gv = pick([['00','01','10'],['00','10','110'],['000','01','10'],['01','10','111'],['00','100','11']]), ans = minLenSumK(gv, 2);
    return {q:'Для пяти букв А, Б, В, Г, Д используется двоичный код по прямому условию Фано: А - ' + gv[0] + ', Б - ' + gv[1] + ', В - ' + gv[2] + '. Какова наименьшая суммарная длина кодовых слов для букв Г и Д?', a:String(ans), s:'Сумма длин двух свободных узлов: ' + ans + '.'};
  }},
  {id:'fano_one', name:'Поиск кратчайшего кода', n:4, h:'Выберите самый короткий свободный узел дерева.', g(){
    const gv = pick([['00','01','100','11'],['000','001','01','10'],['00','10','110','111'],['010','011','10','11']]);
    const free = fanoFree(gv).sort((a,b) => a.length - b.length || a.localeCompare(b));
    return {q:'Заданы коды: А - ' + gv[0] + ', Б - ' + gv[1] + ', В - ' + gv[2] + ', Г - ' + gv[3] + '. Укажите кратчайший код для Д по условию Фано (при равенстве - с наименьшим значением).', a:free[0], s:'Свободные узлы: ' + free.join(', ') + '. Ответ: ' + free[0] + '.'};
  }},
  {id:'fano_word', name:'Минимальная длина слова', n:4, h:'Частым буквам - самые короткие свободные коды.', g(){
    const w = pick(['КАКАО','БАНАН','МОЛОКО','СОРОКА','ТАТАРА']), fq = {};
    for (const c of w) fq[c] = (fq[c]||0) + 1;
    const ls = Object.keys(fq).sort((a,b) => fq[b] - fq[a]), fixL = ls[ls.length-1], fixC = pick(['00','11','01']);
    let lv = fanoFree([fixC]); while (lv.length < ls.length - 1) { lv.sort((a,b)=>a.length-b.length); const s = lv.shift(); lv.push(s+'0',s+'1'); }
    lv.sort((a,b) => a.length - b.length);
    let bits = fq[fixL]*fixC.length; ls.filter(c => c !== fixL).forEach((c,i) => bits += fq[c]*lv[i].length);
    return {q:'Буквы слова «' + w + '» кодируются по условию Фано. Для буквы ' + fixL + ' задан код ' + fixC + '. Какое наименьшее количество бит нужно для кодирования слова «' + w + '»?', a:String(bits), s:'Минимум: ' + bits + ' бит.'};
  }},

  {id:'alg_bin_par', name:'Двоичный автомат (чётность)', n:5, h:'Переберите N циклом в Python.', g(){
    const X = r(120,320), R = n => { let s = n.toString(2); s += [...s].filter(c=>c==='1').length%2; s += [...s].filter(c=>c==='1').length%2; return parseInt(s,2); };
    let N = 1; while (R(N) <= X) N++;
    return {q:'На вход алгоритма подаётся N. Строится двоичная запись, затем дважды справа дописывается бит чётности (сумма цифр mod 2). Укажите минимальное N, при котором R > ' + X + '.', a:String(N), s:'Минимальное N = ' + N + '.'};
  }},
  {id:'alg_bin_cond', name:'Двоичный автомат (ветвление)', n:5, h:'Проверяйте N % 2 == 0 в Python.', g(){
    const X = r(100,260), R = n => parseInt(n%2===0 ? '1'+n.toString(2)+'0' : '11'+n.toString(2)+'11', 2);
    let b = 1e9; for (let n=1;n<=200;n++) { const v=R(n); if (v>X && v<b) b=v; }
    return {q:'Строится двоичная запись N. Если N чётное, слева дописывается 1 и справа 0; если нечётное - слева 11 и справа 11. Укажите минимальное R > ' + X + '.', a:String(b), s:'Минимальное R > ' + X + ': ' + b + '.'};
  }},
  {id:'alg_tern', name:'Троичный автомат', n:5, h:'Переведите число в троичную систему счисления.', g(){
    const X = r(90,220), R = n => { let s=n.toString(3); s += n%3===0 ? s.slice(-2).padStart(2,s[0]) : ((n%3)*3).toString(3); return parseInt(s,3); };
    let b = 1e9; for (let n=3;n<=120;n++) { const v=R(n); if (v>X && v<b) b=v; }
    return {q:'Строится троичная запись N (N ≥ 3). Если N делится на 3, дописываются две последние троичные цифры; иначе (N % 3)*3 в троичной системе дописывается в конец. Укажите минимальное R > ' + X + '.', a:String(b), s:'Минимальное R > ' + X + ': ' + b + '.'};
  }},

  {id:'trt_rect', name:'Прямоугольник (с границами/без)', n:6, h:'С границами: (a+1)*(b+1). Без границ: (a-1)*(b-1).', g(){
    const a=r(6,12), b=r(7,15), inc=Math.random()<0.5, pts=inc?(a+1)*(b+1):(a-1)*(b-1);
    return {q:'Черепаха (хвост опущен, начало в (0,0), вдоль +Y): Повтори 2 [Вперёд ' + a + ' Направо 90 Вперёд ' + b + ' Направо 90]. Сколько целых точек внутри (границы <b>' + (inc?'учитывать':'не учитывать') + '</b>)?', a:String(pts), s:'Ответ: ' + pts + '.'};
  }},
  {id:'trt_two', name:'Два прямоугольника (объединение/пересечение)', n:6, h:'Нарисуйте оба прямоугольника на сетке.', g(){
    const w1=r(6,10), h1=r(6,10), dx=r(2,4), dy=r(2,4), w2=r(6,10), h2=r(6,10), un=Math.random()<0.5;
    let cnt=0; for (let x=0;x<=Math.max(w1,dx+w2);x++) for (let y=0;y<=Math.max(h1,dy+h2);y++) {
      const i1=x>=0&&x<=w1&&y>=0&&y<=h1, i2=x>=dx&&x<=dx+w2&&y>=dy&&y<=dy+h2; if (un?(i1||i2):(i1&&i2)) cnt++;
    }
    return {q:'Черепаха (хвост опущен, начало в (0,0)):\nПовтори 2 [Вперёд ' + h1 + ' Направо 90 Вперёд ' + w1 + ' Направо 90]\nПоднять хвост; Вперёд ' + dy + ' Направо 90 Вперёд ' + dx + ' Налево 90; Опустить хвост\nПовтори 2 [Вперёд ' + h2 + ' Направо 90 Вперёд ' + w2 + ' Направо 90]\nСколько целых точек в <b>' + (un?'объединении':'пересечении') + '</b> фигур, включая границы?', a:String(cnt), s:'Точек: ' + cnt + '.'};
  }},
  {id:'trt_rhomb', name:'Ромб под углом 60°/120°', n:6, h:'Используйте модуль turtle в Python.', g(){
    const a=r(7,13), rd=Math.PI/3, sx=a*Math.sin(rd), cx=a*Math.cos(rd); let cnt=0;
    for (let x=1;x<Math.ceil(sx);x++) for (let y=1;y<Math.ceil(a+cx);y++) { const yL=x/Math.sqrt(3); if (x>1e-7&&x<sx-1e-7&&y>yL+1e-7&&y<yL+a-1e-7) cnt++; }
    return {q:'Черепаха (хвост опущен, (0,0), вдоль +Y): Повтори 2 [Вперёд ' + a + ' Направо 60 Вперёд ' + a + ' Направо 120]. Сколько целых точек строго <b>внутри</b> области (границы не учитывать)?', a:String(cnt), s:'Целых точек внутри: ' + cnt + '.'};
  }},

  {id:'pic_base', name:'Изображения (базовое)', n:7, h:'I = X · Y · i, 2^i >= C.', g(){
    let w,h,c,k,v; do { w=pick([512,640,1024]); h=pick([256,480,768]); c=pick([16,64,256]); k=Math.log2(c); v=w*h*k/8/1024; } while (v%1||v<1);
    return {q:'Минимальный объём (в Кбайт) для несжатого изображения ' + w + '×' + h + ' пикселей с палитрой из ' + c + ' цветов?', a:String(v), s:'I = (' + w + '·' + h + '·' + k + ')/8/1024 = ' + v + ' Кбайт.'};
  }},
  {id:'snd_base', name:'Аудиозапись (базовое)', n:7, h:'I = f · b · t · k.', g(){
    let f,b,t,ch,v; do { f=pick([16000,24000,32000,48000]); b=pick([16,24]); t=pick([16,24,32,48]); ch=pick([1,2]); v=f*b*t*ch/8/1024; } while (v%1!==0);
    return {q:(ch===1?'Одноканальная (моно)':'Двухканальная (стерео)') + ' звукозапись с частотой ' + (f/1000) + ' кГц и ' + b + '-битным разрешением длится ' + t + ' сек без сжатия. Размер файла в Кбайт?', a:String(v), s:'I = ' + v + ' Кбайт.'};
  }},
  {id:'snd_ratio', name:'Перезапись звука (сравнение)', n:7, h:'Стерео -> моно делит размер на 2.', g(){
    const fR=pick([2,4]), bR=pick([2,3]), oS=2*fR*r(3,12), nS=(oS/2/fR)*bR;
    return {q:'Запись в стерео заняла ' + oS + ' Мбайт. Перезаписали в моно с разрешением в ' + bR + ' раза выше и частотой в ' + fR + ' раза ниже. Новый размер (в Мбайт)?', a:String(nS), s:oS + '/2/' + fR + '·' + bR + ' = ' + nS + ' Мбайт.'};
  }},
  {id:'dpi_scan', name:'Сканирование (DPI)', n:7, h:'Число пикселей меняется в (DPI2/DPI1)^2 раз.', g(){
    const oM=r(12,30)*3, nM=(oM*4)/3;
    return {q:'Документ отсканирован в 300 dpi и 2^24 цветов (' + oM + ' Мбайт). Затем в 600 dpi и 256 цветов. Новый размер (в Мбайт)?', a:String(nM), s:oM + ' · 4 / 3 = ' + nM + ' Мбайт.'};
  }},
  {id:'net_trans', name:'Передача по каналу связи', n:7, h:'Время = Объём (бит) / Скорость (бит/с).', g(){
    const sp=pick([32768,65536,131072]), ts=r(15,45), kb=sp*ts/8/1024;
    return {q:'Файл ' + kb + ' Кбайт передаётся со скоростью ' + sp + ' бит/с. Сколько секунд длилась передача?', a:String(ts), s:'Время: ' + ts + ' сек.'};
  }},

  {id:'prm_pos', name:'Позиция слова в списке', n:8, h:'Переведите буквы в цифры 0..N-1 и прибавьте 1.', g(){
    const al = pick([['А','В','Е','И','К'],['Б','Д','К','О','Т'],['А','О','У','Э'],['К','Л','М','Н','Р']]).sort();
    const ln = al.length===4?5:4, tL = al[r(1,al.length-1)], idx = al.indexOf(tL), pos = idx*(al.length**(ln-1))+1;
    return {q:'Все ' + ln + '-буквенные слова из букв ' + al.join(', ') + ' записаны по алфавиту и пронумерованы с 1. Под каким номером первое слово на букву «' + tL + '»?', a:String(pos), s:'Номер: ' + pos + '.'};
  }},
  {id:'prm_cnt', name:'Комбинаторика с ограничениями', n:8, h:'Выберите позицию обязательной буквы и перемножьте остальные.', g(){
    const ln=r(4,6), nL=r(4,5), ls=['А','К','О','Р','У'].slice(0,nL), tg=ls[nL-1], ans=ln*((nL-1)**(ln-1));
    return {q:'Сколько ' + ln + '-буквенных слов из букв ' + ls.join(', ') + ', в которых буква «' + tg + '» встречается ровно 1 раз?', a:String(ans), s:ln + ' · ' + (nL-1) + '^' + (ln-1) + ' = ' + ans + '.'};
  }},
  {id:'prm_num', name:'Числа в системе счисления', n:8, h:'Переберите числа на Python (itertools.product).', g(){
    const bs=pick([6,7]), ln=4; let cnt=0;
    for (let n=bs**(ln-1); n<bs**ln; n++) {
      const d=[]; let x=n; for(let i=0;i<ln;i++){d.push(x%bs);x=Math.floor(x/bs);}
      if (d.every((v,i)=> i===ln-1 || v%2!==d[i+1]%2)) cnt++;
    }
    return {q:'Сколько ' + ln + '-значных чисел в системе счисления с основанием ' + bs + ', где никакие две чётные и никакие две нечётные цифры не стоят рядом?', a:String(cnt), s:'Ответ: ' + cnt + '.'};
  }},

  {id:'ex9_pair', name:'Повтор дважды + среднее (9.csv)', n:9, f:1, h:'СЧЁТЕСЛИ в таблице или Counter в Python.', g(){
    const rs=[]; let cnt=0;
    for (let i=0;i<320;i++) {
      const rw = Math.random()<0.28 ? shuf([r(15,28)].flatMap(p=>[p,p]).concat(shuf([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,4))) : Array.from({length:6},()=>r(1,25));
      rs.push(rw); const c={}; rw.forEach(v=>c[v]=(c[v]||0)+1);
      const tw=Object.keys(c).filter(k=>c[k]===2).map(Number), on=Object.keys(c).filter(k=>c[k]===1).map(Number);
      if (tw.length===1 && on.length===4 && tw[0]>=on.reduce((s,x)=>s+x,0)/4) cnt++;
    }
    return {file:{name:'9.csv',text:rs.map(x=>x.join(';')).join('\n')}, q:'В файле 9.csv в каждой строке 6 чисел. Сколько строк, где ровно 1 число повторяется дважды, 4 различны, и повторяющееся число ≥ среднего неповторяющихся?', a:String(cnt), s:'Подходит строк: ' + cnt + '.'};
  }},
  {id:'ex9_tri', name:'Повтор трижды (9.csv)', n:9, f:1, h:'Проверьте 3 одинаковых и 3 различных через Counter.', g(){
    const rs=[]; let cnt=0;
    for (let i=0;i<300;i++) {
      const rw = Math.random()<0.25 ? shuf([r(12,24)].flatMap(t=>[t,t,t]).concat(shuf([1,2,3,4,5,6,7,8,9,10]).slice(0,3))) : Array.from({length:6},()=>r(1,24));
      rs.push(rw); const c={}; rw.forEach(v=>c[v]=(c[v]||0)+1);
      const th=Object.keys(c).filter(k=>c[k]===3).map(Number), on=Object.keys(c).filter(k=>c[k]===1).map(Number);
      if (th.length===1 && on.length===3 && th[0]>on.reduce((s,x)=>s+x,0)/3) cnt++;
    }
    return {file:{name:'9.csv',text:rs.map(x=>x.join(';')).join('\n')}, q:'В файле 9.csv сколько строк, где одно число повторяется трижды, три числа различны, и повторяющееся число больше среднего остальных?', a:String(cnt), s:'Ответ: ' + cnt + '.'};
  }},
  {id:'ex9_diff', name:'Все различны + сумма (9.csv)', n:9, f:1, h:'2*(a[0]+a[5]) <= sum(a[1:5]).', g(){
    const rs=[]; let cnt=0;
    for (let i=0;i<320;i++) {
      const rw=Array.from({length:6},()=>r(1,35)); rs.push(rw); const s=[...rw].sort((a,b)=>a-b);
      if (new Set(s).size===6 && 2*(s[0]+s[5])<=s[1]+s[2]+s[3]+s[4]) cnt++;
    }
    return {file:{name:'9.csv',text:rs.map(x=>x.join(';')).join('\n')}, q:'В файле 9.csv сколько строк, где все 6 чисел различны, и удвоенная сумма min и max не больше суммы четырёх остальных?', a:String(cnt), s:'Ответ: ' + cnt + '.'};
  }},

  {id:'wd_whole', name:'Слово целиком (без регистра)', n:10, f:1, h:'«Только слово целиком», регистр выкл.', g(){
    const pk=pick([{w:'ветер',d1:'ветреный',d2:'ветерок',s:'Дует сильный ветер. Ветер гонит листья, а ветреный вечер несет ветерок и свежий Ветер.'},{w:'лес',d1:'лесной',d2:'перелесок',s:'Старый лес шумит. Лес укрывает тропу, а лесной зверь ушел в перелесок через Лес.'},{w:'дом',d1:'домовой',d2:'бездомный',s:'У дороги стоял дом. Дом светился окнами, будто домовой и бездомный кот берегли Дом.'},{w:'свет',d1:'светлый',d2:'рассвет',s:'В окне горел свет. Свет падал на стол, светлый луч встречал рассвет, и вновь сиял Свет.'}]);
    let txt=''; const nS=r(12,26); for(let i=0;i<nS;i++) txt+=(i%2===0?pk.s+' ':'Путник шел по тихой дороге мимо деревьев. На небе собирались редкие облака. ');
    const ans=(txt.match(/[а-яё]+/gi)||[]).filter(w=>w.toLowerCase()===pk.w).length;
    return {file:{name:'10.txt',text:txt}, q:'Сколько раз в тексте файла 10.txt встречается слово «' + pk.w + '» (в любом регистре), не считая однокоренных («' + pk.d1 + '», «' + pk.d2 + '»)?', a:String(ans), s:'Вхождений «' + pk.w + '»: ' + ans + '.'};
  }},
  {id:'wd_case', name:'Слово целиком (с учётом регистра)', n:10, f:1, h:'«Только слово целиком» + «Учитывать регистр».', g(){
    const pk=pick([{w:'город',cap:'Город',d1:'городской',s:'Город просыпался рано. Этот тихий город знал тайны, а городской парк украшал город.'},{w:'море',cap:'Море',d1:'морской',s:'Море спокойно блестело. Ночью море шумело тише, и морской бриз остужал море.'},{w:'снег',cap:'Снег',d1:'снежный',s:'Снег укрыл крыши. Мягкий снег скрипел под ногами, а снежный вихрь кружил снег.'}]);
    let txt=''; for(let i=0;i<r(10,22);i++) txt+=pk.s+' Вдали мерцали огни фонарей. ';
    const ans=(txt.match(/[а-яё]+/gi)||[]).filter(w=>w===pk.w).length;
    return {file:{name:'10.txt',text:txt}, q:'Сколько раз в файле 10.txt встречается слово «' + pk.w + '» только со <b>строчной буквы</b> (форма «' + pk.cap + '» и «' + pk.d1 + '» не считаются)?', a:String(ans), s:'Вхождений: ' + ans + '.'};
  }},
  {id:'wd_part', name:'Сочетание букв внутри других слов', n:10, f:1, h:'Вычтите вхождения отдельного слова из общего числа вхождений сочетания.', g(){
    const pk=pick([{sub:'он',s:'Он открыл телефон и поставил на стол лимон. Потом он положил батон в вагон и услышал звон.'},{sub:'ар',s:'На арене горел фонарь. Старый повар варил отвар, а шар летел в ангар через арку.'},{sub:'ит',s:'Студент спешит на визит, носит гранит и смотрит на магнит, пока кипит чайник.'}]);
    let txt=''; for(let i=0;i<r(10,22);i++) txt+=pk.s+' Вокруг было тихо. ';
    let ans=0; for(const w of (txt.match(/[а-яё]+/gi)||[])) { const l=w.toLowerCase(); if(l!==pk.sub&&l.includes(pk.sub)) ans+=l.split(pk.sub).length-1; }
    return {file:{name:'10.txt',text:txt}, q:'Сколько раз в файле 10.txt сочетание букв «' + pk.sub + '» (в любом регистре) встречается <b>только внутри других слов</b>, не как отдельное слово?', a:String(ans), s:'Вхождений внутри слов: ' + ans + '.'};
  }},

  {id:'pw_mem', name:'Объём памяти для N объектов', n:11, h:'2^i >= N бит на символ, байты на пароль округлить вверх.', g(){
    const al=pick([26,36,52,64]), L=r(11,16), ex=r(15,35), us=r(50,120), i=Math.ceil(Math.log2(al)), bp=Math.ceil(L*i/8), tot=(bp+ex)*us;
    return {q:'Идентификатор из ' + L + ' символов (' + al + '-символьный алфавит) кодируется посимвольно и хранится в целом числе байт. Доп. сведения: ' + ex + ' байт. Сколько байт нужно для ' + us + ' объектов?', a:String(tot), s:'(' + bp + '+' + ex + ')·' + us + ' = ' + tot + ' байт.'};
  }},
  {id:'pw_alpha', name:'Максимальная мощность алфавита', n:11, h:'Переведите свободные байты на один пароль в биты и разделите на длину.', g(){
    const L=r(12,18), ex=r(10,24), us=r(60,120), iT=r(4,6), bp=Math.ceil((L*iT)/8), maxTot=(bp+ex)*us+r(0,us-1);
    const maxB=Math.floor(maxTot/us)-ex, maxBit=Math.floor((maxB*8)/L), ans=2**maxBit;
    return {q:'Идентификатор из ' + L + ' символов + ' + ex + ' байт доп. сведений. На ' + us + ' пользователей ушло не более ' + maxTot + ' байт. Максимальная мощность алфавита?', a:String(ans), s:'2^' + maxBit + ' = ' + ans + '.'};
  }},
  {id:'pw_two', name:'Комбинированный серийный номер', n:11, h:'Сложите биты за буквы и цифры, округлите в байты вверх.', g(){
    const lA=pick([12,18,26]), nL=r(4,6), nD=r(5,8), ob=r(40,90), bL=Math.ceil(Math.log2(lA)), bO=Math.ceil((nL*bL+nD*4)/8), ans=bO*ob;
    return {q:'Номер из ' + nL + ' букв (' + lA + '-символьный алфавит) и ' + nD + ' цифр занимает целое число байт. Сколько байт нужно для ' + ob + ' номеров?', a:String(ans), s:bO + ' · ' + ob + ' = ' + ans + ' байт.'};
  }},

  {id:'ed_sum', name:'Редактор строк (сумма цифр)', n:12, h:'Запустите цикл while на Python.', g(){
    const n=r(45,85); let s='1'.repeat(n);
    while(s.includes('111')||s.includes('222')) s=s.includes('111')?s.replace('111','2'):s.replace('222','1');
    const sum=[...s].reduce((a,c)=>a+Number(c),0);
    return {q:'ПОКА нашлось(111) ИЛИ нашлось(222): ЕСЛИ нашлось(111) ТО заменить(111, 2) ИНАЧЕ заменить(222, 1). Сумма цифр строки из ' + n + ' единиц?', a:String(sum), s:'Итог: ' + s + ', сумма: ' + sum + '.'};
  }},
  {id:'ed_min', name:'Редактор (поиск минимального n)', n:12, h:'Перебирайте n вверх от 5.', g(){
    const tS=pick([29,31,37,41,43]); let fN=-1;
    for(let n=5;n<150;n++){ let s='0'+'1'.repeat(n)+'2'.repeat(10); while(s.includes('01')||s.includes('02')){if(s.includes('01'))s=s.replace('01','20');if(s.includes('02'))s=s.replace('02','110');} if([...s].reduce((a,b)=>a+Number(b),0)>=tS){fN=n;break;} }
    return {q:'ПОКА нашлось(01) ИЛИ нашлось(02): заменить(01, 20); заменить(02, 110). Вход: «0» + n единиц + 10 двоек. При каком наименьшем n сумма цифр результата ≥ ' + tS + '?', a:String(fN), s:'n = ' + fN + '.'};
  }},
  {id:'tm_12', name:'Машина Тьюринга (двоичная лента)', n:12, h:'Смотрите в ячейке символ, записывайте новый, двигайтесь (Л/П/С) и меняйте состояние q.', g(){
    const L=r(10,14), bits=Array.from({length:L},()=>r(0,1)), tp=['λ',...bits.map(String),'λ'];
    const tapeView = renderTape(tp, 0, 'q0');
    let pos=0, st='q0', sp=0;
    while(sp<500){ sp++; const ch=tp[pos]??'λ'; if(st==='q0'){pos++;st='q1';} else if(st==='q1'){if(ch==='0'){tp[pos]='1';pos++;}else if(ch==='1'){tp[pos]='0';pos++;}else{pos--;st='q2';}} else{if(ch==='1'){tp[pos]='0';pos--;}else{tp[pos]='1';break;}} }
    const ones=tp.filter(c=>c==='1').length;
    const tb=tbl(['Символ \\ Сост.','q0','q1','q2'],[['λ (пусто)','λ, П, q1','λ, Л, q2','1, С, STOP'],['0','—','1, П, q1','1, С, STOP'],['1','—','0, П, q1','0, Л, q2']]);
    const qt = 'Исполнитель Машина Тьюринга работает с бесконечной в обе стороны лентой. Пустые ячейки обозначены символом λ.\nВ ячейке таблицы записано правило вида «новый символ, сдвиг, новое состояние» (П — шаг вправо, Л — шаг влево, С — остаться на месте, STOP — остановка).\nВ начале головка стоит над выделенной ячейкой λ слева от числа в состоянии <b>q0</b>:' + tapeView + tb + 'Определите, сколько <b>единиц</b> останется на ленте после остановки машины.';
    return {q:qt, a:String(ones), s:'1. Из стартовой λ в q0 головка делает шаг вправо в q1.\n2. В q1 машина идёт до правого края и инвертирует все биты (0→1, 1→0): получается ' + bits.map(b=>1-b).join('') + '.\n3. На правой λ машина шагает влево в q2 и прибавляет +1 к двоичному числу.\nИтоговая лента: ' + tp.slice(1, -1).join('') + ', единиц на ней: ' + ones + '.'};
  }},
  {id:'tm_tern', name:'Машина Тьюринга (троичная лента)', n:12, h:'В q1 двигайтесь влево от правой λ: 0 меняется на 1, 1 меняется на 2, первая встреченная 2 меняется на 0 и машина останавливается.', g(){
    const L=r(10,14), dg=Array.from({length:L},()=>r(0,2)), tp=['λ',...dg.map(String),'λ'];
    const tapeView = renderTape(tp, tp.length - 1, 'q0');
    let pos=tp.length-1, st='q0', sp=0;
    while(sp<500){ sp++; const ch=tp[pos]??'λ'; if(st==='q0'){pos--;st='q1';} else { if(ch==='0'){tp[pos]='1';pos--;}else if(ch==='1'){tp[pos]='2';pos--;}else if(ch==='2'){tp[pos]='0';break;}else break; } }
    const tg=pick(['1','2']), ans=tp.filter(c=>c===tg).length;
    const tb=tbl(['Символ \\ Сост.','q0','q1'],[['λ (пусто)','λ, Л, q1','λ, С, STOP'],['0','—','1, Л, q1'],['1','—','2, Л, q1'],['2','—','0, С, STOP']]);
    const qt = 'Исполнитель Машина Тьюринга работает с лентой в троичном алфавите {λ, 0, 1, 2}, где λ — пустая ячейка.\nЗапись «символ, сдвиг, состояние» задаёт, что записать в текущую ячейку, куда сдвинуть головку (Л — влево, П — вправо, С — на месте) и в какое состояние перейти (STOP — конец работы).\nВ начале головка стоит над выделенной ячейкой λ <b>справа</b> от числа в состоянии <b>q0</b>:' + tapeView + tb + 'Определите, сколько цифр <b>«' + tg + '»</b> окажется на ленте после остановки машины.';
    return {q:qt, a:String(ans), s:'1. Из правой λ головка шагает влево на последнюю цифру (q1).\n2. Пока видит 0 или 1, заменяет 0→1 и 1→2 и идёт дальше влево.\n3. Как только встречает цифру 2 (или левую λ), меняет 2→0 и останавливается.\nИтоговая лента: ' + tp.slice(1, -1).join('') + ', цифр «' + tg + '»: ' + ans + '.'};
  }},

  {id:'ip_net', name:'Байт адреса сети', n:13, h:'Поразрядное И (&) IP и маски.', g(){ const m=pick([192,224,240,248]), ip3=r(140,230); return {q:'IP: 192.168.' + ip3 + '.68, маска: 255.255.' + m + '.0. Значение 3-го слева байта адреса сети?', a:String(ip3&m), s:ip3 + ' & ' + m + ' = ' + (ip3&m) + '.'}; }},
  {id:'ip_mask', name:'Поиск байта маски для двух узлов', n:13, h:'Найдите общий двоичный префикс третьих байтов.', g(){
    const nb=r(10,14)*16, ip1=nb+r(1,7), ip2=nb+r(8,14); let mk=255;
    for(let k=8;k>=0;k--){ const c=(255<<(8-k))&255; if((ip1&c)===(ip2&c)){mk=c;break;} }
    return {q:'Узлы 172.16.' + ip1 + '.12 и 172.16.' + ip2 + '.54 в одной сети. Наибольшее значение 3-го слева байта маски?', a:String(mk), s:'Наибольший 3-й байт: ' + mk + '.'};
  }},
  {id:'ip_cnt', name:'Подсчёт IP-адресов с условием', n:13, h:'Используйте модуль ipaddress в Python.', g(){
    const m4=pick([240,248,224]), hb=8-b8(m4).split('1').length+1, ip3=r(128,220), ip4=r(10,240), nb4=ip4&m4, ev=Math.random()<0.5;
    let cnt=0; const sz=2**hb; for(let h=0;h<sz;h++){ const o=(b8(192)+b8(168)+b8(ip3)+b8(nb4+h)).split('1').length-1; if(ev?o%2===0:o%3===0)cnt++; }
    return {q:'Сеть узла 192.168.' + ip3 + '.' + ip4 + ' с маской 255.255.255.' + m4 + '. Сколько IP-адресов имеют <b>' + (ev?'чётное':'кратное 3') + '</b> число единиц?', a:String(cnt), s:'Подходит ' + cnt + ' адресов.'};
  }},

  {id:'cc_pow', name:'Выражение со степенями', n:14, h:'Переведите число в систему счисления в Python.', g(){
    const p=pick([3,4,5,7]), a=r(11,19), b=r(8,14), c=r(2,5), v=(BigInt(p)**BigInt(2*a))+(BigInt(p)**BigInt(b))-BigInt(c);
    const cnt=[...v.toString(p)].filter(ch=>ch===String(p-1)).length;
    return {q:'Значение ' + (p*p) + '^' + a + ' + ' + p + '^' + b + ' − ' + c + ' записали в системе с основанием ' + p + '. Сколько цифр «' + (p-1) + '» в этой записи?', a:String(cnt), s:'Ответ: ' + cnt + '.'};
  }},
  {id:'cc_eq', name:'Уравнение с неизвестной цифрой', n:14, h:'Переберите x циклом с int(s, p).', g(){
    const b=pick([12,14,15,16]), xV=r(1,b-1), d=pick([11,13,17,19]), n1=2*b*b+3, n2=5*b*b+7, c=(d-((n1+n2+xV*2*b)%d))%d;
    let mX=-1, ans=0; for(let x=0;x<b;x++){ const v=n1+n2+x*2*b+c; if(v%d===0){mX=x;ans=v/d;break;} }
    return {q:'В выражении 2x3_' + b + ' + 5x7_' + b + ' + ' + c + ' найдите наименьшее x, при котором сумма кратна ' + d + ', и укажите частное от деления на ' + d + '.', a:String(ans), s:'При x = ' + mX + ' частное равно ' + ans + '.'};
  }},
  {id:'cc_findx', name:'Поиск x по числу нулей', n:14, h:'Переберите натуральное x от 1 вверх в Python.', g(){
    const p=pick([4,5,6,7]), a=r(10,14), b=r(6,8), tX=r(30,180);
    const cZ=x=>[...((BigInt(p)**BigInt(a))+(BigInt(p)**BigInt(b))-BigInt(x)).toString(p)].filter(c=>c==='0').length;
    const K=cZ(tX); let mX=1; while(cZ(mX)!==K) mX++;
    return {q:'Выражение ' + p + '^' + a + ' + ' + p + '^' + b + ' − x (x > 0) записали в системе с основанием ' + p + '. При каком наименьшем x в записи ровно ' + K + ' нулей?', a:String(mX), s:'Наименьшее x: ' + mX + '.'};
  }},

  {id:'lg_bit', name:'Поразрядная конъюнкция', n:15, h:'Используйте all() в Python.', g(){
    let p,q; do{p=r(10,45);q=r(10,45);}while(!(p&(63^q))); const A=p&(63^q);
    return {q:'Наименьшее натуральное А, для которого ((x & ' + p + ' ≠ 0) → ((x & ' + q + ' == 0) → (x & А ≠ 0))) истинно при любом натуральном x?', a:String(A), s:'Ответ: ' + A + '.'};
  }},
  {id:'lg_seg', name:'Числовые отрезки', n:15, h:'Отрезок A закрывает пересечение P и Q.', g(){
    const p1=r(10,25), p2=p1+r(15,25), q1=r(20,35), q2=q1+r(15,25), ln=Math.max(0,Math.min(p2,q2)-Math.max(p1,q1));
    return {q:'Даны отрезки P = [' + p1 + ', ' + p2 + '] и Q = [' + q1 + ', ' + q2 + ']. Наименьшая длина A для истинности (x ∈ P) → (((x ∈ Q) ∧ ¬(x ∈ A)) → ¬(x ∈ P))?', a:String(ln), s:'Длина пересечения: ' + ln + '.'};
  }},
  {id:'lg_div', name:'Делимость чисел', n:15, h:'A должно делить НОК обоих чисел.', g(){
    const b=pick([12,15,18,20]), c=pick([16,21,24,28]), ans=lcm(b,c);
    return {q:'Наибольшее натуральное А, при котором ¬ДЕЛ(x, A) → (ДЕЛ(x, ' + b + ') → ¬ДЕЛ(x, ' + c + ')) истинно для любого натурального x?', a:String(ans), s:'НОК(' + b + ', ' + c + ') = ' + ans + '.'};
  }},
  {id:'lg_plane', name:'Неравенства на плоскости', n:15, h:'Найдите max(x + k*y) при x <= K, y <= M.', g(){
    const k=r(12,26), m=r(10,22), cf=pick([2,3]), ans=k+cf*m+1;
    return {q:'Наименьшее целое неотрицательное A, при котором (x + ' + cf + '·y < A) ∨ (x > ' + k + ') ∨ (y > ' + m + ') истинно для любых целых x, y ≥ 0?', a:String(ans), s:'Ответ: ' + ans + '.'};
  }},

  {id:'rec_branch', name:'Рекурсия с ветвлением', n:16, h:'Опишите F(n) в Python.', g(){
    const k=r(2,3), d=r(2,4), n=r(8,12), f=[0,1]; for(let i=2;i<=n;i++) f[i]=i%2===0?k*f[i-1]+i:f[i-1]+d*i;
    return {q:'F(1) = 1; F(n) = ' + k + '·F(n−1) + n (чётное n); F(n) = F(n−1) + ' + d + '·n (нечётное n > 1). Чему равно F(' + n + ')?', a:String(f[n]), s:'F(' + n + ') = ' + f[n] + '.'};
  }},
  {id:'rec_big', name:'Большие значения F(n)', n:16, h:'Вычислите циклом for до 2025.', g(){
    const n1=2025, n2=2022, st=pick([1,2,3]), a=r(2,5), f=new Array(n1+1).fill(0n); f[1]=1n; f[2]=2n; f[3]=3n;
    for(let i=4;i<=n1;i++) f[i]=BigInt(a)*BigInt(i)+f[i-st]; const ans=f[n1]-f[n2];
    return {q:'F(n) = n при n ≤ 3; F(n) = ' + a + '·n + F(n − ' + st + ') при n > 3. Чему равно F(' + n1 + ') − F(' + n2 + ')?', a:ans.toString(), s:'Разность равна ' + ans + '.'};
  }},
  {id:'rec_fg', name:'Взаимная рекурсия F(n) и G(n)', n:16, h:'Опишите обе функции в Python.', g(){
    const n=r(6,9), c1=r(2,3), F=[0,1], G=[0,1]; for(let i=2;i<=n;i++){F[i]=F[i-1]+c1*G[i-1];G[i]=G[i-1]+F[i-1]+i;}
    return {q:'F(1)=G(1)=1; F(n)=F(n−1)+' + c1 + '·G(n−1), G(n)=G(n−1)+F(n−1)+n (n > 1). Чему равно F(' + n + ') + G(' + n + ')?', a:String(F[n]+G[n]), s:'Ответ: ' + (F[n]+G[n]) + '.'};
  }},

  {id:'f17_pair', name:'Пары: делимость и сумма (17.txt)', n:17, f:1, h:'Проверьте соседние пары в списке.', g(){
    const n=r(220,350), k=pick([3,5,7]), M=r(900,1300), d=Array.from({length:n},()=>r(20,1000)); let c=0, mx=-1;
    for(let i=0;i<n-1;i++) if((d[i]%k===0||d[i+1]%k===0)&&(d[i]+d[i+1]<=M)){c++;mx=Math.max(mx,d[i]+d[i+1]);}
    return {inputs:'pair', file:{name:'17.txt',text:d.join('\n')}, q:'В файле 17.txt ' + n + ' положительных чисел. Определите количество пар соседних элементов, где хотя бы одно число делится на ' + k + ', а сумма ≤ ' + M + ', и максимальную из таких сумм.', a:c+' '+mx, s:'Пар: ' + c + ', макс. сумма: ' + mx + '.'};
  }},
  {id:'f17_max', name:'Пары с макс. элементом (17.txt)', n:17, f:1, h:'Найдите max, кратный k, затем переберите пары.', g(){
    const n=r(250,350), k=pick([11,13,17,19]), d=Array.from({length:n},()=>r(100,9999)), mK=Math.max(...d.filter(x=>x%k===0)); let c=0, mn=1e9;
    for(let i=0;i<n-1;i++) if(d[i]>mK||d[i+1]>mK){c++;mn=Math.min(mn,d[i]+d[i+1]);}
    return {inputs:'pair', file:{name:'17.txt',text:d.join('\n')}, q:'В файле 17.txt ' + n + ' чисел. Количество пар соседних элементов, где хотя бы одно > max кратного ' + k + ', и минимальную из их сумм?', a:c+' '+mn, s:'Макс. кратный ' + k + ': ' + mK + '. Ответ: ' + c + ' и ' + mn + '.'};
  }},
  {id:'f17_tri', name:'Тройки соседних чисел (17.txt)', n:17, f:1, h:'Проверяйте тройки на количество трёхзначных и сумму.', g(){
    const n=r(240,340), d=Array.from({length:n},()=>r(-1500,2000)), lm=r(1800,3000); let c=0, mx=-1e9;
    for(let i=0;i<n-2;i++){ const tr=[d[i],d[i+1],d[i+2]], td=tr.filter(x=>Math.abs(x)>=100&&Math.abs(x)<=999).length, sm=tr[0]+tr[1]+tr[2]; if(td===2&&sm<=lm){c++;mx=Math.max(mx,sm);} }
    return {inputs:'pair', file:{name:'17.txt',text:d.join('\n')}, q:'В файле 17.txt ' + n + ' целых чисел (включая отрицательные). Тройки подряд, где ровно два числа трёхзначные по модулю, а сумма ≤ ' + lm + '. Количество и макс. сумма?', a:c+' '+mx, s:'Ответ: ' + c + ' и ' + mx + '.'};
  }},

  {id:'rob_rd', name:'Вправо и вниз (динамические стены)', n:18, f:1, h:'ДП-таблицы в Calc/Excel со стенами.', g:()=>makeRobTask('rd')},
  {id:'rob_lu', name:'Влево и вверх (обратный обход)', n:18, f:1, h:'Тяните формулы из правого нижнего угла к левому верхнему.', g:()=>makeRobTask('lu')},
  {id:'rob_dead', name:'Сбор суммы по всем тупикам', n:18, f:1, h:'Макс. и мин. только среди тупиковых клеток.', g:()=>makeRobTask('dead')},

  {id:'g19_one', name:'Одна куча (увеличение)', n:19, h:'Смоделируйте позиции в Python.', g:()=>makeGamesTask(19,'one')},
  {id:'g19_two', name:'Две кучи (увеличение)', n:19, h:'4 возможных хода для двух куч.', g:()=>makeGamesTask(19,'two')},
  {id:'g19_sub', name:'Одна куча (уменьшение)', n:19, h:'Победа при s <= M.', g:()=>makeGamesTask(19,'sub')},
  {id:'g20_one', name:'Одна куча (увеличение)', n:20, h:'Петя выигрывает 2-м ходом (не 1-м).', g:()=>makeGamesTask(20,'one')},
  {id:'g20_two', name:'Две кучи (увеличение)', n:20, h:'Два наименьших подходящих S.', g:()=>makeGamesTask(20,'two')},
  {id:'g20_sub', name:'Одна куча (уменьшение)', n:20, h:'Функция f(s, m) в Python.', g:()=>makeGamesTask(20,'sub')},
  {id:'g21_one', name:'Одна куча (увеличение)', n:21, h:'Ваня побеждает 1-м или 2-м ходом.', g:()=>makeGamesTask(21,'one')},
  {id:'g21_two', name:'Две кучи (увеличение)', n:21, h:'Проверьте ходы на глубине 2 и 4.', g:()=>makeGamesTask(21,'two')},
  {id:'g21_sub', name:'Одна куча (уменьшение)', n:21, h:'Перебирайте S от M + 1 вверх.', g:()=>makeGamesTask(21,'sub')},

  {id:'proc_total', name:'Время завершения всех процессов', n:22, h:'Окончание = длительность + max окончаний зависимостей.', g(){
    const P=[]; for(let i=0;i<8;i++) P.push({d:r(2,9), dep:i?[...new Set(Array.from({length:r(0,2)},()=>r(1,i)))].sort((a,b)=>a-b):[]});
    const e=[]; P.forEach((p,i)=>e[i]=p.d+Math.max(0,...p.dep.map(k=>e[k-1]))); const ans=Math.max(...e);
    return {q:'Указаны длительности (мс) и зависимости процессов. Минимальное время (мс) завершения всех процессов?'+tbl(['ID','Длительность','Зависит от'],P.map((p,i)=>[i+1,p.d,p.dep.join(', ')||'–'])), a:String(ans), s:'Завершение: ' + ans + ' мс.'};
  }},
  {id:'proc_par', name:'Время параллельной работы ≥ 3 процессов', n:22, h:'Посчитайте мс, где активны ≥ 3 процессов.', g(){
    let P, sT, eT, ans=0;
    for(let at=0;at<50;at++){
      P=[]; for(let i=0;i<8;i++) P.push({d:r(3,8), dep:i>=3?[...new Set(Array.from({length:r(0,2)},()=>r(1,i)))].sort((a,b)=>a-b):[]});
      sT=[]; eT=[]; P.forEach((p,i)=>{sT[i]=Math.max(0,...p.dep.map(k=>eT[k-1]));eT[i]=sT[i]+p.d;});
      const mx=Math.max(...eT); let cnt=0; for(let t=0;t<mx;t++) if(P.filter((_,i)=>sT[i]<=t&&t<eT[i]).length>=3) cnt++;
      if(cnt>0){ans=cnt;break;}
    }
    return {q:'Процесс стартует сразу после завершения зависимостей (независимые в 0 мс). Сколько мс одновременно выполнялось <b>не менее 3 процессов</b>?'+tbl(['ID','Длительность','Зависит от'],P.map((p,i)=>[i+1,p.d,p.dep.join(', ')||'–'])), a:String(ans), s:'Время: ' + ans + ' мс.'};
  }},
  {id:'proc_max_k', name:'Максимум одновременных процессов', n:22, h:'Найдите максимум активных процессов на отрезке [0; maxEnd).', g(){
    const P=[]; for(let i=0;i<9;i++) P.push({d:r(3,8), dep:i>=3?[...new Set(Array.from({length:r(0,2)},()=>r(1,i)))].sort((a,b)=>a-b):[]});
    const sT=[], eT=[]; P.forEach((p,i)=>{sT[i]=Math.max(0,...p.dep.map(k=>eT[k-1]));eT[i]=sT[i]+p.d;});
    const mx=Math.max(...eT); let mK=0; for(let t=0;t<mx;t++) mK=Math.max(mK,P.filter((_,i)=>sT[i]<=t&&t<eT[i]).length);
    return {q:'Каждый процесс начинается сразу после завершения зависимостей. Какое <b>наибольшее количество процессов</b> может выполняться одновременно?'+tbl(['ID','Длительность','Зависит от'],P.map((p,i)=>[i+1,p.d,p.dep.join(', ')||'–'])), a:String(mK), s:'Максимум: ' + mK + ' процессов.'};
  }},

  {id:'prg_inc', name:'Прямые команды (+1, +2, *2)', n:23, h:'f(st, must) * f(must, end), исключив запрещённую точку.', g(){
    const st=r(2,5), ms=r(9,14), en=r(22,32), ml=pick([2,3]); let bn; do{bn=r(st+2,en-2);}while(bn===ms);
    const dp=(a,b)=>a>b||a===bn?0:(a===b?1:dp(a+1,b)+dp(a+2,b)+dp(a*ml,b)), ans=dp(st,ms)*dp(ms,en);
    return {q:'Команды: +1, +2, ×' + ml + '. Сколько программ переводят ' + st + ' в ' + en + ', если траектория <b>содержит ' + ms + '</b> и <b>не содержит ' + bn + '</b>?', a:String(ans), s:'Ответ: ' + ans + '.'};
  }},
  {id:'prg_dec', name:'Обратные команды (-1, -2, //2)', n:23, h:'Рекурсия от большего числа к меньшему.', g(){
    const en=r(2,4), ms=r(7,11), st=r(24,34); let bn; do{bn=r(en+2,st-2);}while(bn===ms);
    const dp=(a,b)=>a<b||a===bn?0:(a===b?1:dp(a-1,b)+dp(a-2,b)+dp(Math.floor(a/2),b)), ans=dp(st,ms)*dp(ms,en);
    return {q:'Команды: −1, −2, //2. Сколько программ переводят ' + st + ' в ' + en + ', если траектория <b>содержит ' + ms + '</b> и <b>не содержит ' + bn + '</b>?', a:String(ans), s:'Ответ: ' + ans + '.'};
  }},
  {id:'prg_two', name:'Две обязательные вершины', n:23, h:'f(st, m1) * f(m1, m2) * f(m2, end).', g(){
    const st=r(1,3), m1=r(6,9), m2=r(14,18), en=r(24,34), dp=(a,b)=>a>b?0:(a===b?1:dp(a+1,b)+dp(a+3,b)+dp(a*2,b)), ans=dp(st,m1)*dp(m1,m2)*dp(m2,en);
    return {q:'Команды: +1, +3, ×2. Сколько программ переводят ' + st + ' в ' + en + ', если траектория <b>содержит ' + m1 + ' и ' + m2 + '</b>?', a:String(ans), s:'Ответ: ' + ans + '.'};
  }},

  {id:'s24_forb', name:'Без запрещённой пары (24.txt)', n:24, f:1, h:'Разбейте строку по запрещённой паре (AB -> A B).', g(){
    const L=r(2200,3800), ch=['A','B','C','D'], pr=pick(['AB','BC','CD','CA']), s=Array.from({length:L},()=>pick(ch)).join('');
    let bst=1, cl=1; for(let i=1;i<L;i++){if(s[i-1]+s[i]===pr){bst=Math.max(bst,cl);cl=1;}else cl++;} bst=Math.max(bst,cl);
    return {file:{name:'24.txt',text:s}, q:'В файле 24.txt (' + L + ' символов A, B, C, D) найдите максимальную длину подстроки без сочетания «' + pr + '».', a:String(bst), s:'Максимум: ' + bst + '.'};
  }},
  {id:'s24_exact', name:'Ровно K вхождений символа (24.txt)', n:24, f:1, h:'split() по целевому символу и окно из K + 1 частей.', g(){
    const L=r(2000,3500), tg=pick(['T','X','Z']), K=r(15,35), s=Array.from({length:L},()=>Math.random()<0.14?tg:pick(['A','B','C','D','E'])).join('');
    const ps=s.split(tg); let bst=0; if(ps.length-1>=K) for(let i=0;i+K<ps.length;i++){let l=K;for(let j=i;j<=i+K;j++)l+=ps[j].length;bst=Math.max(bst,l);}
    return {file:{name:'24.txt',text:s}, q:'В файле 24.txt (' + L + ' символов) найдите максимальную длину подстроки, где буква «' + tg + '» встречается <b>ровно ' + K + ' раз</b>.', a:String(bst), s:'Максимум: ' + bst + '.'};
  }},
  {id:'s24_expr', name:'Длина корректного выражения (24.txt)', n:24, f:1, h:'Не может быть двух знаков подряд; начинается и кончается цифрой.', g(){
    const L=r(2500,3800), s=Array.from({length:L},()=>Math.random()<0.72?pick(['1','2','3','4','5']):pick(['+','*'])).join('');
    let bst=0, cur=0; for(let i=0;i<L;i++){const o=s[i]==='+'||s[i]==='*'; if(!o){cur++;bst=Math.max(bst,cur);}else if(cur>0&&s[i-1]!=='+'&&s[i-1]!=='*')cur++;else cur=0;}
    return {file:{name:'24.txt',text:s}, q:'В файле 24.txt (' + L + ' символов: цифры 1–5 и знаки +, *) найдите максимальную длину корректного арифметического выражения.', a:String(bst), s:'Максимум: ' + bst + '.'};
  }},

  {id:'mask25', name:'Маска числа до 10^10 (№23764)', n:25, h:'fnmatch в Python с шагом делителя до 10**10.', g(){
    const tps=[{a:'3',b:'12',c:'14',d:'5'},{a:'1',b:'24',c:'35',d:'7'},{a:'4',b:'18',c:'23',d:'9'},{a:'2',b:'31',c:'45',d:'3'},{a:'5',b:'16',c:'27',d:'1'}];
    for(let at=0;at<200;at++){
      const tp=pick(tps); let dv; do{dv=r(1500,4900);}while(dv%2===0||dv%5===0);
      const mask=tp.a+'?'+tp.b+'?'+tp.c+'*'+tp.d, ms=[];
      for(let sl=0;sl<=2;sl++){
        const sm=10**sl;
        for(let q1=0;q1<=9;q1++) for(let q2=0;q2<=9;q2++) for(let s=0;s<sm;s++){
          const val=Number(tp.a+q1+tp.b+q2+tp.c+(sl===0?'':String(s).padStart(sl,'0'))+tp.d);
          if(val<=10000000000&&val%dv===0) ms.push(val);
        }
      }
      ms.sort((x,y)=>x-y);
      if(ms.length>=2&&ms.length<=7){
        const ans=ms.flatMap(n=>[n,n/dv]).join(' ');
        const qt='Назовём маской числа последовательность цифр, в которой также могут встречаться следующие символы:\n– символ «?» означает ровно одну произвольную цифру;\n– символ «*» означает любую последовательность цифр произвольной длины; в том числе «*» может задавать и пустую последовательность.\nНапример, маске 123*4?5 соответствуют числа 123405 и 12300405.\nСреди натуральных чисел, не превышающих 10^10, найдите все числа, соответствующие маске <b>'+mask+'</b>, делящиеся на <b>'+dv+'</b> без остатка.\nВ ответе запишите в первом столбце таблицы все найденные числа в порядке возрастания, а во втором столбце — соответствующие им результаты деления этих чисел на '+dv+'.';
        return {inputs:'table2', q:qt, a:ans, s:'from fnmatch import fnmatch\nfor x in range(' + dv + ', 10**10+1, ' + dv + '):\n    if fnmatch(str(x), \'' + mask + '\'): print(x, x//' + dv + ')'};
      }
    }
    return {inputs:'table2', q:'Найдите числа ≤ 10^10 по маске <b>3?12?14*5</b>, кратные <b>1917</b>, и результаты деления на 1917.', a:'351261495 183235 3212614035 1675855 3412114195 1779924 3412914975 1780341 3712114575 1936418 3912914895 2041165', s:'Перебор с шагом 1917 до 10**10.'};
  }},
  {id:'div25_prod2', name:'Произведение двух простых (ЕГЭ-2027)', n:25, h:'Найдите первый делитель p до √n и проверьте, что p и n // p простые и оканчиваются на нужную цифру.', g(){
    const st=r(20000,55000), dE=pick(['3','7','9']), ps=[];
    for(let n=st+1;ps.length<8;n++){
      let mp=0; for(let d=2;d*d<=n;d++) if(n%d===0){mp=d;break;}
      if(mp>0){ const q=n/mp; if(mp!==q&&isPrime(mp)&&isPrime(q)&&String(mp).endsWith(dE)&&String(q).endsWith(dE)) ps.push(n,q); }
    }
    return {inputs:'table2', q:'Найдите среди целых чисел, больших ' + st + ', первые 4 числа, представимые в виде произведения двух различных простых множителей (p · q), каждый из которых оканчивается на цифру ' + dE + '.\nВ первом столбце таблицы запишите найденные числа в порядке возрастания, во втором — наибольший простой множитель.', a:ps.join(' '), s:'Проверяем простоту p и q = n // p и окончание на «' + dE + '».'};
  }},
  {id:'div25_sum', name:'Сумма мин. и макс. делителей M', n:25, h:'M = первый делитель d + n // d.', g(){
    const st=r(400000,700000), ed=pick([4,6,8]), ps=[];
    for(let n=st+1;ps.length<8;n++){ let md=0; for(let d=2;d*d<=n;d++) if(n%d===0){md=d;break;} if(md>0){const M=md+n/md;if(M%10===ed)ps.push(n,M);} }
    return {inputs:'table2', q:'Пусть M — сумма минимального и максимального нетривиальных делителей числа (иначе M = 0). Найдите первые 4 числа > ' + st + ', где M ≠ 0 и оканчивается на ' + ed + '.\nВ первом столбце таблицы запишите числа, во втором — значения M.', a:ps.join(' '), s:'M = d + n // d, проверяем M % 10 == ' + ed + '.'};
  }},
  {id:'div25_two', name:'Ровно два нетривиальных делителя', n:25, h:'Переберите делители от 2 до √n.', g(){
    const st=r(1500,4500), ps=[];
    for(let n=st+1;ps.length<8;n++){ const ds=[]; for(let d=2;d*d<=n;d++) if(n%d===0){ds.push(d);if(d!==n/d)ds.push(n/d);if(ds.length>2)break;} if(ds.length===2)ps.push(n,Math.max(...ds)); }
    return {inputs:'table2', q:'Найдите первые 4 целых числа > ' + st + ', у которых ровно два различных нетривиальных делителя. В первом столбце запишите числа, во втором — наибольший нетривиальный делитель.', a:ps.join(' '), s:'Ищем числа с ровно 2 делителями от 2 до √n.'};
  }},

  {id:'srv_buf', name:'Сервер и резервные копии (№31520)', n:26, f:1, h:'При переполнении буфера сохраняйте старый буфер как копию (время <= 11:59:59), затем кладите S в новый буфер.', g(){
    for(let at=0;at<150;at++){
      const K=r(80,150)*1000, N=r(220,300);
      const t1=Array.from({length:Math.floor(N/2)},()=>r(180,43199)).sort((a,b)=>a-b), t2=Array.from({length:N-Math.floor(N/2)},()=>r(43200,85800)).sort((a,b)=>a-b);
      const ts=[...t1,...t2], cls=Array.from({length:12},(_,i)=>101+i);
      let buf=0; const bks=[], cT={}, ls=[];
      for(let i=0;i<ts.length;i++){
        const c=pick(cls), s=r(15,Math.floor(K/1000*0.45))*1000; ls.push(fmtTime(ts[i])+' '+c+' '+s);
        cT[c]=(cT[c]||0)+s; if(buf+s>K){bks.push({t:ts[i],sz:buf});buf=s;}else buf+=s;
      }
      const sC=Object.entries(cT).sort((a,b)=>b[1]-a[1]); if(sC.length<2||sC[0][1]===sC[1][1]) continue;
      const noon=bks.filter(b=>b.t<=43199).map(b=>b.sz).sort((a,b)=>b-a); if(noon.length<2) continue;
      const topC=sC[0][0], sum2=noon[0]+noon[1];
      const qt='Сервер выполняет запросы на передачу данных, при этом сведения о каждом выполненном запросе (время регистрации, идентификатор клиента, объём переданных данных) сохраняются в журнале работы, а переданные данные — в специальном разделе памяти сервера, имеющем ограниченный объём. Каждый раз, когда остаётся недостаточно свободной памяти, сервер создаёт резервную копию всех накопленных там данных, после чего освобождает раздел и продолжает выполнение запросов. Напишите программу обработки журнала работы сервера и определите идентификатор клиентского устройства, с которого на сервер был передан наибольший общий объём данных, а также сумму объёмов (в Кбайт) двух наибольших резервных копий специального раздела, созданных не позднее 11:59:59.\n<b>Входные данные</b>\nПервая строка входного файла 26.txt содержит два натуральных числа: N (N = '+N+') — количество строк в журнале и K (K = '+K+') — вместимость специального раздела памяти в Кбайт. Каждая из следующих N строк содержит время запроса (ЧЧ:ММ:СС), идентификатор клиента C и объём S (S < K).\n<b>Выходные данные</b>\nВ первом поле запишите идентификатор устройства с наибольшим суммарным объёмом данных, во втором — сумму объёмов (в Кбайт) двух наибольших резервных копий, выполненных не позднее 11:59:59.\n<i>Типовой пример организации данных во входном файле</i>\n8 140000\n01:01:01 101 20000\n03:03:03 202 110000\n05:05:05 101 90000\n07:07:07 303 62000\n10:10:10 101 48000\n15:15:15 202 12000\n21:21:21 303 120000\n23:23:23 404 134000\n<i>Копии до 11:59:59 создаются в 05:05:05 (130 000) и 07:07:07 (90 000). Лидер по объёму: 303. Ответ для примера: 303 220000.</i>\n<b>Типовой пример имеет иллюстративный характер. Используйте данные из файла 26.txt.</b>';
      return {inputs:'pair', file:{name:'26.txt',text:N+' '+K+'\n'+ls.join('\n')}, q:qt, a:topC+' '+sum2, s:'Лидер: ' + topC + ', сумма двух макс. копий до полудня: ' + sum2 + '.'};
    }
    return {inputs:'pair', file:{name:'26.txt',text:'8 140000\n01:01:01 101 20000\n03:03:03 202 110000\n05:05:05 101 90000\n07:07:07 303 62000\n10:10:10 101 48000\n15:15:15 202 12000\n21:21:21 303 120000\n23:23:23 404 134000'}, q:'Сервер и резервные копии (используйте файл 26.txt). Определите ID лидера по объёму и сумму 2 макс. копий до 11:59:59.', a:'303 220000', s:'Ответ: 303 и 220000.'};
  }},
  {id:'dsk_greedy', name:'Диск и пользователи (26.txt)', n:26, f:1, h:'Сортируйте размеры по возрастанию, затем замените последний файл.', g(){
    const n=r(200,320), S=r(7,13)*1000, d=Array.from({length:n},()=>r(20,350)), sr=[...d].sort((a,b)=>a-b);
    let sm=0, cnt=0; while(cnt<n&&sm+sr[cnt]<=S){sm+=sr[cnt];cnt++;} const rm=S-(sm-sr[cnt-1]); let mL=sr[cnt-1];
    for(let i=cnt-1;i<n;i++) if(sr[i]<=rm) mL=sr[i];
    return {inputs:'pair', file:{name:'26.txt',text:S+' '+n+'\n'+d.join('\n')}, q:'В первой строке 26.txt даны место на диске S (' + S + ' Мб) и число пользователей N (' + n + '), далее — размеры их файлов.\nУкажите наибольшее число пользователей, чьи файлы можно сохранить, и максимальный размер файла, который ещё поместится при этом.', a:cnt+' '+mL, s:'Сохранено ' + cnt + ' файлов, макс. последний: ' + mL + ' Мб.'};
  }},
  {id:'dsk_conf', name:'Заявки на мероприятия (26.txt)', n:26, f:1, h:'Сортируйте заявки по времени окончания.', g(){
    const n=r(120,200), ev=Array.from({length:n},()=>{const s=r(10,1200);return[s,s+r(15,140)];}), sr=[...ev].sort((a,b)=>a[1]-b[1]||a[0]-b[0]), pk=[];
    let le=0; for(const x of sr) if(x[0]>=le){pk.push(x);le=x[1];} const pe=pk.length>=2?pk[pk.length-2][1]:0; let me=le;
    for(const x of sr) if(x[0]>=pe) me=Math.max(me,x[1]);
    return {inputs:'pair', file:{name:'26.txt',text:n+'\n'+ev.map(x=>x[0]+' '+x[1]).join('\n')}, q:'В файле 26.txt N (' + n + ') заявок (время начала и конца). Следующее мероприятие начинается не раньше окончания предыдущего. Укажите максимальное число мероприятий и самое позднее окончание последнего.', a:pk.length+' '+me, s:'Макс. ' + pk.length + ' мероприятий, конец: ' + me + '.'};
  }},
  {id:'dsk_cells', name:'Камера хранения (26.txt)', n:26, f:1, h:'Сортируйте по времени сдачи, ищите свободную ячейку 1..K.', g(){
    const K=r(18,30), n=r(140,220), px=Array.from({length:n},()=>{const s=r(1,1300);return[s,s+r(30,220)];}), sr=[...px].sort((a,b)=>a[0]-b[0]), cl=Array(K).fill(0);
    let sv=0, lc=0; for(const [st,en] of sr) for(let j=0;j<K;j++) if(cl[j]<st){cl[j]=en;sv++;lc=j+1;break;}
    return {inputs:'pair', file:{name:'26.txt',text:K+'\n'+n+'\n'+px.map(x=>x[0]+' '+x[1]).join('\n')}, q:'В файле 26.txt: K = ' + K + ' ячеек, N = ' + n + ' пассажиров, далее время сдачи и выдачи (ячейка освобождается через 1 мин после выдачи). Укажите число обслуженных пассажиров и номер последней занятой ячейки.', a:sv+' '+lc, s:'Обслужено ' + sv + ', последняя ячейка: ' + lc + '.'};
  }},

  {id:'s27_kin_4', name:'Кинетическая энергия (№31521)', n:27, f:1, h:'E = 0.5*m*(Vx^2 + Vy^2). Разбейте на 4 кластера по |Ea - Eb| <= 2.0 и найдите центры по сумме разностей энергий.', g(){
    const bands=[[2.0,3.8],[10.0,11.8],[20.0,21.8],[32.0,33.8]], trs=['I','II','III','IV','V','VI','VII'], tTr=pick(['I','II','III','IV']);
    for(let at=0;at<150;at++){
      const cls=[]; let ok=true;
      for(let bi=0;bi<4;bi++){
        const [eMn,eMx]=bands[bi], eMid=(eMn+eMx)/2, cl=[];
        for(let k=0;k<25;k++){
          const lo = k===0 ? eMid-0.03 : (k<=12 ? eMn : eMid+0.14);
          const hi = k===0 ? eMid+0.03 : (k<=12 ? eMid-0.14 : eMx);
          let vx,vy,v2,eG,m,eR,guard=0;
          do {
            guard++;
            vx=Number(((Math.random()-0.5)*7).toFixed(1)); vy=Number(((Math.random()-0.5)*7).toFixed(1)); v2=vx*vx+vy*vy;
            eG=lo+Math.random()*(hi-lo); m=Number(((2*eG)/Math.max(v2,0.5)).toFixed(3)); eR=0.5*m*v2;
          } while((v2<2.5||m<0.1||m>60||eR<lo||eR>hi) && guard<200);
          const x=Number(((Math.random()-0.5)*40).toFixed(2)), y=Number(((Math.random()-0.5)*40).toFixed(2)), tr=k<5?tTr:pick(trs);
          cl.push({x,y,e:eR,tr,line:x+' '+y+' '+vx.toFixed(1)+' '+vy.toFixed(1)+' '+m.toFixed(3)+' '+tr});
        }
        const ctr=findUniqueEnergyCenter(cl); if(!ctr){ok=false;break;} cls.push({cl,ctr});
      }
      if(!ok) continue;
      let q1=0; for(const {cl} of cls){ const sb=cl.filter(p=>p.tr===tTr); for(let i=0;i<sb.length;i++) for(let j=i+1;j<sb.length;j++) q1=Math.max(q1,Math.hypot(sb[i].x-sb[j].x,sb[i].y-sb[j].y)); }
      const q2=Math.max(...cls.map(c=>c.ctr.e)), f1=(q1*10000)%1, f2=(q2*10000)%1;
      if(f1<0.01||f1>0.99||f2<0.01||f2>0.99) continue;
      const a1=Math.floor(q1*10000), a2=Math.floor(q2*10000), allL=shuf(cls.flatMap(c=>c.cl.map(p=>p.line)));
      const qt='Рассматриваются частицы на плоскости, обладающие характеристиками: декартовы координаты, вектор скорости, масса, а также признак, обозначаемый римскими числами от I до VII.\nУчёный решил провести кластеризацию частиц по значениям их кинетической энергии — разбить их множество на K кластеров так, что модуль разности кинетических энергий любых двух частиц кластера не превосходит R.\nЦентром кластера называется его частица, для которой сумма модулей разности кинетических энергий со всеми остальными частицами этого кластера минимальна.\nВ файле 27.txt в каждой строке записаны: x, y, Vx, Vy, масса m и признак (дробная часть через точку). Все частицы подразделяются ровно на 4 кластера (K = 4) с R = 2.0.\nДля каждого кластера найдите центр, затем найдите два числа: Q1 — наибольшее евклидово расстояние между частицами одного кластера с признаком <b>'+tTr+'</b>, и Q2 — максимальное значение кинетической энергии для центра кластера.\nВ ответе запишите целую часть Q1 × 10 000 и целую часть Q2 × 10 000.\n<i>Для справки</i>\nКинетическая энергия: E = 1/2 · m · (Vx² + Vy²).\nЕвклидово расстояние: d(A, B) = √((x2 − x1)² + (y2 − y1)²).\n<i>Типовой пример организации данных во входном файле</i>\n0.67 -2.14 3.0 -4.0 0.2 V\n3.14 7.22 3.2 4.3 0.7 II\n1.33 5.56 0.0 5.22 0.456 IV\n<i>Для первой строки примера энергия равна 2.5.</i>\n<b>Используйте данные из файла 27.txt.</b>';
      return {inputs:'pair', file:{name:'27.txt',text:allL.join('\n')}, q:qt, a:a1+' '+a2, s:'4 кластера по |Ea-Eb| ≤ 2.0. Q1 = '+q1.toFixed(5)+', Q2 = '+q2.toFixed(5)+'. Ответ: '+a1+' и '+a2+'.'};
    }
    return {inputs:'pair', file:{name:'27.txt',text:'0.0 0.0 2.0 0.0 1.0 II\n3.0 4.0 2.0 0.0 1.0 II\n0.0 0.0 4.0 0.0 1.0 II\n0.0 0.0 6.0 0.0 1.0 II\n0.0 0.0 8.0 0.0 1.0 II'}, q:'Упрощённый тест 27.txt.', a:'50000 320000', s:'Тестовый ответ.'};
  }},
  {id:'s27_xy_3cl', name:'Пространственные кластеры и выбросы', n:27, f:1, h:'Отбросьте аномалии (без соседей в радиусе 2), затем найдите центры 3 кластеров.', g(){
    for(let at=0;at<150;at++){
      const ctrs=[[3,3],[18,4],[10,19]], cls=ctrs.map(([cx,cy])=>Array.from({length:r(28,38)},()=>[Number((cx+(Math.random()-0.5)*2.8).toFixed(3)),Number((cy+(Math.random()-0.5)*2.8).toFixed(3))]));
      const fnd=cls.map(cl=>findUniqueCenter(cl)); if(fnd.some(x=>!x)) continue;
      const out=[[11,10],[25,18],[-4,15],[26,-2]], q1=Math.floor(((fnd[0][0]+fnd[1][0]+fnd[2][0])/3)*10000), q2=Math.floor(((fnd[0][1]+fnd[1][1]+fnd[2][1])/3)*10000);
      const pts=shuf([...cls.flat(),...out]).map(p=>p[0]+' '+p[1]);
      return {inputs:'pair', file:{name:'27.txt',text:pts.join('\n')}, q:'В файле 27.txt координаты точек на плоскости (X, Y) трёх плотных кластеров и нескольких изолированных выбросов (> 4 единиц от кластеров). Отбросьте аномалии, найдите центры 3 кластеров (с мин. суммой расстояний) и укажите целую часть среднего X центров × 10 000 и целую часть среднего Y центров × 10 000.\n<i>Для справки:</i> d(A, B) = √((x2 − x1)² + (y2 − y1)²).', a:q1+' '+q2, s:'Отбросив 4 выброса, получаем ответ: ' + q1 + ' и ' + q2 + '.'};
    }
    return {inputs:'pair', file:{name:'27.txt',text:'3.0 3.0\n18.0 4.0\n10.0 19.0'}, q:'3 кластера (тест).', a:'103333 86666', s:'Ответ: 103333 и 86666.'};
  }},
  {id:'s27_xy_2cl', name:'2 кластера на плоскости (X, Y)', n:27, f:1, h:'Разделите точки на 2 кластера и найдите центры.', g(){
    for(let at=0;at<150;at++){
      const c1=Array.from({length:r(35,45)},()=>[Number((4+(Math.random()-0.5)*3.5).toFixed(3)),Number((5+(Math.random()-0.5)*3.5).toFixed(3))]);
      const c2=Array.from({length:r(35,45)},()=>[Number((20+(Math.random()-0.5)*3.5).toFixed(3)),Number((18+(Math.random()-0.5)*3.5).toFixed(3))]);
      const p1=findUniqueCenter(c1), p2=findUniqueCenter(c2); if(!p1||!p2) continue;
      const q1=Math.floor(((p1[0]+p2[0])/2)*10000), q2=Math.floor(((p1[1]+p2[1])/2)*10000), pts=shuf([...c1,...c2]).map(p=>p[0]+' '+p[1]);
      return {inputs:'pair', file:{name:'27.txt',text:pts.join('\n')}, q:'В файле 27.txt координаты точек (X, Y) двух кластеров. Найдите центры обоих кластеров (с мин. суммой евклидовых расстояний) и запишите целую часть среднего X центров × 10 000 и целую часть среднего Y центров × 10 000.', a:q1+' '+q2, s:'Центры: ('+p1[0]+', '+p1[1]+') и ('+p2[0]+', '+p2[1]+'). Ответ: '+q1+' и '+q2+'.'};
    }
    return {inputs:'pair', file:{name:'27.txt',text:'4.0 5.0\n20.0 18.0'}, q:'2 кластера (тест).', a:'120000 115000', s:'Ответ: 120000 и 115000.'};
  }}
];

const LV = [[0,'Бит'],[10,'Байт'],[30,'Килобайт'],[70,'Мегабайт'],[120,'Гигабайт'],[200,'Терабайт']];
let S; try { S = JSON.parse(localStorage.getItem('bt1')); } catch(e) { S = null; }
S = S || {st:{}, streak:0, last:'', sp:0, best:0};
const save = () => { try { localStorage.setItem('bt1', JSON.stringify(S)); } catch(e) {} };
const day = d => d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
const total = () => Object.values(S.st).reduce((s,x) => s + x.ok, 0);

let mode='train', topic='all', subtopic='all', cur=null, done=false, q=[], qi=0, score=0, left=600, timer=null, miss=[];
let lastLv='', lastBlobUrl=null;

function toast(m) { const t=document.createElement('div'); t.className='toast'; t.textContent=m; document.body.append(t); setTimeout(()=>t.remove(),3200); }
function head() {
  const n=total(); let i=LV.length-1; while(LV[i][0]>n) i--;
  const nx=LV[i+1]; if(lastLv && lastLv!==LV[i][1]) toast('Новый уровень: '+LV[i][1]); lastLv=LV[i][1];
  $('#lvn').textContent='Уровень: '+LV[i][1]; $('#xp').style.width=(nx?(n-LV[i][0])/(nx[0]-LV[i][0])*100:100)+'%';
  $('#lvt').textContent=nx?('до уровня «'+nx[1]+'» осталось '+(nx[0]-n)):'высший уровень'; $('#stk').textContent=S.streak?('дней подряд: '+S.streak):'';
}
function rec(id, ok) {
  const x=S.st[id]||(S.st[id]={ok:0,all:0}); x.all++; if(ok) x.ok++;
  const t=day(new Date()); if(S.last!==t){ S.streak=S.last===day(new Date(Date.now()-864e5))?S.streak+1:1; S.last=t; }
  save(); head();
}
const gen = t => Object.assign({t}, t.g());
const pickTopic = () => {
  if(topic==='all') return pick(T);
  const list=T.filter(x=>String(x.n)===topic);
  if(subtopic!=='all'){ const ex=list.find(x=>x.id===subtopic); if(ex) return ex; }
  return pick(list);
};
function renderSubtopics() {
  const box=$('#subtopics'); if(mode!=='train'||topic==='all'){box.hidden=true;return;}
  const list=T.filter(x=>String(x.n)===topic); if(list.length<2){box.hidden=true;return;}
  box.hidden=false;
  box.innerHTML='<button data-sub="all" class="'+(subtopic==='all'?'on':'')+'">Все подвиды ('+list.length+')</button>' +
    list.map(t=>'<button data-sub="'+t.id+'" class="'+(subtopic===t.id?'on':'')+'">'+t.name+'</button>').join('');
}
function renderAnsInputs(kind) {
  const wrap=$('#ans-wrap');
  if(kind==='pair') wrap.innerHTML='<table class="kege"><thead><tr><th></th><th>1</th><th>2</th></tr></thead><tbody><tr><td class="rn">1</td><td><input aria-label="Поле 1"></td><td><input aria-label="Поле 2"></td></tr></tbody></table>';
  else if(kind==='table2') {
    const rs=Array.from({length:10},(_,i)=>'<tr><td class="rn">'+(i+1)+'</td><td><input></td><td><input></td></tr>').join('');
    wrap.innerHTML='<table class="kege"><thead><tr><th></th><th>1</th><th>2</th></tr></thead><tbody>'+rs+'</tbody></table><p class="kege-note">Количество строк в таблице для ответа избыточно.</p>';
  } else wrap.innerHTML='<input id="ans" autocomplete="off" aria-label="Ответ">';
  const ins=[...wrap.querySelectorAll('input')];
  ins.forEach((inp,idx)=>{
    inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ if(idx<ins.length-1&&kind==='pair'&&!ins[idx+1].value.trim()) ins[idx+1].focus(); else check(); } });
    inp.addEventListener('paste', e=>{
      if(!kind) return;
      const ps=(e.clipboardData||window.clipboardData).getData('text').trim().split(/\s+/);
      if(ps.length>1){ e.preventDefault(); ps.forEach((val,k)=>{ if(ins[idx+k]) ins[idx+k].value=val; }); }
    });
  });
  if(ins[0]) ins[0].focus();
}
function getUserAnswer() {
  const w=$('#ans-wrap');
  if(cur.inputs==='pair'){ const v=[...w.querySelectorAll('input')].map(i=>i.value.trim()); return v.some(Boolean)?v.join(' '):''; }
  if(cur.inputs==='table2'){ const v=[]; w.querySelectorAll('tbody tr').forEach(tr=>{ const i=tr.querySelectorAll('input'),a=i[0].value.trim(),b=i[1].value.trim(); if(a||b)v.push(a,b); }); return v.join(' '); }
  return $('#ans') ? $('#ans').value : '';
}
function show(c) {
  cur=c; done=false; $('#tag').textContent='Задание '+c.t.n+' в КЕГЭ, '+c.t.name; $('#q').innerHTML=c.q; $('#fl').hidden=!c.file;
  if(lastBlobUrl){ URL.revokeObjectURL(lastBlobUrl); lastBlobUrl=null; }
  if(c.file){
    const mime=c.file.mime||(c.file.name.endsWith('.csv')?'text/csv;charset=utf-8;':'text/plain;charset=utf-8;');
    lastBlobUrl=URL.createObjectURL(new Blob([c.file.text],{type:mime}));
    $('#fl').innerHTML='<a href="'+lastBlobUrl+'" download="'+c.file.name+'">Скачать файл '+c.file.name+'</a>';
  }
  const cd=$('#card'); cd.classList.remove('in','shake'); void cd.offsetWidth; cd.classList.add('in');
  renderAnsInputs(c.inputs); $('#chk').disabled=false;
  ['#hn','#fb','#sol'].forEach(s=>$(s).hidden=true);
  $('#hint').hidden=mode!=='train'; $('#nxt').hidden=mode!=='train'; $('#nxt').textContent='Другое задание';
  $('#card').hidden=false;
}
function check() {
  if(done) return; const v=getUserAnswer(); if(!v.trim()) return;
  done=true; const ok=norm(v)===norm(cur.a); rec(cur.t.id,ok);
  if(mode==='sprint'){ if(ok)score++; else miss.push(cur.t.name); }
  if(!ok) $('#card').classList.add('shake');
  $('#fb').hidden=false; $('#fb').innerHTML=ok?'<span class="tick">✓</span>Верно':'<s>'+esc(v)+'</s> Неверно, должно быть '+esc(cur.a);
  $('#sol').hidden=false; $('#sol').innerHTML='<b>Как решать.</b> '+cur.s;
  document.querySelectorAll('#ans-wrap input').forEach(i=>i.disabled=true);
  $('#chk').disabled=true; $('#nxt').hidden=false;
  $('#nxt').textContent=mode==='train'?'Другое задание':(qi>=7?'Показать оценку':'Дальше');
}
function next() {
  if(mode==='train'){ if(subtopic!=='all') return show(gen(cur.t)); const o=T.filter(t=>t!==cur.t&&(topic==='all'||t.n===cur.t.n)); return show(gen(o.length?pick(o):cur.t)); }
  qi++; if(qi>=8) return fin(); $('#cnt').textContent='Задание '+(qi+1)+' из 8'; show(q[qi]);
}
function fin() {
  clearInterval(timer); $('#card').hidden=true; $('#bar').hidden=true;
  const g=score>=7?5:score>=5?4:score>=3?3:2; S.sp++; S.best=Math.max(S.best,score); save();
  const rep=miss.length?('Стоит повторить: '+[...new Set(miss)].join(', ')+'.'):'Без ошибок, отлично.';
  $('#res').hidden=false; $('#res').innerHTML='<div class="mark">'+g+'</div><p>Верно решено '+score+' из 8. Времени потрачено '+fmt(600-left)+'.</p><p class="red">'+rep+'</p><button id="again">Ещё один спринт</button>';
  $('#again').onclick=()=>tab('sprint');
}
function stats() {
  const all=Object.values(S.st).reduce((s,x)=>s+x.all,0);
  const w=T.filter(t=>S.st[t.id]&&S.st[t.id].all>=3).sort((a,b)=>S.st[a.id].ok/S.st[a.id].all-S.st[b.id].ok/S.st[b.id].all)[0];
  $('#stat').innerHTML='<article class="sheet"><h2>Моя тетрадь</h2><p>Верно решено '+total()+' из '+all+'. Спринтов пройдено: '+S.sp+', лучший результат '+S.best+' из 8.</p>'+(w?'<p class="red">Хуже всего получается тема «'+w.name+'». Потренируйте её.</p>':'')+Array.from({length:27},(_,i)=>i+1).map(n=>{const x=T.filter(t=>t.n===n).reduce((s,t)=>{const y=S.st[t.id]||{ok:0,all:0};return{ok:s.ok+y.ok,all:s.all+y.all};},{ok:0,all:0}),p=x.all?Math.round(x.ok/x.all*100):0;return'<div class="tp"><span>Задание '+n+'</span><span class="bar"><i style="width:'+p+'%"></i></span><span>'+(x.all?p+'% ('+x.ok+' из '+x.all+')':'пока пусто')+'</span></div>';}).join('')+'<p><button id="rs" class="ghost">Стереть прогресс</button></p></article>';
  $('#rs').onclick=()=>{if(confirm('Стереть весь прогресс?')){S={st:{},streak:0,last:'',sp:0,best:0};lastLv='';save();head();stats();}};
}
function tab(t) {
  clearInterval(timer); mode=t;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  $('#topics').hidden=t!=='train'; $('#intro').hidden=t!=='sprint'; $('#stat').hidden=t!=='stat';
  ['#bar','#card','#res','#ng','#subtopics'].forEach(s=>$(s).hidden=true);
  if(t==='train'){ topic='all'; subtopic='all'; document.querySelectorAll('#topics button').forEach(x=>x.classList.toggle('on',x.dataset.id==='all')); show(gen(pickTopic())); }
  if(t==='stat') stats();
}
$('#go').onclick=()=>{
  q=[...new Set(T.filter(t=>!t.f).map(t=>t.n))].sort(()=>Math.random()-.5).slice(0,8).map(n=>gen(pick(T.filter(t=>t.n===n&&!t.f))));
  qi=0; score=0; miss=[]; left=600; $('#intro').hidden=true; $('#bar').hidden=false; $('#cnt').textContent='Задание 1 из 8'; $('#tm').textContent=fmt(left);
  timer=setInterval(()=>{left--;$('#tm').textContent=fmt(left);if(left<=0)fin();},1000);
  show(q[0]);
};
const FIPI='https://ege.fipi.ru/bank/index.php?proj=B9ACA5BBB2E19E434CD6BEC25284C67F';
$('#topics').innerHTML='<button data-id="all" class="on">Все</button>'+Array.from({length:27},(_,i)=>i+1).map(n=>'<button data-id="'+n+'"'+(T.some(t=>t.n===n)?'':' class="fp"')+'>'+n+'</button>').join('');
$('#topics').onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  topic=b.dataset.id; subtopic='all'; document.querySelectorAll('#topics button').forEach(x=>x.classList.toggle('on',x===b)); renderSubtopics();
  const none=topic!=='all'&&!T.some(t=>String(t.n)===topic); $('#ng').hidden=!none; $('#card').hidden=none;
  if(none)$('#ng').innerHTML='Для задания '+topic+' генератора нет. Смотрите <a href="'+FIPI+'" target="_blank" rel="noopener">банк ФИПИ</a>.'; else show(gen(pickTopic()));
};
$('#subtopics').onclick=e=>{const b=e.target.closest('button');if(!b)return;subtopic=b.dataset.sub;renderSubtopics();show(gen(pickTopic()));};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t);};
$('#chk').onclick=check;
$('#nxt').onclick=next;
$('#hint').onclick=()=>{$('#hn').hidden=false;$('#hn').textContent='Подсказка: '+cur.t.h;};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&done&&e.target.tagName!=='BUTTON')next();});

head();
tab('train');
