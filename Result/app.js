/* ── DATA ── */
const INIT = [
  {id:101,name:"Anu",course:"Java",marks:82,passed:true},
  {id:102,name:"Bala",course:"Java",marks:45,passed:false},
  {id:103,name:"Charan",course:"Python",marks:91,passed:true},
  {id:104,name:"Divya",course:"Java",marks:67,passed:true},
  {id:105,name:"Esha",course:"Python",marks:38,passed:false},
  {id:106,name:"Farhan",course:"DevOps",marks:74,passed:true},
  {id:107,name:"Gokul",course:"DevOps",marks:88,passed:true},
  {id:108,name:"Hari",course:"Java",marks:53,passed:true},
  {id:109,name:"Isha",course:"Python",marks:79,passed:true},
  {id:110,name:"John",course:"DevOps",marks:62,passed:true},
  {id:111,name:"Kavya",course:"Java",marks:95,passed:true},
  {id:112,name:"Lokesh",course:"Python",marks:49,passed:false}
];

let data = JSON.parse(localStorage.getItem('stu'))||JSON.parse(JSON.stringify(INIT));
let curOp = 1, searchId = 110, threshold = 75;

/* ── DOM ── */
const $ = s => document.getElementById(s);
const tBody = $('tBody'), opBody = $('opBody'), consoleOut = $('consoleOut');

/* ── BOOT ── */
document.addEventListener('DOMContentLoaded', () => { render(); wire(); });

function wire(){
  $('opTabs').onclick = e => {
    const b = e.target.closest('.op-btn'); if(!b) return;
    document.querySelectorAll('.op-btn').forEach(x=>x.classList.remove('active'));
    b.classList.add('active'); curOp = +b.dataset.op; renderOp();
  };
  $('btnReset').onclick = () => { if(confirm('Reset to original 12 students?')){ data=JSON.parse(JSON.stringify(INIT)); save(); render(); }};
  $('btnAdd').onclick = () => openModal();
  $('modalClose').onclick = $('modalCancel').onclick = closeModal;
  $('sForm').onsubmit = e => { e.preventDefault(); saveForm(); };
}

function save(){ localStorage.setItem('stu', JSON.stringify(data)); }
function render(){ renderKPI(); renderTable(); renderOp(); renderConsole(); }

/* ── KPI ── */
function renderKPI(){
  const n=data.length, p=data.filter(s=>s.passed).length;
  $('kTotal').textContent = n;
  $('kPass').textContent = n ? ((p/n)*100).toFixed(1)+'%' : '0%';
  $('kAvg').textContent = n ? (data.reduce((a,s)=>a+s.marks,0)/n).toFixed(1) : '0';
  $('countTag').textContent = n;
  if(n){
    const t=data.reduce((m,s)=>s.marks>m.marks?s:m, data[0]);
    $('kTop').textContent = t.name+' ('+t.marks+')';
  } else $('kTop').textContent='N/A';
}

/* ── TABLE ── */
function renderTable(){
  if(!data.length){ tBody.innerHTML='<tr><td colspan="6" style="text-align:center;color:var(--txt-3);padding:2rem">No students</td></tr>'; return; }
  tBody.innerHTML = data.map(s=>`<tr>
    <td>#${s.id}</td><td style="font-weight:500">${s.name}</td>
    <td><span class="tag tag-${s.course.toLowerCase()}">${s.course}</span></td>
    <td style="font-weight:600">${s.marks}</td>
    <td><span class="tag ${s.passed?'tag-pass':'tag-fail'}">${s.passed?'PASS':'FAIL'}</span></td>
    <td><div class="row-actions">
      <button class="row-btn" onclick="openModal(${s.id})">✎</button>
      <button class="row-btn del" onclick="delStudent(${s.id})">✕</button>
    </div></td>
  </tr>`).join('');
}
function delStudent(id){ if(confirm('Delete #'+id+'?')){ data=data.filter(s=>s.id!==id); save(); render(); }}

/* ── MODAL ── */
function openModal(editIdVal){
  $('sForm').reset();
  if(editIdVal){
    const s=data.find(x=>x.id===editIdVal); if(!s) return;
    $('modalTitle').textContent='Edit Student'; $('editId').value=s.id;
    $('fId').value=s.id; $('fName').value=s.name; $('fCourse').value=s.course;
    $('fMarks').value=s.marks; $('fPassed').checked=s.passed;
  } else {
    $('modalTitle').textContent='Add Student'; $('editId').value='';
    $('fId').value = data.length ? Math.max(...data.map(s=>s.id))+1 : 101;
    $('fPassed').checked=true;
  }
  $('modal').classList.add('open');
}
function closeModal(){ $('modal').classList.remove('open'); }
function saveForm(){
  const oid=$('editId').value?+$('editId').value:null;
  const nid=+$('fId').value, nm=$('fName').value.trim(), co=$('fCourse').value, mk=+$('fMarks').value, pa=$('fPassed').checked;
  if(data.find(s=>s.id===nid&&s.id!==oid)){ alert('Duplicate ID'); return; }
  const rec={id:nid,name:nm,course:co,marks:mk,passed:pa};
  if(oid) data=data.map(s=>s.id===oid?rec:s); else data.push(rec);
  save(); closeModal(); render();
}

/* ── CODE SNIPPETS ── */
const CODES = {
1:`<span class="kw">List</span>&lt;<span class="cls">Student</span>&gt; students = <span class="kw">new</span> <span class="cls">ArrayList</span>&lt;&gt;();
students.add(<span class="kw">new</span> <span class="cls">Student</span>(<span class="num">101</span>, <span class="str">"Anu"</span>, <span class="str">"Java"</span>, <span class="num">82</span>, <span class="kw">true</span>));
<span class="cmt">// ... all 12 students added to List</span>`,

2:`<span class="kw">Set</span>&lt;<span class="cls">String</span>&gt; courses = students.<span class="fn">stream</span>()
    .<span class="fn">map</span>(<span class="cls">Student</span>::getCourse)
    .<span class="fn">collect</span>(<span class="cls">Collectors</span>.toCollection(<span class="cls">LinkedHashSet</span>::new));`,

3:`<span class="kw">Map</span>&lt;String, List&lt;String&gt;&gt; grouped = students.<span class="fn">stream</span>()
    .<span class="fn">collect</span>(<span class="cls">Collectors</span>.groupingBy(
        <span class="cls">Student</span>::getCourse,
        <span class="cls">Collectors</span>.mapping(<span class="cls">Student</span>::getName, <span class="cls">Collectors</span>.toList())));`,

4:`<span class="kw">List</span>&lt;<span class="cls">Student</span>&gt; passed = students.<span class="fn">stream</span>()
    .<span class="fn">filter</span>(s -> s.<span class="fn">isPassed</span>())
    .<span class="fn">collect</span>(<span class="cls">Collectors</span>.toList());`,

5:`<span class="kw">int</span> total = passed.<span class="fn">stream</span>().<span class="fn">mapToInt</span>(<span class="cls">Student</span>::getMarks).<span class="fn">sum</span>();
<span class="kw">double</span> avg = passed.<span class="fn">stream</span>().<span class="fn">mapToInt</span>(<span class="cls">Student</span>::getMarks).<span class="fn">average</span>().orElse(<span class="num">0</span>);
<span class="cls">Student</span> top = passed.<span class="fn">stream</span>().<span class="fn">max</span>(<span class="cls">Comparator</span>.comparingInt(<span class="cls">Student</span>::getMarks)).orElse(<span class="kw">null</span>);`,

6:`passed.<span class="fn">stream</span>()
    .<span class="fn">sorted</span>(<span class="cls">Comparator</span>.comparingInt(<span class="cls">Student</span>::getMarks)
        .<span class="fn">reversed</span>()
        .<span class="fn">thenComparing</span>(<span class="cls">Student</span>::getName))
    .<span class="fn">collect</span>(<span class="cls">Collectors</span>.toList());`,

7:`<span class="kw">Map</span>&lt;String, Integer&gt; report = students.<span class="fn">stream</span>()
    .<span class="fn">collect</span>(<span class="cls">Collectors</span>.groupingBy(
        <span class="cls">Student</span>::getCourse,
        <span class="cls">Collectors</span>.summingInt(<span class="cls">Student</span>::getMarks)));`,

8:`<span class="cls">Optional</span>&lt;<span class="cls">Student</span>&gt; result = students.<span class="fn">stream</span>()
    .<span class="fn">filter</span>(s -> s.getId() == <span class="num">${()=>searchId}</span>)
    .<span class="fn">findFirst</span>();`,

9:`<span class="cmt">@FunctionalInterface</span>
<span class="kw">interface</span> <span class="cls">StudentFilter</span> { <span class="kw">boolean</span> <span class="fn">filter</span>(<span class="cls">Student</span> s); }
<span class="cls">StudentFilter</span> f = s -> s.getMarks() >= <span class="num">${()=>threshold}</span>;
students.<span class="fn">stream</span>().<span class="fn">filter</span>(f::filter).<span class="fn">collect</span>(<span class="cls">Collectors</span>.toList());`,

10:`<span class="cmt">// Method reference to print sorted list</span>
sortedPassed.<span class="fn">forEach</span>(<span class="cls">System</span>.out::<span class="fn">println</span>);`
};

const DESCS = {
1:'Store all 12 students in an ArrayList — an ordered, random-access List implementation.',
2:'Extract unique courses using a Set — duplicates are automatically removed.',
3:'Group students by course into a Map<String, List<String>> using Collectors.groupingBy.',
4:'Filter all passed students using stream().filter() with a lambda predicate.',
5:'Calculate total marks, average marks, and find the highest scorer from passed students.',
6:'Sort passed students by marks descending, then name ascending using a composite Comparator.',
7:'Generate a course-wise total marks report as Map<String, Integer>.',
8:'Use Optional to safely find a student by ID — avoids NullPointerException.',
9:'Define a custom @FunctionalInterface and use it as a filter predicate for marks ≥ threshold.',
10:'Use System.out::println method reference to print the final sorted result list.'
};

/* ── RENDER OPERATION ── */
function renderOp(){
  const op = curOp;
  let html = `<div class="fade-up">
    <div class="op-title">Operation ${op}: ${['','Store in List','Extract Unique Set','Group by Course','Filter Passed','Calculate Stats','Sort Students','Course Report','Optional Search','Functional Filter','Method Reference Print'][op]}</div>
    <div class="op-subtitle">${DESCS[op]}</div>`;

  // Interactive controls
  html += renderControls(op);

  // Visual output
  html += `<div class="vis-box"><div class="vis-label">▸ Output</div><div id="visArea">${renderVis(op)}</div></div>`;

  // Collapsible code
  let code = CODES[op];
  if(op===8) code = code.replace('${()=>searchId}', searchId);
  if(op===9) code = code.replace('${()=>threshold}', threshold);
  html += `<button class="code-toggle" onclick="this.nextElementSibling.classList.toggle('open')">⟨/⟩ Java Code</button>`;
  html += `<div class="code-box"><pre style="margin:0">${code}</pre></div>`;

  // Explanation
  html += `<div class="explain" style="margin-top:0.8rem">${DESCS[op]}</div>`;
  html += `</div>`;
  opBody.innerHTML = html;

  // Animate bars
  requestAnimationFrame(()=>{ setTimeout(animateBars, 50); });
}

function renderControls(op){
  if(op===8) return `<div class="search-row">
    <input class="search-input" type="number" id="searchInput" value="${searchId}" placeholder="Student ID">
    <button class="btn btn-accent" onclick="searchId=+document.getElementById('searchInput').value;renderOp();renderConsole()">Search</button>
  </div>`;
  if(op===9) return `<div class="slider-wrap">
    <div class="slider-info"><span>Marks Threshold</span><span>≥ <span class="slider-val" id="threshVal">${threshold}</span></span></div>
    <input type="range" min="0" max="100" value="${threshold}" oninput="threshold=+this.value;document.getElementById('threshVal').textContent=threshold;document.getElementById('visArea').innerHTML=renderVis(9);renderConsole()">
  </div>`;
  return '';
}

/* ── VISUAL OUTPUT RENDERERS ── */
function renderVis(op){
  switch(op){
    case 1: return renderList();
    case 2: return renderSet();
    case 3: return renderGrouped();
    case 4: return renderPassed();
    case 5: return renderStats();
    case 6: return renderSorted();
    case 7: return renderReport();
    case 8: return renderSearch();
    case 9: return renderFuncFilter();
    case 10: return renderMethodRef();
  }
}

function renderList(){
  return data.map((s,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:0.3rem 0.5rem;background:rgba(255,255,255,0.02);border-radius:5px;margin-bottom:0.25rem;font-size:0.78rem">
    <span><span style="color:var(--txt-3)">[${i}]</span> ${s.name} · ${s.course} · ${s.marks}</span>
    <span class="tag tag-${s.course.toLowerCase()}" style="font-size:0.6rem">${s.course}</span>
  </div>`).join('');
}

function renderSet(){
  const courses = [...new Set(data.map(s=>s.course))];
  return `<div class="badge-group">${courses.map(c=>`<span class="badge-item tag-${c.toLowerCase()}" style="font-size:0.85rem;padding:0.4rem 0.9rem">${c}</span>`).join('')}</div>`;
}

function renderGrouped(){
  const g = {}; data.forEach(s=>{ (g[s.course]=g[s.course]||[]).push(s.name); });
  return `<div class="course-cards">${Object.entries(g).map(([c,names])=>`<div class="course-card ${c.toLowerCase()}">
    <h4 style="color:var(--${c.toLowerCase()})">${c}</h4>
    <ul>${names.map(n=>`<li>• ${n}</li>`).join('')}</ul>
  </div>`).join('')}</div>`;
}

function renderPassed(){
  const p = data.filter(s=>s.passed);
  return `<div class="badge-group">${p.map(s=>`<span class="badge-item" style="background:var(--pass-bg);color:var(--pass)">✓ ${s.name} (${s.marks})</span>`).join('')}</div>`;
}

function renderStats(){
  const p=data.filter(s=>s.passed);
  const sum=p.reduce((a,s)=>a+s.marks,0);
  const avg=p.length?(sum/p.length):0;
  const top=p.length?p.reduce((m,s)=>s.marks>m.marks?s:m,p[0]):null;
  return `<div class="stats">
    <div class="stat"><div class="stat-label">Total Marks</div><div class="stat-val" style="color:var(--accent)">${sum}</div></div>
    <div class="stat"><div class="stat-label">Average</div><div class="stat-val" style="color:var(--devops)">${avg.toFixed(1)}</div></div>
    <div class="stat"><div class="stat-label">Top Scorer</div><div class="stat-val" style="color:var(--pass);font-size:1rem">${top?top.name+' ('+top.marks+')':'N/A'}</div></div>
  </div>`;
}

function getSorted(){
  return data.filter(s=>s.passed).sort((a,b)=> b.marks!==a.marks ? b.marks-a.marks : a.name.localeCompare(b.name));
}

function renderSorted(){
  const sorted = getSorted();
  return `<div class="bars">${sorted.map(s=>`<div class="bar-row">
    <div class="bar-name">${s.name}</div>
    <div class="bar-track"><div class="bar-fill accent" data-w="${s.marks}"></div></div>
    <div class="bar-val">${s.marks}</div>
  </div>`).join('')}</div>`;
}

function renderReport(){
  const t={}; data.forEach(s=>{ t[s.course]=(t[s.course]||0)+s.marks; });
  const mx=Math.max(...Object.values(t),1);
  return `<div class="bars">${Object.entries(t).map(([c,v])=>`<div class="bar-row">
    <div class="bar-name">${c}</div>
    <div class="bar-track"><div class="bar-fill ${c.toLowerCase()}" data-w="${(v/mx*100).toFixed(0)}"></div></div>
    <div class="bar-val">${v}</div>
  </div>`).join('')}</div>`;
}

function renderSearch(){
  const s = data.find(x=>x.id===searchId);
  if(s) return `<div class="search-result found">✓ <strong>Found:</strong> ${s.name} — ${s.course} — ${s.marks} marks</div>`;
  return `<div class="search-result not-found">✕ No student with ID ${searchId}</div>`;
}

function renderFuncFilter(){
  const f = data.filter(s=>s.marks>=threshold);
  if(!f.length) return `<div style="color:var(--txt-3);font-size:0.82rem">No students with marks ≥ ${threshold}</div>`;
  return `<div class="badge-group">${f.map(s=>`<span class="badge-item tag-${s.course.toLowerCase()}">${s.name} — ${s.marks}</span>`).join('')}</div>`;
}

function renderMethodRef(){
  const sorted = getSorted();
  return `<div style="background:#090b10;border-radius:6px;padding:0.7rem;font-family:var(--mono);font-size:0.75rem;color:#8b919e;line-height:1.6">
    <div style="color:var(--txt-3);border-bottom:1px solid var(--border);padding-bottom:0.35rem;margin-bottom:0.35rem;font-size:0.65rem">sortedPassedStudents.forEach(System.out::println)</div>
    ${sorted.map(s=>`<div>${s.name} – ${s.marks}</div>`).join('')}
  </div>`;
}

function animateBars(){
  document.querySelectorAll('.bar-fill[data-w]').forEach(el=>{
    el.style.width = el.dataset.w + '%';
  });
}

/* ── CONSOLE OUTPUT ── */
function renderConsole(){
  const courses = [...new Set(data.map(s=>s.course))];
  const g={}; data.forEach(s=>{ (g[s.course]=g[s.course]||[]).push(s.name); });
  const passed = data.filter(s=>s.passed);
  const sum = passed.reduce((a,s)=>a+s.marks,0);
  const avg = passed.length?(sum/passed.length):0;
  const top = passed.length?passed.reduce((m,s)=>s.marks>m.marks?s:m,passed[0]):null;
  const sorted = getSorted();
  const totals={}; data.forEach(s=>{ totals[s.course]=(totals[s.course]||0)+s.marks; });
  const opt = data.find(s=>s.id===searchId);
  const filt = data.filter(s=>s.marks>=threshold);

  consoleOut.innerHTML = `<span class="prompt">$ java Main</span>
Unique Courses (Set)
[${courses.join(', ')}]

Students Grouped by Course (Map)
${Object.entries(g).map(([c,n])=>c+' → ['+n.join(', ')+']').join('\n')}

Passed Students (Filtered)
${passed.map(s=>s.name).join(', ')}

Total Marks of Passed Students: ${sum}
Average Marks: ${avg.toFixed(1)}
Highest Scorer: ${top?top.name+' – '+top.marks:'N/A'}

Sorted Passed Students (Marks ↓, Name ↑)
${sorted.map(s=>s.name+' – '+s.marks).join('\n')}

Course-wise Total Marks
${Object.entries(totals).map(([c,v])=>c+' → '+v).join('\n')}

Optional Search (studentId = ${searchId})
${opt?'Found: '+opt.name+' – '+opt.course+' – '+opt.marks:'Student not found'}

Students with Marks ≥ ${threshold}
${filt.length?filt.map(s=>s.name+' – '+s.marks).join('\n'):'No matches'}

Final Report (Method Reference)
${sorted.map(s=>s.name+' – '+s.marks).join('\n')}`;
}
