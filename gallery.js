// Photo record, short title, opening elevation and reconstruction notes.
const exhibits=[
 ['1972.95','越窑青瓷盖盒',38,'盖面、侧面和底足分别参照馆藏照片，接缝与侧壁纹理为近似表现。'],
 ['cz-010','蕉叶纹盖罐',13,'沿罐腹转动，观察蕉叶的交叠。盖面和背面的叶片排列为推测。'],
 ['met-42434','鹦鹉纹执壶',11,'侧看壶流与曲柄的弧度。背面纹样、柄的厚度与壶流内部按可见轮廓推测。'],
 ['cz-012','刻花玉壶春瓶',6,'从撇口沿细颈看到梨形腹，比较颈部边饰和腹部刻花。背面纹样为延展。'],
 ['vam-O147291','五瓣花口碗',25,'俯看五瓣口沿，转到低处观察碗壁出筋与圈足。内壁深度按侧面推测。'],
 ['cz-018','莲纹梅瓶',5,'沿瓶肩向下看莲花和花茎的走势。背面花枝与瓶内结构为近似补全。'],
 ['met-39649','波涛龙纹碗',61,'碗心龙纹取自俯视照片。侧壁曲线、外壁釉色与圈足均为推测。'],
 ['cz-052','叶纹梅瓶',11,'对照瓶肩上叶片与叶脉的布局。背面沿用正面可见纹样。'],
 ['vam-O437539','敛口钵碗',15,'从侧面观察平唇、收口与鼓腹的转折。内壁和底足依外轮廓推测。'],
 ['aam-box','童子莲花纹盖盒',42,'俯看童子和莲花的排布。浮雕深浅、盒底与背面的起伏为近似表现。']
];
function exhibitId(item){
 return exhibits.find(x=>x[0]===item.id)?.[0]||(item.model3d?'1972.95':null)
}
function createGallery(){
 let engine,boot,selected=-1,sequence=0;
 const list=$('gList'),studio=$('gStudio'),canvas=$('gCanvas'),status=$('gStatus'),photo=$('gPhoto');
 const works=exhibits.map(([id])=>data.find(d=>d.id===id));
 const jump=i=>{location.hash='gallery/'+exhibits[(i+works.length)%works.length][0]};
 function start(){
  if(!boot)boot=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.onload=()=>resolve();script.onerror=()=>{boot=null;reject(Error('加载失败'))};
   script.src='models/engine.js';document.head.append(script)
  });
  return boot
 }
 function init(){
  list.innerHTML=works.map((d,i)=>'<button data-exhibit="'+i+'"><img src="'+d.url+'" alt=""><span><i>'+num(i+1)+'</i>'+exhibits[i][1]+'</span></button>').join('');
  list.onclick=e=>{const b=e.target.closest('button');if(b)jump(+b.dataset.exhibit)};
  $('gPrev').onclick=()=>jump(selected-1);$('gNext').onclick=()=>jump(selected+1);
  $('gIn').onclick=()=>engine?.zoom(1.23);$('gOut').onclick=()=>engine?.zoom(1/1.23);$('gReset').onclick=()=>engine?.reset();
  $('gPair').onclick=()=>{
   photo.hidden=!photo.hidden;
   $('gPair').setAttribute('aria-pressed',!photo.hidden);
  };
  const expand=$('gExpand');expand.hidden=!document.fullscreenEnabled;
  expand.onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await studio.requestFullscreen()};
  document.addEventListener('fullscreenchange',()=>{expand.title=document.fullscreenElement?'退出全屏':'全屏查看';expand.setAttribute('aria-label',expand.title)});
  photo.onclick=$('gInfo').onclick=async()=>{
   if(document.fullscreenElement)await document.exitFullscreen();
   detail(works[selected])
  }
 }
 async function open(id){
  if(!list.children.length)init();
  const i=Math.max(0,exhibits.findIndex(row=>row[0]===id));
  const d=works[i],row=exhibits[i];
  selected=i;
  const active=list.children[i];
  for(const b of list.children)b.setAttribute('aria-pressed',b===active);
  list.scrollLeft=Math.max(0,active.offsetLeft-(list.clientWidth-active.clientWidth)/2);
  $('gCount').textContent=num(i+1)+' / '+works.length;
  $('gName').textContent=d.name;
  $('gSource').textContent=d.museum+(d.school?'':'　·　'+d.date);
  $('gHint').textContent='据照片制作的教学模型。'+row[3];
  photo.firstElementChild.src=d.school?d.sourceUrl:d.url;
  photo.firstElementChild.alt=d.name+'原图';
  canvas.setAttribute('aria-label',d.name+'三维模型。方向键旋转，Shift 加方向键平移，加减号缩放，Home 复位。');
  if(canvas.dataset.loaded===d.id)return;
  const ticket=++sequence;
  delete canvas.dataset.loaded;canvas.style.visibility='hidden';
  status.hidden=false;status.textContent='正在加载模型…';
  try{
   await start();if(ticket!==sequence)return;
   engine??=window.createKilnViewer(canvas);
   await engine.load(d.id,row[2]);
   if(ticket!==sequence)return;
   canvas.style.visibility='visible';canvas.dataset.loaded=d.id;status.hidden=true;
  }catch(e){
   if(ticket!==sequence)return;
   console.error(e);status.textContent='模型加载失败，请刷新或使用支持 WebGL 2 的浏览器。';
   if(photo.hidden)$('gPair').click()
  }
 }
 return {open}
}
