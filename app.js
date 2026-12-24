const $=id=>document.getElementById(id);
const ALL=Object.keys(COMPANIES);
const state={year:2027,period:'Q2',companies:[...ALL]};
const highlights=[{key:'revenue',label:'Sales / revenue',unit:'cr'},{key:'ebitda',label:'Operating EBITDA',unit:'cr'},{key:'ebitdaMargin',label:'Operating EBITDA margin',unit:'%'},{key:'pbt',label:'Profit before tax (PBT)',unit:'cr'}];
const charts=[highlights[0],highlights[1],highlights[3],{key:'pat',label:'Profit after tax (PAT)',unit:'cr'}];
const metricList=[...highlights,charts[3]];
const isNum=v=>typeof v==='number'&&Number.isFinite(v);
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digits=v=>isNum(v)?Math.min(2,(String(v).split('.')[1]||'').length):0;
const format=(v,m,o)=>isNum(v)?v.toLocaleString('en-IN',{minimumFractionDigits:o?.dp??digits(v),maximumFractionDigits:o?.dp??digits(v)})+(m.unit==='%'?'%':''):'—';
const compact=v=>isNum(v)?v.toLocaleString('en-IN',{maximumFractionDigits:0}):'—';
const periodTitle=(y,p)=>p==='FY'?'FY'+y:p+' FY'+y;
function shortTitle(y,p){return p==='FY'?'FY'+String(y).slice(-2):p+' FY'+String(y).slice(-2)}
function dates(y,p){return {FY:'Apr '+(y-1)+' – Mar '+y,Q1:'April – June '+(y-1),Q2:'July – September '+(y-1),Q3:'October – December '+(y-1),Q4:'January – March '+y,H1:'April – September '+(y-1)}[p]}
function observation(c,y,p,m){
 const r=get(c,y,p),k=m.key,v=r?.[k],calc=r?.calculated?.[k];
 const src=r?.fieldSources?.[k]||calc?.source||r?.sources?.[0],source=SOURCES[src];
 const basis=k==='pbt'?'PBT (reported)':calc?(calc.basis|| (c==='srf'?'SRF methodology':'Company formula')):'Reported';
 const formula=calc?.formula||'';
 const dp=calc?2:(r?.reportedPrecision?.[k]??digits(v));
 const precision=isNum(v)?calc?(calc?.basis?.includes('rounded')?'Approximate; calculated from rounded inputs':'Calculated, displayed to 2 decimals'):r?.reportedPrecision?.[k]!=null?'Published to '+dp+' decimal place'+(dp===1?'':'s'):dp<2?'Available value has '+dp+' decimal places; additional precision not verified':'Available value has 2 decimal places':'';
 return {v:isNum(v)?v:null,k,dp,precision,company:c,ebitdaBasis:r?.calculated?.ebitda?.basis,calc,source,basis,formula,sources:[...new Set([src,calc?.source,...(r?.sources||[])].filter(Boolean))].map(id=>SOURCES[id]?.url).filter(Boolean),note:r?.fieldNotes?.[k]||r?.note||''};
}
function previous(y,p){if(!p.startsWith('Q'))return null;return p==='Q1'?[y-1,'Q4']:[y,'Q'+(Number(p[1])-1)]}
function comparison(a,b,m){
 if(!isNum(a.v)||!isNum(b.v)||a.k!==b.k)return null;
 // Do not compare a competitor's SRF-method adjusted EBITDA against the competitor's reported EBITDA.
 if(m.key==='ebitda'||m.key==='ebitdaMargin'){
   const crossA=a.company!=='srf'&&a.ebitdaBasis==='SRF methodology',crossB=b.company!=='srf'&&b.ebitdaBasis==='SRF methodology';
   if(Boolean(crossA)!==Boolean(crossB))return null;
 }
 if(m.unit==='%')return (a.v-b.v)*100;
 if(b.v<=0)return null;
 return (a.v-b.v)/b.v*100;
}
function chip(v,label,m){if(!isNum(v))return '<span class="comparison na" title="Matching comparable period not available">'+label+' —</span>';const s=v>0?'+':'',cls=v>0.005?'positive':v<-.005?'negative':'neutral';return '<span class="comparison '+cls+'">'+s+v.toLocaleString('en-IN',{minimumFractionDigits:0,maximumFractionDigits:m.unit==='%'?0:1})+(m.unit==='%'?' bps':'%')+' '+label+'</span>'}
function sourceBadge(o){
 const label=o.calc?(o.calc?.basis?.includes('rounded')?'Approx.':'Calculated'):o.k==='pbt'?'Reported PBT':'Reported';
 const detail=[o.basis,o.precision,o.formula,o.note,o.source?.name].filter(Boolean).join(' · ');
 if(!isNum(o.v))return '<span class="origin">Not verified</span>';
 return o.source?.url?'<a class="origin '+(o.calc?'calc':'')+'" href="'+escape(o.source.url)+'" target="_blank" rel="noopener" title="'+escape(detail)+'">'+escape(label)+'</a>':'<span class="origin" title="'+escape(detail)+'">'+escape(label)+'</span>';
}
function highlight(m){
 return '<article class="kpi"><div class="kpi-header"><h3>'+escape(m.label)+'</h3><span>'+ (m.unit==='cr'?'₹ Cr':'%')+'</span></div>'+state.companies.map(c=>{
  const o=observation(c,state.year,state.period,m),yoy=comparison(o,observation(c,state.year-1,state.period,m),m),p=previous(state.year,state.period),qoq=p?comparison(o,observation(c,...p,m),m):null;
  return '<div class="company-metric" style="--c:'+COMPANIES[c].color+'"><div class="metric-name"><span><i class="company-dot"></i>'+escape(COMPANIES[c].name)+'</span>'+sourceBadge(o)+'</div><div class="metric-number'+(!isNum(o.v)?' missing':'')+'" title="'+escape([o.basis,o.precision,o.formula,o.note].filter(Boolean).join(' · '))+'">'+format(o.v,m,o)+(o.calc?' <sup>*</sup>':'')+'</div><div class="comparisons">'+chip(yoy,'YoY',m)+(p?chip(qoq,'QoQ',m):'')+'</div></div>';
 }).join('')+'</article>';
}
function periods(){
 const ps=[];
 if(state.period==='FY'||state.period==='H1'){for(let y=Math.max(2021,state.year-5);y<=state.year;y++)ps.push([y,state.period])}
 else{const end=(state.year-2021)*4+Number(state.period[1])-1;for(let i=Math.max(0,end-7);i<=end;i++)ps.push([2021+Math.floor(i/4),'Q'+(i%4+1)])}
 return ps;
}
function stepSize(v){const raw=v/4||1,p=10**Math.floor(Math.log10(raw));return [1,2,2.5,5,10].map(a=>a*p).find(a=>a>=raw)||p*10}
function chart(m,ps){
 const all=ps.flatMap(([y,p])=>state.companies.map(c=>observation(c,y,p,m).v)).filter(isNum);
 const title=m.label;
 const head='<div class="chart-head"><h3>'+escape(title)+'</h3><span>₹ Cr</span></div>';
 const legend='<div class="chart-legend" aria-label="Chart legend">'+state.companies.map(c=>'<span class="legend-item"><i class="legend-swatch" style="--c:'+COMPANIES[c].color+'" aria-hidden="true"></i>'+escape(COMPANIES[c].name)+'</span>').join('')+'</div>';

 if(!all.length)return '<article class="chart">'+head+legend+'<div class="empty">No verified data for these periods.</div></article>';
 const hi=Math.max(0,...all),lo=Math.min(0,...all),step=stepSize(hi-lo),max=Math.max(step,Math.ceil(hi/step)*step),min=Math.floor(lo/step)*step,range=max-min,base=(0-min)/range*100;
 let ticks=[];for(let val=min;val<=max+step/100;val+=step)ticks.push(val);
 const yTicks=ticks.map(v=>'<div class="axis-tick" style="bottom:'+((v-min)/range*100)+'%"><span>'+compact(v)+'</span></div>').join('');
 const groups=ps.map(([y,p],idx)=>{
 const current=y===state.year&&p===state.period;
 const bars=state.companies.map(c=>{
 const o=observation(c,y,p,m),v=o.v,details=[COMPANIES[c].name,periodTitle(y,p),isNum(v)?'₹'+format(v,m,o)+' Cr':'Not verified',o.basis,o.precision,o.formula,o.note].filter(Boolean).join(' · ');
 if(!isNum(v))return '<div class="bar-slot"><span class="no-bar" style="bottom:'+base+'%" title="'+escape(details)+'">—</span></div>';
 const h=Math.abs(v)/range*100,b=v>=0?base:base-h;
 return '<div class="bar-slot"><button class="bar" style="--c:'+COMPANIES[c].color+';bottom:'+b+'%;height:'+Math.max(h,.45)+'%" title="'+escape(details)+'" aria-label="'+escape(details)+'" data-detail="'+escape(details)+'" data-target="detail-'+m.key+'"></button></div>';
 }).join('');
 return '<div class="bar-group '+(current?'selected':'')+'"><div class="bar-stack">'+bars+'</div><span class="x-label">'+shortTitle(y,p)+'</span></div>';
 }).join('');
 return '<article class="chart">'+head+legend+'<div class="chart-scroll"><div class="chart-inner" style="--groups:'+ps.length+'"><div class="axis">'+yTicks+'</div><div class="plot"><div class="gridlines">'+ticks.map(v=>'<i class="'+(Math.abs(v)<1e-6?'baseline':'')+'" style="bottom:'+((v-min)/range*100)+'%"></i>').join('')+'</div><div class="bar-groups">'+groups+'</div></div></div></div><div class="chart-details" id="detail-'+m.key+'">Select or hover over a bar for its available value.</div></article>';
}
function render(){
 $('year').value=state.year;$('period').value=state.period;
 $('heroDate').textContent=periodTitle(state.year,state.period);$('highlightPeriod').textContent=periodTitle(state.year,state.period);$('dateRange').textContent=dates(state.year,state.period);
 $('companyToggles').innerHTML=ALL.map(c=>'<button class="company-toggle" type="button" data-company="'+c+'" style="--c:'+COMPANIES[c].color+';--pale:'+COMPANIES[c].pale+'" aria-pressed="'+state.companies.includes(c)+'"><i class="company-dot"></i>'+escape(COMPANIES[c].name)+'</button>').join('');
 $('highlights').innerHTML=highlights.map(highlight).join('');
 const ps=periods();$('trendPeriod').textContent=shortTitle(...ps[0])+' – '+shortTitle(...ps.at(-1));
 $('charts').innerHTML=charts.map(m=>chart(m,ps)).join('');
 const absent=state.companies.filter(c=>!metricList.some(m=>isNum(observation(c,state.year,state.period,m).v)));
 const future=state.year===2027&&['Q3','Q4','FY'].includes(state.period);
 $('periodAlert').textContent=future?'This financial period has not ended yet. No full-period results are available.':absent.length?'No verified results for '+absent.map(c=>COMPANIES[c].name).join(', ')+' in the selected period. Other published periods remain selectable.':'';
}
function exportCSV(){
 const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const rows=[['Company','Financial year','Period','Metric','Value','Unit','Basis','Precision','Formula','Source URLs','Notes']];
 for(const c of state.companies)for(const m of metricList){
   const o=observation(c,state.year,state.period,m),label=m.key==='pbt'?'Profit before tax':m.label;
   rows.push([COMPANIES[c].full,'FY'+state.year,state.period,label,o.v===null?'':o.v.toFixed(o.dp),m.unit,o.v===null?'Not verified':o.basis,o.precision,o.formula,o.sources.join(' | '),o.note]);
 }
 const blob=new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
 const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Financial_comparison_'+state.year+'_'+state.period+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
}
function bind(){
 $('year').innerHTML=Array.from({length:7},(_,i)=>2027-i).map(y=>'<option value="'+y+'">FY'+y+'</option>').join('');
 $('year').addEventListener('change',e=>{state.year=Number(e.target.value);render()});
 $('period').addEventListener('change',e=>{state.period=e.target.value;render()});
 $('searchForm').addEventListener('submit',e=>{e.preventDefault();const s=$('search').value.trim().toUpperCase();const y=s.match(/(?:FY\s*)?(20\d{2}|\b2[1-7]\b)/),p=s.match(/(Q\s*[1-4]|H\s*1)\b/);let year=y?Number(y[1]):0;if(year<100)year+=2000;if(year<2021||year>2027){$('searchError').textContent='Enter FY2021 to FY2027, e.g. 2026 Q1.';return}$('searchError').textContent='';state.year=year;state.period=p?p[1].replace(/\s/g,''):'FY';render()});
 $('companyToggles').addEventListener('click',e=>{const b=e.target.closest('button[data-company]');if(!b)return;const c=b.dataset.company;state.companies=state.companies.includes(c)?state.companies.length>1?state.companies.filter(x=>x!==c):state.companies:ALL.filter(x=>state.companies.includes(x)||x===c);render()});
 $('exportBtn').addEventListener('click',exportCSV);
 const showDetail=e=>{const b=e.target.closest('.bar');if(b)$(b.dataset.target).textContent=b.dataset.detail};
 $('charts').addEventListener('mouseover',showDetail);$('charts').addEventListener('focusin',showDetail);$('charts').addEventListener('click',showDetail);
}
async function init(){bind();try{await loadFinancials();improveCoverage();render()}catch(e){$('highlights').innerHTML='<div class="empty">Could not load financial data. Open the website with a local HTTP server.</div>';console.error(e)}}
if(typeof document!=='undefined')init();
