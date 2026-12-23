const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

const rawItems=[
 {
  id:'1972.95',name:'越窑青瓷盖盒',period:'五代',date:'五代',form:'盒',pattern:'',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1972.95',
  dims:'通高 4.5 cm，直径 13 cm',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1972.95',
  note:'先看侧面。盖与盒身之间有一道细缝，下方向内收束，再接到底足。',
  url:'media/1972.95.jpg',pos:'50% 56%',model3d:true
 },
 {
  id:'met-42434',name:'越窑青瓷划花鹦鹉纹执壶',period:'五代',date:'五代（10世纪）',form:'壶',pattern:'鸟纹',
  museum:'大都会艺术博物馆',city:'美国纽约',accession:'1979.502',
  dims:'高 15.9 cm',
  sourceName:'The Metropolitan Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.metmuseum.org/art/collection/search/42434',
  note:'腹部开光内细划双鹦鹉展翼盘旋，壶流根部饰卷草与云气纹，圆腹、直颈与曲柄比例匀称。',
  url:'media/met_42434.jpg',pos:'50% 48%',fit:'contain',bg:'#525453'
 },
 {
  id:'vam-O147291',name:'越窑青瓷五瓣花口碗',period:'五代',date:'五代（10世纪）',form:'碗',pattern:'',
  museum:'维多利亚与阿尔伯特博物馆',city:'英国伦敦',accession:'C.5-1951',
  dims:'灰白胎青灰釉（越窑）',
  sourceName:'Victoria and Albert Museum Collections',
  sourceUrl:'https://collections.vam.ac.uk/item/O147291/',
  note:'口沿作五瓣葵花式出筋，腹壁由花口顺势向小圈足收敛。釉面匀净青灰，呈典型的“类冰似玉”质感。',
  url:'media/vam_O147291.jpg',pos:'50% 52%'
 },
 {
  id:'met-39649',name:'越窑青瓷波涛龙纹碗',period:'五代 宋代',date:'五代至北宋（10–11世纪）',form:'碗',pattern:'龙纹 云纹',
  museum:'大都会艺术博物馆',city:'美国纽约',accession:'18.56.36',
  dims:'高 11.4 cm，口径 27 cm',
  sourceName:'The Metropolitan Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.metmuseum.org/art/collection/search/39649',
  note:'从碗心向内壁细看，浅浮雕与细划结合表现游龙翻腾于波涛云水之间，线条流利舒展，是越窑晚期的代表性大碗。',
  url:'media/met_39649.jpg',pos:'50% 50%'
 },
 {
  id:'bili-lotus',name:'秘色瓷莲花碗 · 千峰翠色解码',period:'五代',date:'五代',form:'碗',pattern:'花卉纹',
  museum:'苏州博物馆（藏品讲解）',filterMuseum:[],
  sourceName:'东南卫视《国宝时刻》 · 哔哩哔哩',
  sourceUrl:'https://www.bilibili.com/video/BV166UABYErV/',
  note:'聚焦苏州博物馆藏五代越窑秘色瓷莲花碗，结合高清影像拆解莲瓣堆雕、釉色“捩翠融青”与“无水似水”的烧制奥秘。',
  url:'media/vid_lotus.jpg',pos:'50% 50%',
  video:{provider:'bilibili',bvid:'BV166UABYErV',duration:'05:31'}
 },
 {
  id:'zpm-plate',name:'越窑青瓷多格果盘',period:'晋代',date:'东晋',form:'盘',pattern:'',
  museum:'浙江省博物馆',city:'中国杭州',accession:'武林馆区常设展品',
  dims:'青釉分格果盘（越窑）',
  sourceName:'Wikimedia Commons (CC0) · 浙江省博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:Eastern_Jin_Celadon_Food_Plate,_Yue_Kiln_(17107270005).jpg',
  note:'盘内以环形与放射状隔墙划分为中央三格与外围六格，实用巧思一览无余；青绿釉薄而透亮，隔墙棱线处可见釉层聚散。',
  url:'media/zpm_plate.jpg',pos:'50% 52%'
 },
 {
  id:'met-44733',name:'越窑青瓷堆塑魂瓶',period:'晋代',date:'西晋（3–4世纪）',form:'罐',pattern:'瑞兽纹',
  museum:'大都会艺术博物馆',city:'美国纽约',accession:'1992.165.21',
  dims:'高 45.4 cm，宽 30.3 cm',
  sourceName:'The Metropolitan Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.metmuseum.org/art/collection/search/44733',
  note:'又称谷仓罐。自上而下观察，罐顶堆塑重檐楼阁、飞鸟与瑞兽，肩部环列坐佛与乐伎，腹部贴塑走兽，是江南早期越窑最具叙事性的随葬礼器。',
  url:'media/met_44733.jpg',pos:'50% 45%',fit:'contain',bg:'#121413'
 },
 {
  id:'1973.84',name:'青釉鸡首壶',period:'南朝',date:'南朝',form:'壶',pattern:'',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1973.84',
  dims:'越窑青釉鸡首壶',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1973.84',
  note:'顺着把手向下，观察它与壶肩相接的位置。再看对侧的壶流，能辨出鸡首吗？',
  url:'media/1973.84.jpg',pos:'50% 34%',fit:'contain',bg:'#363536'
 },
 {
  id:'nmc-ewer',name:'越窑青瓷瓜棱执壶',period:'唐代',date:'唐代',form:'壶',pattern:'',
  museum:'中国国家博物馆',city:'中国北京',accession:'古代中国陶瓷展品',
  dims:'青釉瓜棱腹执壶（越窑）',
  sourceName:'Wikimedia Commons (CC BY-SA 4.0) · 中国国家博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:20251026_Melon-shaped_Celadon_Ewer,_Yue_Ware.jpg',
  note:'壶腹压印纵向凹槽形成饱满分瓣瓜棱，喇叭口微撇，短直直流与宽扁曲柄前后呼应，呈现典型的中晚唐越窑茶酒器形制。',
  url:'media/nmc_ewer.jpg',pos:'50% 45%',fit:'contain',bg:'#cbc6bd'
 },
 {
  id:'yt-smarthistory',name:'唐代越窑海棠式碗赏析（上海博物馆藏）',period:'唐代',date:'唐代',form:'碗',pattern:'花卉纹',
  museum:'上海博物馆',
  sourceName:'Smarthistory · YouTube（英文艺术史讲解）',
  sourceUrl:'https://www.youtube.com/watch?v=fZ31KHqEkNY',
  note:'艺术史学者 Kristen Brennan 与 Steven Zucker 细读上海博物馆藏唐代越窑青瓷海棠式碗，解析仿金银器四曲花口造型、釉质与茶道审美。',
  url:'media/vid_smart_sh.jpg',pos:'50% 46%',
  video:{provider:'youtube',vid:'fZ31KHqEkNY',duration:'06:00'}
 },
 {
  id:'freer-box',name:'越窑青瓷刻划三花纹盖盒',period:'宋代',date:'北宋（10世纪末）',form:'盒',pattern:'花卉纹',
  museum:'史密森尼弗利尔美术馆',city:'美国华盛顿',accession:'F1944.12a-c',
  dims:'高 5.2 cm，直径 13.7 cm（上林湖窑）',
  sourceName:'Freer Gallery of Art, Smithsonian · 图像来源 Wikimedia Commons (CC0)',
  sourceUrl:'https://asia.si.edu/explore-art-culture/collections/search/edanmdm:fsg_F1944.12a-c/',
  imageSourceUrl:'https://commons.wikimedia.org/wiki/File:Box_with_cover,_Yue_ware,_Shanglinhu_kilns,_Zhejiang_province,_China,_Northern_Song_dynasty,_late_10th_century_AD,_stoneware_with_celadon_glaze_-_Freer_Gallery_of_Art_-_DSC05580.JPG',
  note:'盖面满饰大朵刻划牡丹缠枝花卉，刀锋斜削形成清晰层次，灰绿透明釉在花瓣凹槽处积釉加深，凸显明暗起伏。',
  url:'media/freer_box.jpg',pos:'50% 50%'
 },
 {
  id:'zpm-ying',name:'吴越国越窑刻划龙纹罂',period:'五代',date:'五代（吴越国）',form:'罐',pattern:'龙纹 云纹',
  museum:'浙江省博物馆',city:'中国杭州',accession:'武林馆区吴越国展品',
  dims:'越窑青瓷刻划龙纹罂',
  sourceName:'Wikimedia Commons (CC0) · 浙江省博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:Five_Dynasties_Wuyue_State_Porcelain_Ying_with_Dragons,_Yue_Kiln_(16486782723).jpg',
  note:'器腹大面积细划盘龙与海水云气，鳞甲与龙爪刻画繁密有力，展现五代吴越国时期宫廷与高等级墓葬用瓷的宏大气度。',
  url:'media/zpm_ying.jpg',pos:'50% 45%'
 },
 {
  id:'bili-miseci',name:'CCTV-9 纪录片《秘色瓷》（全2集）',period:'唐代 五代',date:'唐至五代',form:'碗',pattern:'',
  museum:'法门寺与上林湖窑址（纪录片）',filterMuseum:[],
  sourceName:'中央广播电视总台 CCTV-9 · 哔哩哔哩',
  sourceUrl:'https://www.bilibili.com/video/BV1xE411u7vd/',
  note:'从陆龟蒙“九秋风露越窑开，夺得千峰翠色来”讲起，回溯1987年法门寺地宫秘色瓷出土与上林湖瓷质匣钵烧造工艺。',
  url:'media/vid_miseci.jpg',pos:'50% 50%',
  video:{provider:'bilibili',bvid:'BV1xE411u7vd',duration:'52:45'}
 },
 {
  id:'sh-five',name:'越窑青瓷莲瓣纹高足盖碗',period:'五代',date:'五代',form:'碗',pattern:'花卉纹 莲瓣纹',
  museum:'上海博物馆',city:'中国上海',accession:'中国古代陶瓷馆展品',
  dims:'越窑青釉浮雕莲瓣纹盖碗',
  sourceName:'Wikimedia Commons (CC0) · 上海博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:Five_Dynasties_Yue-Ware_Celadon.jpg',
  note:'器腹外壁浮雕饱满仰莲瓣，盖面呼应盛开莲花配花蒂形钮，下方接喇叭形高圈足，如一朵静立的青玉莲蓬。',
  url:'media/sh_five.jpg',pos:'50% 50%'
 },
 {
  id:'aam-box',name:'越窑青瓷童子莲花纹盖盒',period:'宋代',date:'北宋（960–1127）',form:'盒',pattern:'花卉纹 莲花纹',
  museum:'旧金山亚洲艺术博物馆',city:'美国旧金山',accession:'中国陶瓷展区藏品',
  dims:'模印釉下纹饰青瓷盖盒（越窑）',
  sourceName:'Wikimedia Commons (Public Domain) · 旧金山亚洲艺术博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:Box_with_design_of_boy_playing_with_lotus,_Yue_ware,_China,_Zhejiang,_Northern_Song_dynasty,_960-1127,_molded_porcelain_under_glaze_-_Asian_Art_Museum_-_San_Francisco,_CA_-_DSC07168.jpg',
  note:'盖面采用模印工艺，中央童子嬉戏于四朵盛开的莲花与缠枝卷叶之间，青碧釉色光润柔和，体现北宋越窑装饰转向模印的趋势。',
  url:'media/aam_box.jpg',pos:'50% 50%'
 },
 {
  id:'vam-O437539',name:'越窑青瓷敛口钵碗',period:'唐代 五代',date:'晚唐至五代（875–950）',form:'碗',pattern:'',
  museum:'维多利亚与阿尔伯特博物馆',city:'英国伦敦',accession:'C.933-1935',
  dims:'灰胎青釉平唇敛口碗（浙江越窑）',
  sourceName:'Victoria and Albert Museum Collections',
  sourceUrl:'https://collections.vam.ac.uk/item/O437539/',
  note:'口沿内敛并饰一圈平折唇边，圆鼓腹向下急收。不施繁缛纹饰，全凭饱满弧线与细腻青灰釉色取胜。',
  url:'media/vam_O437539.jpg',pos:'50% 52%'
 },
 {
  id:'met-42348',name:'越窑青瓷跪羊形尊',period:'晋代',date:'晋代（约4世纪）',form:'尊',pattern:'瑞兽纹',
  museum:'大都会艺术博物馆',city:'美国纽约',accession:'1991.253.2',
  dims:'长 15.2 cm',
  sourceName:'The Metropolitan Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.metmuseum.org/art/collection/search/42348',
  note:'羊作屈膝伏卧状，双角卷曲贴耳，头顶开圆孔可承烛或注水，体侧刻划短线与圆点表现羽翼，是六朝越窑象生青瓷的经典之作。',
  url:'media/met_42348.jpg',pos:'50% 50%'
 },
 {
  id:'vam-O498875',name:'越窑青瓷辟邪熊足薰炉',period:'晋代',date:'西晋（265–316）',form:'炉',pattern:'瑞兽纹',
  museum:'维多利亚与阿尔伯特博物馆',city:'英国伦敦',accession:'C.78-1949',
  dims:'印纹贴塑青釉三足炉（浙江越窑）',
  sourceName:'Victoria and Albert Museum Collections',
  sourceUrl:'https://collections.vam.ac.uk/item/O498875/',
  note:'筒形炉身印网格纹与连珠纹带，外壁贴塑振翅辟邪瑞兽，底部承以三只蹲熊形足，集中展示了西晋越窑印花与贴塑工艺。',
  url:'media/vam_O498875.jpg',pos:'50% 50%'
 },
 {
  id:'bili-yuemishi',name:'CCTV-9 纪录片《越窑谜事》（全3集）',period:'晋代 唐代 五代 宋代',date:'东汉至宋',form:'碗',pattern:'',
  museum:'越窑窑系考古（纪录片）',filterMuseum:[],
  sourceName:'中央广播电视总台 CCTV-9 · 哔哩哔哩',
  sourceUrl:'https://www.bilibili.com/video/BV1X741147bx/',
  note:'系统梳理“母亲瓷”越窑从东汉龙窑成熟青瓷烧成，历经六朝唐五代鼎盛，直至北宋末期渐趋沉寂的千年演变史。',
  url:'media/vid_yuemishi.jpg',pos:'50% 50%',
  video:{provider:'bilibili',bvid:'BV1X741147bx',duration:'77:25'}
 },
 {
  id:'zpm-bowl',name:'越窑青瓷点褐彩碗',period:'唐代',date:'唐代',form:'碗',pattern:'花卉纹',
  museum:'浙江省博物馆',city:'中国杭州',accession:'武林馆区常设展品',
  dims:'越窑青釉点褐彩划花碗',
  sourceName:'Wikimedia Commons (CC0) · 浙江省博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:Tang_Celadon_Bowl,_Yue_Kiln_(17081267746).jpg',
  note:'口沿与碗内壁施氧化铁褐彩点斑，碗心隐现细划花卉线条。对比青灰底釉与窑变褐斑的节奏，可认识越窑早期彩绘尝试。',
  url:'media/zpm_bowl.jpg',pos:'50% 52%'
 },
 {
  id:'nmc-jar',name:'越窑青瓷刻铭双系瓶',period:'唐代',date:'唐代',form:'罐',pattern:'',
  museum:'中国国家博物馆',city:'中国北京',accession:'古代中国陶瓷展品（上林湖窑）',
  dims:'青釉盘口双系刻铭瓶/罐',
  sourceName:'Wikimedia Commons (CC BY-SA 4.0) · 中国国家博物馆实拍',
  sourceUrl:'https://commons.wikimedia.org/wiki/File:20251026_Celadon_Jar,_Yue_Ware.jpg',
  note:'敞口束颈、肩附双复系，腹部釉下阴刻“维唐故……”等纪年铭文。这类带铭越窑器是断代与考证上林湖窑址的重要标尺。',
  url:'media/nmc_jar.jpg',pos:'50% 45%',fit:'contain',bg:'#bfb6a7'
 },
 {
  id:'bili-shanglin',name:'千年窑火：探寻上林湖越窑遗址',period:'唐代 五代 宋代',date:'唐至宋',form:'盘',pattern:'',
  museum:'上林湖越窑遗址（实地短片）',filterMuseum:[],
  sourceName:'一本慈溪 · 哔哩哔哩',
  sourceUrl:'https://www.bilibili.com/video/BV1am41117Tj/',
  note:'走进浙江慈溪上林湖越窑国家考古遗址公园与后司岙窑址，直观感受山水窑场环境与千年青瓷残片堆积。',
  url:'media/vid_shanglin.jpg',pos:'50% 50%',
  video:{provider:'bilibili',bvid:'BV1am41117Tj',duration:'03:15'}
 },
 {
  id:'1962.262',name:'越窑椭圆浅杯',period:'唐代 五代',date:'唐至五代',form:'杯',pattern:'',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1962.262',
  dims:'越窑青瓷海棠式浅杯',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1962.262',
  note:'沿杯口观察起伏的边线，比较口部与底足的宽度。',
  url:'media/1962.262.jpg',pos:'50% 58%'
 },
 {
  id:'1954.580',name:'越窑青瓷盒',period:'宋代',date:'宋代',form:'盒',pattern:'',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1954.580',
  dims:'越窑青釉盖盒',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1954.580',
  note:'找一找盒盖上的浅刻线，再观察盒身与底足相接处的转折。',
  url:'media/1954.580.jpg',pos:'center'
 },
 {
  id:'1928.177',name:'越窑执壶',period:'五代 宋代',date:'五代至宋',form:'壶',pattern:'花卉纹',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1928.177',
  dims:'越窑刻划花卉纹执壶',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1928.177',
  note:'把手和壶流分列两侧。注意颈部和壶腹轮廓的变化。',
  url:'media/1928.177.jpg',pos:'50% 36%',fit:'contain',bg:'#131512'
 },
 {
  id:'1972.95.b-film',name:'从三个角度看盖盒',period:'五代',date:'五代',form:'盒',pattern:'鸟纹',
  museum:'克利夫兰艺术博物馆',
  sourceName:'克利夫兰艺术博物馆开放照片 · 本站教学样片',
  sourceUrl:'https://www.clevelandart.org/art/1972.95.b',
  note:'依次观察侧面、盖面与底足。此片为使用馆藏照片制作的无声字幕样片。',
  url:'media/1972.95.b.jpg',pos:'50% 51%',model3d:true,
  video:{provider:'local',src:'media/box.mp4',duration:'00:18'}
 },
 {
  id:'1972.95.b',name:'盖面鸟纹特写',period:'五代',date:'五代',form:'盒',pattern:'鸟纹 云纹',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1972.95.b',
  dims:'越窑盖盒盖面局部',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1972.95.b',
  note:'先辨认中央鸟形图案，再观察四周纹带的走向。',
  url:'media/1972.95.b.jpg',pos:'center',model3d:true
 },
 {
  id:'1928.177-film',name:'两把壶的把手与壶流',period:'五代 宋代',date:'五代至宋',form:'壶',pattern:'',
  museum:'克利夫兰艺术博物馆',
  sourceName:'克利夫兰艺术博物馆开放照片 · 本站教学样片',
  sourceUrl:'https://www.clevelandart.org/art/1928.177',
  note:'比较鸡首壶和执壶的把手高度。此片为使用馆藏照片制作的无声字幕样片。',
  url:'media/1928.177.jpg',pos:'50% 31%',
  extraGroup:[['克利夫兰艺术博物馆'],[''],['南朝'],['壶']],
  video:{provider:'local',src:'media/ewer.mp4',duration:'00:18'}
 },
 {
  id:'1972.95.a',name:'盖盒底足特写',period:'五代',date:'五代',form:'盒',pattern:'',
  museum:'克利夫兰艺术博物馆',city:'美国克利夫兰',accession:'1972.95.a',
  dims:'越窑盖盒底足局部',
  sourceName:'Cleveland Museum of Art Open Access (CC0)',
  sourceUrl:'https://www.clevelandart.org/art/1972.95.a',
  note:'从底部观察环形凸起，比较足内外的釉色。',
  url:'media/1972.95.a.jpg',pos:'center',model3d:true
 }
];

const schoolSource='慈职青瓷图片库';
const STUDENT=3;
const media=['全部','图片','视频','学生作品'];
for(const photo of window.cizhiPhotos){
 const path='media/cizhi/'+photo.id;
 rawItems.push({...photo,school:true,museum:schoolSource,sourceName:schoolSource,
  date:'',filterMuseum:[],
  url:path+'-sm.jpg',sourceUrl:path+'.jpg',fit:'contain',bg:'var(--mint)'});
}

const data=rawItems.map((item,i)=>{
 const museums=item.filterMuseum!==undefined?item.filterMuseum:[item.museum];
 const main=[museums,item.pattern.split(' '),item.school?[]:item.period.split(' '),item.form.split(' ')];
 const groups=item.extraGroup?[main,item.extraGroup]:[main];
 const type=item.school?STUDENT:item.video?2:1;
 const origin=item.video?item.sourceName.replace(/（.*?）/g,''):item.school?media[STUDENT]:item.museum;
 return {...item,ref:i+1,type,origin,groups};
});

const names=['来源','纹样','年代','器型'];
const preferredOrder=[
 ['克利夫兰艺术博物馆','大都会艺术博物馆','维多利亚与阿尔伯特博物馆','浙江省博物馆','中国国家博物馆','上海博物馆','史密森尼弗利尔美术馆','旧金山亚洲艺术博物馆'],
 ['花卉纹','莲花纹','莲瓣纹','莲蓬纹','叶纹','蕉叶纹','竹纹','山水纹','云纹','波浪纹','鸟纹','兔纹','蛇纹','龙纹','瑞兽纹','动物造型'],
 ['晋代','南朝','唐代','五代','宋代'],
 ['碗','盘','壶','盒','杯','罐','瓶','炉','尊','盏','茶器','壶承','香器','花器','文房用具','水洗','水盂','砚池']
];
const options=preferredOrder.map((order,i)=>{
 const values=new Set(data.flatMap(d=>d.groups.flatMap(g=>g[i])).filter(Boolean));
 const sorted=order.filter(v=>values.delete(v));
 const other=values.delete('其他');
 return [...sorted,...values,...(other?['其他']:[])];
});
const studentOptions=options.map((values,i)=>values.filter(value=>data.some(d=>d.school&&d.groups[0][i].includes(value))));
let facet=[[],[],[],[]],kind=0,layout='tiles',opened=-1;
if(new URLSearchParams(location.search).get('source')==='cizhi')kind=STUDENT;
const filters=$('filters');
const restricted=()=>facet.some(g=>g.length)||$('q').value.trim()||kind;
const num=n=>String(n).padStart(2,'0');

function matches(d,groups=facet){
 const words=$('q').value.trim().toLowerCase()
  .replaceAll('唐朝','唐代').replaceAll('宋朝','宋代')
  .replaceAll('西晋','晋代').replaceAll('东晋','晋代')
  .split(/[的，。、\s]+/).filter(Boolean);
 return d.groups.some(g=>groups.every((wanted,i)=>!wanted.length||wanted.some(t=>g[i].includes(t)))&&words.every(w=>{
  if(options.some(a=>a.includes(w)))return g.some(values=>values.includes(w));
  return [
   d.school?'慈溪职业高级中学 青瓷 图片':'越窑青瓷',d.name,d.fileName||'',d.keywords||'',d.note,d.museum,d.city||'',d.accession||'',d.sourceName,media[d.type],...g.flat()
  ].some(s=>s.toLowerCase().includes(w));
 }));
}

// Student photographs have no museum or historical period.
function studentFacets(){
 return [[],facet[1],[],facet[3]];
}
function setKind(next){
 if(next===STUDENT)facet=studentFacets();
 if(kind===STUDENT||next===STUDENT){
  const url=new URL(location.href);
  if(next===STUDENT)url.searchParams.set('source','cizhi');
  else url.searchParams.delete('source');
  if(location.protocol!=='file:')history.replaceState(null,'',url);
 }
 kind=next;opened=-1;
}
function draw(){
 const matched=data.filter(d=>matches(d)),current=matched.filter(d=>!kind||d.type===kind);
 const shared=studentFacets();
 const counts=media.map((_,i)=>i===STUDENT?data.filter(d=>d.school&&matches(d,shared)).length:matched.filter(d=>!i||d.type===i).length);
 $('media').innerHTML=media.map((label,i)=>'<button data-type="'+i+'" aria-pressed="'+(kind===i)+'">'+label+'<sup>'+num(counts[i])+'</sup></button>').join('');
 const menus=kind===STUDENT?studentOptions:options;
 filters.innerHTML=names.map((label,i)=>!menus[i].length?'':'<div class="filter"><button data-facet="'+i+'" class="'+(facet[i].length?'active':'')+'" aria-expanded="'+(opened===i)+'">'+label+(facet[i].length?' '+facet[i].length:'')+icon('down')+'</button>'+
 (opened!==i?'':'<div class="options">'+['全部',...menus[i]].map((name,j)=>{
  const selected=j?facet[i].includes(name):!facet[i].length;
  const n=data.filter(d=>(!kind||d.type===kind)&&matches(d,facet.map((v,t)=>i===t?(j?[name]:[]):v))).length;
  return '<button aria-pressed="'+selected+'" data-select="'+name+'">'+name+'<small>'+n+'</small>'+(selected?' ✓':'')+'</button>'
 }).join('')+'<button data-done>查看 '+current.length+' 份资料</button></div>')+'</div>').join('');
 const keys=facet.flatMap((group,i)=>group.map(value=>({i,value,label:value==='其他'?names[i]+' · 其他':value})));
 if($('q').value.trim())keys.unshift({i:-1,label:$('q').value.trim()});
 $('tags').hidden=keys.length===0;
 $('tags').innerHTML=keys.map(key=>'<button data-remove="'+key.i+'" data-value="'+escapeText(key.value||'')+'">'+escapeText(key.label)+' ×</button>').join('')+'<button data-reset>清空条件</button>';
 $('result').textContent='找到 '+current.length+' 份资料';
 $('items').className=layout==='rows'?'rows':restricted()?'equal':'art';
 $('tiles').setAttribute('aria-pressed',layout==='tiles');$('list').setAttribute('aria-pressed',layout==='rows');
 $('items').innerHTML=current.map(d=>{
  const cls='work'+(d.fit==='contain'?' contain':'');
  const bgStyle=d.bg?' style="--bg:'+d.bg+'"':'';
  const badge=d.video?'<span class="duration">'+icon('play')+d.video.duration+'</span>':exhibitId(d)?'<span class="duration">3D</span>':'';
  return '<button class="'+cls+'" data-open="'+d.ref+'">'+
   '<span class="photo"'+bgStyle+'><img src="'+d.url+'" alt="" loading="lazy" style="object-position:'+(d.pos||'center')+'">'+badge+'</span>'+
   '<span class="caption"><span class="byline">'+escapeText(d.name)+'<i>'+num(d.ref)+'</i></span>'+
   '<span class="meta">'+(d.school?'':escapeText(d.date)+'<i></i>')+escapeText(d.form==='其他'?'器型待定':d.form.replaceAll(' ','、'))+(d.pattern&&d.pattern!=='其他'?'<i></i>'+escapeText(d.pattern.replaceAll(' ',' · ')):'')+'</span>'+
   (d.school&&kind===STUDENT?'':'<span class="origin">'+escapeText(d.origin)+'</span>')+'</span></button>';
 }).join('')||'<div class="empty">这组条件下还没有资料。<br><button data-reset>清空筛选</button></div>';
}

function home(){if(kind!==STUDENT)setKind(0);facet=[[],[],[],[]];$('q').value='';opened=-1;draw()}
function closeMenu(){if(opened<0)return;opened=-1;filters.querySelector('.options')?.remove();filters.querySelector('[aria-expanded=true]')?.setAttribute('aria-expanded','false')}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!filters.contains(e.target))closeMenu();if(!b)return;
 const t=b.dataset;
 if('done' in t){const idx=opened;closeMenu();filters.querySelector('[data-facet="'+idx+'"]').focus({preventScroll:true})}
 if('type' in t){setKind(+t.type);draw()}
 if('facet' in t){opened=opened===+t.facet?-1:+t.facet;draw();filters.querySelector('[data-facet="'+t.facet+'"]').focus({preventScroll:true})}
 if(t.select){
  const g=facet[opened];
  if(t.select==='全部')facet[opened]=[];else if(g.includes(t.select))g.splice(g.indexOf(t.select),1);else g.push(t.select);
  const scroll=b.parentElement.scrollTop;
  draw();filters.querySelector('.options').scrollTop=scroll;
  filters.querySelector('[data-select="'+t.select+'"]').focus({preventScroll:true});
 }
 if('remove' in t){const i=+t.remove;if(i===-1)$('q').value='';else facet[i]=facet[i].filter(v=>v!==t.value);draw()}
 if('reset' in t)home();
 if('open' in t)detail(data[t.open-1]);
 if(['tiles','list'].includes(b.id)){layout=b.id;draw()}
});

$('q').oninput=()=>{opened=-1;draw()};
$('search').onsubmit=e=>{e.preventDefault();closeMenu();$('q').blur();$('bar').scrollIntoView()};
$('shortcut').onclick=()=>$('q').focus();$('top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu();
 if(e.key==='/'&&!$('modal').open&&!$('collection').hidden&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();$('q').focus()}
});

const modal=$('modal');
function pop(body,isInfo=false){modal.className=isInfo?'info':'';$('body').innerHTML=body;modal.showModal()}
modal.querySelector('.close').onclick=()=>modal.close();
modal.onclose=()=>{$('body').replaceChildren()};
modal.onclick=e=>{if(e.target===modal&&!modal.querySelector('#body').contains(e.target))modal.close();if(e.target.tagName==='IMG')e.target.classList.toggle('zoom')};

function renderViewer(d){
 if(!d.video)return '<img alt="'+escapeText(d.name)+'" src="'+(d.school?d.sourceUrl:d.url)+'" title="点击放大或还原">';
 if(d.video.provider==='local')return '<video controls autoplay playsinline src="'+d.video.src+'"></video>';
 if(d.video.provider==='bilibili'){
  const src='https://player.bilibili.com/player.html?bvid='+encodeURIComponent(d.video.bvid)+'&page=1&high_quality=1&danmaku=0&autoplay=0';
  return '<div class="embed-box"><iframe src="'+src+'" title="'+escapeText(d.name)+'" allowfullscreen allow="fullscreen; autoplay; picture-in-picture" referrerpolicy="no-referrer"></iframe></div>';
 }
 if(d.video.provider==='youtube'){
  const src='https://www.youtube.com/embed/'+encodeURIComponent(d.video.vid)+'?rel=0';
  return '<div class="embed-box"><iframe src="'+src+'" title="'+escapeText(d.name)+'" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
 }
 return '<img alt="'+escapeText(d.name)+'" src="'+d.url+'">';
}

function detail(d){
 const isVideo=Boolean(d.video);
 const isExternalVideo=isVideo&&d.video.provider!=='local';
 const provRows=[];
 if(isVideo){
  provRows.push('<div><strong>视频来源</strong><span>'+escapeText(d.sourceName)+'</span></div>');
  provRows.push('<div><strong>关联馆藏</strong><span>'+escapeText(d.museum)+' · 片长 '+escapeText(d.video.duration)+'</span></div>');
 }else if(d.school){
  provRows.push('<div><strong>纹样与造型</strong><span>'+escapeText(d.pattern.replaceAll(' ','、'))+'</span></div>');
  provRows.push('<div><strong>图片来源</strong><span>'+escapeText(d.sourceName)+'</span></div>');
  provRows.push('<div><strong>原文件名</strong><span>'+escapeText(d.fileName)+'</span></div>');
 }else{
  provRows.push('<div><strong>所属博物馆</strong><span>'+escapeText(d.museum)+(d.city?'（'+escapeText(d.city)+'）':'')+'</span></div>');
  if(d.accession||d.dims){
   provRows.push('<div><strong>馆藏信息</strong><span>'+escapeText([d.accession,d.dims].filter(Boolean).join(' · '))+'</span></div>');
  }
  provRows.push('<div><strong>记录来源</strong><span>'+escapeText(d.sourceName)+'</span></div>');
 }
 const primaryLabel=d.school?'查看大图 ↗':isVideo?(isExternalVideo?'前往原视频观看 ↗':'关联馆藏原页 ↗'):'馆藏原始记录 ↗';
 const links=['<a href="'+d.sourceUrl+'" target="_blank" rel="noopener">'+primaryLabel+'</a>'];
 if(d.imageSourceUrl)links.push('<a href="'+d.imageSourceUrl+'" target="_blank" rel="noopener">图像来源页 ↗</a>');
 const modelId=exhibitId(d);
 if(modelId&&$('gallery').hidden)links.push('<a href="#gallery/'+modelId+'">观察立体模型 ↗</a>');
 const tip=isExternalVideo?'<p class="embed-tip">如因当前网络环境无法直接加载嵌入播放器，可点击下方“前往原视频观看”跳转原站。</p>':'';
 pop('<div class="viewer">'+renderViewer(d)+'</div><div class="detail"><small>'+(d.school?'':escapeText(d.date)+'　/　')+escapeText(d.form.replaceAll(' ','、'))+'　/　'+media[d.type]+'</small><h2>'+escapeText(d.name)+'</h2><p>'+escapeText(d.note)+'</p><div class="provenance">'+provRows.join('')+'</div>'+tip+'<div class="actions">'+links.join('')+'</div></div>');
}

function info(){pop('<div class="detail"><h2>观瓷 · 导览</h2><p>点击“视频”右侧的“学生作品”，可按纹样和器型筛选慈职青瓷照片。试试搜索“青岚入云”，或选择“竹纹”和“壶”。点开照片后，再点一次可以放大细看。</p><p>校内照片按画面逐张归类。同一张照片可能展示多件器物，纹样筛选也收录动物造型。暂时无法确定的类别归入“其他”。</p><p>本页收录来自克利夫兰艺术博物馆、大都会艺术博物馆、维多利亚与阿尔伯特博物馆、浙江省博物馆、中国国家博物馆、上海博物馆、史密森尼弗利尔美术馆及旧金山亚洲艺术博物馆的真实越窑青瓷馆藏影像，每件均注明所属博物馆与原始记录链接。</p><p>相关视频支持站内直接播放或网页嵌入预览（涵盖央视纪录片、卫视国宝专栏、上林湖遗址探访、Smarthistory 英文讲解及本站教学样片），并保留原视频跳转链接与来源标注。</p><p>首页花瓣口碗为视觉创作示意，不参与馆藏检索。3D 展厅收录十件据照片制作的教学模型，点击“原图对照”可并排观察。不可见部位为近似补全。瓷器答疑仅演示交互。</p></div>',true)}
$('about').onclick=info;

const galleryView=createGallery();
$('night').onclick=()=>{$('night').setAttribute('aria-pressed',document.body.classList.toggle('dark'));};
let last='collection',savedScroll=0;
function page(){
 const [tab,model]=location.hash.slice(1).split('/');
 const key=['ask','gallery'].includes(tab)?tab:'collection';
 if(last==='collection')savedScroll=scrollY;
 if(modal.open)modal.close();
 for(const link of all('nav a')){
  const id=link.hash.slice(1);$(id).hidden=id!==key;
  if(id===key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
 }
 if(key==='gallery')galleryView.open(model);
 if(last!==key)scrollTo(0,key==='collection'?savedScroll:0);
 last=key;
}
window.onhashchange=page;

const sessions=[[]];let session=0;
const notice='交互演示 · 图片仅在本页预览，回复来自预设示例';
function chat(){
 $('threads').innerHTML=sessions.map((messages,i)=>'<button data-session="'+i+'" class="'+(session===i?'chosen':'')+'">'+escapeText(messages[0]?.text||'新对话')+'</button>').join('');
 const msgs=sessions[session];
 $('welcome').hidden=msgs.length>0;
 $('log').innerHTML=msgs.map(m=>'<article class="'+m.role+'">'+(m.role==='student'?'':'<small>观瓷　·　演示回复</small>')+(m.img?'<img alt="所选图片" src="'+m.img+'">':'')+escapeText(m.text)+'</article>').join('');
 $('log').scrollTop=$('log').scrollHeight;
}
function unpick(){const a=$('attachment');a.hidden=true;a.replaceChildren();$('upload').value='';document.querySelector('.notice').textContent=notice}
function changeSession(i){session=i;unpick();$('question').value='';chat()}
document.querySelector('.newThread').onclick=()=>{if(sessions[0].length)sessions.unshift([]);changeSession(0)};
$('threads').onclick=e=>{if(e.target.dataset.session!==undefined)changeSession(+e.target.dataset.session)};
all('.prompts button').forEach(btn=>btn.onclick=()=>{$('question').value=btn.textContent;$('question').focus()});
$('pick').onclick=()=>$('upload').click();
$('upload').onchange=()=>{
 const file=$('upload').files[0];if(!file)return;unpick();
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){document.querySelector('.notice').textContent='请选择 10 MB 以内的 JPEG、PNG 或 WebP 图片。';return}
 $('attachment').hidden=false;
 $('attachment').innerHTML='<img alt="照片预览" src="'+URL.createObjectURL(file)+'"><button type="button" aria-label="移除图片">'+icon('x')+'</button>';
 $('attachment').querySelector('button').onclick=()=>{URL.revokeObjectURL($('attachment').querySelector('img').src);unpick()}
};
$('log').onclick=e=>{if(e.target.tagName==='IMG')pop('<div class="viewer"><img alt="用户选择的照片" src="'+e.target.src+'"></div>')};
$('question').onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('talk').requestSubmit()}};
$('talk').onsubmit=e=>{
 e.preventDefault();let text=$('question').value.trim(),img=$('attachment').querySelector('img')?.src;
 if(!text&&!img)return;
 const msgs=sessions[session];msgs.push({role:'student',text:text||'请帮我观察这张照片。',img});
 let reply='先从口沿、器腹和底足三处观察器形，再看纹样位于哪个部位。你想先看哪一部分？';
 const topic=msgs.filter(m=>m.role==='student').map(m=>m.text).join(' ');
 if(/盖盒|鸟纹/.test(topic))reply='看五代越窑盖盒时，先找中间鸟的尖喙，沿着身体找到长尾。再顺着外侧的环形纹带看一圈，比较两处线条的疏密。';
 if(/鸡首壶|把手/.test(topic))reply='可以比较资料库中的鸡首壶与执壶。前者的把手高过壶口，后者的把手与壶口大致齐平。';
 if(/足|底部/.test(text))reply='观察底足时，可把器物翻到下方，找一找接触桌面的部分。展厅中的盖盒可以转到底面查看。';
 if(img)reply='照片已保留在当前对话里。这个演示版尚未接入图像识别。可以再补一张局部特写，或继续输入想讨论的问题。';
 else if(msgs.some(m=>m.img))reply='这轮追问仍与前一张照片在同一对话中。演示版没有分析照片。'+reply;
 msgs.push({role:'demo',text:reply});$('question').value='';unpick();chat()
};
draw();chat();page();
