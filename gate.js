'use strict';
const portal = new URL('./',location.href).href;
const frame = document.getElementById('game');
const splash = document.getElementById('splash');
const message = document.getElementById('message');
const retry = document.getElementById('retry');
let running = false, timer, active = '';
function show(page){
  frame.sandbox.add('allow-downloads');
  frame.src=active+page;
  frame.hidden=false;
  splash.hidden=true;
}
function target(){
  if(/^#crew=[\w-]{22}$/.test(location.hash))return '/'+location.hash;
  if(/^#watch=[A-HJ-NP-Z2-9]{10}$/.test(location.hash)||['#updates','#updates-dev','#updates-plan','#updates-quiz','#updates-compare','#updates-boss','#ashes','#world','#port','#inn','#realm','#journal','#house','#tower','#raid','#story','#town','#weekly','#market','#forge','#fish','#card','#library','#hall','#visits','#flag','#outfit','#evolve','#stable','#daily','#shops','#league','#festival','#duel','#relic','#snow','#desert','#forest','#arcane','#ready','#whisper','#trade','#escort','#secret','#scout','#photo','#replay','#riddle','#banners','#meet','#rematch','#latency','#aiguard','#tactics','#prices','#garage','#wildlife','#album','#journey','#calendar','#swap','#partner','#strategy','#routes','#parade','#fieldnotes','#exhibit','#crossroads','#lanterns','#gamepad','#touchpad','#combo','#signals','#march','#rally','#ghost','#relay','#nightwatch','#cup','#keyboard','#profiles','#timing','#drill','#rivals','#sprint','#builder','#ticket','#casebook','#legends','#finder','#shortcuts','#invitecrew','#airace','#customrace','#finishcam','#flags','#stacks','#beacon','#games','#welcome','#inviteqr','#bootcamp','#crewai','#rejoin','#warboard','#rescue','#mirrors','#poster','#circuit','#launch','#previewcrew','#privacy','#relief','#waiting','#accord','#rotation','#dual','#praise','#teamcup','#recruits','#invitecard','#standwatch','#interlude','#stamps','#wreck','#timevault','#redo','#compareteam','#pennants','#playlist','#vacancy','#rehearse','#briefcamp','#planbook','#salvage','#starlens','#crest','#chase','#rebuild','#firststeps','#menumode','#openings','#weekroute','#starpost','#portlog','#rendezvous','#firecraft','#watchlist','#meetdock','#holdseat','#skyrepair','#starfolio','#skycard','#lastsail','#daygame','#trialrun','#eta','#watchbot','#roleswap','#focustrial','#fogmail','#fifthnote','#crewalbum','#finaleview','#quickstart','#returncrew','#newcrew','#rolecard','#signread','#crewretry','#submarine','#sixthnote','#cardlines','#sailmap'].includes(location.hash))return '/'+location.hash;
  const match=location.hash.match(/^#room=([\w-]{14})\.([\w-]{32})$/);
  if(match)return '/room/'+match[1]+'#'+match[2];
  if(location.hash==='#play')return '/play';
  if(location.hash.startsWith('#room'))return '';
  return '/';
}
async function get(url){
  const control=new AbortController();
  const timeout=setTimeout(()=>control.abort(),9500);
  try{
    const result=await fetch(url,{cache:'no-store',credentials:'omit',redirect:'error',signal:control.signal});
    if(!result.ok) throw Error();
    return await result.json();
  }finally{clearTimeout(timeout);}
}
async function connect(){
  if(running)return;
  clearTimeout(timer);
  const path=target();
  if(!path){
    message.textContent='초대 주소가 올바르지 않습니다.\n방장에게 초대 링크 전체를 다시 받아 주세요.';
    retry.hidden=false;
    retry.textContent='홈페이지로';
    retry.onclick=()=>location.replace(portal);
    return;
  }
  running=true;
  retry.hidden=true;
  message.textContent='원정 서버에 연결하고 있습니다.';
  try{
    const route=await get('route.json?time='+Date.now());
    if(!/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(route.origin))throw Error();
    const identity=await get(route.origin+'/portal-check');
    if(identity.portal!==portal)throw Error();
    active=route.origin;
    show(path);
  }catch{
    message.textContent='원정 서버의 응답을 기다리고 있습니다.\n15초 뒤 자동으로 다시 연결합니다.';
    retry.textContent='지금 다시 연결';
    retry.onclick=connect;
    retry.hidden=false;
    timer=setTimeout(connect,15000);
  }finally{running=false;}
}
window.addEventListener('hashchange',()=>location.reload());
window.addEventListener('message',e=>{
  if(!active||e.origin!==active||e.source!==frame.contentWindow)return;
  const hash=e.data?.seventhShip;
  if(typeof hash==='string'&&/^(?:#room=[\w-]{14}\.[\w-]{32}|#play|#updates|#updates-dev|#updates-plan|#updates-quiz|#updates-compare|#updates-boss|#ashes|#world|#port|#inn|#realm|#journal|#house|#tower|#raid|#story|#town|#weekly|#market|#forge|#fish|#card|#library|#hall|#visits|#flag|#outfit|#evolve|#stable|#daily|#shops|#league|#festival|#duel|#relic|#snow|#desert|#forest|#arcane|#ready|#whisper|#trade|#escort|#secret|#scout|#photo|#replay|#riddle|#banners|#meet|#rematch|#latency|#aiguard|#tactics|#prices|#garage|#wildlife|#album|#journey|#calendar|#swap|#partner|#strategy|#routes|#parade|#fieldnotes|#exhibit|#crossroads|#lanterns|#gamepad|#touchpad|#combo|#signals|#march|#rally|#ghost|#relay|#nightwatch|#cup|#keyboard|#profiles|#timing|#drill|#rivals|#sprint|#builder|#ticket|#casebook|#legends|#finder|#shortcuts|#invitecrew|#airace|#customrace|#finishcam|#flags|#stacks|#beacon|#games|#welcome|#inviteqr|#bootcamp|#crewai|#rejoin|#warboard|#rescue|#mirrors|#poster|#circuit|#launch|#previewcrew|#privacy|#relief|#waiting|#accord|#rotation|#dual|#praise|#teamcup|#recruits|#invitecard|#standwatch|#interlude|#stamps|#wreck|#timevault|#redo|#compareteam|#pennants|#playlist|#vacancy|#rehearse|#briefcamp|#planbook|#salvage|#starlens|#crest|#chase|#rebuild|#firststeps|#menumode|#openings|#weekroute|#starpost|#portlog|#rendezvous|#firecraft|#watchlist|#meetdock|#holdseat|#skyrepair|#starfolio|#skycard|#lastsail|#daygame|#trialrun|#eta|#watchbot|#roleswap|#focustrial|#fogmail|#fifthnote|#crewalbum|#finaleview|#quickstart|#returncrew|#newcrew|#rolecard|#signread|#crewretry|#submarine|#sixthnote|#cardlines|#sailmap|)$/.test(hash))
    history.replaceState(null,'',portal+hash);
});
connect();
