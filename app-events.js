var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;
var SiteFooter=DS.SiteFooter,EventsGrid=DS.EventsGrid,Section=DS.Section,SectionHead=DS.SectionHead;
var mob=function(){return window.matchMedia('(max-width: 760px)').matches};
var SCOPE=[['赛事与队伍合作','通过赛事赞助、队伍合作或体育项目参与，进入不同运动与竞技场景。'],['现场品牌展示','结合赛事环境、队伍视觉与活动现场，规划清楚、自然且符合体育氛围的品牌呈现。'],['赛事内容制作','记录赛事过程、现场气氛、队伍表现与活动亮点，制作影片、图片及社交媒体内容。'],['媒体传播延伸','通过 T-Sport 体育先锋、体育社交媒体与数字内容，将现场影响力延伸至更多体育受众。'],['项目回顾','整理赛事影片、现场照片、宣传内容与合作重点，为项目留下完整的内容记录。']];
function ScopeList(){var mobile=mob();
  return h(Section,{compact:true,tone:'subtle'},
    h(SectionHead,{eyebrow:'SCOPE · 合作内容',title:'合作内容'}),
    h('div',{style:{display:'flex',flexDirection:'column'}},
      SCOPE.map(function(r,i){return h('div',{key:r[0],style:{display:'flex',flexDirection:mobile?'column':'row',gap:mobile?8:'var(--space-5)',alignItems:'flex-start',padding:mobile?'20px 0':'24px 0',borderTop:'1px solid var(--border-hairline)'}},
        h('span',{style:{font:'var(--text-caption)',color:'var(--grey-500)',width:mobile?'auto':40,flex:'none'}},('0'+(i+1)).slice(-2)),
        h('h3',{style:{font:'var(--text-h4)',fontWeight:'var(--fw-bold)',color:'var(--accent)',width:mobile?'auto':260,flex:'none'}},r[0]),
        h('p',{style:{font:'var(--text-body-sm)',color:'var(--text-secondary)',maxWidth:640}},r[1]));})));}
function Page(){return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'},'data-screen-label':'体育赛事合作'},
  h(window.NavBar,{active:'events'}),
  h('main',{style:{flex:1}},
    h(window.SiteHero,{eyebrow:'EVENTS',title:'体育赛事合作',lead:'从数字媒体走进真实体育现场'}),
    h(EventsGrid),h(ScopeList)),
  h(SiteFooter));}
ReactDOM.createRoot(document.getElementById('root')).render(h(Page));
})();