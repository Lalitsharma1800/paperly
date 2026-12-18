const icon=p=>'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>',plus=icon('M5 12H19M12 5V19')
fresh.innerHTML=plus+fresh.innerHTML
download.innerHTML=icon('M12 3V15M7 10L12 15L17 10M4 15V20H20V15')+download.innerHTML
heading.innerHTML=icon('M5 2H14L19 7V22H5ZM14 2V8H19M9 12H15M9 16H15')+heading.innerHTML
sections.innerHTML=icon('M3 4H7V8H3ZM3 15H7V19H3ZM11 6H21M11 17H21')+sections.innerHTML
toolbar.innerHTML=icon('M2 12Q12 -4 22 12Q12 28 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12')+toolbar.innerHTML
expand.innerHTML=icon('M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15')
const sample=[
  {
    "title": "Pick the correct option.",
    "marks": 5,
    "attempt": 0,
    "rows": [
      [
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        "",
        ""
      ]
    ]
  },
  {
    "title": "Fill in the blanks.",
    "marks": 5,
    "attempt": 0,
    "rows": [
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ]
    ]
  },
  {
    "title": "Write T for true and F for false.",
    "marks": 5,
    "attempt": 0,
    "rows": [
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ]
    ]
  },
  {
    "title": "Match the following.",
    "marks": 5,
    "attempt": 0,
    "rows": [
      [
        "",
        ""
      ],
      [
        "",
        ""
      ],
      [
        "",
        ""
      ],
      [
        "",
        ""
      ],
      [
        "",
        ""
      ]
    ]
  },
  {
    "title": "Short-answer questions",
    "marks": 10,
    "attempt": 5,
    "rows": [
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ]
    ]
  },
  {
    "title": "Long-answer questions",
    "marks": 10,
    "attempt": 2,
    "rows": [
      [
        ""
      ],
      [
        ""
      ],
      [
        ""
      ]
    ]
  }
],logo=new Image(),names=['Multiple choice','Fill in the blanks','True or false','Match the following','Short answer','Long answer'],labels=['School name','Examination','Session','Class','Subject','Time','Total marks']
let data={fields:['PRAKASH PUBLIC HIGHER SECONDARY SCHOOL, TEKANPUR','Half-Yearly Examination','2026-27','VI','Computer','3 hrs',40],parts:structuredClone(sample)},scale=100
try{data=JSON.parse(localStorage["paperly.draft.v1"])||data}catch{}
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const assets=row=>Array.isArray(row.at(-1))?row.at(-1):[]
const rowText=row=>Array.isArray(row.at(-1))?row.slice(0,-1):row
const mediaCache=new WeakMap()
function loadAsset(a){
 if(!mediaCache.has(a)){
  let img=new Image()
  img.src=a.src
  mediaCache.set(a,{img,ready:img.decode()})
 }
 return mediaCache.get(a)
}
function controls(row,i,j){
 const id=i+','+j
 return assets(row).map((a,k)=>{
 const args=id+','+k
 return '<div class="asset"><img src="'+esc(a.src)+'" alt="'+esc(a.tex||'Question picture')+'"><div class="flex">'+
 (a.tex?'<button onclick="openMath('+args+')">Edit equation</button>':'<select aria-label="Picture size" onchange="changeSize('+args+',this.value)">'+[120,230,360,480].map((w,l)=>'<option value="'+w+'" '+(a.width===w?'selected':'')+'>'+['Small','Medium','Large','Full width'][l]+'</option>').join('')+'</select>')+
 '<button onclick="discardAsset('+args+')">Remove</button></div></div>'
 }).join('')+'<div class="tools"><button class="dots" aria-label="Insert picture or equation" title="Insert picture or equation" aria-controls="insertMenu" onclick="showInserts(this,'+id+')">•••</button>'+
 (paperSection(i).type===1?'<button class="plain" onclick="insertBlank(this)">+ Blank</button>':'')+
 '<button class="plain trash" title="Delete question" aria-label="Delete question" onclick="removeRow('+id+')">'+icon('M4 6H20M9 6V3H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17')+'</button></div>'
}
function changeSize(i,j,k,v){assets(paperSection(i).rows[j])[k].width=+v;update()}
function discardAsset(i,j,k){assets(paperSection(i).rows[j]).splice(k,1);edit(i);update()}
function attach(i,row,a,k){
 i=data.parts.findIndex(s=>s.rows.includes(row));if(i<0)return
 if(!Array.isArray(row.at(-1)))row.push([])
 if(k===undefined)assets(row).push(a);else assets(row)[k]=a
 edit(i);update()
}
function choosePhoto(i,j){
 const row=paperSection(i).rows[j]
 picker.value=''
 picker.onchange=async()=>{
 const file=picker.files[0];if(!file)return
 try{
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error()
 const pic=await createImageBitmap(file)
 let canvas=document.createElement('canvas'),factor=Math.min(1,1500/Math.max(pic.width,pic.height))
 canvas.width=Math.max(1,Math.round(pic.width*factor));canvas.height=Math.max(1,Math.round(pic.height*factor))
 const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(pic,0,0,canvas.width,canvas.height);pic.close()
 const a={src:canvas.toDataURL('image/jpeg',.88),width:230}
 await loadAsset(a).ready;attach(i,row,a)
 }catch{alert('Choose a valid JPG, PNG or WebP picture.')}
 }
 picker.click()
}
let revision=0,mathResult,slot,mathTimer
function scheduleMath(){
 const rev=++revision
 mathResult=null;applyMath.disabled=true;clearTimeout(mathTimer)
 const tex=formula.value.trim()
 formulaView.textContent=tex?'Rendering…':'Type an equation or choose a template.'
 if(!tex)return
 mathTimer=setTimeout(async()=>{
 try{
 await MathJax.startup.promise
 const svg=MathJax.tex2svg(tex,{display:true}).querySelector('svg')
 if(!svg||svg.querySelector('[data-mml-node="merror"],[data-mjx-error],merror,[fill="red"]'))throw Error()
 let [,,w,h]=svg.getAttribute('viewBox').split(/\s+/).map(Number)
 if(!(w>0&&h>0))throw Error()
 const scale=Math.min(.015,480/w,160/h)
 svg.setAttribute('width',Math.ceil(w*scale*5));svg.setAttribute('height',Math.ceil(h*scale*5))
 svg.style.verticalAlign='0'
 let a={tex,width:w*scale,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))}
 const {img,ready}=loadAsset(a);await ready
 if(rev!==revision)return
 img.style.width=Math.max(20,a.width*1.6)+'px'
 formulaView.replaceChildren(img);mathResult=a;applyMath.disabled=false
 }catch{if(rev===revision)formulaView.textContent='Check the equation and its brackets.'}
 },100)
}
function openMath(i,j,k){
 const row=paperSection(i).rows[j]
 slot=[i,row,k];formula.value=assets(row)[k]?.tex||''
 applyMath.textContent=k===undefined?'Insert equation':'Save equation'
 fractionFields.style.display='none';mathBox.showModal();formula.focus();scheduleMath()
}
formula.oninput=()=>{fractionFields.style.display='none';scheduleMath()}
for(const [name,value] of Object.entries({'Fraction':'\\frac{1}{2}','Power':'x^{2}','Root':'\\sqrt{x}','Subscript':'x_{1}','×':'\\times ','÷':'\\div ','π':'\\pi '})){
 const b=document.createElement('button');b.textContent=name;templates.append(b)
 b.onclick=()=>{
 const start=formula.selectionStart
 formula.setRangeText(value,start,formula.selectionEnd,'end');formula.focus();formula.oninput()
 if(name==='Fraction'){
 fractionFields.hidden=false;fractionFields.style.display='grid';topValue.value='1';bottomValue.value='2'
 let end=start+value.length
 topValue.oninput=bottomValue.oninput=()=>{
 let t='\\frac{'+topValue.value+'}{'+bottomValue.value+'}'
 formula.setRangeText(t,start,end,'end');end=start+t.length;scheduleMath()
 }
 topValue.select()
 }
 }
}
applyMath.onclick=()=>{if(mathResult){attach(slot[0],slot[1],mathResult,slot[2]);mathBox.close()}}
function dimensions(a,i){
 const {img}=loadAsset(a)
 if(!img.naturalWidth)return {height:0}
 const width=Math.min(a.width,i===3?166:490,200*img.naturalWidth/img.naturalHeight)
 return {img,width,height:width*img.naturalHeight/img.naturalWidth+12}
}
async function waitForAssets(){await Promise.all(data.parts.flatMap(s=>s.rows.flatMap(row=>assets(row).map(a=>loadAsset(a).ready))))}

const sectionBar=document.createElement('div')
sectionBar.className='sectionBar'
sectionBar.innerHTML='<button id="addPart" type="button">'+plus+' Add section</button><button class="plain" id="keysHelp">Shortcuts</button>'
list.before(sectionBar)
document.body.insertAdjacentHTML('beforeend',`
<dialog id="partBox"><form id="partForm"><h2>Add section</h2>
<label>Question type<select id="kind"></select></label>
<label>Section heading<input id="partTitle" required maxlength="140"></label>
<div class="grid"><label>Questions<input id="partCount" type="number" required min="1" max="100" value="1"></label>
<label>Section marks<input id="partMarks" type="number" min="0" step="any" required value="1"></label></div>
<div class="flex"><button type="button" onclick="partBox.close()">Cancel</button><button class="primary">Add section</button></div></form></dialog>
<dialog id="deleteBox"><h2>Delete section?</h2><p id="deleteNote"></p><div class="flex"><button autofocus onclick="deleteBox.close()">Cancel</button><button id="confirmDelete">Delete section</button></div></dialog>
<dialog id="keysDialog"><h2>Question shortcuts</h2><p>While typing a question or option</p>
<p><kbd>Alt + ↑</kbd> Previous question</p><p><kbd>Alt + ↓</kbd> Next question</p>
<p><kbd>Ctrl + Enter</kbd> Insert a question below</p><p><kbd>Tab</kbd> Move to the next field</p>
<p>On Mac, use Option for Alt and Command for Ctrl.</p><button onclick="keysDialog.close()">Close</button></dialog>
<div id="insertMenu" popover="auto"><button id="insertImage">${icon('M3 3H21V21H3ZM3 18L9 12L13 16L17 11L21 15M8 8H9')} Picture</button><button id="insertEquation">${icon('M19 7V4H5L13 12L5 20H19V17')} Equation</button></div>`)
keysHelp.onclick=()=>keysDialog.showModal()
names.forEach((name,t)=>kind.add(new Option(name,t)))
kind.onchange=()=>{partTitle.value=sample[+kind.value].title}
addPart.onclick=()=>{partForm.reset();kind.onchange();partBox.showModal()}
function focusQuestion(q){
 if(!q)return
 q.closest('details').open=true
 let el=q.querySelector('textarea,input')
 el.focus({preventScroll:true});el.setSelectionRange(el.value.length,el.value.length)
 el.scrollIntoView({block:'center'})
}
partForm.onsubmit=e=>{
 e.preventDefault()
 const type=+kind.value,n=+partCount.value
 const section={type,title:partTitle.value.trim()||sample[type].title,marks:+partMarks.value,attempt:Math.min(n,sample[type].attempt||1),rows:Array.from({length:n},()=>Array(sample[type].rows[0].length).fill(''))}
 data.parts.push(section);partBox.close()
 appendSection(section,data.parts.length-1);update()
 focusQuestion(list.lastElementChild.querySelector('.question'))
}
function appendSection(s,i){
 s.type??=i
 list.insertAdjacentHTML('beforeend','<details><summary><b></b><span class="partLabel grow"></span><small></small>'+icon('M6 9L12 15L18 9')+'</summary><div class="body"></div></details>')
 edit(i)
}
function askDelete(i){
 const s=data.parts[i]
 deleteNote.textContent='Remove “'+s.title+'” and all its questions, pictures and equations? This cannot be undone.'
 confirmDelete.onclick=()=>{
  const opened=data.parts.filter((p,k)=>list.children[k].open)
  data.parts.splice(i,1);deleteBox.close();init()
  data.parts.forEach((p,k)=>list.children[k].open=opened.includes(p))
  ;(list.children[i]?.querySelector('summary')||addPart).focus()
 }
 deleteBox.showModal()
}
function showInserts(button,i,j){
 if(insertMenu.matches(':popover-open'))insertMenu.hidePopover()
 insertImage.onclick=()=>{insertMenu.hidePopover();choosePhoto(i,j)}
 insertEquation.onclick=()=>{insertMenu.hidePopover();openMath(i,j)}
 insertMenu.showPopover()
 const rect=button.getBoundingClientRect(),h=insertMenu.offsetHeight
 insertMenu.style.top=(rect.bottom+h+8<innerHeight?rect.bottom+4:rect.top-h-4)+'px'
 insertMenu.style.left=Math.max(4,Math.min(rect.left,innerWidth-insertMenu.offsetWidth-6))+'px'
 insertImage.focus({preventScroll:true})
}
document.querySelector('article').addEventListener('wheel',()=>{if(insertMenu.matches(':popover-open'))insertMenu.hidePopover()},{passive:true})
list.addEventListener('keydown',e=>{
 const q=e.target.closest('.question')
 if(!q||!e.target.matches('input,textarea')||e.isComposing||e.shiftKey)return
 if(e.altKey&&!e.ctrlKey&&!e.metaKey&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault()
  const all=Array.from(list.querySelectorAll('.question'))
  focusQuestion(all[all.indexOf(q)+(e.key==='ArrowDown'?1:-1)])
 }else if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key==='Enter'){
  e.preventDefault()
  if(e.repeat)return
  const d=q.closest('details'),i=Array.from(list.children).indexOf(d),j=Array.from(d.querySelectorAll('.question')).indexOf(q)
  const s=data.parts[i]
  if(s.rows.length>=100)return alert('This section already has 100 questions.')
  s.rows.splice(j+1,0,empty(i));edit(i);update()
  focusQuestion(d.querySelectorAll('.question')[j+1])
 }
})

function init(){
fields.innerHTML=labels.map((l,i)=>'<label '+(!i?'style="grid-column:1/-1"':'')+'>'+l+'<input '+(i===6?'type=number min=0':'')+' value="'+esc(data.fields[i])+'" oninput="data.fields['+i+']=this.value;update()"></label>').join('')
list.replaceChildren();data.parts.forEach(appendSection);update()
}
const paperSection=i=>data.parts[i],empty=i=>Array(sample[paperSection(i).type].rows[0].length).fill('')
function edit(i){
let s=paperSection(i),n=s.rows.length,t=s.type
list.children[i].lastChild.innerHTML=`<div class=grid><div><label for="count${i}">Sub-questions</label><div class=step><button aria-label="Remove last question" onclick="resizePart(${i},${n-1})">−</button><input id=count${i} type=number min=0 max=100 value="${n}" onchange="resizePart(${i},this.value)"><button aria-label="Add question" onclick="resizePart(${i},${n+1})">+</button></div></div><label>Section marks<input type=number min=0 value="${s.marks}" oninput="paperSection(${i}).marks=Math.max(0,+this.value);update()"></label>
<label style="grid-column:1/-1">Section heading<input value="${esc(s.title)}" oninput="paperSection(${i}).title=this.value;update()"></label>
${t>3&&n?'<label>Answer any<input type=number min=1 max='+n+' value='+s.attempt+' onchange="this.value=paperSection('+i+').attempt=Math.min('+n+',Math.max(1,Math.floor(this.value)));update()"></label>':''}</div>`+
s.rows.map((row,j)=>`<div class=question><div class=flex>Question ${j+1}</div>`+
rowText(row).map((v,k)=>{
let hint=t===3?'Column '+('AB'[k]):k?'Option '+('ABCD'[k-1]):'Type your question',attr=`aria-label="${hint}" placeholder="${hint}" oninput="paperSection(${i}).rows[${j}][${k}]=this.value;update()"`
return (!k&&t!==3?`<textarea ${attr}>${esc(v)}</textarea>`:(k===(t===3?0:1)?'<div class=grid>':'')+`<input ${attr} value="${esc(v)}">`+(k===rowText(row).length-1?'</div>':''))
}).join('')+controls(row,i,j)+'</div>').join('')+(n<100?`<button class=add onclick="resizePart(${i},${n+1},true)">${plus} Add sub-question</button>`:'')+`<button class="plain deletePart" onclick="askDelete(${i})">Delete section</button>`
}
function insertBlank(b){let el=b.closest('.question').querySelector('textarea');el.setRangeText('____________',el.selectionStart,el.selectionEnd,'end');el.oninput();el.focus()}
function removeRow(i,j){paperSection(i).rows.splice(j,1);resizePart(i,paperSection(i).rows.length)}
function resizePart(i,n,focus){
let s=paperSection(i);n=Math.min(100,Math.max(0,Math.floor(n)))
s.hidden??=[]
while(s.rows.length>n)s.hidden.push(s.rows.pop())
while(s.rows.length<n)s.rows.push(s.hidden.pop()||empty(i))
s.attempt=Math.min(n,s.attempt||1);edit(i);update()
if(focus)list.children[i].querySelector('.question:last-of-type :is(input,textarea)').focus()
}
function resetPaper(){data.parts=structuredClone(sample);data.parts.forEach((s,i)=>s.rows=s.rows.map(()=>empty(i)));modal.close();init();document.querySelector('article').scrollTop=pages.scrollTop=0}
let timer
function update(){
let sum=0,count=0,number=0
data.parts.forEach((s,i)=>{let n=s.rows.length;count+=n;if(n)sum+=s.marks;
const summary=list.children[i].firstElementChild
summary.querySelector('b').textContent=n?'Q'+(++number):'–'
summary.querySelector('.partLabel').textContent=s.title&&s.title!==sample[s.type].title?s.title:names[s.type]
summary.title=names[s.type]
list.children[i].querySelector('small').textContent=n?n+(n===1?' question':' questions')+' · '+s.marks+' marks':'Off'})
total.textContent=count+' questions'
warning.textContent=sum!=data.fields[6]?'Section marks add up to '+sum+' of '+data.fields[6]+'.':''
try{localStorage["paperly.draft.v1"]=JSON.stringify(data);save.innerHTML=icon('M7 18H5A4 4 0 0 1 5 10A7 7 0 0 1 19 9A5 5 0 0 1 19 19H17M9 16L12 19L17 13')+'<span>Saved locally</span>'}catch{save.textContent='Unsaved';warning.textContent='Browser storage full or unavailable. Download a PDF before closing.'}
clearTimeout(timer);timer=setTimeout(preview,125)
}
function render(r,emit){
let c,g,y,num=0
function page(){
if(c)emit(c)
c=document.createElement('canvas');c.width=612*r;c.height=792*r;g=c.getContext('2d');g.scale(r,r);g.fillStyle='white';g.fillRect(0,0,612,792);g.fillStyle='#111';g.lineWidth=.8;g.strokeRect(24,24,564,744);y=47
}
page()
function font(size=13,b=false){g.font=(b?'bold ':'')+size+'px "Times New Roman",serif'}
function write(t,x,w,align='left'){g.textAlign=align;g.fillText(t,x,y,w)}
function lines(t,w){
let out=[]
for(let para of t.split('\n')){
let line=''
for(let word of para.trim().split(/\s+/)){
if(line&&g.measureText(line+' '+word).width>w){out.push(line);line=''}
if(g.measureText(word).width>w){for(let ch of word){if(g.measureText(line+ch).width>w){out.push(line);line=''}line+=ch}}
else line+=(line?' ':'')+word
}out.push(line)
}return out
}
function room(h){if(y+h>758&&y>47)page()}
function block(cols,size=13,b=false,gap=5,keep=0){
font(size,b)
let parts=cols.map(([t,x,w])=>lines(t,w)),n=Math.max(...parts.map(a=>a.length)),step=size+3
room(Math.min(n*step,680)+keep)
for(let j=0;j<n;j++){
room(2);font(size,b);parts.forEach((a,k)=>write(a[j]||'',cols[k][1],cols[k][2]));y+=step
}y+=gap
}
let [school,exam,session,grade,subject,time,marks]=data.fields
if(logo.naturalWidth)g.drawImage(logo,39,44,49,48)
font(16,true);write(school,330,470,'center');y+=19;font(14,true);write(exam+' '+session,330,470,'center');y+=18;write('Class: '+grade,330,470,'center');y+=18;write('Subject - '+subject,330,466,'center');y+=9;g.fillRect(48,y,516,1);y+=18
write('Time: '+time,49,240);write('MM: '+marks,563,240,'right');y+=8;g.fillRect(48,y,516,1);y+=21
for(let s of data.parts){const i=s.type;
if(!s.rows.length)continue
let {rows,attempt,marks}=s
let questions=rows.map((row,j)=>{let [q,...opts]=rowText(row);let extras=assets(row).map(a=>dimensions(a,i))
let cols=[[(j+1)+'.',50,22],[q,73,i===3?171:i===2?447:490]]
if(i===2)cols.push(['(\u00a0\u00a0\u00a0\u00a0)',534,31]);if(i===3)cols.push([(j>=26?String.fromCharCode(64+Math.floor(j/26)):'')+String.fromCharCode(65+j%26)+'. '+opts[0],254,309])
let groups=[]
if(!i){
font();let texts=opts.map((t,k)=>'ABCD'[k]+'. '+t),max=Math.max(...texts.map(t=>g.measureText(t).width)),per=max<115?4:max<238?2:1
while(texts.length)groups.push(texts.splice(0,per).map((t,k)=>[t,73+k*490/per,490/per-5]))
}
font();let height=[cols,...groups].reduce((h,set)=>h+16*Math.max(...set.map(([t,x,w])=>lines(t,w).length)),0)
return {cols,groups,extras,height:height+extras.reduce((sum,a)=>sum+a.height,0)}
})
if(i===3&&y>540)page();room(24+(i>=3?21:0)+Math.min(questions[0].height,650))
block([['Q'+(++num)+'.  '+s.title,49,415],['('+marks+' marks)',494,72]],14,true,5)
if(i===3)block([['Column A',73,150],['Column B',254,220]],13,true)
if(i>=4){let per=marks/attempt;block([['Answer any '+attempt+' questions.'+(Number.isInteger(per)?' Each question carries '+per+' marks.':''),50,510]],13,true)}
for(let {cols,groups,extras,height} of questions){
room(height);block(cols,13,false,0)
for(let a of extras){if(!a.img)continue;room(a.height);g.drawImage(a.img,73,y-6,a.width,a.height-12);y+=a.height}for(let group of groups)block(group,13,false,0)
y+=i>=3?10:6
}y+=6
}
emit(c)
}
let previewId=0;async function preview(){let ticket=++previewId;try{await waitForAssets()}catch{warning.textContent="A picture or equation could not load."}if(ticket!==previewId)return;
let sheets=[];render(2,c=>sheets.push(c));pages.replaceChildren(...sheets);pagesCount.textContent='·  '+sheets.length+' page'+(sheets.length===1?'':'s');fit()
}
function fit(){percent.textContent=scale+'%';for(let c of pages.children)c.style.width=Math.min(816,pages.clientWidth*.89)*scale/100+'px'}
function zoom(n){scale=Math.max(50,Math.min(200,scale+n));fit()}
function toggle(){document.body.classList.toggle('full');mobile.textContent=document.body.classList.contains('full')?'Edit':'Preview';fit()}
window.onresize=fit
async function exportPDF(){try{await waitForAssets()}catch{return alert("A picture or equation failed to load. Remove it and try again.")}
let pdf=new jspdf.jsPDF({unit:'pt',format:'letter'}),n=0
render(4,c=>{if(n++)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.97),'JPEG',0,0,612,792)})
pdf.save((data.fields[4]+' - Class '+data.fields[3]+' - '+data.fields[2]).replace(/[^\w .-]/g,'_')+'.pdf')
}
download.disabled=true;logo.onload=()=>{download.disabled=false;preview()};logo.onerror=()=>{download.disabled=false;alert('School logo unavailable')};logo.src='./logo.png';init()


