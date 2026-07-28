var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;
var SiteFooter=DS.SiteFooter,AboutStory=DS.AboutStory,WhyUs=DS.WhyUs,Icon=DS.Icon,MediaSlot=DS.MediaSlot;
var mob=function(){return window.matchMedia('(max-width: 760px)').matches};
var ABOUT_CORE=[{icon:'monitor-play',title:'体育媒体产品',img:'assets/img/core-products.webp',desc:'连接体育内容与线上体育受众。',href:'products.html',cta:'查看产品'},{icon:'handshake',title:'体育与赛事合作',img:'assets/img/core-events.jpg',desc:'连接品牌与真实体育现场。',href:'events.html',cta:'查看赛事'}];
var CONNECT=[['我们的连接方式',['通过体育媒体，TPower Media 持续建立线上体育媒体资源；通过体育赛事合作，我们进入不同运动项目与竞技场景，建立线下体育场景资源。','两者相互连接，让赛事现场能够被记录、被传播，也让数字内容能够延伸至更真实的体育体验。']],['为品牌创造体育合作价值',['结合体育媒体产品与体育赛事合作，TPower Media 可为品牌提供媒体曝光、体育专题、栏目赞助、社交媒体传播、电子刊物合作、赛事赞助、现场展示与整合推广等合作形式。','从媒体曝光、内容传播到赛事合作，TPower Media 让体育资源发挥更完整的品牌价值。']]];
function AboutCore(){var mobile=mob();
  return h('section',{style:{background:'var(--white)',paddingBottom:mobile?64:'var(--space-10)'}},
    h('div',{style:{maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'0 20px':'0 var(--gutter)'}},
      h('div',{style:{display:'grid',gridTemplateColumns:mobile?'1fr':'1fr 1fr',gap:'var(--gutter)'}},
        ABOUT_CORE.map(function(c){return h('a',{key:c.title,href:c.href,style:{borderBottom:'none',display:'block',background:'var(--white)',border:'1px solid var(--border-hairline)',borderRadius:'var(--radius-card)',overflow:'hidden'}},
          h(MediaSlot,{label:c.title,ratio:'16 / 9',src:c.img}),
          h('div',{style:{padding:mobile?24:'var(--space-6)',display:'flex',flexDirection:'column',gap:'var(--space-3)'}},
            h(Icon,{name:c.icon,size:24}),
            h('h3',{style:{font:'var(--text-h3)'}},c.title),
            h('p',{style:{font:'var(--text-body-sm)',color:'var(--text-secondary)'}},c.desc),
            h('span',{style:{display:'inline-flex',alignItems:'center',gap:6,font:'var(--text-body-sm)',fontWeight:'var(--fw-medium)',marginTop:'var(--space-2)'}},c.cta,' ',h(Icon,{name:'arrow-right',size:14}))));}))));}
function Connect(){var mobile=mob();
  return h('section',{style:{background:'var(--surface-inverse)',color:'var(--white)'}},
    h('div',{style:{maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'64px 20px':'var(--space-9) var(--gutter)',display:'flex',flexDirection:'column',gap:mobile?36:'var(--space-8)'}},
      h('div',{style:{paddingBottom:mobile?28:'var(--space-6)',borderBottom:'2px solid var(--metal-hairline)',display:'flex',flexDirection:'column',gap:'var(--space-3)'}},
        h('div',{style:{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--grey-500)'}},'BRAND · 品牌主张'),
        h('h2',{style:{font:mobile?'var(--text-h2)':'var(--text-h1)'}},'连接体育内容、体育受众与真实赛事。')),
      h('div',{style:{display:'grid',gridTemplateColumns:mobile?'1fr':'1fr 1fr',gap:mobile?36:'var(--space-8)'}},
        CONNECT.map(function(c){return h('div',{key:c[0],style:{display:'flex',flexDirection:'column',gap:'var(--space-4)'}},
          h('h2',{style:{font:mobile?'var(--text-h3)':'var(--text-h2)'}},c[0]),
          c[1].map(function(t,i){return h('p',{key:i,style:{font:'var(--text-body)',color:'var(--grey-400)',maxWidth:560}},t);}));}))));}
function Page(){return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'},'data-screen-label':'关于我们'},
  h(window.NavBar,{active:'about'}),
  h('main',{style:{flex:1}},
    h(window.SiteHero,{eyebrow:'ABOUT US',title:'关于我们',lead:'连接体育内容、体育受众与真实赛事'}),
    h(AboutStory),h(AboutCore),h(Connect),h(WhyUs,{tone:'page'})),
  h(SiteFooter));}
ReactDOM.createRoot(document.getElementById('root')).render(h(Page));
})();