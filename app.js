const $=i=>document.getElementById(i),P=$('page');let cur=null,timer=null,lang='km',db;
const FONTS=[['Noto Serif Khmer','"Noto Serif Khmer",serif'],['Noto Sans Khmer','"Noto Sans Khmer",sans-serif'],['Moul','"Moul","Noto Sans Khmer",serif'],['Moulpali','"Moulpali","Noto Sans Khmer",serif'],['Battambang','"Battambang","Noto Sans Khmer",serif'],['Bokor','"Bokor","Noto Sans Khmer",serif'],['Siemreap','"Siemreap","Noto Sans Khmer",serif'],['Content','"Content","Noto Sans Khmer",serif'],['Hanuman','"Hanuman","Noto Sans Khmer",serif'],['Koulen','"Koulen","Noto Sans Khmer",serif'],['Dangrek','"Dangrek","Noto Sans Khmer",serif'],['Fasthand','"Fasthand","Noto Sans Khmer",serif'],['Odor Mean Chey','"Odor Mean Chey","Noto Sans Khmer",serif'],['Suwannaphum','"Suwannaphum","Noto Sans Khmer",serif'],['Preahvihear','"Preahvihear","Noto Sans Khmer",serif'],['Angkor','"Angkor","Noto Sans Khmer",serif'],['Bayon','"Bayon","Noto Sans Khmer",serif'],['Chenla','"Chenla","Noto Sans Khmer",serif'],['Arial','Arial,"Noto Sans Khmer",sans-serif'],['Times New Roman','"Times New Roman","Noto Serif Khmer",serif'],['Georgia','Georgia,"Noto Serif Khmer",serif'],['Verdana','Verdana,"Noto Sans Khmer",sans-serif'],['Tahoma','Tahoma,"Noto Sans Khmer",sans-serif']];
const SIZES=[8,9,10,11,12,14,16,18,20,22,24,26,28,32,36,48,72];
const T={'កិច្ចការផ្ទះ':'<h1 style="text-align:center">កិច្ចការផ្ទះ</h1><p>ឈ្មោះ៖ ........ ថ្នាក់៖ ........ កាលបរិច្ឆេទ៖ ........</p><p>សំណួរទី១៖ </p>',
'របាយការណ៍':'<h1 style="text-align:center">របាយការណ៍</h1><h2>១. សេចក្តីផ្តើម</h2><p></p><h2>២. ខ្លឹមសារ</h2><p></p><h2>៣. សេចក្តីសន្និដ្ឋាន</h2><p></p>',
'ឯកសារស្រាវជ្រាវ':'<h1 style="text-align:center">ចំណងជើងស្រាវជ្រាវ</h1><p style="text-align:center">អ្នកនិពន្ធ៖ ........</p><h2>សេចក្តីសង្ខេប</h2><p></p><h2>វិធីសាស្ត្រ</h2><p></p><h2>លទ្ធផល</h2><p></p><h2>ឯកសារយោង</h2><p></p>',
'លិខិតស្នើសុំ':'<p style="text-align:center"><b>ព្រះរាជាណាចក្រកម្ពុជា<br>ជាតិ សាសនា ព្រះមហាក្សត្រ</b></p><p>កម្មវត្ថុ៖ ........</p><p>សូមគោរពជូន ........</p><p>ខ្ញុំបាទ/នាងខ្ញុំ ........ សូមស្នើសុំ ........</p>',
'ប្រវត្តិរូបសង្ខេប (CV)':'<h1>ឈ្មោះ / Name</h1><p>Phone · Email</p><h2>ការអប់រំ / Education</h2><p></p><h2>បទពិសោធន៍ / Experience</h2><p></p><h2>ជំនាញ / Skills</h2><p></p>',
'កិច្ចការសាលា':'<h1>កិច្ចការសាលា</h1><p>មុខវិជ្ជា៖ ........</p><p></p>',
'កំណត់ត្រាមេរៀន':'<h1>កំណត់ត្រាមេរៀន</h1><p>មុខវិជ្ជា៖ ........ ថ្ងៃទី៖ ........</p><ul><li></li></ul>'};
const HELP=['របៀបបង្កើតឯកសារថ្មី៖ ចុច «បង្កើតឯកសារថ្មី»។','របៀបវាយអក្សរខ្មែរ៖ ប្តូរក្តារចុចទៅភាសាខ្មែរ ហើយចុចលើទំព័រ រួចវាយ។','របៀបវាយអក្សរអង់គ្លេស៖ ប្តូរក្តារចុចទៅ English ហើយវាយបន្តក្នុងទំព័រដដែល។','របៀបប្តូរពុម្ពអក្សរ៖ ជ្រើសអក្សរ រួចជ្រើសពុម្ពអក្សរក្នុងបញ្ជី។','របៀបប្តូរទំហំអក្សរ៖ ជ្រើសអក្សរ រួចជ្រើសទំហំ ឬវាយលេខ pt។','របៀបធ្វើអក្សរដិត៖ ជ្រើសអក្សរ រួចចុចប៊ូតុង B។','របៀបតម្រឹមអត្ថបទ៖ ចុចក្នុងកថាខណ្ឌ រួចចុចប៊ូតុងតម្រឹម។','របៀបបង្កើតទំព័រ A4៖ ទំព័រ A4 មានស្រាប់ (ផ្ទាំង «ទំព័រ» ដើម្បីកែរឹម/ទិសដៅ)។','របៀបរក្សាទុកឯកសារ៖ រក្សាទុកដោយស្វ័យប្រវត្តិ ឬចុច «រក្សាទុក»។','របៀបទាញយក Word៖ ចុច «ទាញយក» → Word (.docx)។','របៀបទាញយក PDF៖ ចុច «ទាញយក» → PDF។ នៅលើ iPhone ចុច «ចែករំលែក / រក្សាទុក PDF» រួចជ្រើស Save to Files ដើម្បីរក្សាទុក ឬ Telegram ដើម្បីផ្ញើ។','របៀបបម្រុងទុកឯកសារ៖ ទំព័រដើម → «នាំចេញឯកសារបម្រុងទុក»។','របៀបប្រើកម្មវិធីដោយគ្មានអ៊ីនធឺណិត៖ បើកកម្មវិធីម្តងដោយមានអ៊ីនធឺណិត រួចដំឡើងជា App; បន្ទាប់មកប្រើដោយគ្មានអ៊ីនធឺណិតបាន។'];
const msg=(t)=>{$('status').textContent=t};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
// ---------- IndexedDB ----------
const open=()=>new Promise((res,rej)=>{const r=indexedDB.open('khmerword',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const tx=(m,f)=>new Promise((res,rej)=>{const t=db.transaction('docs',m),r=f(t.objectStore('docs'));t.oncomplete=()=>res(r.result);t.onerror=t.onabort=()=>rej(t.error)});
const all=()=>tx('readonly',s=>s.getAll()),put=d=>tx('readwrite',s=>s.put(d)),get=i=>tx('readonly',s=>s.get(i)),del=i=>tx('readwrite',s=>s.delete(i));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// ---------- documents ----------
function pageOf(){return{or:$('or').value,mt:+$('mt').value,mb:+$('mb').value,ml:+$('ml').value,mr:+$('mr').value,pn:$('pn').checked}}
function applyPage(p){p=p||{or:'p',mt:25,mb:25,ml:30,mr:20,pn:true};$('or').value=p.or;['mt','mb','ml','mr'].forEach(k=>$(k).value=p[k]);$('pn').checked=p.pn;layout()}
const MM=3.7795,GAP=18;let pt;
function dims(){const p=pageOf(),l=p.or=='l';return{p,l,pw:(l?297:210)*MM,ph:(l?210:297)*MM,mt:p.mt*MM,mb:p.mb*MM}}
function layout(){const d=dims(),p=d.p,s=P.style;s.setProperty('--pw',d.pw+'px');s.setProperty('--ph',d.ph+'px');s.setProperty('--gap',GAP+'px');s.setProperty('--mt',p.mt+'mm');s.setProperty('--mb',p.mb+'mm');s.setProperty('--ml',p.ml+'mm');s.setProperty('--mr',p.mr+'mm');
 $('pgs').textContent='@media print{@page{size:A4 '+(d.l?'landscape':'portrait')+';margin:'+[p.mt,p.mr,p.mb,p.ml].map(x=>x+'mm').join(' ')+'}}';paginate()}
function count(){clearTimeout(pt);pt=setTimeout(paginate,120)}
function paginate(){const d=dims(),per=d.ph+GAP,ch=d.ph-d.mt-d.mb,k=[...P.children];k.forEach(e=>e.style.removeProperty('--pb'));let last=0;
 k.forEach(e=>{const t=e.offsetTop,h=e.offsetHeight,pg=Math.floor(t/per),end=pg*per+d.ph-d.mb;let pb=0;
  if(t+h>end+.5&&(h<=ch||t>=end))pb=(pg+1)*per+d.mt-t;else if(t<pg*per+d.mt-1)pb=pg*per+d.mt-t;
  if(pb>0)e.style.setProperty('--pb',pb+'px');last=Math.max(last,e.offsetTop+e.offsetHeight)});
 const n=Math.max(1,Math.floor((last-1)/per)+1);P.style.height=(n*per-GAP)+'px';zoomApply();$('pgc').textContent='ទំព័រ / Pages: '+n;refreshX()}
function zoomFactor(){const d=dims();return(innerWidth<740?(innerWidth-12)/d.pw:1)*(+$('zm').value/100)}
function zoomApply(anchor){const d=dims(),z=zoomFactor(),wrap=$('wrap'),sheet=$('sheet');P.style.transform='scale('+z+')';sheet.style.width=d.pw*z+'px';sheet.style.height=P.offsetHeight*z+'px';
 if(anchor){const wr=wrap.getBoundingClientRect(),sr=sheet.getBoundingClientRect(),left=sr.left-wr.left+wrap.scrollLeft,top=sr.top-wr.top+wrap.scrollTop;wrap.scrollLeft=left+anchor.x*z-(anchor.clientX-wr.left);wrap.scrollTop=top+anchor.y*z-(anchor.clientY-wr.top)}}
addEventListener('resize',()=>zoomApply());
const clean=()=>P.innerHTML.replace(/--pb:[^;"]*;?/g,'').replace(/ style=""/g,'');
function active(){try{document.querySelectorAll('[data-c]').forEach(b=>{
 const c=b.dataset.c;
 if(!/^(bold|italic|underline|strikeThrough|insert(Unordered|Ordered)List|justify[A-Za-z]+)$/.test(c)){b.classList.remove('act');return}
 let on=false;
 try{on=document.queryCommandState(c)}catch{}
 b.classList.toggle('act',!!on);
});
 const s=getSelection();
 if(s.rangeCount&&P.contains(s.anchorNode)){
  const node=s.anchorNode,el=node.nodeType===1?node:node.parentElement;
  if(el){
   const family=getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g,'').trim(),ff=$('ff');
   const font=FONTS.find(f=>f[0].toLowerCase()===family.toLowerCase());
   ff.querySelectorAll('option[data-current-font]').forEach(o=>o.remove());
   if(font)ff.value=font[1];
   else if(family){const option=new Option(family,family);option.dataset.currentFont='true';ff.add(option);ff.value=family}
  }
 }
}catch{}}

async function save(manual){if(!cur)return;clearTimeout(timer);msg('កំពុងរក្សាទុក...');
 try{cur.name=$('dname').value||'ឯកសារគ្មានឈ្មោះ';cur.html=clean();cur.page=pageOf();cur.modified=Date.now();await put(cur);localStorage.setItem('last',cur.id);msg('បានរក្សាទុករួចរាល់');}
 catch(e){msg('មិនអាចរក្សាទុកបានទេ');if(manual)info('មិនអាចរក្សាទុកបានទេ: '+e.message)}}
function dirty(){msg('មិនទាន់រក្សាទុក');count();clearTimeout(timer);timer=setTimeout(save,800)}
function view(ed){setTimeout(setTitle,0);$('top').hidden=!ed;$('home').hidden=ed;$('ed').hidden=!ed;if(!ed)renderList()}
async function showHome(){if(cur)await save();if(history.state&&history.state.ed)history.back();else view(false)}
async function newDoc(html){const t=typeof html=='string'?html:'<p><br></p>';const n=await promptx('ឈ្មោះឯកសារ','ឯកសារថ្មី','សូមដាក់ឈ្មោះឯកសាររបស់អ្នក');if(n===null)return;cur={id:uid(),name:n.trim()||'ឯកសារថ្មី',html:t,page:null,modified:Date.now()};load();await save()}
async function openDoc(id){const d=await get(id);if(d){cur=d;load()}}
function load(){$('dname').value=cur.name;P.innerHTML=cur.html;applyPage(cur.page);view(true);pushEd();setTimeout(()=>{count();P.focus();document.execCommand('styleWithCSS',false,true)},50)}
async function renderList(){const q=$('q').value.toLowerCase(),a=(await all()).sort((x,y)=>y.modified-x.modified).filter(d=>d.name.toLowerCase().includes(q));
 $('list').innerHTML=a.length?'':'<p>មិនទាន់មានឯកសារ។</p>';a.forEach(d=>{const c=document.createElement('div');c.className='card';c.innerHTML='<div><b></b><small>'+new Date(d.modified).toLocaleString()+'</small></div><button>ចម្លង</button><button>លុប</button>';c.querySelector('b').textContent=d.name;
 const[b,x,y]=c.children;b.onclick=()=>openDoc(d.id);x.onclick=async()=>{await put({...d,id:uid(),name:d.name+' (ចម្លង)',modified:Date.now()});renderList()};y.onclick=async()=>{if(await confirmx('លុបឯកសារ?','«'+d.name+'» នឹងត្រូវលុបជាអចិន្ត្រៃយ៍។','លុប',1)){await del(d.id);renderList()}};$('list').append(c)})}
const dupDoc=async()=>{await save();await put({...cur,id:uid(),name:cur.name+' (ចម្លង)',modified:Date.now()});toast('បានចម្លង');$('set').close()};
const renDoc=async()=>{closeAll();const n=await promptx('ប្តូរឈ្មោះឯកសារ',$('dname').value);if(n&&n.trim()){$('dname').value=n.trim();dirty();setTitle()}};
const delDoc=async()=>{if(await confirmx('លុបឯកសារនេះ?','មិនអាចត្រឡប់វិញបានទេ។','លុប',1)){await del(cur.id);cur=null;localStorage.removeItem('last');closeAll();view(false);if(history.state&&history.state.ed)history.back()}};
// ---------- formatting ----------
const dlg=i=>{if(i=='dl'){$('fn').value=$('dname').value}$(i).showModal()};
document.querySelectorAll('[data-c]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{P.focus();document.execCommand(b.dataset.c,false,null);dirty();active();setTimeout(active,0)}});
FONTS.forEach(f=>$('ff').add(new Option(f[0],f[1])));SIZES.forEach(s=>$('fs').add(new Option(s+' pt',s)));$('fs').value=12;
let sel,activeImg=null,moveImg=null,selectionLocked=false,restoringSelection=false;
function rememberSelection(){const s=getSelection();if(s.rangeCount&&P.contains(s.anchorNode))sel=s.getRangeAt(0).cloneRange()}
document.querySelectorAll('#tb,#tabs').forEach(toolbar=>toolbar.addEventListener('pointerdown',()=>{rememberSelection();selectionLocked=true},true));
P.addEventListener('pointerdown',()=>{selectionLocked=false},true);
P.addEventListener('focus',()=>{if(!restoringSelection)selectionLocked=false});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(!selectionLocked&&document.activeElement===P&&s.rangeCount&&P.contains(s.anchorNode)){sel=s.getRangeAt(0).cloneRange();active()}});
function restore(){if(!sel||!P.contains(sel.startContainer)){selectionLocked=false;P.focus();return}const range=sel.cloneRange();selectionLocked=true;restoringSelection=true;P.focus();restoringSelection=false;const s=getSelection();s.removeAllRanges();s.addRange(range);selectionLocked=false}
function setSize(pt){restore();document.execCommand('styleWithCSS',false,false);document.execCommand('fontSize',false,7);document.execCommand('styleWithCSS',false,true);P.querySelectorAll('font[size="7"]').forEach(f=>{const s=document.createElement('span');s.style.fontSize=pt+'pt';s.innerHTML=f.innerHTML;f.replaceWith(s)});dirty()}
$('ff').onchange=e=>{restore();document.execCommand('fontName',false,e.target.value);dirty()};
$('fs').onchange=e=>setSize(e.target.value);$('fsm').onchange=e=>e.target.value>0&&setSize(e.target.value);
$('fc').onchange=e=>{restore();document.execCommand('foreColor',false,e.target.value);dirty()};
$('hc').onchange=e=>{restore();document.execCommand('hiliteColor',false,e.target.value);dirty()};
const blk=()=>{restore();let n=getSelection().anchorNode;while(n&&n!==P&&!(n.nodeType==1&&/^(P|DIV|H\d|LI|TD)$/.test(n.nodeName)))n=n.parentNode;if(n===P){document.execCommand('formatBlock',false,'p');n=getSelection().anchorNode;while(n&&n!==P&&n.nodeName!='P')n=n.parentNode}return n&&n!==P?n:null};
$('ls').onchange=e=>{const b=blk();if(b&&e.target.value){b.style.lineHeight=e.target.value;dirty()}};
$('ps').onchange=e=>{const b=blk();if(b&&e.target.value!==''){b.style.marginBottom=e.target.value+'pt';dirty()}};
$('paste').onclick=async()=>{restore();try{document.execCommand('insertText',false,await navigator.clipboard.readText());dirty()}catch{info('សូមប្រើ Ctrl+V ឬចុចសង្កត់ដើម្បីបិទភ្ជាប់')}};
const walk=(f)=>{const w=document.createTreeWalker(P,4);let n,a=[];while(n=w.nextNode())a.push(n);a.forEach(f)};
$('find').onclick=async()=>{const t=await promptx('ស្វែងរកពាក្យ');if(!t)return;const n=P.textContent.split(t).length-1;info(n?'រកឃើញ '+n+' កន្លែង':'រកមិនឃើញ');window.find&&window.find(t)};
$('repl').onclick=async()=>{const a=await promptx('ពាក្យចាស់');if(!a)return;const b=await promptx('ជំនួសដោយ');if(b===null)return;let c=0;walk(n=>{if(n.nodeValue.includes(a)){c+=n.nodeValue.split(a).length-1;n.nodeValue=n.nodeValue.split(a).join(b)}});info('បានជំនួស '+c);dirty()};
const ins=h=>{restore();document.execCommand('insertHTML',false,h);dirty()};
$('iimg').onclick=()=>$('imgf').click();$('imgf').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>ins('<img src="'+r.result+'">');r.readAsDataURL(f);e.target.value=''};
let skipImageClick=false;
P.addEventListener('click',e=>{if(moveImg||skipImageClick){skipImageClick=false;return}const img=e.target.closest&&e.target.closest('img');activeImg=img&&P.contains(img)?img:null;refreshX()});
function caretAt(x,y){if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);const p=document.caretPositionFromPoint&&document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);r.collapse(true);return r}
P.addEventListener('pointerdown',e=>{if(!moveImg)return;if(e.target===moveImg)return;let r=caretAt(e.clientX,e.clientY);if(!r&&e.target===P){r=document.createRange();r.selectNodeContents(P);r.collapse(false)}if(!r||r.startContainer===moveImg||moveImg.contains(r.startContainer)){toast('សូមជ្រើសទីតាំងផ្សេង');return}e.preventDefault();r.insertNode(moveImg);activeImg=moveImg;moveImg=null;skipImageClick=true;setTimeout(()=>skipImageClick=false,300);dirty();refreshX();toast('បានផ្លាស់ទីរូបភាពរួចរាល់')},true);
function resizeImage(img,factor){moveImg=null;const scale=P.getBoundingClientRect().width/P.offsetWidth||1,cs=getComputedStyle(P),max=Math.max(24,P.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)),w=img.getBoundingClientRect().width/scale;img.style.width=Math.max(24,Math.min(max,w*factor))+'px';img.style.height='auto';dirty()}
function cropValues(){return['ct','cr','cb','cl'].map(id=>+$('crop-'+id).value)}
function updateCropPreview(){const v=cropValues(),img=$('cropPreview');img.style.clipPath='inset('+v[0]+'% '+v[1]+'% '+v[2]+'% '+v[3]+'%)';v.forEach((n,i)=>$('crop-out-'+i).textContent=n+'%')}
function openCrop(){if(!activeImg)return;moveImg=null;['ct','cr','cb','cl'].forEach(id=>{$('crop-'+id).value=0});$('cropPreview').src=activeImg.src;updateCropPreview();$('cropdlg').showModal()}
function applyCrop(){if(!activeImg)return;const v=cropValues(),img=activeImg,w=img.naturalWidth,h=img.naturalHeight,sx=Math.round(w*v[3]/100),sy=Math.round(h*v[0]/100),sw=Math.max(1,w-sx-Math.round(w*v[1]/100)),sh=Math.max(1,h-sy-Math.round(h*v[2]/100)),scale=Math.min(1,4096/Math.max(sw,sh)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));try{const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas is unavailable');ctx.drawImage(img,sx,sy,sw,sh,0,0,canvas.width,canvas.height);img.src=canvas.toDataURL('image/png');$('cropdlg').close();dirty();refreshX()}catch(e){$('cropdlg').close();info('មិនអាចកាត់រូបភាពបានទេ','សូមជ្រើសរូបភាពដែលបានបញ្ចូលក្នុងឯកសារនេះ ហើយព្យាយាមម្ដងទៀត។')}}
['ct','cr','cb','cl'].forEach(id=>$('crop-'+id).oninput=updateCropPreview);
$('crop-cancel').onclick=()=>$('cropdlg').close();$('crop-apply').onclick=applyCrop;
$('itab').onclick=async()=>{const r=+await promptx('ចំនួនជួរដេក',3),c=+await promptx('ចំនួនជួរឈរ',3);if(r>0&&c>0)ins('<table>'+('<tr>'+'<td><br></td>'.repeat(c)+'</tr>').repeat(r)+'</table><p><br></p>')};
$('ipn').onclick=()=>{$('pn').checked=true;dirty();info('លេខទំព័រនឹងបង្ហាញខាងក្រោមទំព័រនីមួយៗក្នុង Word/PDF')};
$('idt').onclick=()=>ins(new Date().toLocaleDateString('km-KH'));
$('ilk').onclick=async()=>{const u=await promptx('តំណភ្ជាប់ (URL)','https://');if(u){restore();document.execCommand('createLink',false,u);dirty()}};
$('ihd').onclick=()=>{restore();document.execCommand('formatBlock',false,'h1');dirty()};
document.querySelectorAll('.mg,#or,#pn').forEach(e=>e.onchange=()=>{layout();dirty()});
function updateZoom(anchor){const z=+$('zm').value;$('zmv').textContent=z+'%';$('zm').setAttribute('aria-valuetext',z+'%');zoomApply(anchor)}
function changeZoom(amount){$('zm').value=Math.max(0,Math.min(500,+$('zm').value+amount));updateZoom()}
$('zm').oninput=()=>updateZoom();
$('zminus').onclick=()=>changeZoom(-10);$('zplus').onclick=()=>changeZoom(10);
$('zreset').onclick=()=>{$('zm').value=100;updateZoom()};
let pinch=null;
const sheet=$('sheet'),wrap=$('wrap');
sheet.addEventListener('touchstart',e=>{
 if(e.touches.length!==2||e.target.closest('button,input,select,textarea'))return;
 const a=e.touches[0],b=e.touches[1],r=sheet.getBoundingClientRect(),distance=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY),z=zoomFactor();
 if(!distance||!z)return;
 const clientX=(a.clientX+b.clientX)/2,clientY=(a.clientY+b.clientY)/2;
 pinch={distance,zoom:Math.max(1,+$('zm').value),x:(clientX-r.left)/z,y:(clientY-r.top)/z,clientX,clientY};
 e.preventDefault()
},{passive:false});
sheet.addEventListener('touchmove',e=>{
 if(e.touches.length!==2||!pinch)return;
 e.preventDefault();
 const a=e.touches[0],b=e.touches[1],distance=Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY);
 $('zm').value=Math.max(1,Math.min(500,Math.round(pinch.zoom*distance/pinch.distance)));
 updateZoom(pinch)
},{passive:false});
sheet.addEventListener('touchend',e=>{if(e.touches.length<2)pinch=null});
sheet.addEventListener('touchcancel',()=>{pinch=null});
P.addEventListener('input',dirty);$('dname').addEventListener('input',dirty);$('fn').addEventListener('input',()=>{$('dname').value=$('fn').value;dirty();setTitle()});$('dname').addEventListener('input',setTitle);
function setTitle(){document.title=(!$('ed').hidden&&$('dname').value.trim())||'Khmer Word'}
P.addEventListener('paste',e=>{e.preventDefault();const t=e.clipboardData.getData('text/plain');document.execCommand('insertText',false,t)});
P.addEventListener('keyup',active);
P.addEventListener('mouseup',active);
P.addEventListener('touchend',()=>setTimeout(active,0));
document.addEventListener('visibilitychange',()=>{document.hidden&&save()});addEventListener('pagehide',()=>save());
document.querySelectorAll('#tabs [data-t]').forEach(b=>b.onclick=()=>{const was=b.classList.contains('on');document.querySelectorAll('#tabs button').forEach(x=>x.classList.remove('on'));$('tb').classList.toggle('shut',was);if(was)return;b.classList.add('on');document.querySelectorAll('.g').forEach(g=>g.classList.toggle('show',g.dataset.g.split(' ').includes(b.dataset.t)))});
$('tb').classList.add('shut');
// ---------- export DOCX ----------
const mm=x=>Math.round(x*56.7),hex=c=>{const m=c&&c.match(/\d+/g);return m&&m.length>=3?m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join(''):null};
function runs(n,st,D){let out=[];n.childNodes.forEach(c=>{if(c.nodeType==3){if(c.nodeValue)out.push(new D.TextRun({text:c.nodeValue,...st}))}else if(c.nodeType==1){const s={...st},t=c.nodeName,cs=c.style;
 if(t=='BR'){out.push(new D.TextRun({break:1}));return}
 if(t=='IMG'){const b=c.src.split(','),u=Uint8Array.from(atob(b[1]),x=>x.charCodeAt(0)),nw=c.naturalWidth||300,nh=c.naturalHeight||200,requested=cs.width.endsWith('px')?parseFloat(cs.width):nw,w=Math.max(1,Math.min(requested,450)),h=Math.round(w*nh/nw);out.push(new D.ImageRun({data:u,transformation:{width:w,height:h}}));return}
 if(/^(B|STRONG|H\d)$/.test(t))s.bold=true;if(/^(I|EM)$/.test(t))s.italics=true;if(t=='U'||t=='A')s.underline={};if(/^(S|STRIKE|DEL)$/.test(t))s.strike=true;
 if(cs.fontWeight=='bold'||+cs.fontWeight>=600)s.bold=true;if(cs.fontStyle=='italic')s.italics=true;const td=cs.textDecorationLine||cs.textDecoration||'';if(/underline/.test(td))s.underline={};if(/line-through/.test(td))s.strike=true;if(t=='FONT'&&c.face){const f=c.face.split(',')[0].replace(/["']/g,'').trim();s.font={ascii:f,hAnsi:f,cs:f,eastAsia:f}}
 if(t=='FONT'&&c.color)s.color=hex(c.color)||c.getAttribute('color').replace('#','');
 if(cs.color)s.color=hex(cs.color)||s.color;if(cs.backgroundColor)s.shading={type:'clear',fill:hex(cs.backgroundColor)||'FFFF00'};
 if(cs.fontFamily){const f=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim();s.font={ascii:f,hAnsi:f,cs:f,eastAsia:f}}
 if(cs.fontSize&&cs.fontSize.endsWith('pt')){s.size=Math.round(parseFloat(cs.fontSize)*2);s.sizeComplexScript=s.size}
 if(/^(UL|OL|TABLE|P|DIV|H\d)$/.test(t))return;out=out.concat(runs(c,s,D))}});return out}
function blocks(root,D,list){const out=[];root.childNodes.forEach(n=>{if(n.nodeType==3){if(n.nodeValue.trim())out.push(new D.Paragraph({children:runs({childNodes:[n]},{},D)}));return}if(n.nodeType!=1)return;const t=n.nodeName,s=n.style;
 const base={font:{ascii:'Noto Serif Khmer',hAnsi:'Noto Serif Khmer',cs:'Noto Serif Khmer',eastAsia:'Noto Serif Khmer'},size:24,sizeComplexScript:24};
 const al={left:'LEFT',center:'CENTER',right:'RIGHT',justify:'JUSTIFIED'}[s.textAlign],opt=()=>({alignment:al&&D.AlignmentType[al],spacing:{line:s.lineHeight?Math.round(parseFloat(s.lineHeight)*240):undefined,after:s.marginBottom?Math.round(parseFloat(s.marginBottom)*20):120}});
 if(/^H[1-3]$/.test(t)){const z={H1:32,H2:28,H3:24}[t]*1;out.push(new D.Paragraph({...opt(),children:runs(n,{...base,size:z*2-(t=='H1'?0:0)},D)}));return}
 if(t=='UL'||t=='OL'){n.querySelectorAll(':scope>li').forEach(li=>out.push(new D.Paragraph({children:runs(li,base,D),...(t=='UL'?{bullet:{level:0}}:{numbering:{reference:'num',level:0}})})));return}
 if(t=='TABLE'){out.push(new D.Table({width:{size:100,type:D.WidthType.PERCENTAGE},rows:[...n.rows].map(r=>new D.TableRow({children:[...r.cells].map(c=>new D.TableCell({children:[new D.Paragraph({children:runs(c,base,D)})]}))}))}));return}
 if(t=='P'||t=='DIV'||t=='BLOCKQUOTE'){if(n.querySelector('p,div,ul,ol,table')&&t!='P')out.push(...blocks(n,D));else out.push(new D.Paragraph({...opt(),children:runs(n,base,D)}))}
 else out.push(new D.Paragraph({children:runs({childNodes:[n]},base,D)}))});return out}
async function mkDocx(){const D=window.docx,p=pageOf(),l=p.or=='l',content=P.cloneNode(true);
 for(const svg of content.querySelectorAll('svg.ai-flowchart')){const img=document.createElement('img');img.src=await svgPng(svg);img.style.width='100%';svg.replaceWith(img)}
 const foot=p.pn?{default:new D.Footer({children:[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({children:[D.PageNumber.CURRENT]})]})]})}:undefined;
 const doc=new D.Document({numbering:{config:[{reference:'num',levels:[{level:0,format:'decimal',text:'%1.',alignment:'left'}]}]},sections:[{properties:{page:{size:{width:11906,height:16838,orientation:l?D.PageOrientation.LANDSCAPE:D.PageOrientation.PORTRAIT},margin:{top:mm(p.mt),bottom:mm(p.mb),left:mm(p.ml),right:mm(p.mr)}}},footers:foot,children:blocks(content,D)}]});
 return D.Packer.toBlob(doc)}
async function expDocx(){try{await save();const b=await mkDocx();closeAll();MOB?await readyFile(b,fname()+'.docx','Word'):(dl(b,fname()+'.docx'),toast('ទាញយក Word បានជោគជ័យ ✓'))}catch(e){info('មិនអាចទាញយក Word បានទេ',e.message)}}
async function expPdf(){closeAll();await save();if(MOB)return pdfImg();await document.fonts.ready;document.title=fname();setTimeout(()=>print(),200)}
function dl(b,n){const a=document.createElement('a'),url=URL.createObjectURL(b);a.href=url;a.download=n;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},60000)}
// ---------- backup ----------
async function exportBackup(){const d=await all();dl(new Blob([JSON.stringify({app:'khmerword',v:1,docs:d})],{type:'application/json'}),'khmer-word-backup-'+new Date().toISOString().slice(0,10)+'.json');$('set').open&&$('set').close()}
$('bk').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!='khmerword')throw 0;const ex=new Set((await all()).map(d=>d.id));let a=0,c=0;
 for(const d of j.docs){if(ex.has(d.id)){c++;if(await confirmx('«'+d.name+'» មានរួចហើយ','នាំចូលជាច្បាប់ចម្លង? (មិនសរសេរជាន់លើឯកសារចាស់ទេ)','នាំចូល'))await put({...d,id:uid(),name:d.name+' (ស្ដារ)'}),a++}else{await put(d);a++}}
 info('បានស្ដារ '+a+' ឯកសារ (ស្ទួន '+c+')');renderList()}catch{info('ឯកសារបម្រុងទុកមិនត្រឹមត្រូវ')}};
// ---------- lang / init ----------
function setLang(l){lang=l;document.documentElement.lang=l;document.querySelectorAll('[data-en]').forEach(e=>{const t=[...e.childNodes].find(n=>n.nodeType==3&&n.nodeValue.trim());if(!t)return;if(!e.dataset.km)e.dataset.km=t.nodeValue;t.nodeValue=l=='en'?e.dataset.en:e.dataset.km});document.querySelectorAll('[data-enph]').forEach(e=>{if(!e.dataset.kph)e.dataset.kph=e.placeholder;e.placeholder=l=='en'?e.dataset.enph:e.dataset.kph});localStorage.setItem('lang',l);document.querySelectorAll('.segl button').forEach(b=>b.classList.toggle('act',(b.textContent=='English')==(l=='en')))}
async function storage(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();const e=await navigator.storage.estimate();if(e.quota&&e.usage/e.quota>.8){$('stor').hidden=false;$('stor').textContent='ទំហំផ្ទុកជិតពេញ! សូមបម្រុងទុក និងលុបឯកសារមិនចាំបាច់។'}}catch{}}
// ---------- iOS-style modals, naming, back button, Telegram ----------
function icon(name){
 const paths={
  share:['M12 16V4m0 0 4 4m-4-4L8 8','M5 12v7h14v-7'],
  download:['M12 4v12m0 0 4-4m-4 4-4-4','M5 16v4h14v-4'],
  edit:['M12 20h9','M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z'],
  trash:['M3 6h18','M8 6V4h8v2','M19 6l-1 14H6L5 6','M10 11v5m4-5v5'],
  close:['M5 5l14 14','M19 5 5 19'],
  sparkle:['M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z','M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z'],
  question:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z','M9.6 9a2.5 2.5 0 1 1 4.3 1.8c-1.1 1-1.9 1.4-1.9 3','M12 17.5v.1'],
  list:['M9 6h12M9 12h12M9 18h12','M4 6h.01M4 12h.01M4 18h.01'],
  copy:['M8 8V4h12v12h-4','M4 8h12v12H4z'],
  document:['M6 3h8l5 5v13H6z','M14 3v5h5','M9 13h7M9 17h7'],
  crop:['M8 3v13a2 2 0 0 0 2 2h11','M3 8h13a2 2 0 0 1 2 2v11'],
  move:['M12 3v18m0-18-3 3m3-3 3 3m-3 15-3-3m3 3 3-3M3 12h18m-18 0 3-3m-3 3 3 3m15-3-3-3m3 3-3 3'],
  resize:['M4 20 20 4m-8 0h8v8m-16 0v8h8']
 };
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','btn-icon');svg.setAttribute('aria-hidden','true');
 paths[name].forEach(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.8');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');svg.append(p)});
 return svg
}
function setIconLabel(button,name,label){button.replaceChildren(icon(name),document.createTextNode(label))}
function modal(o){return new Promise(res=>{const d=$('ios');d.className=o.sheet?'sheet':'alert';d.innerHTML='<div class="mb"><b></b><p></p>'+(o.input?'<input>':'')+'</div><div class="mbt"></div>';
 const b=d.querySelector('b'),p=d.querySelector('p'),inp=d.querySelector('input'),bt=d.querySelector('.mbt');b.textContent=o.title||'';p.textContent=o.msg||'';b.hidden=!o.title;p.hidden=!o.msg;
 if(inp){inp.value=o.value===undefined?'':o.value;inp.onkeydown=e=>{if(e.key=='Enter')end(inp.value)}}let done=false;const end=v=>{if(done)return;done=true;d.close();res(v)};
 o.buttons.forEach(x=>{const e=document.createElement('button');e.className=x.c||'';if(x.i)e.append(icon(x.i));e.append(document.createTextNode(x.t));e.onclick=()=>end(x.v===undefined?(inp?inp.value:true):x.v);bt.append(e)});
 d.oncancel=e=>{e.preventDefault();end(inp?null:false)};if(o.sheet){const x=document.createElement('button');x.className='x';x.setAttribute('aria-label','Close dialog');x.append(icon('close'));x.onclick=()=>end(false);d.prepend(x)}d.showModal();inp&&inp.focus()})}
const info=(t,m)=>modal({title:t,msg:m,buttons:[{t:'យល់ព្រម',c:'b'}]});
const confirmx=(t,m,ok,danger)=>modal({title:t,msg:m,buttons:[{t:'បោះបង់',v:false},{t:ok||'យល់ព្រម',c:danger?'r b':'b',v:true}]});
const promptx=(t,v,m)=>modal({title:t,msg:m,input:1,value:v,buttons:[{t:'បោះបង់',v:null},{t:'យល់ព្រម',c:'b'}]});
const closeAll=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
const fname=()=>(($('dname').value||'document')).replace(/[\\/:*?"<>|]+/g,'').trim().slice(0,60)||'document';
function pushEd(){if(!(history.state&&history.state.ed))history.pushState({ed:1},'')}
addEventListener('popstate',async()=>{if(document.querySelector('dialog[open]')){closeAll();if(!$('ed').hidden)pushEd();return}if(cur&&!$('ed').hidden){await save();view(false)}});
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const MOB=IOS||/Android/.test(navigator.userAgent);
const loadJs=s=>(window.__l=window.__l||{})[s]||(window.__l[s]=new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.append(e)}));
async function pdfImg(){toast('កំពុងបង្កើត PDF...');try{await Promise.all([loadJs('vendor/html2canvas.min.js'),loadJs('vendor/jspdf.umd.min.js'),document.fonts.ready]);
 const d=dims(),per=d.ph+GAP,n=Math.max(1,Math.round((P.offsetHeight+GAP)/per)),o=d.l?'l':'p',pdf=new window.jspdf.jsPDF({orientation:o,unit:'pt',format:'a4',compress:true}),W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
 const fonts=new Set();
 [P,...P.querySelectorAll('*')].forEach(el=>{const s=getComputedStyle(el),family=s.fontFamily.split(',')[0].replace(/["']/g,'').trim(),weight=s.fontWeight;if(family)fonts.add((weight||'400')+' 16px "'+family+'"')});
 await Promise.all([...fonts].map(req=>document.fonts.load(req,P.textContent).catch(()=>{})));
 for(let k=0;k<n;k++){const host=document.createElement('div');host.style.cssText='position:fixed;left:0;top:0;z-index:5;pointer-events:none;width:'+d.pw+'px;height:'+d.ph+'px;overflow:hidden;background:#fff';
  const cl=P.cloneNode(true);cl.contentEditable='false';cl.spellcheck=false;cl.lang='km';cl.dir='ltr';cl.style.cssText+=';transform:none;position:absolute;left:0;top:'+(-k*per)+'px;text-rendering:optimizeLegibility;-webkit-text-size-adjust:100%;font-kerning:normal;font-variant-ligatures:common-ligatures contextual;font-feature-settings:"liga" 1,"clig" 1,"ccmp" 1,"kern" 1';
  cl.querySelectorAll('*').forEach(el=>{el.style.textRendering='optimizeLegibility';el.style.webkitTextSizeAdjust='100%';el.style.fontKerning='normal';el.style.fontVariantLigatures='common-ligatures contextual';el.style.fontFeatureSettings='"liga" 1,"clig" 1,"ccmp" 1,"kern" 1'});
  host.append(cl);document.body.append(host);
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  let c;
  try{
   c=await html2canvas(host,{scale:IOS?2:2,backgroundColor:'#fff',logging:false,useCORS:false,allowTaint:false,scrollX:0,scrollY:0,windowWidth:d.pw,windowHeight:d.ph,onclone(doc){const root=doc.body.querySelector('#page');if(root){root.lang='km';root.dir='ltr';root.style.textRendering='optimizeLegibility';root.style.webkitTextSizeAdjust='100%';root.style.fontKerning='normal';root.querySelectorAll('*').forEach(el=>{el.style.textRendering='optimizeLegibility';el.style.webkitTextSizeAdjust='100%';el.style.fontKerning='normal'})}}});
  }finally{host.remove()}
  if(k)pdf.addPage('a4',o);
  let image;
  let format='PNG';
  try{image=c.toDataURL('image/png')}catch{format='JPEG';image=c.toDataURL('image/jpeg',0.92)}
  pdf.addImage(image,format,0,0,W,H);c.width=c.height=0}
 await readyFile(pdf.output('blob'),fname()+'.pdf','PDF')}catch(e){info('មិនអាចបង្កើត PDF បានទេ',e.message)}}
async function readyFile(blob,name,kind){const f=new File([blob],name,{type:blob.type});
 if(IOS)return iosFileReady(f,name,blob,kind);
 const v=await modal({sheet:1,title:kind+' រួចរាល់ ✓',msg:'«'+name+'»',buttons:[{t:'ចែករំលែក '+kind+' ទៅកាន់ Telegram',i:'share',c:'b share',v:'s'},{t:'រក្សាទុក '+kind+' ក្នុង File',i:'download',c:'b',v:'d'},{t:'បិទ',i:'close',c:'c',v:false}]});
 if(v=='d')return dl(blob,name);if(v!='s')return;
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name=='AbortError')return;info('មិនអាចបើកការចែករំលែកបានទេ',e.message);return}
 dl(blob,name)}
function iosFileReady(file,name,blob,kind){
 const d=$('ios');d.className='sheet';d.innerHTML='';
 const box=document.createElement('div');box.className='mb';
 const title=document.createElement('b');title.textContent=kind+' រួចរាល់';
 const text=document.createElement('p');text.textContent='ជ្រើស Telegram ដើម្បីចែករំលែក ឬ Save to Files ដើម្បីរក្សាទុក។';
 box.append(title,text);
 const buttons=document.createElement('div');buttons.className='mbt';
 const share=document.createElement('button');share.className='b';setIconLabel(share,'share','ចែករំលែក '+kind+' ទៅកាន់ Telegram');
 const shareFile=()=>{
  if(!navigator.share||(navigator.canShare&&!navigator.canShare({files:[file]}))){d.close();dl(blob,name);return}
  let task;
  try{task=navigator.share({files:[file]})}
  catch(e){d.close();info('មិនអាចចែករំលែកឯកសារបានទេ',e.message);return}
  d.close();
  Promise.resolve(task).catch(e=>{if(e.name!='AbortError')info('មិនអាចចែករំលែកឯកសារបានទេ','សូមពិនិត្យថា Safari អាចចែករំលែកឯកសារនេះបាន ហើយព្យាយាមម្ដងទៀត។')});
 };
 share.onclick=shareFile;
 const download=document.createElement('button');setIconLabel(download,'download','រក្សាទុក '+kind+' ក្នុង File');download.onclick=shareFile;
 const close=document.createElement('button');close.className='c';setIconLabel(close,'close','បិទ');close.onclick=()=>d.close();
 buttons.append(share,download,close);d.append(box,buttons);d.showModal();
}
async function saveSheet(){await save(true);const v=await modal({sheet:1,title:'បានរក្សាទុករួចរាល់ ✓',msg:'«'+$('dname').value+'» ត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។',buttons:[{t:'ទាញយកជា Word (.docx)',c:'b',v:'w'},{t:'ទាញយកជា PDF (.pdf)',c:'b',v:'p'},{t:'បិទ',i:'close',c:'c',v:false}]});if(v=='w')expDocx();else if(v=='p')expPdf()}
(async()=>{history.replaceState({home:1},'');Object.entries(T).forEach(([k,v])=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>newDoc(v);$('tpls').append(b)});
 HELP.forEach(h=>{const li=document.createElement('li');li.textContent=h;$('hl').append(li)});$('q').oninput=renderList;
 try{db=await open()}catch{info('មិនអាចបើកការផ្ទុកក្នុង Browser បានទេ');return}
 storage();setLang(localStorage.getItem('lang')||'km')
 const last=localStorage.getItem('last');if(last){const d=await get(last);if(d){cur=d;load()}else view(false)}else view(false);
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})})();

// ---------- remove (x) buttons on images & tables ----------
function refreshX(){
 const L=$('xl');if(!L)return;L.replaceChildren();
 if(activeImg&&!P.contains(activeImg)){activeImg=null;moveImg=null}
 const s=$('sheet').getBoundingClientRect();
 const makeButton=(name,label,fn,klass,shortLabel)=>{const b=document.createElement('button');b.type='button';b.className=(klass||'')+(shortLabel?' img-action':'');b.title=label;b.setAttribute('aria-label',label);b.append(icon(name));if(shortLabel)b.append(document.createTextNode(shortLabel));b.onpointerdown=e=>e.stopPropagation();b.onclick=e=>{e.preventDefault();e.stopPropagation();fn()};return b};
 P.querySelectorAll('img,table').forEach(el=>{
  const r=el.getBoundingClientRect(),left=r.left-s.left,top=r.top-s.top;
  if(el===activeImg){
   const outline=document.createElement('div');outline.className='img-highlight';outline.style.left=left+'px';outline.style.top=top+'px';outline.style.width=r.width+'px';outline.style.height=r.height+'px';L.append(outline);
   const tools=document.createElement('div');tools.className='img-tools';tools.style.left=Math.max(0,Math.min(left,s.width-270))+'px';tools.style.top=Math.max(4,top-44)+'px';
   const smaller=document.createElement('button');smaller.type='button';smaller.textContent='−';smaller.title='បន្ថយទំហំ';smaller.setAttribute('aria-label','បន្ថយទំហំរូបភាព');smaller.onclick=e=>{e.preventDefault();e.stopPropagation();resizeImage(el,.9)};
   const larger=document.createElement('button');larger.type='button';larger.textContent='+';larger.title='បង្កើនទំហំ';larger.setAttribute('aria-label','បង្កើនទំហំរូបភាព');larger.onclick=e=>{e.preventDefault();e.stopPropagation();resizeImage(el,1.1)};
   tools.append(smaller,larger,makeButton('crop','កាត់រូបភាព',openCrop,'','កាត់'),makeButton('move','ផ្លាស់ទីរូបភាព',()=>{moveImg=moveImg===el?null:el;toast(moveImg?'ចុចទីតាំងថ្មីសម្រាប់រូបភាព':'បានបោះបង់ការផ្លាស់ទី');refreshX()},moveImg===el?'on':'','ផ្លាស់ទី'));L.append(tools);
   const handle=makeButton('resize','អូសដើម្បីប្តូរទំហំ',()=>{},'img-resize');handle.style.left=(left+r.width-14)+'px';handle.style.top=(top+r.height-14)+'px';
   handle.onclick=e=>{e.preventDefault();e.stopPropagation()};
   handle.onpointerdown=e=>{
    e.preventDefault();e.stopPropagation();
    const scale=P.getBoundingClientRect().width/P.offsetWidth||1,startX=e.clientX,startW=el.getBoundingClientRect().width/scale,cs=getComputedStyle(P),max=Math.max(24,P.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight));
    if(handle.setPointerCapture)handle.setPointerCapture(e.pointerId);
    const move=ev=>{el.style.width=Math.max(24,Math.min(max,startW+(ev.clientX-startX)/scale))+'px';el.style.height='auto'};
    const end=()=>{handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',end);handle.removeEventListener('pointercancel',end);dirty()};
    handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end);
   };
   L.append(handle)
  }
  const remove=document.createElement('button');remove.type='button';remove.className='xb';remove.title='លុប';remove.setAttribute('aria-label','លុប');remove.append(icon('close'));remove.style.left=(r.right-s.left-16)+'px';remove.style.top=(r.top-s.top-12)+'px';remove.onpointerdown=e=>e.stopPropagation();
  remove.onclick=e=>{e.preventDefault();e.stopPropagation();el.remove();if(el===activeImg){activeImg=null;moveImg=null}if(!P.textContent.trim()&&!P.querySelector('img,table'))P.innerHTML='<p><br></p>';dirty();toast('បានលុបរួចរាល់')};L.append(remove)
 })
}
P.addEventListener('load',()=>count(),true);
// ---------- AI writing assistant ----------
const openAI=()=>{$('ai').showModal()};
const aiChip=t=>{$('aiq').value=t;$('aiq').focus()};
const aiCopy=async()=>{try{await navigator.clipboard.writeText($('aio').value);toast('បានចម្លង ✓')}catch{$('aio').select()}};
let pendingAIBlocks=null;
async function aiGo(){const q=$('aiq').value.trim();if(!q)return;const b=$('aigo');b.disabled=true;b.textContent='កំពុងសរសេរចូលក្នុងឯកសារ...';$('aiact').hidden=true;pendingAIBlocks=null;
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),55000);
 try{
  const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},signal:ac.signal,body:JSON.stringify({prompt:q,context:(P.innerText||'').slice(-1500),title:$('dname').value})}),j=await r.json().catch(()=>({}));
  if(r.status==404)throw new Error('route_missing');
  if(j.error=='not_configured')throw new Error('not_configured');
  if(!r.ok)throw new Error(j.error||'AI request failed');
  if(!Array.isArray(j.blocks)||!j.blocks.length)throw new Error('invalid_ai_output');
  pendingAIBlocks=j.blocks;$('aio').value=aiBlocksText(j.blocks);await aiInsert()
 }catch(e){
  const errors={
   not_configured:['មិនទាន់កំណត់ AI API Key','បន្ថែម AI_API_KEY នៅក្នុង Vercel → Project Settings → Environment Variables ហើយ Deploy ម្តងទៀត។'],
   route_missing:['រកមិនឃើញ AI API','កំណត់ Framework Preset ជា Other ហើយ Deploy ម្តងទៀត។ ប្រសិនបើកំពុងសាកល្បង Local សូមប្រើ Flask server។'],
   image_not_configured:['មិនទាន់កំណត់ Image API','កំណត់ AI_IMAGE_PROVIDER ជា gemini ឬ openai នៅក្នុង Vercel។ ប្រសិនបើប្រើ API key ផ្សេង សូមកំណត់ AI_IMAGE_API_KEY ផងដែរ។'],
   image_provider_unsupported:['មិនគាំទ្រ Image API នេះ','ប្រើ AI_IMAGE_PROVIDER ជា gemini ឬ openai នៅក្នុង Vercel។'],
   image_rate_limited:['បានបង្កើតរូបភាពច្រើនពេក','សូមរង់ចាំមុននឹងបង្កើតរូបភាពបន្ថែម។'],
   image_provider_rate_limited:['សេវាបង្កើតរូបភាពកំពុងជាប់កម្រិតកំណត់','សូមរង់ចាំបន្តិច រួចសាកល្បងម្ដងទៀត។'],
   image_provider_auth_failed:['Image API Key មិនត្រឹមត្រូវ','សូមពិនិត្យ AI_IMAGE_PROVIDER និង AI_IMAGE_API_KEY នៅក្នុង Vercel។'],
   image_provider_unavailable:['មិនអាចភ្ជាប់ទៅសេវាបង្កើតរូបភាពបានទេ','សូមពិនិត្យការភ្ជាប់អ៊ីនធឺណិត និងសេវា Image API រួចសាកល្បងម្ដងទៀត។'],
   image_requires_request:['សូមបញ្ជាក់ការស្នើសុំរូបភាព','សូមស្នើ AI ឱ្យបង្កើត ឬបញ្ចូលរូបភាពដោយផ្ទាល់។'],
   image_generation_failed:['មិនអាចបង្កើតរូបភាពបានទេ','សូមពិនិត្យ Image API key, model និងកូតាប្រើប្រាស់ រួចព្យាយាមម្ដងទៀត។'],
   invalid_ai_output:['AI បានឆ្លើយតបក្នុងទម្រង់មិនត្រឹមត្រូវ','សូមកែសម្រួលសំណើ ហើយព្យាយាមម្ដងទៀត។'],
   invalid_request:['សំណើមិនត្រឹមត្រូវ','សូមកែសម្រួលសំណើឱ្យខ្លីជាងនេះ ហើយព្យាយាមម្ដងទៀត។'],
   provider_rate_limited:['សេវា AI កំពុងជាប់កម្រិតកំណត់','សូមរង់ចាំប្រហែលមួយនាទី រួចសាកល្បងម្ដងទៀត។ គម្រោងឥតគិតថ្លៃអាចមានកម្រិតប្រើប្រាស់។'],
   provider_auth_failed:['AI API Key មិនត្រឹមត្រូវ','សូមពិនិត្យ AI_API_KEY, AI_PROVIDER និងសិទ្ធិប្រើ model នៅក្នុង Vercel។'],
   provider_failed:['សេវា AI បានត្រឡប់កំហុស','សូមពិនិត្យ AI_PROVIDER, AI_MODEL និងកូតាប្រើប្រាស់ រួចព្យាយាមម្ដងទៀត។'],
   provider_unavailable:['មិនអាចភ្ជាប់ទៅសេវា AI បានទេ','សូមពិនិត្យអ៊ីនធឺណិត និងស្ថានភាពសេវា AI រួចសាកល្បងម្ដងទៀត។'],
   empty_ai_response:['AI មិនបានផ្ញើចម្លើយមកទេ','សូមសាកល្បងកែសម្រួលសំណើ ឬប្តូរ model នៅក្នុង Vercel។'],
   rate_limited:['បានប្រើ AI ច្រើនពេក','សូមរង់ចាំបន្តិចហើយព្យាយាមម្ដងទៀត។']
  },timed=e.name=='AbortError',networkFailure=e.name=='TypeError'&&/fetch/i.test(e.message),message=errors[e.message];
  const title=timed?'AI អស់ពេលឆ្លើយតប':networkFailure?'មិនអាចភ្ជាប់ទៅ AI server':message?message[0]:'មិនអាចប្រើ AI បានទេ';
  const detail=timed?'សូមព្យាយាមម្ដងទៀត។':networkFailure?'សូមពិនិត្យអ៊ីនធឺណិត។ ប្រសិនបើបើក App ដោយគ្មានអ៊ីនធឺណិត សូមភ្ជាប់បណ្ដាញ រួចបិទបើក ឬ Refresh App ម្ដងទៀត។':message?message[1]:e.message||'សូមពិនិត្យអ៊ីនធឺណិត និងការកំណត់ AI រួចព្យាយាមម្ដងទៀត។';
  pendingAIBlocks=null;info(title,detail)
 }finally{clearTimeout(timer);b.disabled=false;setIconLabel(b,'sparkle','សរសេរចូលឯកសារ')}
}
function aiStyle(){let n=sel&&P.contains(sel.startContainer)?sel.startContainer:(P.lastElementChild||P);const e=n.nodeType==1?n:n.parentElement,cs=getComputedStyle(e);let bl=e;while(bl&&bl!==P&&bl.parentNode!==P)bl=bl.parentNode;const ok=bl&&bl!==P;return{ff:cs.fontFamily,fs:Math.round(parseFloat(cs.fontSize)*.75*2)/2,al:ok?bl.style.textAlign:'',lh:ok?bl.style.lineHeight:'',mb:ok?bl.style.marginBottom:''}}
function aiBlocksText(blocks){return blocks.map(block=>{
 if(block.type=='heading'||block.type=='paragraph')return block.text;
 if(block.type=='list')return block.items.map((item,i)=>(block.ordered?(i+1)+'. ':'• ')+item).join('\n');
 if(block.type=='table')return [block.headers.join(' | '),...block.rows.map(row=>row.join(' | '))].join('\n');
 if(block.type=='flowchart')return block.nodes.map(node=>node.label).join(' → ');
 if(block.type=='image')return '[រូបភាព៖ '+(block.caption||block.alt)+']';
 return ''
}).filter(Boolean).join('\n\n')}
function flowLines(text,max=18){const parts=typeof Intl.Segmenter=='function'?[...new Intl.Segmenter('km',{granularity:'word'}).segment(text)].map(part=>part.segment):text.split(/(\s+)/),lines=[];let line='';
 parts.forEach(part=>{if(line&&Array.from(line+part).length>max){lines.push(line.trim());line=''}if(Array.from(part).length>max){Array.from(part).forEach(char=>{if(Array.from(line).length>=max){lines.push(line);line=''}line+=char})}else line+=part});if(line.trim())lines.push(line.trim());return lines.slice(0,8)}
function flowSvg(block,st){const nodes=block.nodes,indegree=new Map(nodes.map(node=>[node.id,0])),levels=new Map(nodes.map(node=>[node.id,0]));
 block.edges.forEach(edge=>indegree.set(edge.to,indegree.get(edge.to)+1));const outgoing=new Map(nodes.map(node=>[node.id,[]]));block.edges.forEach(edge=>outgoing.get(edge.from).push(edge));
 const queue=nodes.filter(node=>!indegree.get(node.id)).map(node=>node.id),order=[];
 while(queue.length){const id=queue.shift();order.push(id);outgoing.get(id).forEach(edge=>{levels.set(edge.to,Math.max(levels.get(edge.to),levels.get(id)+1));indegree.set(edge.to,indegree.get(edge.to)-1);if(!indegree.get(edge.to))queue.push(edge.to)})}
 if(order.length!==nodes.length)throw new Error('AI returned an invalid flowchart');
 const grouped=new Map();nodes.forEach(node=>{const level=levels.get(node.id);if(!grouped.has(level))grouped.set(level,[]);grouped.get(level).push(node)});
 const rows=[...grouped.entries()].sort((a,b)=>a[0]-b[0]).map(([level,items])=>({level,items,lines:new Map(items.map(node=>[node.id,flowLines(node.label)]))}));
 const width=Math.max(760,Math.max(...rows.map(row=>row.items.length))*210+40),nodeWidth=180,gap=30,top=40,rowGap=90,positions=new Map();let y=top;
 rows.forEach(row=>{const rowHeight=Math.max(72,...row.items.map(node=>row.lines.get(node.id).length*22+28));const rowWidth=row.items.length*nodeWidth+(row.items.length-1)*gap,start=(width-rowWidth)/2+nodeWidth/2,centerY=y+rowHeight/2;
  row.items.forEach((node,i)=>positions.set(node.id,{node,x:start+i*(nodeWidth+gap),y:centerY,height:rowHeight,lines:row.lines.get(node.id)}));y+=rowHeight+rowGap});
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),height=y-top-rowGap+top;
 svg.classList.add('ai-flowchart');svg.setAttribute('viewBox','0 0 '+width+' '+height);svg.setAttribute('role','img');svg.setAttribute('aria-label',block.nodes.map(node=>node.label).join(' → '));svg.setAttribute('width',width);svg.setAttribute('height',height);svg.style.width='100%';svg.style.maxWidth='100%';svg.style.height='auto';svg.style.fontFamily=st.ff;
 const defs=document.createElementNS(svg.namespaceURI,'defs'),marker=document.createElementNS(svg.namespaceURI,'marker'),markerId='arrow-'+uid();marker.setAttribute('id',markerId);marker.setAttribute('viewBox','0 0 10 10');marker.setAttribute('refX','8');marker.setAttribute('refY','5');marker.setAttribute('markerWidth','7');marker.setAttribute('markerHeight','7');marker.setAttribute('orient','auto-start-reverse');
 const arrow=document.createElementNS(svg.namespaceURI,'path');arrow.setAttribute('d','M 0 0 L 10 5 L 0 10 z');arrow.setAttribute('fill','#555');marker.append(arrow);defs.append(marker);svg.append(defs);
 block.edges.forEach(edge=>{const from=positions.get(edge.from),to=positions.get(edge.to),startY=from.y+from.height/2,endY=to.y-to.height/2,mid=(startY+endY)/2,path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d','M '+from.x+' '+startY+' C '+from.x+' '+mid+' '+to.x+' '+mid+' '+to.x+' '+endY);path.setAttribute('fill','none');path.setAttribute('stroke','#555');path.setAttribute('stroke-width','2');path.setAttribute('marker-end','url(#'+markerId+')');svg.append(path);
  if(edge.label){const label=document.createElementNS(svg.namespaceURI,'text');label.setAttribute('x',(from.x+to.x)/2);label.setAttribute('y',mid-5);label.setAttribute('text-anchor','middle');label.setAttribute('font-size','15');label.setAttribute('fill','#222');label.setAttribute('stroke','#fff');label.setAttribute('stroke-width','4');label.setAttribute('paint-order','stroke');label.textContent=edge.label;svg.append(label)}
 });
 nodes.forEach(node=>{const pos=positions.get(node.id),g=document.createElementNS(svg.namespaceURI,'g'),shape=node.shape==='decision'?'polygon':node.shape==='start'||node.shape==='end'?'ellipse':'rect';
  const el=document.createElementNS(svg.namespaceURI,shape);el.setAttribute('fill','#f4f8ff');el.setAttribute('stroke','#3b6ea8');el.setAttribute('stroke-width','2');
  if(shape==='polygon')el.setAttribute('points',[pos.x+','+(pos.y-pos.height/2),pos.x+nodeWidth/2+','+pos.y,pos.x+','+(pos.y+pos.height/2),pos.x-nodeWidth/2+','+pos.y].join(' '));
  else if(shape==='ellipse'){el.setAttribute('cx',pos.x);el.setAttribute('cy',pos.y);el.setAttribute('rx',nodeWidth/2);el.setAttribute('ry',pos.height/2)}
  else{el.setAttribute('x',pos.x-nodeWidth/2);el.setAttribute('y',pos.y-pos.height/2);el.setAttribute('width',nodeWidth);el.setAttribute('height',pos.height);el.setAttribute('rx','8')}
  g.append(el);const text=document.createElementNS(svg.namespaceURI,'text');text.setAttribute('x',pos.x);text.setAttribute('y',pos.y);text.setAttribute('text-anchor','middle');text.setAttribute('dominant-baseline','middle');text.setAttribute('font-family',st.ff);text.setAttribute('font-size','18');text.setAttribute('fill','#111');
  const lines=pos.lines,start=pos.y-((lines.length-1)*22)/2;lines.forEach((line,i)=>{const span=document.createElementNS(svg.namespaceURI,'tspan');span.setAttribute('x',pos.x);span.setAttribute('y',start+i*22);span.textContent=line;text.append(span)});g.append(text);svg.append(g)
 });
 return svg}
function aiNodes(blocks,st){const root=document.createElement('div'),textSpan=(text,bold)=>{const span=document.createElement('span');span.style.fontFamily=st.ff;span.style.fontSize=st.fs+'pt';if(bold)span.style.fontWeight='bold';span.textContent=text;return span};
 blocks.forEach(block=>{
  if(block.type==='heading'){const h=document.createElement('h'+Math.max(1,Math.min(3,block.level||1)));h.append(textSpan(block.text,true));root.append(h);return}
  if(block.type==='paragraph'){const p=document.createElement('p');if(st.al)p.style.textAlign=st.al;if(st.lh)p.style.lineHeight=st.lh;if(st.mb)p.style.marginBottom=st.mb;p.append(textSpan(block.text));root.append(p);return}
  if(block.type==='list'){const list=document.createElement(block.ordered?'ol':'ul');block.items.forEach(item=>{const li=document.createElement('li');li.append(textSpan(item));list.append(li)});root.append(list);return}
  if(block.type==='table'){const table=document.createElement('table'),head=document.createElement('thead'),headerRow=document.createElement('tr');table.style.width='100%';block.headers.forEach(value=>{const th=document.createElement('th');th.append(textSpan(value,true));headerRow.append(th)});head.append(headerRow);table.append(head);
   const body=document.createElement('tbody');block.rows.forEach(row=>{const tr=document.createElement('tr');row.forEach(value=>{const td=document.createElement('td');td.append(textSpan(value));tr.append(td)});body.append(tr)});table.append(body);root.append(table);return}
  if(block.type==='image'){const figure=document.createElement('figure'),img=document.createElement('img');img.src=block.src;img.alt=block.alt;img.style.maxWidth='100%';img.style.height='auto';figure.append(img);if(block.caption){const caption=document.createElement('figcaption');caption.textContent=block.caption;figure.append(caption)}root.append(figure);return}
  if(block.type==='flowchart'){const figure=document.createElement('figure');figure.append(flowSvg(block,st));root.append(figure)}
 });
 return root}
function svgPng(svg){return new Promise((resolve,reject)=>{const markup=new XMLSerializer().serializeToString(svg),url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml;charset=utf-8'})),img=new Image();
  img.onload=()=>{try{const box=svg.viewBox.baseVal,canvas=document.createElement('canvas');canvas.width=box.width*2;canvas.height=box.height*2;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas is unavailable');ctx.scale(2,2);ctx.drawImage(img,0,0,box.width,box.height);resolve(canvas.toDataURL('image/png'))}catch(error){reject(error)}finally{URL.revokeObjectURL(url)}};
  img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Could not render flowchart'))};img.src=url
 })}
async function aiInsert(){const t=$('aio').value.trim();if(!t&&!pendingAIBlocks)return;const blocks=pendingAIBlocks,html=blocks?aiNodes(blocks,aiStyle()).innerHTML:aiTextNodes(t,aiStyle()).innerHTML;$('ai').close();
 if(sel&&P.contains(sel.startContainer)){restore();document.execCommand('insertHTML',false,html)}else{P.insertAdjacentHTML('beforeend',html)}dirty();toast('បានបញ្ចូលក្នុងឯកសារ ✓')}
function aiTextNodes(t,st){const f=document.createElement('div');let ul=null;const mk=(x,b)=>{const s=document.createElement('span');s.style.fontFamily=st.ff;s.style.fontSize=st.fs+'pt';if(b)s.style.fontWeight='bold';s.textContent=x.replace(/\*\*/g,'');return s};
 t.split(/\n+/).map(x=>x.trim()).filter(Boolean).forEach(l=>{const li=l.match(/^[-*•]\s+(.*)/);if(li){if(!ul){ul=document.createElement('ul');f.append(ul)}const e=document.createElement('li');e.append(mk(li[1]));ul.append(e);return}ul=null;
  const h=l.match(/^#+\s+(.*)/),p=document.createElement('p');if(st.al)p.style.textAlign=st.al;if(st.lh)p.style.lineHeight=st.lh;if(st.mb)p.style.marginBottom=st.mb;p.append(mk(h?h[1]:l,!!h));f.append(p)});return f}
