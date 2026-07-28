var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;
var SiteFooter=DS.SiteFooter,Button=DS.Button,Badge=DS.Badge,BrandIntro=DS.BrandIntro,CoreTwo=DS.CoreTwo,ProductsPreview=DS.ProductsPreview,WhyUs=DS.WhyUs,EventsGrid=DS.EventsGrid;
var TICK_H=56;
var TICKER=['体育直播 · 多机位制作','即时比分 · 赛事分析','体育社区 · 社交媒体运营','电子刊物 · 赛季内容出品','赛事赞助 · 队伍合作 · 现场品牌展示','内容、传播、赛事合作一站式完成'];
var TITLE_ZONES=[{en:'Make\u00a0',txt:'让体',src:'assets/img/hero-1.webp',box:{left:'-6%',top:'-42%'},r:'-9deg',dy:'20px'},{en:'Sport',txt:'育，',src:'assets/img/hero-2.webp',box:{left:'2%',bottom:'-40%'},r:'7deg',dy:'-20px'},{en:'\u00a0',txt:'被看',src:'assets/img/hero-3.webp',box:{right:'2%',top:'-42%'},r:'8deg',dy:'20px'},{en:'Visible',txt:'见',src:'assets/img/hero-4.webp',box:{right:'-6%',bottom:'-40%'},r:'-7deg',dy:'-20px'}];
function Ticker(){function row(k){return h('div',{key:k,style:{display:'flex',alignItems:'center'}},TICKER.map(function(t,i){
    return h('span',{key:i,style:{display:'flex',alignItems:'center',gap:'var(--space-5)',padding:'0 var(--space-5)',font:'var(--text-body-sm)',fontWeight:'var(--fw-medium)',letterSpacing:'.04em',whiteSpace:'nowrap'}},t,
      h('span',{style:{width:4,height:4,background:'var(--white)',opacity:.6}}));}));}
  return h('div',{className:'tick-row',style:{height:TICK_H,background:'var(--red-500)',color:'var(--white)',overflow:'hidden',display:'flex',alignItems:'center'}},h('div',{className:'tick'},row('a'),row('b')));}
function FullHero(){var mobile=window.useNavMobile();
  var lg=React.useState(function(){return window.TPMLang?window.TPMLang.get():'zh'}),lang=lg[0],setLang=lg[1];
  React.useEffect(function(){var f=function(){setLang(window.TPMLang.get())};window.addEventListener('tpm-lang',f);return function(){window.removeEventListener('tpm-lang',f)}},[]);
  var en=lang==='en';
  return h('section',{style:{position:'relative',background:'var(--surface-inverse)',color:'var(--white)',minHeight:mobile?'calc(100svh - 60px - '+TICK_H+'px)':'calc(100vh - 72px - '+TICK_H+'px)',display:'flex',alignItems:'center',overflow:'hidden'}},
    h('video',{autoPlay:true,muted:true,loop:true,playsInline:true,poster:'assets/img/hero-1.webp',ref:function(el){if(el){el.muted=true;el.volume=0;}},src:'assets/video/hero-loop.mp4',style:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) contrast(1.05)'}}),
    h('div',{style:{position:'absolute',inset:0,background:'rgba(17,17,17,.72)'}}),
    h('div',{style:{position:'relative',maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'64px 20px':'clamp(32px,6vh,96px) var(--gutter)',width:'100%',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',gap:'var(--space-5)'}},
      h(Badge,{tone:'accent',uppercase:false,style:{alignSelf:'center',font:'var(--text-h4)',fontWeight:'var(--fw-bold)',fontSize:mobile?16:20,letterSpacing:'.08em',padding:'14px 28px',height:'auto'}},'为品牌连接体育受众与赛事场景'),
      mobile?h('h1',{style:{font:'var(--text-display-1)',fontSize:'clamp(46px,14vw,88px)',lineHeight:1.08,letterSpacing:'var(--ls-display)',margin:0}},
        h('span',{className:'ht-t',style:{display:'block'},'data-noi18n':'1'},en?'Make Sport':'让体育，'),
        h('span',{className:'ht-t',style:{display:'block'},'data-noi18n':'1'},en?'Visible':'被看见'))
      :h('h1',{style:{font:'var(--text-display-1)',fontSize:'min(clamp(64px,10.2vw,168px),22vh)',lineHeight:1.06,letterSpacing:'var(--ls-display)',margin:0,whiteSpace:'nowrap'}},
        h('span',{className:'ht'},TITLE_ZONES.map(function(z,i){
          var st=Object.assign({},z.box);st['--r']=z.r;st['--dy']=z.dy;
          return h('span',{key:i,className:'ht-z'},
            h('span',{className:'ht-card',style:st},h('img',{src:z.src,alt:'',width:900,height:900,loading:'lazy'})),
            h('span',{className:'ht-t','data-noi18n':'1'},en?z.en:z.txt));}))),
      h('p',{className:'hero-txt',style:{font:'var(--text-body-lg)',color:'var(--grey-300)',maxWidth:620}},'从数字媒体曝光到赛事现场合作，TPower Media 结合自有媒体渠道、体育内容与赛事资源，为品牌创造更多连接体育受众的机会。'),
      h('div',{className:'hero-txt',style:{display:'flex',flexDirection:mobile?'column':'row',gap:'var(--space-3)',marginTop:'var(--space-2)',alignSelf:mobile?'stretch':'auto'}},
        h(Button,{variant:'inverse',size:'lg',iconRight:'arrow-right',fullWidth:mobile,onClick:function(){location.href='about.html'},style:{fontWeight:700}},'了解 TPower Media'),
        h(Button,{variant:'ghost',size:'lg',className:'hero-ghost',fullWidth:mobile,style:{color:'var(--white)',borderColor:'var(--border-inverse)'},onClick:function(){location.href='events.html'}},'赛事合作'))));}
function Page(){return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'},'data-screen-label':'首页'},
  h(window.NavBar,{active:'home'}),
  h('main',{style:{flex:1}},h(FullHero),h(Ticker),h(BrandIntro),h(CoreTwo),h(ProductsPreview),h(EventsGrid,{more:true}),h(WhyUs)),
  h(SiteFooter));}
ReactDOM.createRoot(document.getElementById('root')).render(h(Page));
})();