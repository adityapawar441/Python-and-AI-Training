const $=id=>document.getElementById(id), val=id=>$(id).value
const fmt=(v,d=1)=>v==null?'—':Number(v).toFixed(d)
const mean=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null
const tile=(title,number,detail)=>'<div class="tile"><small>'+title+'</small><strong>'+number+'</strong><div class="sub">'+detail+'</div></div>'
function select(id,title,options){return '<label>'+title+'<select id="'+id+'">'+options.map(x=>'<option>'+x+'</option>').join('')+'</select></label>'}
function table(keys,rows){return '<div class="scroll"><table><thead><tr>'+keys.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function setup(html){
 $('options').innerHTML=html+'<button id="clear" type="button">Reset</button><button class="primary" type="button" id="export">Export CSV ↓</button>'
 $('options').onchange=()=>refresh()
 $('clear').onclick=()=>{$('options').reset();refresh()}
 $('options').onsubmit=e=>e.preventDefault()
 $('export').onclick=()=>{
    const rows=selected(), keys=Object.keys(rows[0])
    const csv=[keys,...rows.map(r=>keys.map(k=>r[k]))].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
    link.download=document.body.className+'-selection.csv'; link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 refresh()
}
function tabs(id,labels,current,action){
 $(id).innerHTML=labels.map(x=>'<button type="button" aria-pressed="'+(current===x)+'" class="'+(current===x?'on':'')+'">'+x+'</button>').join('')
 for(const b of $(id).children)b.onclick=()=>action(b.textContent)
}
