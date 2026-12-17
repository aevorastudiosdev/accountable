const panel=document.querySelector('.demo')
if(panel instanceof HTMLElement){
const currentPanel=panel
const id=+panel.dataset.id
const check=(s,on=false)=>'<label><input type="checkbox" '+(on?'checked':'')+'>'+s+'</label>'
const range='<label>Daily target (%) <input type="range" min="50" max="100" step="5" value="65"></label>'
const select=items=>'<label>Choose a view <select>'+items.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
const bar=(s,n,max)=>'<div>'+s+'<meter min="0" max="'+max+'" value="'+n+'" aria-label="'+s+'"></meter></div>'
/** @type {Array<[string,string,(values:any[])=>string]>} */
const demos=[
['','',()=>''],
['Rock & Water',check('Add an unexpected meeting'),([m])=>(m?'10–12 · Meeting · Rock':'10–12 · Proposal · Water')+'<br>12–13 · Lunch · Rock<br>'+(m?'13–15 · Proposal · Water':'13–15 · Available')+'<br>15:00 · Presentation · Rock'],
['What counts as done?',['Email','Call','Review','Notes','Proposal'].map((s,i)=>check(s+' · '+(i===4?180:15)+' min',i<4)).join('')+range,a=>{
const target=+a.pop(),count=a.filter(Boolean).length,total=count*15+165*a[4]
return bar(count*20+'% by count',count,5)+bar(+(total/2.4).toFixed(2)+'% by duration · '+total+'/240 planned min',total,240)+target+'% target · '+Math.round(target*2.4)+' min · '+(total>=target*2.4?'Reached':'Below target')
}],
['Review your target',range+check('Try a five-point increase'),([v,up])=>{const t=Math.min(100,+v+5*up);return 'Review target · '+t+'%'+[61,72,76,81].map((n,i)=>bar('Week '+(i+1)+' · '+n+'% '+(n>=t?'✓':'below'),n,100)).join('')}],
['Same percentage, different plans',check('Compare minutes'),([m])=>[30,240].map(n=>bar(n+' planned min · 100%',m?n:100,m?240:100)).join('')],
['One workout, three records',check('Complete 45-minute workout'),([v])=>'Timeline · '+(v?'Complete':'Scheduled')+'<br>Habit · '+(+v)+'/1 sessions'+bar('Day · '+45*Number(v)+'/90 planned min complete',45*Number(v),90)],
['Choose a measure',['Reading · 20 minutes','Water · 2 glasses','Stretch · yes or no','Avoidance · snack-free night'].map(s=>check(s)).join(''),a=>a.map((v,i)=>v?['20 minutes','2 glasses','Stretched','Night clear'][i]:'').filter(Boolean).join(' · ')||'Select a card to log a sample entry.'],
['Across midnight',check('Record a midnight setback'),([v])=>'07:00–22:00 · Awake · Clear<br>22:00–07:00 · Overnight · '+(v?'Setback at 00:00':'Clear')],
['Reading minutes',select(['Weekly','Monthly','Yearly']),([v])=>({Weekly:[10,25,15,30,10,15,5],Monthly:[110,95,120,100],Yearly:[425,370,420,405,380,450,420,400,380,410,395,435]})[v].map((n,i,a)=>bar(({Weekly:'Day',Monthly:'Week',Yearly:'Month'})[v]+' '+(i+1)+' · '+n+' min',n,Math.max(...a))).join('')],
['A day missed',check('Miss today')+'<button type="button" disabled>Use one shield</button>',([m])=>{const used=!!currentPanel.dataset.used;const b=panel.querySelector('button');b.disabled=!m||used;panel.querySelector('input').disabled=used;return 'Balance · '+(used?0:1)+' shield'+(m?'<br>0 minutes completed · '+(used?'Streak protected':'Streak interrupted'):'<br>Day in progress')}],
['What matters most?',select(['Flexibility','Follow-through','Consistency','Control']),([v])=>({Flexibility:'Try moving a flexible task around a fixed lunch.', 'Follow-through':'Compare ticks with completed planned minutes.',Consistency:'Look for gaps in a weekly practice log.',Control:'Check how easily you can correct or remove a record.'})[v]],
['Free or Premium?',select(['Tasks','Active habits','Shields']),([v])=>'Free and Premium · '+v+'<br>Limits pending release verification. '+({Tasks:'Count the tasks on your busiest day.', 'Active habits':'List the routines you want to track together.',Shields:'Check storage and downgrade rules before switching.'})[v]]
]
const [title,controls,show]=demos[id]
panel.querySelector('div').innerHTML='<h2>'+title+'</h2><form>'+controls+'<output aria-live="polite"></output><button type="reset">Reset example ↺</button></form>'
const f=panel.querySelector('form')
function update(){f.querySelector('output').innerHTML=show([...f.querySelectorAll('input,select')].map(e=>e instanceof HTMLInputElement?e.type==='checkbox'?e.checked:e.value:e instanceof HTMLSelectElement?e.value:''))}
f.oninput=update
if(id===9)f.querySelector('button').onclick=()=>{panel.dataset.used='1';update()}
f.onreset=()=>{delete panel.dataset.used;setTimeout(update)}
update()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('details').open=false})


// Theme preference is independent of article demonstrations.
const themeRoot=document.documentElement;
let journalTheme='dark';
try{if(localStorage.getItem('journal-theme')==='light')journalTheme='light'}catch{ /* storage unavailable */ }
const themeButton=document.createElement('button');
themeButton.type='button';themeButton.className='theme-toggle';
function applyJournalTheme(){themeRoot.dataset.theme=journalTheme;themeButton.textContent=journalTheme==='dark'?'☀ Light':'☾ Dark';themeButton.setAttribute('aria-label',journalTheme==='dark'?'Switch to light theme':'Switch to dark theme')}
applyJournalTheme();
const journalHeader=document.querySelector('header');
if(journalHeader){journalHeader.insertBefore(themeButton,journalHeader.querySelector('details'));themeButton.addEventListener('click',()=>{journalTheme=journalTheme==='dark'?'light':'dark';applyJournalTheme();try{localStorage.setItem('journal-theme',journalTheme)}catch{ /* storage unavailable */ }})}
