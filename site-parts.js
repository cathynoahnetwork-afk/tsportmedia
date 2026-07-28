var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;var Button=DS.Button,IconButton=DS.IconButton,Icon=DS.Icon;
var SITE_NAV=[['home','首页','index.html','Home'],['about','关于我们','about.html','About'],['products','体育媒体产品','products.html','Products'],['events','体育赛事合作','events.html','Partnerships']];
var NAV_EVENTS=[['MADBEST 羽球赛 2024','通过赛事赞助、现场品牌展示与内容传播，连接本地羽球爱好者。','event-detail.html?e=madbest'],['Racing Underdog 卡丁车队','TPower Media 与 Racing Underdog 卡丁车队合作，将媒体品牌带入速度、竞技与年轻文化。','event-detail.html?e=racing-underdog'],['WSN Tarung Arena Championship','通过赛事合作、现场品牌展示与内容记录，呈现拳击运动的竞技能量。','event-detail.html?e=wsn-tarung']];
function useNavMobile(){var q='(max-width: 760px)';var s=React.useState(function(){return window.matchMedia(q).matches});var m=s[0],setM=s[1];
  React.useEffect(function(){var mq=window.matchMedia(q);var f=function(){setM(mq.matches)};mq.addEventListener('change',f);return function(){mq.removeEventListener('change',f)}},[]);return m;}
function NavBar(props){var active=props.active;var mobile=useNavMobile();
  var so=React.useState(false),open=so[0],setOpen=so[1];
  var ss=React.useState(false),solid=ss[0],setSolid=ss[1];
  var sp=React.useState(null),panel=sp[0],setPanel=sp[1];
  React.useEffect(function(){var f=function(){setSolid(window.scrollY>8)};f();window.addEventListener('scroll',f,{passive:true});return function(){window.removeEventListener('scroll',f)}},[]);
  React.useEffect(function(){var k=function(e){if(e.key==='Escape')setPanel(null)};window.addEventListener('keydown',k);return function(){window.removeEventListener('keydown',k)}},[]);
  var lg=React.useState(function(){return window.TPMLang?window.TPMLang.get():'zh'}),lang=lg[0],setLang=lg[1];
  React.useEffect(function(){var f=function(){setLang(window.TPMLang.get())};window.addEventListener('tpm-lang',f);return function(){window.removeEventListener('tpm-lang',f)}},[]);
  function LangToggle(){return h('div',{className:'lang-sw',role:'group','aria-label':'Language','data-noi18n':'1'},
    ['zh','en'].map(function(l){return h('button',{key:l,type:'button',className:'lang-b','aria-pressed':lang===l?'true':'false',onClick:function(){window.TPMLang.set(l)}},l==='zh'?'中文':'EN');}));}
  function lbl(n){return h('span',{'data-noi18n':'1'},lang==='en'?n[3]:n[1]);}
  function link(n){var id=n[0];var on=panel===id;
    if(id==='events'&&!mobile){return h('a',{key:id,href:n[2],className:'nav-link nav-trigger','data-active':(active===id||on)?'1':'0',onMouseEnter:function(){setPanel(id)},
      style:{borderBottom:'none',display:'flex',alignItems:'center',gap:6,font:'var(--text-body-sm)',fontWeight:active===id?'var(--fw-medium)':'var(--fw-regular)',color:(active===id||on)?'var(--text-primary)':'var(--text-secondary)',transition:'color .16s cubic-bezier(.2,0,0,1)'}},
      lbl(n),h('span',{className:'nav-chev'+(on?' up':''),'aria-hidden':'true'},h(Icon,{name:'chevron-down',size:14})));}
    return h('a',{key:id,href:n[2],className:'nav-link','data-active':active===id?'1':'0',onMouseEnter:function(){setPanel(null)},onClick:function(){setOpen(false);setPanel(null)},
      style:{borderBottom:'none',font:mobile?'var(--text-h4)':'var(--text-body-sm)',fontWeight:active===id?'var(--fw-medium)':'var(--fw-regular)',color:active===id?'var(--text-primary)':'var(--text-secondary)',transition:'color .16s cubic-bezier(.2,0,0,1)',whiteSpace:'nowrap'}},lbl(n));}
  var panelItems=panel==='events'?NAV_EVENTS:[];
  return h('header',{onMouseLeave:function(){setPanel(null)},style:{position:'sticky',top:0,zIndex:40,background:'var(--panel-translucent)',backdropFilter:'var(--blur-panel)',WebkitBackdropFilter:'var(--blur-panel)',borderBottom:'1px solid var(--border-hairline)',boxShadow:solid?'var(--shadow-1)':'none',transition:'box-shadow .24s cubic-bezier(.2,0,0,1)'}},
    h('div',{style:{maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'0 20px':'0 var(--gutter)',height:mobile?56:(solid?58:64),display:'flex',alignItems:'center',justifyContent:'space-between',gap:'var(--space-6)',transition:'height .24s cubic-bezier(.2,0,0,1)'}},
      h('a',{href:'index.html',className:'nav-logo',style:{borderBottom:'none',display:'flex'}},h('img',{src:'assets/logo-media-dark.webp',alt:'TPower Media',width:900,height:390,style:{height:mobile?32:44,width:'auto'}})),
      mobile?h('span',{className:'nav-burger',style:{display:'flex'}},h(IconButton,{icon:open?'x':'menu',label:'菜单',onClick:function(){setOpen(!open)}}))
        :h('nav',{style:{display:'flex',alignItems:'center',gap:'var(--space-6)'}},SITE_NAV.map(link),h(LangToggle))),
    h('div',{className:'nav-panel',style:{maxHeight:(panel&&!mobile)?520:0,borderTop:(panel&&!mobile)?'1px solid var(--border-hairline)':'none'}},
      h('div',{style:{maxWidth:'var(--container-max)',margin:'0 auto',padding:'var(--space-7) var(--gutter)'}},
        h('div',{style:{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:'var(--space-5)'}},
          h('div',{style:{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--text-secondary)'}},'EVENTS · 赛事合作案例'),
          h('a',{href:'events.html',className:'nav-panel-all',style:{font:'var(--text-body-sm)',fontWeight:'var(--fw-medium)'}},'查看全部 →')),
        h('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gridAutoRows:'1fr',gap:'var(--space-4)'}},
          panelItems.map(function(it,i){return h('a',{key:i,href:it[2],className:'nav-panel-card'},
            h('span',{className:'nav-panel-num'},('0'+(i+1)).slice(-2)),
            h('span',{className:'nav-panel-title'},it[0]),
            h('span',{className:'nav-panel-desc'},it[1]));})))),
    h('div',{style:{overflow:'hidden',maxHeight:(mobile&&open)?520:0,transition:'max-height .24s cubic-bezier(.2,0,0,1)',borderTop:(mobile&&open)?'1px solid var(--border-hairline)':'none',background:'var(--white)'}},
      h('div',{style:{padding:20,display:'flex',flexDirection:'column',gap:'var(--space-4)'}},SITE_NAV.map(link),h(LangToggle),
        h(Button,{size:'md',variant:'accent',className:'nav-cta',fullWidth:true,onClick:function(){location.href='index.html#contact'}},'联系我们'))));}
function SiteHero(props){var mobile=useNavMobile();
  return h('section',{className:'abh',style:{minHeight:mobile?'58svh':'66vh',display:'flex',alignItems:'center'}},
    h('div',{className:'abh-bg',style:props.image?{backgroundImage:'url("'+props.image+'")'}:null}),
    h('div',{className:'abh-veil'}),
    h('div',{style:{position:'relative',width:'100%',maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'72px 20px':'96px var(--gutter)',display:'flex',flexDirection:'column',gap:'var(--space-4)',color:'var(--white)'}},
      h('div',{style:{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--grey-400)'}},props.eyebrow),
      h('h1',{style:{font:mobile?'var(--text-h1)':'var(--text-display-2)',letterSpacing:'var(--ls-display)',margin:0,textShadow:'0 2px 24px rgba(0,0,0,.6)'}},props.title),
      h('p',{style:{font:'var(--text-body-lg)',color:'var(--grey-300)',maxWidth:540}},props.lead)));}
window.NavBar=NavBar;window.SiteHero=SiteHero;window.useNavMobile=useNavMobile;
})();