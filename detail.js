(()=>{
const data = {"baseline": {"tools": [2986, 18, 33], "bag": [2428, 22, 27], "build": [1881, 11, 32], "farm": [3328, 0, 23], "balanced": [2913, 0, 30]}, "slow_travel": {"tools": [2707, 30, 34], "bag": [2384, 0, 31], "build": [1951, 11, 32], "farm": [2516, 0, 14], "balanced": [2869, 0, 34]}, "short_session": {"tools": [2821, 0, 35], "bag": [2063, 0, 30], "build": [2135, 0, 30], "farm": [2331, 0, 7], "balanced": [2144, 0, 23]}};
const panel=document.getElementById('valley');
const q=s=>panel.querySelector(s);
const movie=q('video'),play=q('#play');
play.onclick=async()=>{
 play.hidden=true;movie.tabIndex=0;
 try{await movie.play();movie.focus()}catch{q('.fallback').hidden=false}
};
movie.onended=()=>{play.hidden=false;movie.tabIndex=-1};
function group(selector,update){
 const buttons=Array.from(q(selector).querySelectorAll('button'));
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  update(i);
 });
 update(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
}
group('.roadview .choices',i=>{
 const img=q('#roadimg');
 img.src=''+['closed','trail','road'][i]+'.png';
 img.alt=['望口塌方，路障挡住去路','交了 4 件材料，便道可供行人通过','路障移除，第一辆商车经过望口'][i];
});
group('.bagtop .choices',i=>{
 const cap=i?48:24, parts=Math.ceil(56/cap);
 q('#loads').innerHTML=Array.from({length:parts},(_,j)=>{
 const n=Math.min(cap,56-j*cap);
 return '<div class="load"><span>第 '+(j+1)+' 趟</span><i aria-hidden="true">'+('<em class="full"></em>'.repeat(n)+'<em></em>'.repeat(cap-n))+'</i><b>'+n+' / '+cap+'</b></div>'
 }).join('');
});
const names={build:'建设优先',tools:'工具优先',bag:'背包优先',farm:'农业优先',balanced:'均衡发展'};
const rows=Object.keys(names);
q('#bars').innerHTML=rows.map(k=>'<div class="row" id="'+k+'"><span>'+names[k]+'</span><div class="bar"><span class="track"><i></i></span><b></b></div><span></span></div>').join('');
const analysis=[
 ['每天 260 秒 · 正常移动','种田攒钱快，先建设开市早','走农业路线，30 天后手里还有 3,328 金，但集市还没开张。建设路线只剩 1,881 金，但第 11 天就开了市。只比较余额，很容易低估前期建设的价值。'],
 ['每天 260 秒 · 移动耗时增加 50%','路上多花时间，均衡路线反超','农业路线的余额从 3,328 金降到 2,516 金，均衡路线只少了 44 金。把路程算进去，原先最赚钱的路线退到了第三位。'],
 ['每天 182 秒 · 正常移动','原有五条路线均未开市','工具路线交了 35 单，仍没能开市。另跑一次建设路线，交单前各留足 6 块木板和石砖，第 11 天就开市了。']
];
group('.modelhead .choices',i=>{
 const scene=data[['baseline','slow_travel','short_session'][i]];
 const winner=Math.max(...rows.map(k=>scene[k][0]));
 for (const key of rows){
  const [cash,day]=scene[key],el=q('#'+key);
  el.classList.toggle('winner',cash===winner);
  el.querySelector('i').style.width=(cash/3500*100)+'%';
  el.querySelector('b').textContent=cash.toLocaleString('en-US');
  el.lastElementChild.textContent=day?'第 '+day+' 天':'未开市';
 }
 ['#condition','#result','#explain'].forEach((s,j)=>q(s).textContent=analysis[i][j]);
});


const toggles=[...document.querySelectorAll('[aria-controls="valley"]')];
const link=document.querySelector('.project-link');
const card=document.querySelector('.stage');
let origin=card,previousScroll=0;
function showDetail(open,source){
 if(open){
  origin=source;
  previousScroll=window.scrollY;
 }else movie.pause();
 panel.hidden=!open;
 for(const btn of toggles)btn.setAttribute('aria-expanded',String(open));
 card.querySelector('.arr').textContent=open?'↑':'↓';
 card.querySelector('small').textContent=open?'模拟经营 · 收起项目详情':'模拟经营 · 查看视频与策划案';
 link.querySelector('span').textContent=open?'收起详情':'查看详情';
 link.querySelector('i').textContent=open?'−':'＋';
 if(open){
  q('.valley-menu a').focus({preventScroll:true});
  panel.scrollIntoView({block:'start'});
 }else{
  origin.focus({preventScroll:true});
  window.scrollTo({top:previousScroll,behavior:'instant'});
 }
}
for(const trigger of toggles)trigger.addEventListener('click',()=>showDetail(panel.hidden,trigger));
panel.querySelectorAll('[data-close]').forEach(btn=>btn.onclick=()=>showDetail(false));
panel.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();
 const target=q(a.hash);
 target.tabIndex=-1;
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
}));
document.addEventListener('keydown',e=>{
 if(!panel.hidden && e.key==='Escape' && !document.fullscreenElement && panel.contains(document.activeElement))showDetail(false);
});
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)movie.pause()}).observe(movie);

})();