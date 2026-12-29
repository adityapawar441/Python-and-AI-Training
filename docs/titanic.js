const classes=['First','Second','Third'], sexes=['Female','Male'], ages=['0–12','13–17','18–34','35–59','60+','Unknown']
const bands=['Under £10','£10–29.99','£30–99.99','£100+']
const ports=['Southampton','Cherbourg','Queenstown','Unknown'], families=['Alone','1–3 relatives','4+ relatives']
for(const r of DATA){
 r.ageGroup=ages[r.age===null?5:r.age<13?0:r.age<18?1:r.age<35?2:r.age<60?3:4]
 r.group=families[r.family===0?0:r.family<4?1:2]
 r.fareBand=bands[r.fare<10?0:r.fare<30?1:r.fare<100?2:3]
}
const filters={cabin:['Class',classes],sex:['Sex',sexes],ageGroup:['Age',ages],port:['Embarked',ports],group:['Family',families]}
function selected(){return DATA.filter(r=>Object.keys(filters).every(k=>$(k).selectedIndex===0||r[k]===val(k)))}
const count=rows=>rows.reduce((n,r)=>n+r.survived,0)
const rate=rows=>rows.length?count(rows)*100/rows.length:null
const pct=rows=>rows.length?fmt(rate(rows))+'%':'—'
const split=(rows,key,order)=>order.map(name=>[name,rows.filter(r=>r[key]===name)])
let mode='Rate',page=0,rows
function bars(title,key,order){
 const groups=split(rows,key,order),max=Math.max(1,...groups.map(([,g])=>g.length))
 return '<article><h2>'+title+'</h2>'+groups.map(([label,g])=>{
 let n=count(g),factor=mode==='Rate'?100/(g.length||1):100/max
 return '<div class="bar"><div><b>'+label+'</b><small>'+n+' of '+g.length+'</small></div><div class="track" title="'+n+' survived, '+(g.length-n)+' died" style="background:#f4f6f7"><i style="width:'+n*factor+'%"></i><i style="width:'+(g.length-n)*factor+'%"></i></div><b>'+(mode==='Rate'?pct(g):n)+'</b></div>'
 }).join('')+'</article>'
}
function highlight(){
 const groups=split(rows,dimension,filters[dimension][1]).filter(([,g])=>g.length).sort((a,b)=>rate(b[1])-rate(a[1]))
 const [top,high]=groups[0],[bottom,low]=groups.at(-1)
 return groups.length>1?'<h2>'+fmt(rate(high)-rate(low))+' percentage points</h2><p>Survival ranged from '+pct(low)+' for '+bottom+' ('+count(low)+' of '+low.length+') to '+pct(high)+' for '+top+' ('+count(high)+' of '+high.length+').</p>':'<h2>'+pct(rows)+' survived</h2><p>Only one group is visible. Broaden a filter to compare passengers.</p>'
}
let dimension='cabin'
function refresh(reset=true){
 rows=selected();if(reset){page=0;mode='Rate'}
 $('export').disabled=!rows.length
 if(!rows.length){$('view').innerHTML='<article class="empty"><h2>No passengers match these filters</h2><p>Change a selection or use Reset to restore all 891 passengers.</p></article>';return}
 dimension=['cabin','sex','ageGroup','group','port'].find(k=>new Set(rows.map(r=>r[k])).size>1)||'cabin'
 const n=count(rows),unknown=rows.filter(r=>r.age===null),known=rows.filter(r=>r.age!==null),gap=rate(rows)-rate(DATA)
 $('view').innerHTML='<div class="tiles">'+tile('Survival rate',pct(rows),Math.abs(gap)<.05?'Matches the sample rate':fmt(Math.abs(gap))+' pts '+(gap>0?'above':'below')+' sample')+tile('Passengers',rows.length,fmt(rows.length/891*100)+'% of 891 records')+tile('Survivors',n,(rows.length-n)+' did not survive')+tile('Mean fare','£'+fmt(mean(rows.map(r=>r.fare)),2),'Recorded ticket fare')+'</div>'+
 '<div class="grid"><article><div class="row"><h2>Survival by class and sex</h2><span class="pill">Survived / total</span></div><div class="scroll"><table><thead><tr><th>Class</th><th>Female</th><th>Male</th><th>All</th></tr></thead><tbody>'+
 split(rows,'cabin',classes).map(([label,g])=>'<tr><th>'+label+'</th>'+[...split(g,'sex',sexes).map(pair=>pair[1]),g].map(a=>'<td class="heat" style="background:rgba(0,145,126,'+(a.length ? .05+.39*rate(a)/100:0)+')">'+pct(a)+'<small>'+count(a)+' / '+a.length+'</small></td>').join('')+'</tr>').join('')+
 '</tbody></table></div><div class="sub">Darker cells indicate higher survival. A dash means no matching passengers.</div></article>'+
 '<article class="ink"><div class="eyebrow">Largest gap by '+filters[dimension][0]+'</div>'+highlight()+'<hr><div class="sub">Across the full dataset</div><p>Female survival was 74.2% and male survival was 18.9%. The difference persists within each class. The records alone cannot establish why.</p></article></div>'+
 '<article class="row"><div><h2>Explore the differences</h2><div class="legend"><span style="--dot:var(--accent)">Survived</span><span style="--dot:#d8e2e8">Did not survive</span></div><div class="sub">'+(mode==='Rate'?'Each bar represents 100% of its group.':'Bar length shows group size, scaled within each chart. Labels show survivors.')+'</div></div><div class="key" id="mode"></div></article>'+
 '<div class="pair">'+bars('Age at departure','ageGroup',ages)+bars('Fare paid','fareBand',bands)+bars('Relatives aboard','group',families)+bars('Port of embarkation','port',ports)+'</div>'+
 '<article><h2>How missing ages affect the result</h2><p>'+unknown.length+' of '+rows.length+' selected passengers have no recorded age. Survival among passengers with known ages was '+pct(known)+' (n = '+known.length+'), compared with '+pct(unknown)+' for unknown ages (n = '+unknown.length+').</p><p>Family counts include siblings, spouses, parents and children. Fares can represent shared tickets. Small groups are sensitive to individual outcomes.</p></article>'+
 '<article><div class="row"><h2>Passenger records</h2><div class="key"><button id="back">Previous</button><button id="forward">Next</button></div></div><div id="records"></div><div class="row"><div class="sub" id="page"></div><a href="https://github.com/mwaskom/seaborn-data/blob/master/titanic.csv">Seaborn source ↗</a></div><p>Row numbers identify source records. The file has no unique passenger ID, so repeated records are retained.</p></article>'
 tabs('mode',['Rate','Count'],mode,x=>{mode=x;refresh(false)})
 $('back').onclick=()=>{page--;records()};$('forward').onclick=()=>{page++;records()};records()
}
function records(){
 const cols=['Row','Class','Sex','Age','Fare','Relatives','Embarked','Outcome']
 $('records').innerHTML=table(cols,rows.slice(page*10,page*10+10).map(r=>[r.id,r.cabin,r.sex,r.age??'Unknown','£'+fmt(r.fare,2),r.family,r.port,r.survived?'Survived':'Died']))
 $('page').textContent='Rows '+(page*10+1)+'–'+Math.min(page*10+10,rows.length)+' of '+rows.length
 $('back').disabled=page===0;$('forward').disabled=(page+1)*10>=rows.length
}
setup(Object.entries(filters).map(([k,[title,list]])=>select(k,title,['All',...list])).join(''))
