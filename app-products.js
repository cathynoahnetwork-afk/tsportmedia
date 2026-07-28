var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;
var SiteFooter=DS.SiteFooter,Section=DS.Section,SectionHead=DS.SectionHead,ProductGrid=DS.ProductGrid,Button=DS.Button;
var mob=function(){return window.matchMedia('(max-width: 760px)').matches};
var MEDIA_WAYS=[['媒体曝光','结合网站首页、内容页面、比赛中心及重点赛事专区，提供适合体育场景的品牌展示机会。'],['专题与栏目赞助','围绕重点赛事、赛事分析、球队与球员内容，规划品牌专题或固定栏目合作。'],['体育社交媒体传播','通过体育先锋社交媒体发布品牌内容、赛事内容、短视频及互动主题，扩大项目传播范围。'],['体育电子刊物合作','通过封面、内页、品牌专题与大型赛事特刊，提供更具阅读深度的品牌呈现方式。'],['重点赛事推广','结合网站、社交媒体与专题内容，为世界杯及其他大型体育赛事规划整合传播。']];
var PLINKS=[['T-Sport 官网','https://www.tsport.com.my/'],['T-Sport 面子书','https://www.facebook.com/tsportsnewsmy'],['阅读体育电子刊物','https://ebook.tpowersport.club/flip-book/544118/1601000']];
function MediaWays(){var mobile=mob();
  return h('section',{style:{background:'var(--white)',color:'var(--text-primary)'}},
    h('div',{style:{maxWidth:'var(--container-max)',margin:'0 auto',padding:mobile?'64px 20px':'var(--space-9) var(--gutter)',display:'flex',flexDirection:'column',gap:mobile?32:'var(--space-7)'}},
      h('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-4)'}},
        h('div',{style:{font:'var(--text-eyebrow)',letterSpacing:'var(--ls-eyebrow)',textTransform:'uppercase',color:'var(--text-secondary)'}},'MEDIA · 媒体合作方式'),
        h('h2',{style:{font:mobile?'var(--text-h2)':'var(--text-h1)'}},'媒体合作方式'),
        h('p',{style:{font:'var(--text-body)',color:'var(--text-secondary)',maxWidth:620}},'TPower Media 可结合 T-Sport 体育先锋的不同媒体版块，为品牌规划与体育内容及体育受众相关的合作形式。')),
      h('div',{style:{display:'flex',flexDirection:'column'}},
        MEDIA_WAYS.map(function(r,i){return h('div',{key:r[0],style:{display:'flex',flexDirection:mobile?'column':'row',gap:mobile?8:'var(--space-5)',alignItems:'flex-start',padding:mobile?'20px 0':'24px 0',borderTop:'1px solid var(--border-hairline)'}},
          h('span',{style:{font:'var(--text-caption)',color:'var(--grey-500)',width:mobile?'auto':40,flex:'none'}},('0'+(i+1)).slice(-2)),
          h('h3',{style:{font:'var(--text-h4)',fontWeight:'var(--fw-bold)',color:'var(--accent)',width:mobile?'auto':260,flex:'none'}},r[0]),
          h('p',{style:{font:'var(--text-body-sm)',color:'var(--text-secondary)',maxWidth:640}},r[1]));})),
      h('div',{style:{display:'flex',flexDirection:mobile?'column':'row',gap:'var(--space-3)'}},
        PLINKS.map(function(l,i){return h(Button,{key:l[0],variant:i===0?'accent':'secondary',size:'lg',iconRight:'arrow-up-right',fullWidth:mobile,onClick:function(){window.open(l[1],'_blank','noopener')}},l[0]);}))));}
function Page(){var mobile=mob();
  return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'},'data-screen-label':'体育媒体产品'},
  h(window.NavBar,{active:'products'}),
  h('main',{style:{flex:1}},
    h(window.SiteHero,{eyebrow:'PRODUCT',title:'体育媒体产品',lead:'连接体育内容与线上体育受众'}),
    h(Section,{compact:true,style:{paddingTop:40,paddingBottom:56}},
      h(SectionHead,{eyebrow:'MODULES · 六大板块',title:'体育内容，产品化经营',style:{marginBottom:'var(--space-4)'}}),
      h('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-3)',maxWidth:820,marginBottom:'var(--space-5)'}},
        h('p',{style:{font:'var(--text-body)',color:'var(--text-secondary)'}},'T-Sport 体育先锋是 TPower Media 旗下的综合体育媒体产品，集合体育社区、体育直播、赛事分析、即时比分、体育社交媒体与体育电子刊物。'),
        h('p',{style:{font:'var(--text-body)',color:'var(--text-secondary)'}},'平台以简单、集中和容易浏览的方式呈现体育内容，让用户能够更方便地掌握赛事资讯、查看比赛内容并参与体育讨论。')),
      h(ProductGrid)),
    h(MediaWays)),
  h(SiteFooter));}
ReactDOM.createRoot(document.getElementById('root')).render(h(Page));
})();