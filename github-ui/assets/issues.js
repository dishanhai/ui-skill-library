'use strict';
// Fixture records only. All mutable state is scoped to this page.
const $ = id => document.getElementById(id);
const tagColor = {'Bug':'#e55754','Feature':'#3383e8','UX':'#9963df','Docs':'#199990','Performance':'#cf871b'};
const people = {'Mira':'#9662d3','yuqi':'#087e84','Noah':'#3b73c9','Me':'#287c48','Rin':'#a66024','Kai':'#ba4d73'};
const rows = [
 [248,'Sidebar shows the previous folder after a quick workspace switch','Bug','Mira','Me',8,'12 minutes ago','Switch quickly from Manuscripts to Archive. The tree briefly shows stale files. Keep the selection in the new workspace and ignore stale responses.'],
 [247,'Search recent files in the command palette','Feature','yuqi','Noah',14,'46 minutes ago','Show recent files above suggestions. Include the parent path to distinguish files with the same name.'],
 [246,'Speed up Markdown previews for large files','Performance','Noah','yuqi',5,'2 hours ago','The editor stalls when opening a preview over 10,000 lines long. Render visible paragraphs first, then finish syntax highlighting.'],
 [245,'Document local builds on Windows','Docs','Me','Mira',3,'4 hours ago','Add command examples for paths containing spaces to the contributor guide and list common build environments.'],
 [244,'Selection and search highlights look alike in dark mode','UX','Rin','Me',6,'yesterday','When searching selected text, mark the current match with more than a fill. Add an outline and retest high contrast themes.'],
 [243,'Preserve the table of contents and internal links in PDF exports','Feature','Kai','Rin',11,'yesterday','Link chapter titles to the correct pages. Assign a unique anchor to each repeated title.'],
 [242,'Chinese IME candidate selection triggers a shortcut','Bug','Me','Kai',2,'2 days ago','Enter Pinyin and press Enter to choose a candidate. The search overlay should wait before opening a file.'],
 [241,'Add keyboard navigation examples for new users','Docs','Mira','Noah',4,'3 days ago','Explain how to switch files, open a preview and return to the list using the keyboard.'],
 [240,'Restore the last reading position','UX','yuqi','Me',7,'4 days ago','Restore the paragraph and its relative offset when reopening a document.'],
 [239,'Prevent duplicate tabs after a file rename','Bug','Noah','Rin',9,'6 days ago','Use a stable file ID. Renaming should update only the tab label.']
].map(([id,title,tag,author,owner,comments,time,body])=>({id,title,tag,author,owner,comments,time,body,closed:id<=240}));
let scope='all', closed=false, composing=false, manualTheme=false;
const scopes={all:()=>true,mine:r=>r.owner==='Me',written:r=>r.author==='Me'};
const icon=(name,cls='')=>{
  const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
  node.setAttribute('aria-hidden','true');
  node.setAttribute('class',cls);
  const use=document.createElementNS(node.namespaceURI,'use');
  use.setAttribute('href','#'+name);
  node.append(use);
  return node;
};
function el(tag,cls='',text=''){
  const item=document.createElement(tag);
  item.className=cls;
  item.textContent=text;
  return item;
}
function avatar(name){
  const root=el('span','avatar');
  root.title='Assignee · '+name;
  root.setAttribute('role','img');
  root.setAttribute('aria-label','Assignee '+name);
  const image=document.createElementNS('http://www.w3.org/2000/svg','svg');
  image.setAttribute('viewBox','0 0 7 7');
  image.setAttribute('aria-hidden','true');
  image.style.cssText='width:100%;height:100%;stroke:none;background:#eceff4;display:block';
  const patterns=['111010101110000','101111010101111','010111101111010','111101111101111','010101101111010','111010111010111'];
  const pattern=patterns[Object.keys(people).indexOf(name)];
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    if(pattern[i*3+Math.min(j,4-j)]!=='1')continue;
    const rect=document.createElementNS(image.namespaceURI,'rect');
    for(const [prop,n] of Object.entries({x:j+1,y:i+1,width:1,height:1,fill:people[name]}))rect.setAttribute(prop,n);
    image.append(rect);
  }
  root.append(image);return root;
}
function showDetails(r){
  $('number').textContent='Issue #'+r.id;
  $('subject').textContent=r.title;
  $('info').textContent=[r.closed?'Closed':'Open',r.author+' opened this '+r.time,'Assignee '+(r.owner||'Unassigned'),r.comments+' comments'].join(' · ');
  $('body').textContent=r.body||'No description provided.';
  $('detail').showModal();
}
function renderRow(r){
  const li=el('li');
  const heading=el('div','rowhead');
  const button=el('button','title',r.title);
  button.dataset.issue=String(r.id);
  button.onclick=()=>showDetails(r);
  button.setAttribute('aria-haspopup','dialog');
  heading.append(button);
  if(r.tag){
    const label=el('span','tag',r.tag);
    label.style.setProperty('--dot',tagColor[r.tag]);
    heading.append(label);
  }
  const center=el('div'),meta=el('div','meta');
  meta.append(el('span','sr',r.closed?'Closed ':'Open '),'#'+r.id+' · '+r.author+' · '+r.time);
  center.append(heading,meta);
  const end=el('div','author');
  if(r.owner)end.append(avatar(r.owner));
  const replies=el('span','replies');
  replies.append(icon('bubble'),String(r.comments),el('span','sr',' comments'));
  end.append(replies);
  li.append(icon(r.closed?'check':'issue',r.closed?'state done':'state'),center,end);
  return li;
}
function render(note=''){
  const word=$('q').value.trim().toLowerCase(),tag=$('tag').value;
  for(const [key,match] of Object.entries(scopes)){
    $(key).setAttribute('aria-pressed',String(key===scope));
    $(key).querySelector('.num').textContent=rows.filter(match).length;
  }
  const filtered=rows.filter(r=>scopes[scope](r)&&(!tag||tag===r.tag)&&
    (r.title+' #'+r.id+' '+r.author).toLowerCase().includes(word));
  for(const key of ['opened','closed']){
    const target=key==='closed';
    $(key).setAttribute('aria-pressed',String(closed===target));
    $(key).querySelector('span').textContent=filtered.filter(r=>r.closed===target).length;
  }
  const visible=filtered.filter(r=>r.closed===closed);
  const order=$('sort').value;
  visible.sort((a,b)=>order==='popular'?b.comments-a.comments:order==='old'?a.id-b.id:b.id-a.id);
  $('result').textContent=note+visible.length+(visible.length===1?' issue':' issues');
  $('items').replaceChildren(...visible.map(renderRow));
  $('empty').hidden=visible.length!==0;
  if(!visible.length){
    const other=closed?'Open':'Closed';
    $('empty').querySelector('h2').textContent='No matching '+(closed?'closed':'open')+' issues';
    $('empty').querySelector('p').textContent=filtered.length
      ? 'Switch to '+other+' to see '+filtered.length+(filtered.length===1?' match.':' matches.')
      : 'Try other keywords or clear the filters to see all open issues.';
  }
}
function reset(){
  scope='all';closed=false;
  $('q').value='';$('tag').value='';
}
function setTheme(dark){
  document.documentElement.dataset.ghui=dark?'dark':'light';
  const button=$('theme');
  button.setAttribute('aria-label',button.title=dark?'Switch to light mode':'Switch to dark mode');
  button.replaceChildren(icon(dark?'sun':'moon'));
}
setTheme(media.matches);
media.addEventListener('change',e=>{if(!manualTheme)setTheme(e.matches)});
$('theme').onclick=()=>{manualTheme=true;setTheme(document.documentElement.dataset.ghui!=='dark')};
for(const key of Object.keys(scopes))$(key).onclick=()=>{scope=key;render()};
$('opened').onclick=()=>{closed=false;render()};
$('closed').onclick=()=>{closed=true;render()};
$('tag').onchange=$('sort').onchange=()=>render();
$('q').oncompositionstart=()=>{composing=true};
$('q').oncompositionend=()=>{composing=false;render()};
$('q').oninput=e=>{if(!composing&&!e.isComposing)render()};
$('reset').onclick=()=>{reset();render();$('q').focus()};
$('dismiss').onclick=()=>$('detail').close();
$('new').onclick=()=>{$('composer').showModal();$('name').focus()};
$('cancel').onclick=$('later').onclick=()=>$('composer').close();
let timer=null;
function pending(active){
  $('create').disabled=active;
  $('create').textContent=active?'Creating…':'Create issue';
  $('name').readOnly=$('desc').readOnly=active;
  $('simulate').disabled=active;
}
function cancelPending(){
  clearTimeout(timer);timer=null;pending(false);
}
$('composer').addEventListener('cancel',cancelPending);
$('composer').addEventListener('close',()=>{if(!$('composer').open)cancelPending()});
$('name').oninput=()=>$('name').setCustomValidity('');
$('form').onsubmit=event=>{
  event.preventDefault();
  if(timer!==null)return;
  const title=$('name').value.trim(),body=$('desc').value;
  if(!title){
    $('name').setCustomValidity('Enter an issue title.');
    $('name').reportValidity();return;
  }
  $('problem').hidden=true;
  const fail=$('simulate').checked;
  pending(true);
  timer=setTimeout(()=>{
    timer=null;pending(false);
    if(!$('composer').open)return;
    if(fail){
      $('simulate').checked=false;
      $('problem').hidden=false;
      $('problem').textContent='Simulated failure. Your draft is safe. Try again.';
      $('create').textContent='Try again';$('create').focus();return;
    }
    const id=rows[0].id+1;
    rows.unshift({id,title,body,closed:false,author:'Me',owner:'',comments:0,time:'just now',tag:''});
    $('form').reset();$('composer').close();
    render('Created #'+id+' · ');
    const created=$('items').querySelector('[data-issue="'+id+'"]');
    if(created)created.focus();
    else $('result').textContent='Created #'+id+'. The current filters hide this issue.';
  },420);
};
render();
