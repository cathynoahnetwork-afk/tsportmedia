var h=React.createElement;
(function(){
var DS=window.TSPORTMEDIADesignSystem_968545;
var SiteFooter=DS.SiteFooter,EVENTS=DS.EVENTS,Section=DS.Section,SectionHead=DS.SectionHead,Badge=DS.Badge,Icon=DS.Icon;
var slug=new URLSearchParams(location.search).get('e');
var evt=EVENTS.filter(function(x){return x.slug===slug})[0]||EVENTS[0];
document.title=evt.title+'｜TPower Media';if(window.TPMLang)window.TPMLang.retitle&&window.TPMLang.retitle();
var mob=function(){return window.matchMedia('(max-width: 760px)').matches};
function DetailCards(){var mobile=mob();
  return h(Section,{compact:true},
    h('div',{style:{display:'grid',gridTemplateColumns:mobile?'1fr':'repeat(3,1fr)',gap:'var(--gutter)'}},
      evt.detail.map(function(d){return h('div',{key:d[0],style:{border:'1px solid var(--border-hairline)',borderRadius:'var(--radius-card)',background:'var(--white)',padding:mobile?24:'var(--space-6)',display:'flex',flexDirection:'column',gap:'var(--space-3)'}},
        h('h3',{style:{font:'var(--text-h4)',fontWeight:'var(--fw-bold)'}},d[0]),
        h('p',{style:{font:'var(--text-body-sm)',color:'var(--text-secondary)'}},d[1]));})));}
function VideoBlock(){var st=React.useState(false),play=st[0],setPlay=st[1];
  return h(Section,{compact:true,tone:'subtle'},
    h(SectionHead,{eyebrow:'VIDEO · 赛事影片',title:'赛事内容记录'}),
    h('div',{style:{position:'relative',aspectRatio:'16 / 9',background:'var(--ink-1000)',borderRadius:'var(--radius-card)',overflow:'hidden'}},
      play?h('iframe',{src:'https://www.youtube-nocookie.com/embed/'+evt.yt+'?autoplay=1&rel=0',title:evt.title,allow:'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',allowFullScreen:true,referrerPolicy:'strict-origin-when-cross-origin',style:{width:'100%',height:'100%',border:'none',display:'block'}})
      :h('button',{type:'button','aria-label':'播放 '+evt.title,className:'yt-lite',onClick:function(){setPlay(true)}},
        h('img',{src:'https://i.ytimg.com/vi/'+evt.yt+'/maxresdefault.jpg',alt:evt.title,width:1280,height:720,loading:'lazy',onError:function(e){e.currentTarget.src='https://i.ytimg.com/vi/'+evt.yt+'/hqdefault.jpg'}}),
        h('span',{className:'yt-play','aria-hidden':'true'},h('svg',{viewBox:'0 0 24 24',width:26,height:26},h('path',{d:'M8 5v14l11-7z',fill:'currentColor'}))))),
    h('a',{href:evt.url,target:'_blank',rel:'noreferrer',style:{display:'inline-flex',alignItems:'center',gap:6,marginTop:'var(--space-4)',font:'var(--text-body-sm)',fontWeight:'var(--fw-medium)'}},h(Icon,{name:'youtube',size:14}),' 在 YouTube 观看'));}
function OtherEvents(){var mobile=mob();var others=EVENTS.filter(function(x){return x.slug!==evt.slug});
  return h(Section,{compact:true},
    h(SectionHead,{eyebrow:'MORE · 其他合作',title:'其他赛事合作'}),
    h('div',{style:{display:'grid',gridTemplateColumns:mobile?'1fr':'repeat(2,1fr)',gap:'var(--gutter)'}},
      others.map(function(o){return h('a',{key:o.slug,href:'event-detail.html?e='+o.slug,className:'hov-lift',style:{borderBottom:'none',display:'flex',flexDirection:'column',background:'var(--white)',border:'1px solid var(--border-hairline)',borderRadius:'var(--radius-card)',overflow:'hidden'}},
        h('div',{style:{aspectRatio:'16 / 10',background:'var(--grey-200)'}},h('img',{src:o.img,alt:o.title,width:1200,height:750,loading:'lazy',style:{width:'100%',height:'100%',objectFit:'cover',display:'block'}})),
        h('div',{style:{padding:'var(--space-5)',display:'flex',flexDirection:'column',gap:'var(--space-3)'}},
          h(Badge,{tone:'neutral',uppercase:false},o.tag),
          h('h3',{style:{font:'var(--text-h3)',fontWeight:'var(--fw-bold)'}},o.title),
          h('p',{style:{font:'var(--text-body-sm)',color:'var(--text-secondary)'}},o.desc),
          h('span',{style:{display:'inline-flex',alignItems:'center',gap:6,font:'var(--text-body-sm)',fontWeight:'var(--fw-medium)'}},'查看详情 ',h(Icon,{name:'arrow-right',size:14}))));})));}
function Page(){return h('div',{style:{minHeight:'100vh',display:'flex',flexDirection:'column'},'data-screen-label':'赛事项目详情'},
  h(window.NavBar,{active:'events'}),
  h('main',{style:{flex:1}},
    h(window.SiteHero,{eyebrow:'EVENT · 项目详情',title:evt.title,lead:evt.desc,image:evt.img}),
    h(DetailCards),h(VideoBlock),h(OtherEvents)),
  h(SiteFooter,{title:'让体育合作从现场延伸至更多受众',lead:'TPower Media 结合体育赛事合作与媒体传播，让每一个项目既拥有真实的现场体验，也具备持续被看见与被分享的内容价值。'}));}
ReactDOM.createRoot(document.getElementById('root')).render(h(Page));
})();