'use strict';
// Fixture records only. All mutable state is scoped to this page.
const $ = id => document.getElementById(id);
const tagColor = {'缺陷':'#e55754','功能':'#3383e8','体验':'#9963df','文档':'#199990','性能':'#cf871b'};
const people = {'Mira':'#9662d3','yuqi':'#087e84','Noah':'#3b73c9','我':'#287c48','Rin':'#a66024','Kai':'#ba4d73'};
const rows = [
 [248,'快速切换工作区时，侧栏仍显示上一个目录','缺陷','Mira','我',8,'12 分钟前','从「书稿」快速切换到「档案」，目录树会短暂显示旧文件。需要在切换时保留新工作区的选择，忽略旧请求的返回。'],
 [247,'支持在命令面板中搜索最近打开的文件','功能','yuqi','Noah',14,'46 分钟前','在搜索建议上方显示最近访问的文件，并用父路径区分同名内容。'],
 [246,'优化大文件的 Markdown 预览速度','性能','Noah','yuqi',5,'2 小时前','超过一万行的文档首次进入预览时，编辑器会短暂停顿。希望先显示可见段落，再完成代码高亮。'],
 [245,'补充 Windows 下的本地构建说明','文档','我','Mira',3,'4 小时前','在贡献指南补充路径含空格时的命令示例，并列出常用构建环境。'],
 [244,'深色模式下，选中文字的背景与搜索命中过于接近','体验','Rin','我',6,'昨天','同时选中文字与搜索时，需要从底色之外识别当前命中。增加轮廓后再测试高对比主题。'],
 [243,'导出 PDF 时保留章节目录和内部链接','功能','Kai','Rin',11,'昨天','目录中的章节标题应能跳到对应页。重复标题各自使用唯一锚点。'],
 [242,'中文输入法选词时会误触发快捷键','缺陷','我','Kai',2,'2 天前','输入拼音并按回车选择候选项，搜索浮层不应提前打开文件。'],
 [241,'为初次使用者增加键盘导航示例','文档','Mira','Noah',4,'3 天前','增加不用鼠标就可以切换文件、打开预览和返回列表的步骤。'],
 [240,'恢复上一次阅读位置','体验','yuqi','我',7,'4 天前','打开文档时恢复当前段落与相对偏移。'],
 [239,'修复文件重命名后标签页重复的问题','缺陷','Noah','Rin',9,'6 天前','文件使用稳定标识，重命名只更新标签文字。']
].map(([id,title,tag,author,owner,comments,time,body])=>({id,title,tag,author,owner,comments,time,body,closed:id<=240}));
let scope='all', closed=false, composing=false, manualTheme=false;
const scopes={all:()=>true,mine:r=>r.owner==='我',written:r=>r.author==='我'};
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
  root.title='负责人 · '+name;
  root.setAttribute('role','img');
  root.setAttribute('aria-label','负责人 '+name);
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
  $('number').textContent='议题 #'+r.id;
  $('subject').textContent=r.title;
  $('info').textContent=[r.closed?'已关闭':'开放',r.author+' 创建于'+r.time,'负责人 '+(r.owner||'未分配'),r.comments+' 条评论'].join(' · ');
  $('body').textContent=r.body||'未填写说明';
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
  meta.append(el('span','sr',r.closed?'已关闭 ':'开放 '),'#'+r.id+' · '+r.author+' · '+r.time);
  center.append(heading,meta);
  const end=el('div','author');
  if(r.owner)end.append(avatar(r.owner));
  const replies=el('span','replies');
  replies.append(icon('bubble'),String(r.comments),el('span','sr',' 条评论'));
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
  $('result').textContent=note+'共 '+visible.length+' 项';
  $('items').replaceChildren(...visible.map(renderRow));
  $('empty').hidden=visible.length!==0;
  if(!visible.length){
    const other=closed?'开放':'已关闭';
    $('empty').querySelector('h2').textContent='没有符合条件的'+(closed?'已关闭':'开放')+'议题';
    $('empty').querySelector('p').textContent=filtered.length
      ? '切换到「'+other+'」可查看 '+filtered.length+' 条匹配结果。'
      : '试试其他关键词，或清除筛选查看全部开放议题。';
  }
}
function reset(){
  scope='all';closed=false;
  $('q').value='';$('tag').value='';
}
function setTheme(dark){
  document.documentElement.dataset.ghui=dark?'dark':'light';
  const button=$('theme');
  button.setAttribute('aria-label',button.title=dark?'切换到浅色':'切换到深色');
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
  $('create').textContent=active?'正在创建…':'创建议题';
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
    $('name').setCustomValidity('请输入议题标题');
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
      $('problem').textContent='模拟创建失败。内容已保留，请重试。';
      $('create').textContent='重试创建';$('create').focus();return;
    }
    const id=rows[0].id+1;
    rows.unshift({id,title,body,closed:false,author:'我',owner:'',comments:0,time:'刚刚',tag:''});
    $('form').reset();$('composer').close();
    render('已创建 #'+id+' · ');
    const created=$('items').querySelector('[data-issue="'+id+'"]');
    if(created)created.focus();
    else $('result').textContent='已创建 #'+id+'，当前筛选未包含此项。';
  },420);
};
render();
