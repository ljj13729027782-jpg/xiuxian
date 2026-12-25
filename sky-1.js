// 样式随天下面板一起加载，避免增加开局请求。
if(!document.getElementById('sky-style')){
  const css=document.createElement('style');
  css.id='sky-style';
  css.textContent=`
#playerStatusModal:has(.sky-book) {padding:8px max(8px,env(safe-area-inset-left)) 8px max(8px,env(safe-area-inset-right))}
#playerStatusModal .modal:has(.sky-book) {
  width:min(96vw,530px);max-height:min(94dvh,840px,calc(100dvh - 20px - env(safe-area-inset-top) - env(safe-area-inset-bottom)));
}
#playerStatusModal #playerStatusBody:has(.sky-book) {padding:9px 13px 13px}
#playerStatusModal .modal:has(.sky-book) .modal-header {padding-block:5px;min-height:48px}
#playerStatusModal .sky-book {
  --paper:#f9ecd0;--dim:#b9d0c5;--ink:#ffdd95;--jade:#93e0c5;--rule:#bbd2b433;
  display:block;font:400 14px/1.55 "PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0;text-shadow:none;
  font-variant-numeric:tabular-nums;color:var(--paper);padding-top:3px;
}
#playerStatusModal .sky-book :where(button:not(.btn)) {
  appearance:none;cursor:pointer;min-width:0;max-width:100%;border:0;background:none;font:inherit;
  color:inherit;text-align:left;padding:0;letter-spacing:0;white-space:normal;overflow-wrap:anywhere;
  text-shadow:none;box-shadow:none;border-radius:0;touch-action:manipulation;
}
#playerStatusModal .sky-book button:focus-visible {outline:2px solid var(--ink);outline-offset:-2px}
#playerStatusModal .sky-book button:not(.btn):active {background:#e9d08d21}
.sky-book :is(b,strong) {font-weight:650}
.sky-book :is(small,.sky-tip) {font-size:12px;color:var(--dim);line-height:1.5}
.sky-book .sky-line {display:flex;align-items:center;justify-content:space-between;gap:8px}
.sky-book .sky-label {color:var(--ink);font:bold 15px/1.4 "Kaiti SC","STKaiti","KaiTi",serif;letter-spacing:1px;display:flex;align-items:center;gap:9px;margin:13px 0 4px}
.sky-label::after {content:'';height:1px;flex:1;background:linear-gradient(90deg,#eacb8373,transparent)}
.sky-book .sky-jump {display:flex;gap:6px;align-items:center;color:var(--ink);font-size:12px;flex:none}
.sky-jump::after {content:"";width:6px;height:6px;transform:rotate(45deg);border-top:1.5px solid;border-right:1.5px solid;margin-right:3px}
.sky-book .sky-hint {padding:9px 11px;margin:8px 0;color:#d4eee0;font-size:13px;background:#04231e77;border-left:2px solid #93e0c5}
.sky-book .sky-pair {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.sky-link small {display:block;margin-top:2px}
.sky-link b {font-size:15px}
.sky-book .sky-place {font-size:16px;line-height:1.4;color:var(--ink)}
.sky-book .sky-cities {margin-top:8px}
.sky-book .sky-cities+.sky-tip {padding-top:6px;border-top:1px solid var(--rule)}
.sky-book .sky-tip,.sky-book .sky-brief,.sky-book .sky-location {text-wrap:pretty}
.sky-book .sky-town .sky-line {flex-wrap:wrap;gap:3px 6px}
.sky-town strong {font-size:16px}
.sky-town .sky-info {display:flex;align-items:center;flex-wrap:wrap;gap:3px 12px;font-size:13px;color:var(--dim);margin-top:5px}
.sky-info b {color:var(--paper);font-size:14px}
.sky-book .sky-warn, .sky-info b.sky-warn {color:#ffbb8a}
.sky-book .sky-location {display:block;color:var(--dim);font-size:13px;margin:3px 0}
.sky-book .sky-tabs {display:flex;gap:0;border-bottom:1px solid var(--rule);margin:6px 0 12px}
#playerStatusModal .sky-book .sky-tabs button {text-align:center;flex:1;min-height:40px;font-size:13px;color:var(--dim);border-bottom:2px solid transparent}
#playerStatusModal .sky-book .sky-tabs [aria-pressed=true] {color:var(--ink);border-bottom-color:var(--ink);font-weight:700}
.sky-book .sky-year {color:var(--ink);font:700 17px/1.5 "Kaiti SC","STKaiti","KaiTi",serif;margin:13px 0 0;display:flex;align-items:center;gap:8px}
.sky-year::before {content:'';width:7px;height:7px;transform:rotate(45deg);background:var(--ink);border:2px solid #294939;box-shadow:0 0 0 1px #daba76;margin-left:2px}
.sky-book .sky-entry {padding:8px 0 8px 15px;margin-left:7px;border-left:1px solid #cca86b66;overflow-wrap:anywhere}
.sky-entry+.sky-entry {padding-top:4px}
.sky-entry .sky-src {color:var(--jade);font-size:12px;margin-right:8px;font-weight:600}
.sky-entry .sky-times {display:inline-block;margin-left:6px;color:var(--ink);font-size:12px}
.sky-entry details {font-size:12px;color:var(--dim);padding:3px 0}
.sky-entry summary {cursor:pointer;color:var(--ink);padding:3px 0}
#playerStatusModal .sky-book .sky-tools {display:flex;align-items:center;justify-content:space-between;margin-top:10px;gap:10px;flex-wrap:wrap}
#playerStatusModal .sky-book .sky-tools button {text-align:center;flex:1;min-height:39px;border:1px solid #c2ad6e80;border-radius:5px;color:var(--ink);background:#254638;font-size:13px}
#playerStatusModal .sky-book {
  --edge:1px solid #89b29988;--surface:linear-gradient(130deg,#25493e,#16352f);
}
#playerStatusModal .sky-book :is(.sky-link,.sky-town,.sky-choice) {
  border:var(--edge);border-radius:6px;background:var(--surface);
  padding:9px 11px;display:block;min-width:0;width:100%;box-sizing:border-box;
}
#playerStatusModal .sky-book :is(.sky-town) {margin-top:8px}
#playerStatusModal .sky-book .sky-link {padding:8px 10px}
#playerStatusModal .sky-book :is(.sky-link,.sky-choice) b {color:var(--ink);font-size:15px;line-height:1.4}
.sky-facts,.sky-summary,.sky-ledger,.sky-notes,.sky-entry-group {
  background:#0b2724a8;border:1px solid #97b69c66;border-radius:6px;overflow:hidden;
}
.sky-book .sky-label {margin:15px 0 7px}
.sky-book .sky-label:first-child {margin-top:0}
.sky-book .sky-summary {padding:11px 12px;background:linear-gradient(110deg,#264b3c,#13352f);border-color:#d1b37185}
.sky-summary .sky-purpose {font-weight:600;font-size:15px;line-height:1.5;color:var(--ink)}
.sky-summary .sky-copy {font-size:13px;line-height:1.6;margin-top:5px;color:#e2ecde;text-wrap:pretty}
.sky-book .sky-facts {display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:1px;background:#526859;margin-top:8px}
.sky-facts div {text-align:center;background:#122e29;min-width:0;padding:7px 1px}
.sky-facts b,.sky-facts small {display:block}
.sky-facts b {color:var(--ink);font-size:16px;line-height:1.4;overflow-wrap:anywhere}
.sky-book .sky-intro {font-size:13px;color:#c3d9ce;padding:8px 2px 0;line-height:1.6}
.sky-book .sky-actions {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:8px 0}
.sky-book .sky-actions.single {grid-template-columns:1fr}
.sky-actions .sky-choice:nth-child(odd):last-child {grid-column:1/-1}
#playerStatusModal .sky-book button.sky-choice {display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start}
.sky-choice .sky-cost:last-child {margin-top:auto;padding-top:5px}
.sky-choice small,.sky-link small {text-wrap:pretty}
.sky-book .sky-home .sky-label {margin:10px 0 5px}
.sky-home .sky-past {margin-top:7px}
#playerStatusModal .sky-home .sky-pair .sky-link {padding:6px 9px}
.sky-home .sky-pair .sky-link small {font-size:12px}
.sky-book .sky-choice .sky-line {flex-wrap:wrap;gap:2px 6px}
.sky-book .sky-choice .sky-line b {overflow-wrap:anywhere}
.sky-book .sky-choice .sky-line .sky-jump {margin-left:auto}

.sky-choice small {display:block;margin-top:4px}
.sky-choice .sky-cost {display:block;font-size:12px;color:var(--jade);line-height:1.5}
#playerStatusModal .sky-book button.sky-choice:disabled {opacity:1;cursor:default;background:#0c2523a8;border-color:#73988050}
#playerStatusModal .sky-book button.sky-choice:disabled b {color:#bbcec2}
.sky-choice:disabled .sky-cost {color:#e5bb8c}
.sky-choice .sky-state {color:#e5bb8c;font-size:12px;flex-shrink:0}
#playerStatusModal .sky-book button.sky-choice.current {border-color:#78c3a0;background:#184635}
#playerStatusModal .sky-book button.sky-choice.current :is(b,.sky-state) {color:var(--jade)}
#playerStatusModal .sky-book :is(.sky-choice,.sky-town,.sky-link):enabled:active {border-color:var(--ink);background:#315546}
.sky-ledger {width:100%;border-spacing:0;table-layout:fixed;margin-top:9px;font-size:13px}
.sky-ledger :is(th,td) {padding:9px 7px;line-height:1.45;overflow-wrap:anywhere}
.sky-ledger th {color:#c6ddd1;background:#27483b;font-size:12px;text-align:left}
.sky-ledger tr+tr td {border-top:1px solid var(--rule)}
.sky-ledger td:last-child,.sky-ledger th:last-child {text-align:right;color:var(--ink)}
.sky-ledger tr.sky-self {background:#27604788;color:var(--jade)}
.sky-ledger tr.sky-self td {font-weight:700}

.sky-book .sky-ledger :is(td,th){padding:2px 3px;height:40px;vertical-align:middle;text-align:left}
.sky-book .sky-ledger th{height:31px}
.sky-book .sky-ledger .sky-index{width:36px;text-align:center}
.sky-book .sky-ledger :is(td,th):nth-child(2){width:25%}
.sky-book .sky-ledger td:nth-child(3){font-size:12px;color:var(--dim)}
.sky-book .sky-ledger :is(td,th):nth-child(4){width:43px;text-align:center}
.sky-book .sky-ledger :is(td,th):last-child{width:58px;text-align:right;padding-right:7px}
.sky-book .sky-ledger td:last-child{font-weight:650}
.sky-book .sky-ledger .sky-self td{color:#abf3d7}
.sky-book .sky-ledger .rank-mark{margin-left:2px;font-size:10px;background:#abd9b52b;padding:1px;border-radius:3px}
.sky-book .sky-ledger .sky-index b{display:inline-block;min-width:22px;border-radius:50%;line-height:22px;color:var(--medal);background:var(--tint)}
.sky-ledger .place-1{--medal:#ffdf89;--tint:#d6a03942}
.sky-ledger .place-2{--medal:#e4efff;--tint:#a6c8e633}
.sky-ledger .place-3{--medal:#ffc098;--tint:#c7784938}
#playerStatusModal .sky-book .sky-ledger button {display:block;color:var(--jade);text-decoration:underline;text-decoration-color:#8cc9ac88;text-underline-offset:3px;min-height:36px;width:100%;text-align:left}
@media(max-width:375px){
  .sky-book .sky-ledger{font-size:12px}
  .sky-book .sky-ledger :is(td,th){padding-inline:1px}
  .sky-book .sky-ledger .sky-index{width:31px}
  .sky-book .sky-ledger :is(td,th):nth-child(4){width:34px}
  .sky-book .sky-ledger :is(td,th):last-child{width:50px;padding-right:4px}
}
#playerStatusModal .sky-book .sky-ledger button.rank-value{text-align:right;color:inherit}
.sky-book .sky-ledger td.rank-wide{font-size:12px}
#playerStatusModal #playerStatusBody:has(.sky-ledger){padding-block:0 6px}
@media(max-width:375px){
  #playerStatusModal #playerStatusBody:has(.sky-ledger){padding-inline:5px}
  .sky-book .sky-ledger td.rank-wide{font-size:11px;letter-spacing:-.25px}
}
@media(max-width:340px){
  .sky-book .sky-ledger td:nth-child(3){letter-spacing:-.5px}
  .sky-book .sky-ledger :is(td,th):nth-child(2){width:65px}
}
.sky-book .sky-notes {margin-top:8px;padding:10px 12px;font-size:13px}
.sky-notes summary {cursor:pointer;color:var(--jade)}
.sky-notes div {padding-top:7px}
.sky-book .sky-entry-group {margin-top:9px;padding:0 12px 8px}
.sky-entry-group .sky-year {margin-top:8px}
.sky-book .sky-cities+.sky-tip {border:0}
.sky-book .sky-content>.sky-link {margin-top:7px}
#playerStatusModal .sky-book button.sky-income {width:100%;border-top:1px solid var(--rule);margin:9px 0 -6px;padding:0;display:flex;align-items:center;gap:8px;min-height:42px;font-size:13px;color:var(--paper)}
.sky-income b {margin-left:auto;color:var(--jade);font-size:16px}
.sky-income .sky-jump {font-size:12px}
@media(max-width:360px){#playerStatusModal .sky-book button.sky-income {gap:4px;font-size:12px}.sky-income b{font-size:14px}}
.sky-book .realm-index .sky-actions {margin-bottom:0}
.sky-book .realm-index .sky-label {margin-top:10px}
.sky-book .realm-report {padding:12px 14px;border:1px solid #ceae6e91;border-radius:7px;background:linear-gradient(110deg,#25493b,#11332d)}
.realm-report .sky-line strong {color:var(--ink);font:700 22px/1.4 "Kaiti SC","STKaiti",serif;letter-spacing:.05em;flex:none}
.realm-report .sky-line span {color:var(--jade);font-size:13px;text-align:right}
.realm-profile {display:grid;grid-template-columns:1fr 1fr 1.35fr;border-top:1px solid var(--rule);margin-top:9px;padding-top:9px;text-align:center}
.realm-profile div+div {border-left:1px solid var(--rule)}
.realm-profile b {display:block;font-size:15px;color:var(--paper)}
.sky-book .realm-rules summary {cursor:pointer;font-size:13px;color:var(--jade);padding:6px 2px}
.realm-rules div {display:grid;grid-template-columns:3em 1fr;padding:7px 4px;font-size:13px;line-height:1.65;color:var(--dim)}
.realm-rules b {color:var(--ink)}
#playerStatusModal .sky-book .realm-tile.is-here {border-color:#99dbb5;background:#204b3e}
.sky-book .realm-here {border-radius:3px;padding:1px 5px;color:#b0f1d3;background:#37705e;font-size:11px}
.sky-book .realm-foot {display:flex;justify-content:space-between;gap:4px;font-size:12px;color:var(--jade);margin-top:auto;padding-top:6px}
.realm-foot span:first-child {color:var(--dim)}
.sky-book .realm-rules+.sky-label {margin-top:6px}
.sky-book .world-panel .realm-report {padding:10px 12px}
.world-panel .realm-report .sky-line {flex-wrap:wrap;gap:2px 10px}
.world-panel .realm-report .sky-line strong {font-size:20px;overflow-wrap:anywhere;max-width:100%}
.world-panel .realm-report .sky-line span {margin-left:auto;overflow-wrap:anywhere}
.world-panel .realm-profile {grid-template-columns:repeat(var(--fields),minmax(0,1fr))}
.world-panel .realm-profile b {overflow-wrap:anywhere;padding:0 2px}
.world-panel .realm-rules div {grid-template-columns:4.5em 1fr}
.world-panel .realm-rules summary {padding:8px 2px}
.world-panel .sky-label {margin-top:11px}
.world-panel .sky-note {margin-top:8px;font-size:13px;line-height:1.6;color:var(--paper)}
.world-panel .sky-alert {margin-top:8px;font-size:13px;line-height:1.6;color:#ffcf9b;border-left:2px solid #d2a567;padding-left:8px}
.world-panel .sky-entry {line-height:1.65;overflow-wrap:anywhere}
.world-panel .sky-entry-group:first-child {border-color:#d1b37188;background:#23443a}
.world-panel .sky-entry-group:first-child .sky-year {font-size:18px}
.world-panel .sky-tabs button[aria-pressed=true] {background:#294f42}
.world-panel .sky-label+.sky-pair {margin-top:7px}

.world-panel .sky-brief-row {display:flex;justify-content:space-between;gap:10px;padding:7px 0;font-size:13px;border-top:1px solid var(--rule)}
.world-panel .sky-choice small {white-space:pre-line}
.world-panel .realm-report+.sky-brief-row {border:0;margin-top:3px}
.world-panel .sky-brief-row b {color:var(--jade)}
@media(max-width:360px){
  .world-panel .realm-profile b {font-size:14px}
  .world-panel .realm-report .sky-line strong {font-size:18px}
}
@media(max-width:360px){
  #playerStatusModal .sky-book :is(.sky-link,.sky-choice,.sky-town){padding:8px}
  .sky-book .sky-choice b {font-size:14px}
}
@media(max-width:360px){
  #playerStatusModal #playerStatusBody:has(.sky-book){padding-inline:10px}
  .sky-book .sky-pair {column-gap:6px}
  .sky-book .sky-town .sky-info {column-gap:8px}
  .sky-book .sky-line {gap:4px}
}
`;
  document.head.append(css);
}
// 首次打开相关面板时加载。复用山门面板的移动端布局与存档检查。
window.skyPanel=function(page){
  const g=game,p=g.player,U=UnderHeaven,w=U.ensure(p),y=p.worldYear,bag=p.inventory,map=g.mapSystem;
  const towns=MARKET_POSITIONS,here=U.town(g),school=Pavilion.get(p.sect);
  const alive=()=>g.memoryStore.getAlive(),at=v=>!g.travelDistance(v.x,v.y)||((towns.includes(v)||RealmsMap.places.includes(v))&&g.currentTown()?.name===v.name);
  const distance=(x,y)=>Roads.path(map.playerX,map.playerY,x,y).length;
  const coords=v=>(v.x+1)+'，'+(v.y+1);
  const people=()=>w.people.filter(n=>n.age>=20);
  const log=(line,history=false)=>U.note(w,y,line,history);
  const fame=n=>w.fame=U.clamp(w.fame+n);
  // 说明、数值和操作分开渲染。每组独立决定列数，不让长列表挤在操作前面。
  const section=(name,single=false)=>({name,single});
  const facts=(...items)=>parent=>{
    const grid=el(parent,'div','sky-facts');
    grid.style.setProperty('--cols',items.length>4?Math.ceil(items.length/2):items.length);
    for(const [key,value] of items){
      const field=el(grid,'div');el(field,'small','',key);el(field,'b','',value);
    }
  };
  const notes=(title,lines)=>parent=>{
    const rows=lines.filter(Boolean);
    if(!rows.length)return;
    const box=el(parent,'details','sky-notes');el(box,'summary','',title+'（'+rows.length+'）');
    for(const line of rows)el(box,'div','',line);
  };
  // 首屏只列当前状态和关键数字。交互规则可展开，操作风险始终可见。
  const report=(headline,context,...fields)=>box=>{
    box.classList.add('world-panel');
    const card=el(box,'div','realm-report'),lead=el(card,'div','sky-line');
    el(lead,'strong','',headline);
    if(context)el(lead,'span','',context);
    if(!fields.length)return;
    const grid=el(card,'div','realm-profile');
    grid.style.setProperty('--fields',fields.length);
    for(const [name,value] of fields){
      const cell=el(grid,'div');el(cell,'small','',name);el(cell,'b','',value);
    }
  };
  const guide=(name,...rows)=>box=>{
    const fold=el(box,'details','realm-rules');
    el(fold,'summary','',name);
    for(const [key,value] of rows.filter(Boolean)){
      const line=el(fold,'div');el(line,'b','',key);el(line,'span','',value);
    }
  };
  const notice=(text,warn=false)=>box=>el(box,'div',warn?'sky-alert':'sky-note',text);
  function ledger(parent,heads,indexed=false){
    const table=el(parent,'table','sky-ledger'),tr=el(el(table,'thead'),'tr');
    heads.forEach((name,i)=>{el(tr,'th',indexed&&!i?'sky-index':'',name).scope='col';});
    return el(table,'tbody');
  }
  function view(title,lines,buttons,back=home){
    const box=sheet(title,back);
    let summary;
    for(const part of lines.filter(Boolean)){
      if(typeof part==='function'){part(box);continue;}
      if(!summary){
        summary=el(box,'div','sky-summary');
        el(summary,'div','sky-purpose',part);
      }else if(summary===box.lastElementChild)el(summary,'div','sky-copy',part);
      else el(box,'div','sky-intro',part);
    }
    let grid,heading;
    for(const item of buttons.filter(Boolean)){
      if(!Array.isArray(item)){heading=item;grid=null;continue;}
      if(!grid){
        if(heading)label(box,heading.name);
        grid=el(box,'div','sky-actions'+(heading?.single?' single':''));
      }
      const [name,action,info,cost,status]=item;
      const button=action?link(grid,'sky-choice',action):el(grid,'button','sky-choice');
      button.type='button';button.disabled=!action;
      const first=el(button,'div','sky-line');
      el(first,'b','',name);
      if(action)el(first,'span','sky-jump');
      else if(status){
        el(first,'span','sky-state',status);
        if(status==='已修'||status==='当前'||status==='已办')button.classList.add('current');
      }
      if(info)el(button,'small','',info);
      if(cost)el(button,'span','sky-cost',cost);
    }
  }
  const cash=cost=>cost+' 灵石'+(bag.lingshi<cost?' · 缺 '+(cost-bag.lingshi):'');
  const energy=cost=>Math.ceil(SPIRIT_MAX[p.realmIndex]*cost/50);
  const insight=cost=>energy(cost)+' 灵力'+(g.currentSpirit()<energy(cost)?' · 不足':'');
  const persist=()=>{g.updateHeader();g.save();};
  const act=(fn,next)=>()=>{
    if(g.player!==p||p.worldYear!==y||g.isDead)return;
    const msg=fn();R.sync(w);
    if(msg){log(msg);g.log(escapeAiDialogue(msg),'system');}
    persist();
    if(msg)view('天下 · 回音',[msg],[],next);else next();
  };
  const pay=(cost,fn,next)=>bag.lingshi<cost?null:act(()=>{bag.lingshi-=cost;return fn();},next);
  const spend=(cost,fn,next)=>g.currentSpirit()<energy(cost)?null:act(()=>{p.spirit=g.currentSpirit()-energy(cost);return fn();},next);
  const go=(v,name)=>()=>g.planJourney(v.x,v.y,name);
  function fight(name,r,win,beast=true){
    return ()=>g.startCombat(name,Math.min(7,r),0,0,()=>{
      const msg=win();R.sync(w);g.showMainActions();
      if(msg){log(msg);g.log(escapeAiDialogue(msg),'success');}
      persist();
    },null,()=>{g.showMainActions();g.save();},beast?'monster':'combat');
  }
  const reward=(name,power)=>bag.items.push({name,power});
  const tale=U.tales[w.tale.id];
  const era=U.ages[w.era];
  // 动态名字与存档文本一律通过 textContent 展示。
  function el(parent,tag,cls,text){
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text!=null)n.textContent=text;
    parent.append(n);
    return n;
  }
  function sheet(title,back=home){
    Pavilion.view(title,[],[],back);
    const box=document.querySelector('#playerStatusBody .peak-panel');
    box.className='peak-panel sky-book';
    const content=box.querySelector('.peak-grid');
    content.className='sky-content';
    return content;
  }
  function link(parent,cls,fn,text){
    const b=el(parent,'button',cls,text);
    b.type='button';
    b.onclick=()=>{
      if(!b.isConnected||g.player!==p||g.isDead||g.inEncounter||g.combatState||y!==p.worldYear)return;
      closePlayerStatus();fn();
    };
    return b;
  }
  const label=(box,name)=>el(box,'div','sky-label',name);
  const tip=(box,text)=>el(box,'div','sky-tip',text);
  function row(box,title,action,sub){
    const b=link(box,'sky-link',action),line=el(b,'div','sky-line');
    el(line,'b','',title);el(line,'span','sky-jump');
    if(sub)el(b,'small','',sub);
  }
  function group(box,name,items){
    label(box,name);
    const grid=el(box,'div','sky-pair');
    for(const [title,fn,sub] of items)row(grid,title,fn,sub);
  }
  function tools(box,items){
    const bar=el(box,'div','sky-tools');
    for(const [text,fn] of items)link(bar,'',fn,text);
  }
  const R=RealmsMap,b=R.init(w),N=b.nations,L=R.places,r=p.realmIndex;
  const spot=map.isMarket(map.playerX,map.playerY)?Roads.district(map.playerX,map.playerY):-1,zone=Frontier.region(map.playerX,map.playerY);
  const local=N[b.land[zone]],patron=()=>N[b.duty],war=n=>R.enemy(b,n.id);
  const count=n=>R.lands(b,n.id).length;
  const own=n=>b.duty===n.id&&b.post>0;
  const iAmKing=n=>R.rules(p,n);
  const title=n=>iAmKing(n)?'君主':own(n)?R.rank[b.post]:'布衣';
  const perks=['中原商埠 · 矿石和药材九折','南疆药谷 · 灵药便宜，适合囤货养兽','西山灵脉 · 境内闭关额外加成 8%','北境铁山 · 矿石便宜，军力强盛','海外新朝 · 望海城起家，海贸兴盛'];
  const warText=v=>N[v.a].name+(v.stage?'围攻':'进军')+N[v.d].name+'的'+L[R.target(b,v)].name;
  const status=n=>!count(n)?'已亡国':war(n)?warText(war(n)):n.disaster||'太平';
  const rep=(n,k)=>n.rep=Math.max(-100,Math.min(100,n.rep+k));
  const safe=n=>!n||n.rep>-30||n.pass>y||b.mask>y;
  const remember=s=>{R.record(w,y,s);return s;};
  const busy=()=>b.orderYear===y;
  const attempt=(fn,back)=>busy()?null:act(()=>{
    if(busy())return '今年已交涉过。';
    b.orderYear=y;
    return remember(fn());
  },back);
  const strength=n=>n.army+n.magic+Math.min(30,n.gold/8);
  function response(n,o,type,pressure=false){
    if(iAmKing(n))return '';
    if(n.rep<=-30&&!pressure)return n.name+'正通缉你，拒绝接见。';
    const trust=n.rep+w.fame/4+(own(n)?b.post*6:0);
    const edge=strength(n)-strength(o);
    if(type==='宣战')return n.gold<80||n.folk<45?n.name+'国力难支，否决出兵。':
      edge+trust<45?n.name+'担心战败，否决出兵。':'';
    if(type==='停战'){
      const v=war(n);
      const will=trust+r*3+v.stage*9+(pressure?30:0)+(n.gold<80?30:0)+(n.folk<45?25:0);
      if(will<45+edge*.45)return n.name+(edge>0?'自认占优，坚持进军。':'不信任你的斡旋，拒绝议和。');
      return '';
    }
    const need={通商:8,结盟:25,联姻:45,朝贡:12}[type];
    if(type==='朝贡'&&own(n)&&n.gold<100)return n.name+'国库不足，不愿进贡。';
    if(trust<need)return n.name+'对你信任不足，婉拒'+type+'。';
    if(['结盟','联姻'].includes(type)&&edge>45)return n.name+'认为双方实力悬殊，不愿缔约。';
    return '';
  }
  function once(n,k,name,info,fn,next,cost=0){
    const done=n[k]===y;
    return [name,done?null:pay(cost,()=>{n[k]=y;return fn();},next),info,done?'今年已办':cost?cash(cost):'每年一次'];
  }
  function annals(back=kingdoms){
    const box=sheet('王朝兴亡',back);
    report('修仙历 '+y+' 年',R.live(b).length+' 个王朝')(box);
    tools(box,[['仙史',()=>chronicle(true,'全部',()=>annals(back))]]);
    if(!b.book.length)return tip(box,'暂无战报或皇位更替。');
    let year,block;
    b.book.forEach((entry,i)=>{
      const [date,...parts]=entry.split(' · ');
      if(!i||year!==date){
        block=el(box,'section','sky-entry-group');year=date;
        el(block,'div','sky-year',parts.length?date:'旧闻');
      }
      el(block,'div','sky-entry',parts.join(' · ')||entry);
    });
  }
  function kingdoms(){
    const peace=b.truce>y,active=R.live(b).length;
    const front=local&&war(local)||b.wars[0];
    const headline=front?b.wars.length+' 处交战':peace?'盟约止战':active===1?'天下一统':'四境安宁';
    const context=front?warText(front):peace?'至 '+b.truce+' 年 · 余 '+(b.truce-y)+' 年':active===1?R.live(b)[0].name+'一统天下':active+' 国并立';
    view('王朝',[box=>{
      box.classList.add('realm-index');
      const hero=el(box,'div','realm-report');
      const lead=el(hero,'div','sky-line');
      el(lead,'strong','',headline);
      el(lead,'span','',context);
      const profile=el(hero,'div','realm-profile');
      for(const [key,value] of [['所在',local?.name||'境外'],['籍贯',N[p.nativePlace.state].name],['身份',b.post?patron().name+title(patron()):'布衣']]){
        const cell=el(profile,'div');
        el(cell,'small','',key);el(cell,'b','',value);
      }
      const rules=el(box,'details','realm-rules');
      el(rules,'summary','','通行、入仕与外交规则');
      const rule=(title,desc)=>{
        const line=el(rules,'div');
        el(line,'b','',title);el(line,'span','',desc);
      };
      rule('通行','平时异国通行需金丹、当地声望 20 或文牒，满足一项即可。出发前会检查沿途关卡。');
      rule('战时','战区物价上涨。敌境封关，需大乘或隐匿身份。点交战国可查看战况。');
      rule('入仕',b.post?'你已在'+patron().name+'受封，俸禄到天下商会领取。':'选一国进入「朝堂与封地」，凭名望和当地声望受封。');
      rule('外交','官员可向本国献策，君主可出兵。两国缔约须双方同意。大乘起可调停战事，每年交涉一次。');
      label(box,'各国事务');
      const grid=el(box,'div','sky-actions');
      for(const n of N){
        const current=n===local,lands=count(n);
        const card=link(grid,'sky-choice realm-tile'+(current?' is-here':''),()=>country(n));
        const first=el(card,'div','sky-line');
        el(first,'b','',n.name);
        if(current)el(first,'span','realm-here','所在');
        el(first,'span','sky-jump');
        el(card,'small','',lands?['矿石、药材九折','灵药便宜','闭关修为 +8%','矿石便宜，军力强','海外商港'][n.id]:'可援助遗民');
        const foot=el(card,'div','realm-foot');
        el(foot,'span','',lands+' 城');
        el(foot,'span',war(n)||n.disaster||!lands?'sky-warn':'',war(n)?'交战中':status(n));
      }
    }],[
      section('天下事务'),['疆域图',()=>showMap(),'查国界、选城赶路'],['兴亡录',()=>annals(),'查战报、迁都与皇位'],
      ...b.wars.map(v=>[N[v.a].name+'与'+N[v.d].name,()=>foreign(own(N[v.d])?N[v.d]:N[v.a]),v.cause||'查看战况']),
      !N[4]&&['自立王朝',founding,'查条件与筹备进度']
    ]);
  }
  function country(n){
    const back=()=>country(n),i=n.id,v=war(n);
    if(!count(n))return view(n.name+' · 流亡',[report('皇族流亡',n.fell+' 年失国',['旧都',L[n.seat].name],['声望',n.rep]),notice('遗民自行筹谋复国。资助可增加失国五十年后起事的机会。',true)],[
      ['寻访遗孤',n.saved?null:pay(80,()=>{n.saved=true;rep(n,20);return remember('你护送'+n.name+'遗孤脱险，声望 +20。');},back),'庇护皇族，声望 +20',n.saved?'已安置':cash(80)],
      n.saved&&['资助遗民',n.aided?null:pay(500,()=>{n.aided=true;rep(n,10);return remember(n.name+'遗民收下粮饷，等待复国时机。');},back),'声望 +10，成败取决于当地局势',n.aided?'已资助':cash(500)]
    ],kingdoms);
    const s=p.mountains.schools[n.sect];
    view(n.name+' · '+title(n),[
      report(v?'交战中':status(n),'国都 · '+L[n.seat].name,['国运',n.luck],['民心',n.folk],['军力',n.army],['你的声望',n.rep]),
      notice(perks[i]),
      n.sage?notice('供奉 · '+n.sage.name+'　'+getRealmFullName(n.sage.r,n.sage.stage)+' · 守城 +'+Sages.defense(n)):notice('供奉暂缺，朝廷正在寻访。'),
      !safe(n)&&notice('通缉中，货栈拒绝交易。可赈济、赎罪或隐姓。',true)
    ],[
      n.sage&&['拜访供奉',()=>meetSage(n,back),n.sage.name+' · '+L[n.seat].name],
      iAmKing(n)&&['治理王朝',()=>govern(n),'定税、招贤、赈灾与传位'],
      section('当地事务'),
      ['城镇与商路',()=>cities(i),count(n)+' 座城 · 查价、赶路'],
      ['朝堂与封地',()=>court(n),iAmKing(n)?'任命与传位':own(n)?'俸禄与职权':'查看受封条件'],
      [v?'战况与援助':'各国关系',()=>foreign(n),v?warText(v):iAmKing(n)?'出使、宣战':own(n)?'查看盟约、献策':'查看盟约与通缉'],
      ['国情',()=>view(n.name+' · 国情',[
        report('第 '+n.line+' 代君主',n.king+(iAmKing(n)?'（你）':' · '+n.age+' 岁'),['人口',n.pop+' 万'],['国库',n.gold],['修士实力',n.magic],['龙脉',n.vein]),
        notice('护国宗门 · '+(s&&!s.fallen?s.name:'暂无')+(n.branch?'　族人 · '+n.branch:'')),
        guide('税收、军力与兴亡',['税收','人口和民心决定税收。战乱与灾荒会导致流民外迁。'],['军力','国库空虚会削弱军力。军队、修士、盟国和国运共同决定胜负，守城一方另计供奉加成。'],['国运','国运耗尽时更换君主，官职与封地收回。'])
      ],[],back),'人口、军费和护国宗门'],
      once(n,'relief',n.disaster?'捐资救灾':'施粥济民','民心、国运各 +10，声望 +8，名望 +3，减一层劫罚',()=>{relief(n);return '百姓得以安居。';},back,80),
      school&&!school.fallen&&p.sectRank===7&&['宗门立场',()=>alliance(n),'洽谈护国、派弟子援战']
    ],kingdoms);
  }
  function alliance(n){
    const bound=N.find(o=>o.sect===school.id&&count(o)),back=()=>alliance(n);
    view(school.name+' · '+n.name,[report(bound?'护持'+bound.name:'宗门独立',bound?'府库 +12 / 十年':'尚未护国',['门人',school.population],['府库',school.treasury],['灵脉',school.vein]),notice('一次只能护持一国，战时该国修士实力 +4。')],[
      bound===n?['恢复独立',act(()=>{delete n.sect;},back),'结束供奉和援战']:
        !bound&&['提议护国',attempt(()=>{
          if(p.sectRank!==7||p.sect!==school.id||school.fallen)return '已无权代表该宗。';
          if(n.sect&&Pavilion.get(n.sect)&&!Pavilion.get(n.sect).fallen)return n.name+'已有护国宗门，婉拒你的提议。';
          if(!iAmKing(n)&&(n.rep<10||school.fame<20))return n.name+'对你或宗门尚不信任。';
          n.sect=school.id;return n.name+'同意由'+school.name+'护国。';
        },back),'获准后每十年府库 +12',busy()?'今年已交涉':'声望 10 · 宗门威望 20'],
      bound===n&&war(n)&&school.population>10&&once(n,'troop','派弟子援战','损失 5 门人，军力 +15',()=>{school.population-=5;n.army=U.clamp(n.army+15);},back),
      bound===n&&school.vein<9&&n.vein>=60&&['请赐灵脉',attempt(()=>{
        if(!iAmKing(n)&&(n.rep<40||war(n)))return n.name+'暂不愿分出龙脉。';
        n.vein-=20;school.vein++;rep(n,-20);return n.name+'拨出一支灵脉供门人修炼。';
      },back),'宗门灵脉 +1，龙脉 −20，声望 −20',busy()?'今年已交涉':'和平时声望 40']
    ],()=>country(n));
  }
  function court(n){
    const back=()=>court(n),mine=own(n),pos=mine?b.post:0;
    const lv=Math.min(5,r+1),salary=COURT_PAY,heirs=alive().filter(o=>o.childOfPlayer&&!o.isMinor&&!o.isChild);
    const needed=(lv-1)*5;
    const can=n.rep>=needed&&w.fame>=lv*10-5;
    const defect=!mine&&b.post&&war(n)&&war(n)===war(patron());
    view(n.name+' · 朝堂',[
      report(title(n),mine?'俸禄 '+salary[pos]+' 灵石 / 十年':'现任君主 · '+n.king,['名望',w.fame],['声望',n.rep],['龙脉',n.vein],['劫罚',b.sin||0]),
      !mine&&!iAmKing(N[4])&&b.post&&notice('改投他国会放弃旧职和封地。',true),
      n.chosen&&notice('储君 · '+n.chosen),
      guide('受封、继位与劫罚',['受封','凭名望和当地声望受封，俸禄存入天下商会。'],['继位',iAmKing(n)?'可亲政或传位给成年子女。':'君主年满 75 岁后传位。'],['龙脉','低于 40 时国运衰退。'],['劫罚','每层使雷劫伤害增加 5%，赈济可消除。'])
    ],[
      section('官职与封地'),
      !iAmKing(N[4])&&lv>pos&&['申请'+R.rank[lv],can?attempt(()=>{
        if(defect)return n.name+'不接受敌国在职官员的投效，请先辞官。';
        if(n.gold<20||n.folk<20)return n.name+'正值内忧，暂缓授官。';
        if(!mine)delete b.fief;
        b.post=lv;b.duty=n.id;return remember('你受封为'+n.name+R.rank[lv]+'。');},back):null,'每十年 '+salary[lv]+' 灵石，增强本国战力',busy()?'今年已交涉':'名望 '+(lv*10-5)+' · 声望 '+needed],
      !iAmKing(n)&&pos>=3&&[b.fief!=null?'封地 · '+L[b.fief].name:'请封领地',b.fief!=null?()=>town(b.fief):attempt(()=>{
        if(n.rep<30||war(n)||count(n)<2)return n.name+'暂不分封，需太平时有余城，声望达 30。';
        b.fief=R.lands(b,n.id).find(k=>k!==n.seat);return '获封'+L[b.fief].name+'。';
      },back),'每十年多领 300 灵石，失地停发',b.fief==null?(busy()?'今年已交涉':'声望 30 · 太平且有余城'):''],
      !iAmKing(n)&&pos>=2&&n.rep>=15&&once(n,'chest','皇家宝库','声望 −15，换御赐玉佩，战力 +20',()=>{rep(n,-15);reward('御赐玉佩',20);},back),
      mine&&!iAmKing(n)&&['辞官',act(()=>{b.post=0;delete b.fief;},back),'交还封地，停止领俸'],
      section('龙脉与修行'),
      pos>=3&&n.vein>=10&&once(n,'draw','借国运修行','龙脉 −10，灵石 +3',()=>{n.vein-=10;bag.lingshi+=3;},back),
      n.vein<100&&once(n,'fix','修复龙脉','龙脉 +25，声望 +5',()=>{n.vein=U.clamp(n.vein+25);rep(n,5);},back,100),
      iAmKing(n)&&section('皇位与传承'),
      iAmKing(n)&&!n.minister&&['任命文武大臣',pay(150,()=>{n.minister=true;n.army=U.clamp(n.army+20);},back),'军力 +20，每十年国库 +15',cash(150)],

      iAmKing(n)&&n.age<80&&['退居幕后',act(()=>{n.age=80;},back),'下个十年传位，保留朝中身份'],
      ...(iAmKing(n)?heirs.map(o=>['传位'+o.name,act(()=>{n.playerRule=false;n.king=o.name;n.age=o.age||25;n.line++;delete n.chosen;delete n.bonus;return remember(o.name+'继承玄宁皇位。');},back),'立即由成年子女继位']):[])
    ],()=>country(n));
  }
  function foreign(n){
    const i=n.id,v=war(n),back=()=>foreign(n),others=R.live(b).filter(o=>o!==n);
    const foe=v&&N[v.a===i?v.d:v.a],inOffice=own(n),king=iAmKing(n);
    const neutral=v&&!own(foe)&&!inOffice;
    const mediate=pressure=>attempt(()=>{
      if(!v||war(n)!==v||war(foe)!==v)return '战局已经改变。';
      if(own(foe)||pressure&&own(n)||!own(n)&&p.realmIndex<6)return '无法代表参战各方。';
      const answers=[n,foe].map(o=>response(o,o===n?foe:n,'停战',pressure));
      if(pressure){
        rep(n,-20);rep(foe,-20);b.sin=Math.min(5,(b.sin||0)+1);
        for(const o of [n,foe])U.debt(p,o.king,false,'威压朝廷');
      }
      if(answers.some(Boolean))return answers.map((s,k)=>s||[n,foe][k].name+'愿意休战。').join('')+'战事继续。';
      R.peace(b,i,foe.id,y);return n.name+'与'+foe.name+'同意停战三十年。';
    },back);
    const assist=()=>{
      if(war(n)!==v||v.help===y||own(foe))return '战况有变，未能出战。';
      v.aid=(v.aid||0)+(v.a===i?1:-1)*(15+r*8);
      rep(n,12);rep(foe,-15);fame(4);bag.lingshi+=Math.ceil(HUNT_PAY[r]/2);v.help=y;
      return '助战有功，得 '+Math.ceil(HUNT_PAY[r]/2)+' 灵石。';
    };
    const job=['护送难民','侦察敌情','守城斗法','镇守边疆','护卫粮道','护国布阵','威慑敌军','威慑敌军'][r];
    const limit=busy()?'今年已交涉':'每年交涉一次';
    view(n.name+' · 各国关系',[
      report(v?warText(v):status(n),title(n),['声望',n.rep],['货栈',safe(n)?'可交易':'被通缉'],['军力',n.army]),
      v&&notice(v.t+' 年起兵 · '+(v.cause||'起因未载')+' · '+(v.stage?'围城中':'行军中')),
      guide('战事与交涉规则',['战事','每十年推进，先夺关隘，最后围攻国都。'],['议和','双方会衡量军力、民心、战损与对你的信任。国师和护国仙尊的进言更有分量。'],['通缉','声望降至 −30 会被通缉，货栈暂停交易。'])
    ],[
      section('你能参与的事'),
      v&&!own(foe)&&[job,v.help===y?null:r===2||r===3?fight(foe.name+'守将',r,assist,false):act(assist,back),
        '援助'+n.name+' · 得 '+amount(Math.ceil(HUNT_PAY[r]/2))+' 灵石',v.help===y?'今年已助战':n.name+'声望 +12，'+foe.name+' −15'],
      v&&(inOffice||neutral&&r>=6)&&[king?'派使议和':inOffice?'进言议和':'出面调停',mediate(false),'双方同意才休战 30 年',limit],
      neutral&&r>=6&&['威压两军',busy()?null:()=>view('威压两军',[
        report(n.name+'与'+foe.name,'仍可能拒绝',['双方声望','各 −20'],['劫罚','+1'],['名望','−12']),
        notice('即使调停失败，也会与两国君主结怨。',true)
      ],[['确认施压',mediate(true),'请双方重新权衡停战']],back),'提高停战意愿，仍可能被拒',busy()?limit:'双方声望 −20，劫罚 +1，结怨'],
      !safe(n)&&['通关文牒',pay(40,()=>{n.pass=y+10;},back),'通缉期间放行十年，敌境除外',cash(40)],
      !safe(n)&&['隐姓埋名',spend(5,()=>{b.mask=y+5;},back),'各国放行五年',insight(5)],
      n.rep<=-30&&once(n,'atonement','捐粮赎罪','声望 +10，逐步解除通缉',()=>{rep(n,10);},back,200),
      section(n.name+'与各国的关系'),...others.map(o=>{
        const a=R.pact(b,i,o.id);
        return [n.name+' · '+o.name,()=>treaty(n,o),a?a.type+'中 · '+a.end+' 年到期':o===foe?'交战中':'未缔约'];
      })
    ],()=>country(n));
  }
  function treaty(n,o){
    const back=()=>foreign(n),i=n.id,j=o.id,a=R.pact(b,i,j),v=war(n);
    const clash=v&&v===war(o),king=iAmKing(n),office=own(n)&&!king;
    const effects={通商:'双方国库每十年各 +10',结盟:'双方战力 +22',联姻:'双方民心 +10，战力 +22',朝贡:(a?N[a.from]:n).name+'每十年进贡 10'};
    const actions=[];
    function propose(type){
      return attempt(()=>{
        if(!own(n)||king!==iAmKing(n)||!count(n)||!count(o)||R.pact(b,i,j))return '身份或邦交已变，交涉取消。';
        const refusal=response(n,o,type);
        if(refusal)return refusal;
        if(type==='宣战'){
          if(!R.declare(w,i,j,y,'争夺边境城池'))return '战局已变，未能出兵。';
          rep(o,-35);return (king?'你下令出征。':n.king+'采纳出兵之策。')+o.name+'声望 −35。';
        }
        const reply=response(o,n,type);
        if(reply)return (king?'':n.king+'采纳提议。')+reply;
        R.peace(b,i,j,y,type);
        if(type==='联姻'){n.folk=U.clamp(n.folk+10);o.folk=U.clamp(o.folk+10);}
        return n.name+'与'+o.name+'订立'+type+'之约，期限六十年。';
      },back);
    }
    if(!a&&!clash&&(king||office)){
      actions.push(section(king?'派遣使者':'向'+n.name+'献策'));
      for(const type of Object.keys(effects))actions.push([(king?'提议':'建议')+type,propose(type),effects[type]]);
      if(!v&&!war(o)&&!(b.truce>y))actions.push([king?'向'+o.name+'宣战':'请战',busy()?null:()=>view('出兵 · '+o.name,[
        report(n.name+'与'+o.name,king?'君主决断':'等候君主裁决',['我方军力',n.army],['对方军力',o.army]),
        notice('开战会降低对方声望 35 点，可能丢城甚至亡国。',true)
      ],[[king?'确认宣战':'呈递战书',propose('宣战')]],()=>treaty(n,o)),'可能丢城灭国','对方声望 −35']);
    }
    view(n.name+'与'+o.name,[
      report(a?a.type:clash?'交战中':'未缔约',a?'至 '+a.end+' 年':title(n),[n.name+'军力',n.army],[o.name+'军力',o.army]),
      a&&notice(effects[a.type]||'双方暂不互攻。'),
      clash&&notice(v.t+' 年 · '+(v.cause||'起因未载')+' · '+warText(v)),
      actions.length&&notice(busy()?'今年已交涉，明年可再议。':king?'缔约须对方同意，宣战由你决定。':'君主先决定是否采纳，缔约还需对方同意。'),
      actions.length&&guide('交涉条件',['信任','声望、天下名望和本国官职影响答复。'],['国力','实力悬殊难结盟，军费不足难出兵。'],['期限','每年交涉一次，盟约持续六十年。'])
    ],actions,back);
  }
  const prices=i=>Caravan.prices(w,i);
  function town(i){
    const v=L[i],n=N[b.land[i]],back=()=>town(i),hereNow=at(v),q=prices(i);
    const ruin=b.ruins.find(o=>o.i===i&&!o.done);
    const market=[];
    if(hereNow&&safe(n))for(const [j,k,name] of [[0,'goods','矿石'],[1,'herbs','灵药']]){
      const batch=Math.min(5,100-w[k],Math.max(1,Math.floor(bag.lingshi/q[j]))),num=Math.min(5,w[k]),sale=Math.floor(q[j]*.8)*num;
      market.push(['买入'+name,batch>0?pay(batch*q[j],()=>{w[k]+=batch;},back):null,batch>0?batch+' 件':'已满',batch>0?cash(batch*q[j]):''],
        ['卖出'+name,num?act(()=>{w[k]-=num;bag.lingshi+=sale;},back):null,num?num+' 件 · 收 '+sale+' 灵石':'暂无存货']);
    }
    view(v.name+' · '+(n?.name||'无主'),[
      report(hereNow?'你在此地':'距你 '+distance(v.x,v.y)+' 格','坐标 '+coords(v),['灵石',fmtPrice(bag.lingshi)],['矿石',w.goods],['灵药',w.herbs]),
      !safe(n)?notice('通缉中，先去外交页取得通关许可。',true):notice('每件买价　矿石 '+q[0]+' 灵石　灵药 '+q[1]+' 灵石'),
      guide('当地特色与货栈定价',['当地',n?perks[n.id]+' · '+status(n):'海上自由港，可在此立国。'],['价格','卖出按买价八折计。战乱或灾年涨价四成。'])],[
      !hereNow&&['前往'+v.name,go(v,v.name),'查看路线与耗时'],
      i<4&&['城防与矿藏',()=>city(i),'镇妖、采矿与奇遇'],
      n&&[safe(n)?n.name+'事务':'解除通缉',()=>safe(n)?country(n):foreign(n),'赈灾、官职、外交'],
      !n&&!N[4]&&['筹建玄宁',founding,'驻守海港、安置百姓、筹集国库'],
      hereNow&&['酒楼打听',lives,'打听奇遇与修士'],
      ruin&&['探索战场',hereNow?act(()=>{ruin.done=true;const old=y-ruin.t>=30;bag.lingshi+=old?10:3;reward(old?'遗境古剑':'断戟',old?60:15);return old?'秘境现世，得古剑及 10 灵石。':'拾得断戟及 3 灵石。';},back):null,'抵达可搜遗物，三十年后化为秘境',ruin.t+' 年留下'],
      section('跨国货栈'),...market,['各地比价',compare,'查哪里买、哪里卖'],hereNow&&['进入坊市',()=>showMarket(),'购买丹药与功法']
    ],()=>cities(n?.id??-1));
  }
  const signedAmount=x=>(x>0?'+':'')+amount(x);
  const itinerary=q=>L[q.a].name+' → '+L[q.d].name;
  function routes(){
    const list=Caravan.fleet(p),slots=Caravan.slots(p),biz=p.business||{};
    const level=biz.levels?.route||0,target=EXPANSIONS.route[level];
    const total=list.reduce((a,c)=>a+c.fund,0);
    const log=biz.tradeLog||[];
    view('商路经营',[
      report(slots?'商队 '+list.length+' / '+slots:'尚未签约',slots?'商契年收 +'+amount(g.businessIncome().route):'可亲自交易',
        ['随身灵石',amount(bag.lingshi)],['在途本金',amount(total)],['累计净利',signedAmount(biz.tradeNet||0)]),
      !slots&&notice('亲自行商无需商契。在云津城登记，再到另一城签约，即可委托商队。'),
      log.length&&notice('最近回报 · '+log[0].year+' 年 '+(log[0].event||'平安归来')+' '+signedAmount(log[0].net)+' 灵石'),
      slots&&guide('商契与商队如何结算',['商契','固定年收照常入账，商队盈亏单独记录。'],['往返','商队在两国都城间运货。山海绕行增加运费和年数，战乱与灾荒推高价格及风险。'],['收益','回程按当地售价结算。亏损只从该队本金扣除，不动用随身灵石。'],['规模','商路可派一队，扩建后可派三队，商盟可派六队并自动选线。'])
    ],[
      section('行商方式'),
      ['亲自行商',compare,'各地比价、前往货栈'],
      !slots&&['置办商路',()=>properties(1,routes),biz.origin?'已在'+biz.origin+'登记，去异城签约':'登记起运地 · 云津城'],
      !!slots&&['委托商队',list.length<slots?()=>configure({fund:Math.min(3000,bag.lingshi),j:0}):null,list.length<slots?'自选货物与两国':'派遣已满'],
      slots===6&&['自动经营',list.length<slots?()=>configure({fund:Math.min(10000,bag.lingshi),auto:true}):null,'自动择路，持续往返'],
      section('在途商队'),...list.map((c,i)=>['第 '+(i+1)+' 队 · '+Caravan.goods[c.trip.j],()=>detail(c),itinerary(c.trip),c.trip.due+' 年归来 · '+(c.repeat?'续跑':'收回')]),
      section('账目与产业'),
      log.length>0&&['商队账簿',tradeLog,'查看最近 '+log.length+' 趟收支'],
      !!slots&&target&&['扩建为'+target.name,()=>properties(0,routes,true),level?'六队 · 自动选线':'同时派遣三队',amount(target.cost)+' 灵石']
    ],trade);
  }
  function tradeLog(){
    view('商队账簿',[
      report('累计 '+signedAmount(p.business.tradeNet)+' 灵石','不含商契年收'),
      ...p.business.tradeLog.map(q=>guide(q.year+' 年 · '+Caravan.goods[q.j]+' '+signedAmount(q.net)+' · '+(q.event||'平安'),
        ['线路',itinerary(q)],['收支','货款 '+amount(q.purchase)+' · 费用 '+amount(q.fee)+' · 收回 '+amount(q.sale)],['结果',q.loss?'损失 '+q.loss+' 件':q.event?'退货，支付运费与工钱':'送达货栈'],
        ['利润',amount(q.credit)+' 灵石已入袋'],q.retained&&['追加',amount(q.retained)+' 灵石'],
        q.stop&&['收队',q.stop+' · 退回 '+amount(q.refund)+' 灵石']))
    ],[],routes);
  }
  function detail(c){
    const q=c.trip,n=c.escort&&g.memoryStore.getById(c.escort);
    const back=()=>detail(c);
    view('商队 · '+Caravan.goods[q.j],[
      report(itinerary(q),q.due+' 年归来',['本金',amount(c.fund)],['已跑',c.runs+' 趟'],['累计净利',signedAmount(c.total)]),
      notice('载货 '+q.qty+' 件 · 本趟费用 '+amount(q.fee)+' 灵石'),
      notice('出发时预计净利 '+signedAmount(q.net)+' 灵石 · '+(c.reinvest&&c.repeat?'利润追加本金':'利润自动入袋')),
      notice([c.auto?'商盟选线':'固定路线',c.manager&&'掌柜',c.guard&&'镖师',n&&n.name+'护送'].filter(Boolean).join(' · ')),
      c.last&&notice('上一趟 '+(c.last.event||'平安归来')+' · '+signedAmount(c.last.net)+' 灵石')
    ],[section('返程安排'),
      [c.repeat?'到站收回':'继续经营',act(()=>{c.repeat=!c.repeat;},back),c.repeat?'本趟结束后退回本金':'回程后有利润再出发'],
      c.repeat&&[c.reinvest?'改为提取利润':'改为追加本金',act(()=>{c.reinvest=!c.reinvest;},back),c.reinvest?'当前利润转入本金':'当前利润自动入袋'],
      n&&['召回弟子',act(()=>{g.endOrder(n,'应召归来',true);},back),'本趟不再受弟子保护']
    ],routes);
  }
  function configure(c){
    const back=()=>configure(c),live=R.live(b);
    const escort=c.escort&&g.memoryStore.getById(c.escort);
    const q=c.auto?Caravan.best(p,c,y,escort):c.a!=null&&c.d!=null?Caravan.quote(p,c,c.a,c.d,c.j,y,escort):null;
    const why=c.fund<100?'本金至少 100 灵石':c.fund>bag.lingshi?'随身灵石不足':!q?c.auto?'暂无可盈利路线':'请选择起运地和目的地':q.reason||(escort&&escort.lifeCurrent<=q.years?'弟子余寿不足':'');
    function select(from){
      view(from?'起运地':'目的地',[notice(from?'选择买入地，按都城进货价排列。':'选择卖出地，净利已扣运费和工钱。')],[
        section(Caravan.goods[c.j]+' · '+(from?'买入单价':'回程估价')),
        ...live.filter(n=>from||n.seat!==c.a).sort((a,d)=>prices(a.seat)[c.j]-prices(d.seat)[c.j]).map(n=>{
          const i=n.seat,v=prices(i)[c.j],plan=!from&&Caravan.quote(p,c,c.a,i,c.j,y,escort);
          return [n.name+' · '+L[i].name,()=>{if(from){c.a=i;delete c.d;select(false);}else{c.d=i;back();}},
            from?'买入 '+v+' 灵石':'卖出 '+Math.floor(v*.8)+' 灵石',from?'':plan.reason||plan.years+' 年 · 预计 '+signedAmount(plan.net)];
        })
      ],back);
    }
    const staff=()=>view('掌柜与护卫',[
      report('随队人手','按往返年数计薪'),
      notice('弟子只护送本趟，返程后可另接差事。')
    ],[
      [c.manager?'辞退掌柜':'雇佣掌柜',()=>{c.manager=!c.manager;staff();},'遇袭货损从 45% 降至 25%','每年 12 灵石'],
      [c.guard?'辞退镖师':'雇佣镖师',()=>{c.guard=!c.guard;staff();},'遇袭风险降低 10 个百分点','每年 16 灵石'],
      section('弟子护送 · 限一人'),
      ...alive().filter(n=>Caravan.eligible(g,n)).map(n=>[(c.escort===n.id?'撤下':'派遣')+n.name,()=>{c.escort=c.escort===n.id?null:n.id;staff();},n.getRealmName()+' · 风险 −'+(6+n.realmIndex*2)+'%']),
      !alive().some(n=>Caravan.eligible(g,n))&&['暂无空闲弟子',null,'需成年、未外派且无求救']
    ],back);
    const capital=async()=>{
      const v=await showJadePrompt('拨付本金','输入 100 至 50,000 的整数，含运费与工钱。随身 '+amount(bag.lingshi)+' 灵石。','input');
      if(g.player!==p||p.worldYear!==y||g.isDead)return;
      if(v!=null){
        if(!/^\d+$/.test(v.trim())||Number(v)<100||Number(v)>50000||Number(v)>bag.lingshi)
          await showJadePrompt('本金未改动','请输入余额范围内的整数，最少 100，最多 50,000。','notice');
        else c.fund=Number(v);
      }
      back();
    };
    view(c.auto?'自动经营':'委托商队',[
      report(q?itinerary(q):'筹备商队',q?Caravan.goods[q.j]+' · '+q.years+' 年往返':'随身 '+amount(bag.lingshi),
        ['拨付本金',amount(c.fund)],['预计净利',q&&!q.reason?signedAmount(q.net):'—'],['遇袭风险',q?q.risk+'%':'—']),
      why&&notice(why,true),
      q&&!why&&notice('货款 '+amount(q.buy*q.qty)+' · 运费及工钱 '+amount(q.fee)+' · 余款 '+amount(c.fund-q.cost)),
      q&&guide('费用与风险明细',['货物',q.qty+' 件 · 买 '+q.buy+' / 卖 '+q.sell],['运费',amount(q.fee-q.wages)+' 灵石 · 折合 '+q.dist+' 格'],['工钱',amount(q.wages)+' 灵石'],['风险','估价未计途中变价与遇袭。敌境封关或两城归并时退货，仍须支付运费和工钱。']),
      c.auto&&notice('每趟重选预计年利较高的商品和路线，无利可图时退回本金。')
    ],[
      section('经营设置'),
      ['调整本金',capital,amount(c.fund)+' 灵石 · 每趟最多 1,200 件'],
      ['掌柜与护卫',staff,[c.manager&&'掌柜',c.guard&&'镖师',escort?.name].filter(Boolean).join(' · ')||'未雇佣'],
      !c.auto&&['商品 · '+Caravan.goods[c.j],()=>{c.j=1-c.j;back();},'切换为'+Caravan.goods[1-c.j]],
      !c.auto&&['选择路线',()=>select(true),q?itinerary(q):'从哪里买，去哪里卖'],
      (c.auto||c.repeat)&&['利润 · '+(c.reinvest?'追加本金':'自动入袋'),()=>{c.reinvest=!c.reinvest;back();},c.reinvest?'追加至五万，超出入袋':'每次返程提取利润'],
      !c.auto&&['往返 · '+(c.repeat?'持续':'单趟'),()=>{c.repeat=!c.repeat;back();},c.repeat?'亏损路线自动停跑':'返程退回全部余款'],
      section('确认委托',true),
      ['确认出发',why?null:act(()=>{if(!Caravan.start(g,c))return '委托条件已变，请重新查看商路。';},routes),why||'拨付 '+amount(c.fund)+' 灵石 · '+q.due+' 年归来']
    ],routes);
  }

  function compare(){
    const rows=R.live(b).map(n=>{const i=n.seat,q=prices(i);return [n,i,q];});

    const deal=(name,j)=>{
      const sorted=rows.slice().sort((a,c)=>a[2][j]-c[2][j]),a=sorted[0],d=sorted.at(-1),diff=Math.floor(d[2][j]*.8)-a[2][j];
      return [name,diff>0?a[0].name+' → '+d[0].name:'无差价',diff];
    };
    view('亲自行商',[report('各地差价','每件 · 未计路费'),box=>{
      for(const [name,route,diff] of [deal('矿石',0),deal('灵药',1)]){
        const line=el(box,'div','sky-brief-row');
        el(line,'span','',name+'　'+route);el(line,'b','',diff>0?'+'+diff+' 灵石':'—');
      }
    },guide('买入与卖出价格',['读价','各城按买入／卖出列出单价，单位为灵石。同国货栈同价。'],['交易','选城可规划路线，抵达后交易。'])],[
      spot>=0&&['当地货栈',()=>town(spot),'在'+L[spot].name+'交易'],
      section('都城单价 · 买入 / 卖出'),...rows.map(([n,i,q])=>[n.name+' · '+L[i].name,()=>town(i),'矿石 '+q[0]+'／'+Math.floor(q[0]*.8)+'\n灵药 '+q[1]+'／'+Math.floor(q[1]*.8),safe(n)?war(n)?'交战中':n.disaster||'':'通缉中'])
    ],routes);
  }
  function cities(i){
    const n=N[i];
    const POI=R.posts.flatMap((group,k)=>group.map((z,j)=>({z,k,j}))).filter(({k})=>b.land[[4,10,20,30][k]]===i);
    view(n?.name||'中立地域',[report(n?count(n)+' 座城镇':'海外探索',n?status(n):'海岛与遗迹'),notice(n?perks[i]:'在望海城开国，或探索海岛与遗迹。'),n&&JourneyLife.gate(p,i)&&notice(JourneyLife.gate(p,i),true)],[
      ...R.lands(b,i).sort((a,c)=>Number(at(L[c]))-Number(at(L[a]))||Number(n?.seat===c)-Number(n?.seat===a)).map(j=>[L[j].name,()=>town(j),(n?.seat===j?'国都 · ':'')+(at(L[j])?'你在此地':'距你 '+distance(L[j].x,L[j].y)+' 格'),b.ruins.some(o=>o.i===j&&!o.done)?'战场遗址':'']),
      POI.length&&section('别院与资源 · 抵达后探索'),
      ...POI.map(({z,k,j})=>{
        const id='post'+k+j,s=Pavilion.alive()[k%Pavilion.alive().length],done=j===1?b[id]>y:b[id];
        const use=()=>{b[id]=j===1?y+30:true;if(j===1)w.goods+=6;else bag.lingshi+=j===0?3:10;return z.name+' · '+['听道得 3 灵石','采得 6 块矿石','破阵得 10 灵石'][j];};
        return [z.name,done?null:at(z)?j===2?fight(z.name+'守卫',r,use):act(use,()=>cities(i)):go(z,z.name),
          done?j===1?b[id]+' 年后再采':'已探索':[s?.name+'讲道 · 灵石 +3','矿石 +6 · 三十年一采','同境斗法 · 灵石 +10'][j],done?'':at(z)?'你在此地':'距你 '+distance(z.x,z.y)+' 格'];
      }),
      ...(!n?R.coast.map(([name,x,y0],k)=>{
        const z={x,y:y0},done=b['coast'+k],fn=()=>{b['coast'+k]=true;bag.lingshi+=8;return '探明'+name+'，灵石 +8。';};
        return [name,done?null:at(z)?k>=2?fight(name+'守卫',r,fn):act(fn,()=>cities(-1)):go(z,name),done?'已探明':(at(z)?'在此':'前往')+' · '+(k>=2?'同境斗法':'探访')+'得 8 灵石'];
      }):[])
    ],atlas);
  }
  const amount=n=>Number(n||0).toLocaleString('zh-CN');
  function incomeSummary(){
    const estate=ESTATE_LEVELS[p.estate?.level],biz=g.businessIncome(),story=p.mandate;
    const share=story?.estate==='share'&&story.war!=='away'&&story.rentYear<=y?60:0;
    const annual=(estate?.income||0)+biz.shop+biz.route+biz.mine+share+Pavilion.wage(p);
    const decade=GUILD_ASSETS.reduce((sum,a)=>sum+(w[a.key]?a.income:0),0);
    return {estate,biz,story,share,annual,decade};
  }
  function annualIncome(card){
    const {annual}=incomeSummary();
    const head=link(card,'sky-income',()=>properties());
    el(head,'span','','每年自动入账');
    el(head,'b','',(annual?'＋':'')+amount(annual)+' 灵石');
    el(head,'span','sky-jump','管理');
  }
  function relief(n){
    n.relief=y;JourneyLife.train(p,5);n.folk=U.clamp(n.folk+10);n.luck=U.clamp(n.luck+10);
    rep(n,8);fame(3);b.sin=Math.max(0,(b.sin||0)-1);
  }
  function aid(z,back){
    const list=z?[z]:R.live(b);
    view(z?'提升'+z.name+'声望':'提升天下名望',[
      report(z?z.name+'声望 '+z.rep:'天下名望 '+w.fame,'每国每年一次'),
      notice('每次捐助花费 80 灵石，天下名望 +3，当地声望 +8。')
    ],[section('捐助后返回扩建'),...list.map(n=>[n.name+' · '+(n.disaster?'捐资救灾':'施粥济民'),n.relief===y?null:pay(80,()=>{relief(n);},back),n.relief===y?'今年已捐助':cash(80)]),
      ...list.filter(n=>war(n)).map(n=>['援助'+n.name,()=>foreign(n),'助战可得名望 +4、声望 +12'])
    ],back);
  }
  function properties(tab,back=home,upgradeRoute=false){
    const {estate,biz,story,share,annual,decade}=incomeSummary();
    const business=p.business||{},owned=[],available=[],dividends=[],offers=[];
    const rented=story?.estate==='share';
    const missed=!!(story?.estate&&!rented||story?.noDive||story?.step>=2||story?.scene==='farewell'||story?.scene==='pond'&&story.turn==='plan');
    const nextIndex=estate?p.estate.level+1:0,next=ESTATE_LEVELS[nextIndex];
    const town=g.currentTown();
    const again=()=>upgradeRoute?routes():properties(tab,back);
    const done=()=>upgradeRoute?routes():properties(0,back);
    const rate=n=>'每年 +'+amount(n)+' 灵石';
    const cost=n=>amount(n)+' 灵石';
    const cumulative=n=>'累计 '+amount(n)+' 灵石';
    function expand(key,level,target,old){
      const {ready,checks}=g.expansionTerms(key,target);
      const supply=!key&&level===1&&business.shop?400:0;
      const gain=target.income-old+supply,build=old>0;
      const buy=()=>key?g.expandBusiness(key,level,done):g.buyEstateLevel(level,done);
      view(target.name+' · '+(build?'扩建':'置办'),[
        report(rate(target.income),'次年起',['新增年收','+'+amount(gain)],['一次投入',amount(target.cost)],['预计回本',Math.ceil(target.cost/gain)+' 年']),
        notice('随身灵石 '+amount(bag.lingshi)+(ready?' · 支付后剩余 '+amount(bag.lingshi-target.cost):'')),
        key==='route'&&notice(level?'最多六支商队，可自动选线。':'可同时派出三支商队。'),
        checks.some(([,ok])=>ok)&&guide('查看已满足的条件',...checks.filter(([,ok])=>ok).map(([text])=>['已达',text])),
        !key&&level===1&&notice('药园可为药铺供货，药铺年收益升至 800 灵石。')
      ],ready?[section('本次投入',true),['确认'+(build?'扩建':'置办'),buy,'支付 '+cost(target.cost)]]:[
        section('还需满足',true),
        target.fame>w.fame&&['名望不足，还差 '+(target.fame-w.fame)+' 点',()=>aid(null,()=>expand(key,level,target,old)),'天下名望 '+w.fame+' / '+target.fame+' · 查看提升途径'],
        key&&target.rep>N[b.land[TOWN_ASSETS[key].town]].rep&&(()=>{
          const z=N[b.land[TOWN_ASSETS[key].town]];
          return [z.name+'声望还差 '+(target.rep-z.rep)+' 点',()=>aid(z,()=>expand(key,level,target,old)),z.rep+' / '+target.rep+' · 查看当地事务'];
        })(),
        target.realm>r&&['需修至'+REALMS[target.realm].name+'期',()=>g.prepareRealm(),'当前'+REALMS[r].name+'期 · 查看突破准备'],
        key==='shop'&&!(p.estate?.level>=1)&&['需灵药园供货',estateAction,'前往置办或扩建灵田'],
        bag.lingshi<target.cost&&['灵石还差 '+amount(target.cost-bag.lingshi),trade,'前往商会交易或领取分红']
      ],again);
    }
    const estateAction=()=>expand(null,nextIndex,next,estate?.income||0);
    if(estate)owned.push([estate.name,next?estateAction:null,rate(estate.income)+'\n'+cumulative(p.estate.total),next?'扩建 · '+cost(next.cost):'已满级']);
    else available.push(['置办灵田',estateAction,rate(next.income)+'\n投入 '+cost(next.cost),'随处办理']);
    for(const [key,a] of Object.entries(TOWN_ASSETS)){
      const destination=towns[a.town],route=key==='route',signed=route&&business.origin;
      const upgraded=key==='shop'&&p.estate?.level>=1;
      if(business[key]){
        const level=business.levels?.[key]||0,target=EXPANSIONS[key][level];
        const name=EXPANSIONS[key][level-1]?.name||a.name;
        if(route&&upgradeRoute&&target)return expand(key,level,target,biz[key]);
        owned.push([name,route?routes:target?()=>expand(key,level,target,biz[key]):null,
          rate(biz[key])+'\n'+cumulative(business.receipts?.[key]),
          route?'经营与扩建 · '+Caravan.fleet(p).length+'/'+Caravan.slots(p)+' 队':target?'扩建 · '+cost(target.cost):'已满级 · '+business[key]]);
        continue;
      }
      const where=signed?(town&&town.name!==business.origin&&town.name!=='云津城'?town:towns.filter(v=>v.name!==business.origin&&v.name!=='云津城').sort((a,b)=>distance(a.x,a.y)-distance(b.x,b.y))[0]):destination;
      const local=town?.name===where.name;
      const handle=()=>g.townBusiness(key,()=>properties(p.business?.[key]?0:1,back));
      const action=signed?'签收商契':route?'登记起运地':a.office;
      const state=signed?'已登记 · 异地签约':route?'免费登记，异地签约':key==='mine'?'元婴起可入股':upgraded?'药园供货加成已生效':'有药园后年收 800';
      available.push([a.name+' · '+where.name,local?handle:go(where,where.name),
        rate(a.income*(upgraded?2:1))+'\n投入 '+cost(a.cost)+'\n'+state,
        (local?'办理 · ':'前往 · ')+action]);
    }
    const nearest=town||L.reduce((best,v)=>g.travelDistance(v.x,v.y)<g.travelDistance(best.x,best.y)?v:best);
    for(const a of GUILD_ASSETS){
      const desc='每十年 +'+amount(a.income)+' 灵石';
      if(w[a.key]){
        dividends.push([a.name,null,desc,cumulative(w.distributions?.[a.key])]);
        continue;
      }
      const destination=nearest;
      const confirm=()=>view(a.action,[
        report(desc,'商会待领',['投入灵石',amount(a.cost)],['随身灵石',amount(bag.lingshi)]),
        notice('收入在逢十年份存入天下商会，需手动领取。')
      ],[['确认'+a.action,pay(a.cost,()=>{w[a.key]=true;},done),'支付 '+cost(a.cost),bag.lingshi<a.cost?'还缺 '+cost(a.cost-bag.lingshi):'']],again);
      offers.push([a.action,town?confirm:go(destination,destination.name),desc+'\n投入 '+cost(a.cost),town?'本城办理':'前往'+destination.name]);
    }
    if(rented)owned.push(['临渊集市租金',null,share?rate(share):'暂停收租',cumulative(story.rentTotal)]);
    const num=owned.length+dividends.length;
    tab??=num?0:1;
    const earlier=Math.max(0,(business.total||0)-Object.values(business.receipts||{}).reduce((x,v)=>x+v,0));
    const tabs=box=>{
      const bar=el(box,'div','sky-tabs');
      ['已拥有 '+num,'可置办 '+(available.length+offers.length),'剧情产业'].forEach((name,i)=>{
        const btn=link(bar,'',()=>properties(i,back),name);
        btn.setAttribute('aria-pressed',String(i===tab));
      });
    };
    const missedText=({skip:'当时没有下潭。',cave:'已选择北坡洞府。',spare:'已选择现钱。'})[story?.estate]||'已过入股时机。';
    const quest=story&&story.scene==='pond'&&r>=1&&!story.arrived&&mandateTarget(p);
    const ledger=guide('收入总账与结算方式',
      ['宗门俸禄','每年 +'+amount(Pavilion.wage(p))+'，累计 '+cumulative(p.sectPayTotal)],
      ['田产合计',cumulative(p.estate?.total)],
      ['城镇合计',cumulative(business.total)+'，含药铺、商路和矿份。'],
      ['集市租金',cumulative(story?.rentTotal)],
      ['商会分红',cumulative(Object.values(w.distributions||{}).reduce((x,v)=>x+v,0))],
      earlier&&['旧账',amount(earlier)+' 灵石已计入城镇合计，旧档没有分项记录。'],
      ['记录范围','田产沿用原有累计。城镇分项、集市租金和商会产业从本版起单独记录。'],
      ['商会','产业分红每十年存入商会。待领款也可能含俸禄或税收，领取后不重复计入累计。']);
    view('产业管理',[
      report('每年 '+(annual?'+':'')+amount(annual)+' 灵石','自动入账',['随身灵石',amount(bag.lingshi)],['十年分红',amount(decade)],['商会待领',amount(w.profit)]),
      tabs,
      Pavilion.wage(p)>0&&notice('宗门俸禄每年 +'+amount(Pavilion.wage(p))+'，已计入上方年收入。'),
      tab===0&&!num&&notice('尚未置办产业。可从灵田开始，120 灵石即可置办。'),
      tab===0&&earlier>0&&notice('旧档未分项收入 '+amount(earlier)+' 灵石'),
      tab===0&&ledger,
      tab===1&&!available.length&&!offers.length&&notice('所有可购产业都已置办。'),
      tab===2&&notice(rented?'临渊集市 · '+(share?'正在收租':'暂停收租'):missed?'机缘已过 · '+missedText:'筑基期主线 · 碧潭寻泉')
    ],tab===0?[
      w.profit>0&&['领取商会待领款',act(()=>{bag.lingshi+=w.profit;w.profit=0;},done),'领取 '+cost(w.profit)],
      section('每年自动入账'),...owned,section('商会分红 · 每十年结算'),...dividends,
      !num&&['查看可置办产业',()=>properties(1,back),'查收益、投入和办理地点']
    ]:tab===1?[
      section('每年自动入账'),...available,section('商会分红 · 入城办理'),...offers
    ]:[
      ['临渊集市租金',rented||missed?null:quest?go(quest,'碧潭'):()=>showCurrentTasks(),
       rented?((share?rate(share):'暂不入账')+' · '+cumulative(story.rentTotal)):'每年 +60 灵石 · 与陆沉下潭救人后，选择「入股集市，按年分租」。',
       rented?'已入股':missed?'本世无法补办':quest?'前往碧潭':'查看主线']
    ],back);
  }

  function home(){
    const box=sheet('天下',null);box.classList.add('sky-home');
    report('修仙历 '+y+' 年',local?.name||'境外',['王朝',R.live(b).length+' 国'],['战事',b.wars.length?b.wars.length+' 处':b.truce>y?'止战中':'太平'],['名望',w.fame])(box);
    annualIncome(box.lastElementChild);
    if(local&&JourneyLife.gate(p,local.id))notice(JourneyLife.gate(p,local.id),true)(box);
    let more=box;
    if(p.guide?.quiet&&r<3){
      more=el(box,'details','trail-tip');
      el(more,'summary','','进阶玩法 · 王朝与商会');
    }
    group(more,'四方事务',[
      ['王朝',kingdoms,'查国界、入仕与治国'],
      ['天下商会',trade,w.profit?'可领 '+fmtPrice(w.profit)+' 灵石':'比价、行商与竞拍']
    ]);
    group(box,'消息与人物',[
      ['天下传闻',lives,'打听线索、寻访修士'],
      ['风云榜',()=>boards(),'查名士、宗门与排名']
    ]);
    row(box,'天下纪年',()=>chronicle(false),'回看亲历、来信和公开的战报');
    guide('查找奇遇与个人事务',['奇遇','在「任务」追踪已知线索。'],['角色','管理修行、家族与洞府。'])(box);
  }
  function founding(){
    if(N[4])return country(N[4]);
    const here=at(L[40]),camp=b.camp||{pop:0},claim=camp.held&&b.land[40]===-1;
    const enough=here&&claim&&camp.pop>=10&&r>=5&&w.fame>=80;
    view('望海城 · 开国',[
      report(!claim?'守卫海港':camp.pop<10?'安置流民':!enough||bag.lingshi<10000?'筹备开国':'可立玄宁',here?'已到望海城':'前往望海城',['境界',REALMS[r].name],['人口',camp.pop+'/10 万'],['名望',w.fame+'/80'],['灵石',fmtPrice(bag.lingshi)]),
      notice('开国需合体期、名望 80、十万百姓和一万灵石。'),
      guide('筹备步骤与建国收益',['守港','化神起，在望海城击退海寇。'],['安置','每年可花一千灵石安置五万人，共需两年。'],['称帝','建国后可定税、招贤、用兵和传位。重税与灾荒会导致人口外逃。'])
    ],[
      !here&&['前往望海城',go(L[40],'望海城'),'抵达后办理'],
      !claim&&['守卫海港',here&&r>=4&&b.land[40]===-1?fight('劫港海寇',r,()=>{b.camp={held:true,pop:0};return '已夺回望海城，去当地安置流民。';},false):null,'化神起，击退同境海寇'],
      claim&&camp.pop<10&&['安置流民',here&&camp.last!==y?pay(1000,()=>{camp.pop+=5;camp.last=y;},founding):null,'每年一次，增加 5 万人口',cash(1000)],
      ['建立玄宁',enough?pay(10000,()=>{const o=R.nation(4);N.push(o);R.take(w,40,4,y,p);o.king=p.name;o.playerRule=true;o.age=0;o.pop=camp.pop;b.post=5;b.duty=4;delete b.fief;return remember('玄宁立国，旧职与封地已交还。');},()=>country(N[4])):null,'以望海城为都，交还旧职',cash(10000)]
    ],kingdoms);
  }
  function govern(n){
    const back=()=>govern(n);
    view('玄宁 · 治国',[
      report(['免税','薄税','重税'][n.tax??1],'十年税收 '+royalTax(n)+' 灵石',['人口',n.pop+' 万'],['民心',n.folk],['国库',n.gold],['军力',n.army]),
      (n.folk<30||n.disaster)&&notice(n.folk<30?'民心过低，人口和军力正在流失。':'发生'+n.disaster+'，可赈济灾民。',true),
      guide('税收、产出与民心',['收入','每十年税收存入商会，每五十万人产一块矿石。'],['民心','低于 30 时，每十年额外流失 10 万人、军力减 15。'])
    ],[
      section('税制 · 每十年结算'),
      ...['免税','薄税','重税'].map((name,i)=>[name,(n.tax??1)===i?null:act(()=>{n.tax=i;},back),'预计 '+royalTax(n,i)+' 灵石 · 民心 '+['+6','−1','−8'][i],null,(n.tax??1)===i?'当前':'']),
      section('用人和民生'),
      ['招募修士',n.gold>=60&&n.magic<100?act(()=>{n.gold-=60;n.magic=U.clamp(n.magic+10);},back):null,'国库 −60，修士实力 +10'],
      ['赈济灾民',n.gold>=30?act(()=>{n.gold-=30;n.disaster='';n.folk=U.clamp(n.folk+15);},back):null,'国库 −30，平灾，民心 +15'],
      ['朝堂与传位',()=>court(n),'任用大臣、传位子女']
    ],()=>country(n));
  }

  function chronicle(history,filter='全部',back=home){
    const box=sheet(history?'仙史':'天下纪年',back);

    const entries=[];
    const collect=(list,kind)=>{
      for(const raw of list){
        const m=String(raw).match(/^(\d+)年\s*·\s*(.*)$/s);
        const year=m?Number(m[1]):null,body=m?m[2]:String(raw);
        const relic=body.match(/^你认出(.+?)随身带着(.+?)。可在记忆录的「至宝线索」中交涉。$/);
        entries.push({year,body,kind:relic?'至宝':kind,relic});
      }
    };
    if(history)collect(w.history,'仙史');
    else{
      collect(w.news.filter(line=>!w.people.some(n=>!n.source&&line.includes(n.name))),'世事');collect([...(p.worldNews||[])].reverse(),'见闻');collect(p.mountains.news,'宗门');
      entries.sort((a,b)=>(b.year??-1)-(a.year??-1));
    }
    report('修仙历 '+y+' 年',history?'历代大事':filter==='至宝'?'以目击年份为准':'近年见闻')(box);
    if(!history)tools(box,[['仙史',()=>chronicle(true,'全部',()=>chronicle(false,filter))],['王朝兴亡',()=>annals(()=>chronicle(false,filter))]]);
    else tip(box,'轮回时可带走最近的仙史。');
    if(!history){
      const tabs=el(box,'div','sky-tabs');
      for(const name of ['全部','世事','宗门','见闻','至宝']){
        const b=el(tabs,'button','',name);b.type='button';
        b.setAttribute('aria-pressed',String(name===filter));
        b.onclick=()=>{chronicle(false,name);document.querySelector('.sky-tabs [aria-pressed=true]')?.focus({preventScroll:true});};
      }
    }
    const groups=new Map();
    for(const item of entries){
      if(filter!=='全部'&&filter!==item.kind)continue;
      // 只合并同人同宝的重复目击。其他同年同文记录保留次数。
      const key=history?groups.size:JSON.stringify([item.kind,item.relic?null:item.year,item.body]);
      if(!groups.has(key))groups.set(key,{...item,years:[]});
      groups.get(key).years.push(item.year);
    }
    if(!groups.size)el(box,'p','sky-hint',({至宝:'亲眼见到修士携带至宝后，这里会记录持有人和年份。',宗门:'各宗结盟、交战或覆灭时，这里会记下消息。',世事:'山川移脉、修士破境或你处理天下事务后，这里会留下记录。',见闻:'遇到故人来访、易宝或寻仇时，这里会记下见闻。'})[filter]||'尚无记录。');
    if(!history&&filter==='至宝')tools(box,[['去记忆录查至宝线索',()=>g.legendList()]]);
    let prev,block,count=0;
    const rows=[...groups.values()],feed=el(box,'div','sky-feed');
    function more(){
      feed.querySelector('.sky-tools')?.remove();
      for(const r of rows.slice(count,count+16)){
        count++;
        if(prev!==r.year){
          prev=r.year;block=el(feed,'section','sky-entry-group');
          el(block,'div','sky-year',r.year==null?'往世':r.year+' 年');
        }
        const line=el(block,'div','sky-entry');
        if(!history)el(line,'span','sky-src',r.kind);
        if(r.relic){
          el(line,'strong','',r.relic[2]);el(line,'span','',' · '+r.relic[1]+'曾持有');
          if(r.years.length>1){
            const d=el(line,'details');el(d,'summary','','共目击 '+r.years.length+' 次，查看年份');
            el(d,'div','',r.years.map(a=>a+' 年').join('、'));
          }
        }else{
          const visit=r.body.match(/^(.+?)来访，留下了一颗回血丹。可在附近找到对方。$/);
          el(line,'span','',visit?visit[1]+'来访，赠你一颗回血丹。':r.body);
          if(r.years.length>1)el(line,'span','sky-times','同年 '+r.years.length+' 次');
        }
      }
      if(count<rows.length){
        const b=el(el(feed,'div','sky-tools'),'button','','查看更早的记录');b.type='button';b.onclick=more;
      }
    }
    more();
  }
  function story(){
    if(!w.tale.source||w.tale.end<=y)return lives();
    const e=w.tale,v=towns[e.city],c=w.towns[e.city],i=e.id;
    const power=[12,19,29,56,100,190,300,510][p.realmIndex];
    const end=kind=>{
      e.done=true;
      if(kind===0){
        c.threat=U.clamp(c.threat-30);c.prosper=U.clamp(c.prosper+25);c.ruin=false;c.owner=N[b.land[e.city]].name;
        JourneyLife.train(p,5);fame(14);bag.lingshi+=8;U.debt(p,v.name+'遗民',true,tale[2]);

        if(i===1||i===6){const n=U.seedPerson(w,y,{r:i===1?3:6,age:i===1?20:600,goal:0,guard:v.name})||people().find(o=>!o.mate&&!o.parents&&!o.founded);
          if(n){n.guard=v.name;n.source='患难之交';n.city=e.city;n.met=true;n.goal=0;}}
        if(i===0){p.inventory.huixuedan=(p.inventory.huixuedan||0)+3;}
        if(i===2){c.threat=0;N[b.land[e.city]].luck=U.clamp(N[b.land[e.city]].luck+20);}
        if(i===3){const top=people().filter(o=>o.city===e.city).sort((a,b)=>b.r-a.r)[0];if(top){top.guard=v.name;top.source='患难之交';top.city=e.city;top.met=true;}}
        if(i===4)p.lifeCurrent=Math.min(p.lifeMax,p.lifeCurrent+30);
        if(i===5||i===7){const cell=map.getCell(v.x,v.y);cell.qi=Math.min(4,cell.qi+1);map.save();}
        e.outcome=tale[2]+'，'+v.name+'百姓为你立碑。'+['获回血丹三枚。','少年已记入天下传闻，可免费相邀。','魔念散尽，城中妖患尽消。','强者感念救命之恩。','日晷倒转，寿元恢复三十年。','劫火熄灭，当地灵脉恢复。','祖师留在人间传道。','界壁合拢，当地灵脉恢复。'][i];
      }else if(kind===1){
        reward(tale[4],power);p.infamy=(p.infamy||0)+12;c.threat=U.clamp(c.threat+25);
        U.debt(p,v.name+'遗民',false,tale[3]);
        e.outcome='你带走了'+tale[4]+'，战力 +'+power+'。幸存者记住了你的名字。';
      }else{c.prosper=U.clamp(c.prosper-20);e.outcome='你撤走了商队，城中商路衰落。';bag.lingshi+=90;}
      log(tale[0]+' · '+e.outcome,true);return e.outcome;
    };
    const enemies=['守骨灵','截路剑客','噬梦魔影','雪岭剑傀','旧日残影','劫火兽','无面祖师','壶中真灵'];
    const clues=[
      '渔人拉开舱门。满船白骨都指着上游，只有那一节指骨在指向你。',
      '少年拆开剑柄，里面藏着老剑修的绝笔。“他们追的从来都不是我。”',
      '老僧在经书背面写道，魔念只在钟响时醒来。山下忽然响了第一声。',
      '雪中有两行足迹。上山的人赤着脚，下山的却穿着榜首那双铁靴。',
      '卖花人把昨日收的铜钱交给你。每一枚都刻着同样的缺口，包括你手里那一枚。',
      '井水开始沸腾。镇中最后一名阵师把阵眼交给你，自己跑去背起瘫痪的老父。',
      '祖师摸着碑上被凿去的名字。那一列本该写着当年替他守山的人。',
      '瓷纹后传来小童的声音。“师父，这一壶养了三千年，今日能开了吗？”'
    ];
    const foeRealm=REALMS[Math.min(p.realmIndex,[2,1,4,5,3,6,6,7][i])].name;
    view('奇遇 · '+tale[0],[
      report(e.done?'已了结':v.name,at(v)?'已抵达':'距你 '+distance(v.x,v.y)+' 格',['剩余时间',e.done?'—':Math.max(0,e.end-y)+' 年'],['繁荣',c.prosper],['妖患',c.threat]),
      notice(e.done?e.outcome:tale[1]),
      !e.done&&e.stage&&notice(clues[i]),
      !e.done&&notice(e.end+' 年前办结，逾期繁荣 −18，妖患 +14。',true)
    ],e.done?[['翻看仙史',()=>chronicle(true),'查看这次选择留下的影响']]:!at(v)?[
      section('选择去向'),['前往'+v.name,go(v,v.name),'规划路线，到城中调查'],
      (w.escort||w.guild)&&['撤走商队',act(()=>end(2),story),'立即结束此事，获得 90 灵石','当地繁荣 −20']
    ]:!e.stage?[['走访目击者',act(()=>{e.stage=1;},story),'查明异象根源，再选择如何处置']]:[
      section('决定结局',true),
      [tale[2],fight(enemies[i],Math.min(p.realmIndex,[2,1,4,5,3,6,6,7][i]),()=>end(0),![1,3,6].includes(i)),'迎战'+foeRealm+'境的'+enemies[i]+'。取胜可得 8 灵石，救下百姓并结善缘。'],
      [tale[3],act(()=>end(1),story),'获得「'+tale[4]+'」，战力 +'+power+'。','恶名 +12，妖患 +25，遗民会来寻仇']
    ],()=>showCurrentTasks());
  }
  function atlas(){
    const box=sheet('地图 · 地点',()=>showMap());
    const sites=w.sites.filter(v=>(v.known||at(v))&&map.getCell(v.x,v.y)?.type==='normal');
    const hereText=spot>=0?L[spot].name:'当前位置';
    report(hereText,local?.name||'中立地域',['坐标',coords({x:map.playerX,y:map.playerY})],['已知异动',sites.length+' 处'])(box);
    row(box,'查看地图',()=>showMap(),'滑动、缩放或点选目的地');
    group(box,'按疆域找城',[...R.live(b).map(n=>[n.name,()=>cities(n.id),count(n)+' 城 · '+(JourneyLife.gate(p,n.id)||'可通行')]),['中立地域',()=>cities(-1),'海岛与遗迹']]);
    if(spot>=0)row(box,'当地事务 · '+L[spot].name,()=>town(spot),'前往货栈、查看当地事务');
    for(const [k,list] of R.posts.entries())for(const point of list)if(at(point))row(box,point.name,()=>cities(b.land[[4,10,20,30][k]]),'已抵达，进入查看可办事项');
    if(R.coast.some(([,x,yy])=>at({x,y:yy})))row(box,'中立地域',()=>cities(-1),'已到达，查看探索奖励');
    const folder=el(box,'details'),summary=el(folder,'summary','sky-label','故地四城 · 镇妖与采矿');
    summary.style.cssText='cursor:pointer;display:list-item;padding:10px;border:1px solid #7c956b;border-radius:5px';
    const oldCities=box=>{
    tip(box,'繁荣越高，丹价越低。妖患达到 60 时可讨伐妖王，赏金升至 '+(w.era===2?400:200)+' 灵石。');
    const list=el(box,'div','sky-cities');
    for(const [i,v] of towns.entries()){
      const c=w.towns[i],b=link(list,'sky-town',()=>city(i)),line=el(b,'div','sky-line');
      const left=el(line,'div');
      el(left,'strong','',v.name);
      el(left,'small','',' （'+coords(v)+'）');
      const reason=w.tale.source&&w.tale.city===i&&!w.tale.done?'奇遇待查':c.ruin?'外城沦陷':c.threat>=60?'妖王出没':'';
      const dist=at(v)?'你在此地':'距你 '+distance(v.x,v.y)+' 格';
      el(line,'span','sky-jump',(reason?reason+' · ':'')+dist);
      const info=el(b,'div','sky-info');
      el(info,'span','',c.owner);
      for(const [key,val,warn] of [['繁荣',c.prosper,c.ruin],['妖患',c.threat,c.threat>=60],['矿藏',c.mine,false]]){
        el(el(info,'span','',key+' '),'b',warn?'sky-warn':'',val);
      }
    }
    tip(box,'矿藏就是可采的矿石数，每 60 年补 1 块。');
    };
    oldCities(folder);
    tools(box,[['天下宗门',()=>boards(7)],['商路经营',routes]]);
    const next=(Math.floor(y/30)+1)*30;
    label(box,'山川异动');
    tip(box,'下次灵脉变化 · '+next+' 年');
    if(!sites.length)el(box,'div','sky-location','暂无可探访的新地点。');
    for(const v of sites)row(box,v.kind+'（'+coords(v)+'）',()=>site(v),
      (v.claim?'已探明':v.year+' 年现世')+' · '+(at(v)?'你在此地':distance(v.x,v.y)+' 格')+' · '+({禁地:'挑战妖王取遗印',妖巢:'击败妖王取兽卵',灵泉:'适合闭关',枯脉:'可修复灵脉'})[v.kind]);
    const fallen=Object.values(p.mountains.schools).filter(s=>s.fallen);
    if(fallen.length)group(box,'旧宗遗址',fallen.map(s=>[s.name+'遗址',()=>Pavilion.foreign(s),s.looted?'查看兴衰':'搜集遗卷或重建']));
  }
  function city(i){
    const c=w.towns[i],v=towns[i],hereNow=at(v);
    const hunt=c.threat>=60?'妖王':'越境妖兽';
    const huntable=p.sectRank!==7&&r<=(c.threat>=60?5:2);
    view(v.name+' · '+c.owner,[
      report(hereNow?'你在此地':'距你 '+distance(v.x,v.y)+' 格','坐标 '+coords(v),['繁荣',c.prosper],['妖患',c.threat],['矿藏',c.mine],['灵石',fmtPrice(bag.lingshi)]),
      c.ruin&&notice('外城陷落，内城仍可交易。',true),
      notice(!c.threat?'城中平安':!huntable?'镇妖令由低阶修士处理。':hunt+' · 赏金 '+(c.threat>=60?4800:240)*(w.era===2?2:1)+' 灵石'),
      guide('城防、药价与矿藏',['城防','抵达后可进内城交易、重建外城或采矿。'],['药价','繁荣越高，丹价越低。'],['矿藏','每采一块矿石，繁荣降低 4。'])],[
      section(hereNow?'游历与悬赏':'前往城镇'),
      !hereNow&&['前往'+v.name,go(v,v.name),'选择赶路方式与耗时'],
      w.tale.source&&i===w.tale.city&&[w.tale.done?'查看奇遇结局':'追查奇遇',story,tale[0]],
      hereNow&&['当地货栈',()=>town(i),'跨国买卖与王朝事务'],
      hereNow&&['进内城',()=>g.townMenu(),'坊市与当地产业'],
      hereNow&&huntable&&['镇妖令',c.threat&&c.hunt!==y?fight(hunt,c.threat>=60?4:1,()=>{
        const bounty=(c.threat>=60?4800:240)*(w.era===2?2:1);c.hunt=y;c.threat=U.clamp(c.threat-35);bag.lingshi+=bounty;fame(6);return '妖患消退，领赏 '+bounty+' 灵石。';
      }):null,'妖患 −35，名望 +6',!c.threat?'暂无妖患':c.hunt===y?'今年已完成':hunt+' · 每年一次'],
      section('城建与民生'),
      hereNow&&[c.ruin?'重建外城':'修葺城墙',pay(100,()=>{c.prosper=U.clamp(c.prosper+30);c.threat=U.clamp(c.threat-15);c.owner=N[b.land[i]].name;c.ruin=false;fame(6);return '城防恢复，居民重返长街。';},()=>city(i)),'繁荣 +30，妖患 −15，名望 +6',cash(100)],
      hereNow&&['开采灵矿',c.mine?act(()=>{c.mine--;w.goods++;c.prosper=U.clamp(c.prosper-4);},()=>city(i)):null,'矿石 +1，繁荣 −4',c.mine?'可到商会出售':'矿藏已采尽'],
      hereNow&&['天下商会',trade,'当地交易'],
      hereNow&&['施粥救孤',c.gift!==y?pay(30,()=>{c.gift=y;U.debt(p,v.name+'孤儿',true,'一饭之恩');return '孩子记下了你的道号。';},karma):null,'结下善缘，名望 +4',c.gift===y?'今年已施粥':cash(30)+' · 每年一次']
    ],atlas);
  }
  function site(v){
    const cell=map.getCell(v.x,v.y);
    const take=()=>{v.claim=true;const n=w.era===5?2:1;
      if(v.kind==='禁地')reward('古修遗印',n*(p.realmIndex+1)*28);
      if(v.kind==='妖巢'){w.eggs=(w.eggs||0)+1;}
      bag.lingshi+=n*5;return '探明'+v.kind+'，获得 '+n*5+' 灵石。'+(v.kind==='禁地'?'另得古修遗印。':v.kind==='妖巢'?'另得灵兽卵。':'');};
    view(v.kind+' · '+coords(v),[
      report(v.claim?'已探明':'尚未探索','灵气 '+cell.qi+' 阶'),
      notice(({禁地:'战胜化神境妖王可得古修遗印。',妖巢:'战胜金丹境妖王可得兽卵。',枯脉:'修复后灵气升至四阶。',灵泉:'可将四阶灵脉迁入洞府。'})[v.kind]),
      !v.claim&&notice('首次探索可得 '+(w.era===5?10:5)+' 灵石。')],[
      !at(v)&&['前往此地',go(v,v.kind),'距离 '+distance(v.x,v.y)+' 格，点此规划行程'],
      at(v)&&!v.claim&&['探索'+v.kind,v.kind==='妖巢'||v.kind==='禁地'?fight('守山妖王',v.kind==='禁地'?4:2,take):act(take,atlas),'仅可领取一次'],
      at(v)&&cell.qi<4&&['修复灵脉',spend(6,()=>{cell.qi=4;map.save();return '灵脉复苏，此处可闭关。';},atlas),'将此地灵气提升至四阶',insight(6)],
      at(v)&&cell.qi===4&&w.home&&!at(w.home)&&['迁脉入府',spend(8,()=>{map.getCell(w.home.x,w.home.y).qi=4;cell.qi=1;map.save();return '灵脉已迁入洞府。';},cave),'洞府灵气升至四阶，此地降至一阶',insight(8)]
    ],atlas);
  }
  function invite(n,role){
    const max=REALMS[n.r].lifeMax;
    const person=g.generator.createRandomNPC(n.r,{name:n.name,gender:n.gender,age:n.age,
      sect:n.sect,realmIndex:n.r,stageIndex:n.stage,lifeMax:max,lifeCurrent:Math.max(1,max-n.age),purse:n.gold,exp:0});
    if(role==='teacher'){p.master=person.id;person.masterNpcId='__isMaster__';person.changeRelation(p.id,60);}
    person.changeRelation(p.id,15);person.metPlayer=true;person.tempTurns=6;
    g.memoryStore.add(person);g.placeNpcAtPlayer(person);map.save();
    w.people=w.people.filter(o=>o!==n);
    g.rememberNpc(person,'受你飞书相邀，前来与你相见。','relationship');
    return n.name+'已抵达，可在附近人物中见面。';
  }
  // 只在点名后解析行踪。榜单不复制人物，也不改变相识状态。
  function ranked(a,which){
    const back=()=>boards(which);
    if(a.host)return meetSage(a.host,back);
    if(a.remote)return life(a.remote,back);
    if(a.self)showPlayerStatus();
    else{
      const n=a.person;
      if(!n?.isAlive||!g.knowsPerson(n)||g.memoryStore.getById(n.id)!==n)return back();
      showLoggedNpcStatus(n,null,(add,pos,here)=>{
        if(here)return;
        const family=isPlayerCloseFamily(n);
        const last=w.rankTrail;
        const tracked=pos&&last?.id===n.id&&last.x===pos.x&&last.y===pos.y;
        const free=family||tracked;
        add(!pos?'暂无行踪':tracked?'前往寻访':family?'同命玉寻访':'寻访 · 1 寻踪符',()=>{
          const now=g.locatePerson(n);
          if(!n.isAlive||!now||g.player!==p||!allowsStoryAction(n,p,family?'familyLocate':'locate'))return back();
          if(at(now))return ranked(a,which);
          if(!family&&!(tracked&&now.x===last.x&&now.y===last.y)){
            if(!(bag.xunzongfu>0)||tracked)return ranked(a,which);
            bag.xunzongfu--;
            w.rankTrail={id:n.id,...now};
            persist();
          }
          g.planJourney(now.x,now.y,'寻访'+n.name);
        },!pos||(!free&&!(bag.xunzongfu>0)));
      });
    }
    statusBack(back);
  }
  const lodging=n=>L[n.city]||towns[n.city]||towns[0];
  const remotePower=n=>getRealmCombatPower(n.r,n.stage)+(n.treasure||0);
  function rumor(n,back){
    const price=30;
    const news=(p.mountains.sageNews||[]).filter(e=>e.text.includes(n.name)).map(e=>e.t+' 年 · '+e.text);
    view(n.name+' · '+(n.sect||'散修'),[
      report(getRealmFullName(n.r,n.stage),'素未谋面',['战力',remotePower(n)],['行踪','未打听'],['随身灵石',fmtPrice(bag.lingshi)]),
      n.founded&&notice('开创了'+n.sect+'。'),
      notes('公开事迹',news),
      guide('消息从哪里来',['商会','托行商沿途打听，付费一次即可获知落脚处。'],['免费','也可在天下传闻向酒客、同门或朋友询问，得到的未必是此人的消息。'])
    ],[
      ['打听行踪',bag.lingshi>=price?()=>{
        if(!w.people.includes(n))return back();
        if(!n.source&&bag.lingshi>=price){
          const guarded=L.findIndex(v=>v.name===n.guard);
          n.city=guarded>=0?guarded:L[n.city]?n.city:(n.r+w.people.indexOf(n))%towns.length;
          n.source='商会行商';bag.lingshi-=price;persist();
        }
        life(n,back);
      }:null,'委托商会 · 只付一次',cash(price)],
      ['天下传闻',()=>lives(()=>life(n,back)),'免费打听其他线索']
    ],back);
  }
  // 老祖、供奉、出山隐士与已拜访的大乘以上修士共用面授规则。
  function masterActions(n,power,present,reopen){
    const limit=REALMS[r].expPerStage;
    const gain=isMaxRealm(r,p.stageIndex)?0:Math.min(limit-p.exp,Math.ceil(limit*.08));
    const here=present(),blocked=here?null:'需抵达';
    const higher=()=>getRealmDiff(n.r,n.stage,p.realmIndex,p.stageIndex)==='higher';
    const canStudy=i=>higher()&&r>=JourneyLife.min[i]&&w.practice[i]<JourneyLife.limits[i];
    const ways=U.ways.map((_,i)=>i).filter(canStudy);
    const study=()=>view('请教 · '+n.name,[
      notice('选一门修习进度 +1。每位强者只指点一次。'),
      guide('修满之后',['专长','首门修满会自动掌握，之后可在角色的修行页切换。'])
    ],ways.map(i=>[U.ways[i],act(()=>{
      if(!present()||n.advised||!canStudy(i))return '当前无法指点。';
      n.advised=true;JourneyLife.train(p,i);
      return n.name+'指点了你的'+U.ways[i]+'，进度 '+w.practice[i]+' / '+JourneyLife.limits[i]+'。';
    },reopen),'修习 '+w.practice[i]+' / '+JourneyLife.limits[i]]),reopen);
    function spar(){
      if(!present()||n.duelAt===y||g.inEncounter||p.hp<=0)return reopen();
      n.duelAt=y;persist();
      const finish=won=>{
        if(g.player!==p)return;
        p.hp=Math.max(1,p.hp);
        let message='与'+n.name+'切磋，'+(won?'胜出。':'惜败，点到为止。');
        if(won&&!n.duelWon){
          n.duelWon=true;
          const before=w.fame;fame(3);
          message+=w.fame>before?'名望 +'+(w.fame-before)+'。':'名望已满。';
        }
        g.showMainActions();log(message);g.log(escapeAiDialogue(message),'system');persist();
        view('切磋结果',[report(won?'胜出':'惜败',n.name,['剩余气血',p.hp],['名望',w.fame]),notice(message)],[],reopen);
      };
      g.startCombat(n.name,n.r,n.stage,power-getRealmCombatPower(n.r,n.stage),()=>finish(true),()=>finish(false),
        ()=>{g.showMainActions();persist();},n.gender==='女'?'combat-female':'combat',null,true);
    }
    return [
      section('当面交流'),
      ['当面论道',here&&!n.taught&&gain>0?act(()=>{
        if(!present()||n.taught||r!==p.realmIndex)return '请重新查访。';
        const amount=Math.min(limit-p.exp,gain);
        if(amount<=0)return '修为已满。';
        n.taught=true;p.exp+=amount;
        return '与'+n.name+'论道，修为 +'+amount+'。';
      },reopen):null,n.taught?'已与对方论道':gain>0?'每人一次 · 修为 +'+gain:'修为已满',blocked],
      higher()&&['请教修行',here&&!n.advised&&ways.length?study:null,n.advised?'已受指点':ways.length?'任选一门 · 进度 +1':'当前可修习的已满',blocked],
      ['邀请切磋',here&&n.duelAt!==y&&p.hp>0?spar:null,n.duelAt===y?'今年已切磋':n.duelWon?'已获首胜 · 每年一次':'首胜名望 +3 · 每年一次',blocked||'消耗气血和灵力，落败至少保留 1 点气血']
    ];
  }

  function lives(back=home){
    const reopen=()=>lives(back);
    const list=people().filter(n=>n.source);
    const friend=alive().find(n=>!n.role&&!isPlayerBloodRelative(n)&&g.knowsPerson(n)&&n.getRelation(p.id)>=40&&!n.isMinor&&!isJourneyActor(n));
    const ask=(name,source)=>[name,w.heard!==y?act(()=>{w.heard=y;return JourneyLife.hear(g,source);},reopen):null,source];
    const met=list.filter(o=>o.met).length;
    view('天下传闻',[
      report(w.heard===y?'今年已打听':spot>=0||school&&!school.fallen||friend?'可打听消息':'进城听传闻',spot>=0?L[spot].name:'野外',['待拜访',list.length-met+' 人'],['已拜访',met+' 人'],['奇遇',w.tale.source&&!w.tale.done&&w.tale.end>y?'有线索':'暂无']),
      guide('消息来源与寻访方法',['打听','每年可向酒客、同门或好友打听一次。野外探索也有机会发现线索。'],['奇遇','已发现的奇遇可在「任务」追踪。'],['拜访','到修士落脚的城镇见面，了解师门和志向。'])
    ],[
      section('打听消息'),
      spot>=0?ask('酒楼打听',L[spot].name+'酒楼'):['去城镇',()=>showMap(),'在城中酒楼问消息'],
      school&&!school.fallen&&ask('询问同门',school.name),
      friend&&ask('向好友打听',friend.name+'来信'),
      ...[false,true].flatMap(seen=>{
        const group=list.filter(n=>!!n.met===seen);
        return group.length?[section(seen?'已拜访':'待拜访'),...group.map(n=>[n.name,()=>life(n,reopen),'落脚 · '+lodging(n).name])]:[];
      })

    ],back);
  }

  function life(n,back=lives){
    if(!w.people.includes(n))return back();
    if(!n.source)return rumor(n,back);
    const loc=lodging(n),near=at(loc),reopen=()=>life(n,back);
    const travel=['前往'+loc.name,go(loc,loc.name),'抵达后从榜单或天下传闻拜访'];
    if(!n.met)return view(n.name+' · '+(n.sect||'散修'),[
      report(loc.name,near?'已抵达':'距你 '+distance(loc.x,loc.y)+' 格',['境界',getRealmFullName(n.r,n.stage)],['战力',remotePower(n)],['消息来源',n.source])
    ],[
      near?['当面拜访',act(()=>{if(at(loc)&&w.people.includes(n))n.met=true;},reopen),'在城中结识']:travel
    ],back);
    const foe=people().find(o=>o.id===n.foe&&o.source);
    const eligible=!n.mate&&!n.founded&&!n.parents&&!n.child&&n.name!=='阿禾'&&n.name!=='姜晚宁'&&n.name!=='陆沉';
    const ties=[n.parents&&'双亲 · '+n.parents.join('、'),n.partner&&'道侣 · '+n.partner,n.child&&'子嗣 · '+n.child,n.teacher&&'师承 · '+n.teacher,foe&&'宿敌 · '+foe.name].filter(Boolean);
    view(n.name+' · '+getRealmFullName(n.r,n.stage),[
      report(n.sect,n.age+' 岁 · 志在'+U.goals[n.goal],['灵石',n.gold],['丹术',n.dan],['恶名',n.evil]),
      notice('落脚 · '+loc.name+(near?' · 已抵达':' · 距你 '+distance(loc.x,loc.y)+' 格')),
      !eligible&&notice('已有家族或门派牵绊，无法赴约。',true),
      notes('关系与经历',[...ties,n.guard&&'曾在'+n.guard+'受你庇护。',n.treasure&&'竞得法宝，战力 +'+n.treasure])
    ],[
      !near&&travel,
      ...(n.r>=6?masterActions(n,remotePower(n),()=>n.met&&w.people.includes(n)&&at(lodging(n)),reopen):[]),
      section('交往与授业'),
      eligible&&['飞书相邀',w.fame<20&&!n.guard&&bag.lingshi<60?null:act(()=>{
        if(!n.guard&&(n.r>r+1&&w.fame<40||n.evil>w.fame+20||n.foe))return n.name+'另有牵挂，婉拒了邀约。';
        if(!n.guard&&w.fame<20)bag.lingshi-=60;
        return invite(n);
      },back),'请到身边，移入记忆录',w.fame>=20||n.guard?'免路费':cash(60)+' · 名望 20 免费'],
      ['传授心得',n.r<p.realmIndex&&!n.guided&&n.lessons!==y?act(()=>{
        n.lessons=y;n.guided=true;U.debt(p,n.name,true,'授业');return n.name+'记下心得，准备自行参悟。';
      },reopen):null,'提高下一次修行进境的机会',n.guided?'参悟中':n.r>=p.realmIndex?'需高于对方境界':'每年一次'],
      foe&&foe.met&&['调解宿怨',n.mediation===y||foe.mediation===y?null:pay(60,()=>{
        n.mediation=foe.mediation=y;
        const refused=[n,foe].find(o=>o.evil>w.fame/2+r*4||o.r>r+1);
        if(refused)return refused.name+'不愿罢手，和谈未成。';
        n.foe=null;if(foe.foe===n.id){foe.foe=null;foe.goal=0;}
        n.goal=0;fame(6);return '两人接受调解，名望 +6。';
      },reopen),'双方看重你的名望与修为，可能拒绝',n.mediation===y||foe.mediation===y?'今年已调解':cash(60)],
      n.evil>0&&['悬赏缉拿',fight('入魔修士',n.r,()=>{bag.lingshi+=n.evil*3;n.evil=0;n.goal=0;fame(8);return '恶修伏法，赏金已入账。';},false),'击败对方，名望 +8','赏金 '+n.evil*3+' 灵石']
    ],back);
  }
  function sageLabel(h){
    return h.sage.kind==='隐世大能'?'隐世大能':h.name+h.sage.kind;
  }
  function meetSage(h,back){
    const n=h.sage;
    if(!n||n.hidden)return back();
    const elder=n.kind==='老祖',court=n.kind==='供奉';
    const v=elder?h.mapPos:L[court?h.seat:h.city],place=elder?h.name:v.name;
    const here=elder?!distance(v.x,v.y):at(v);
    const effect=elder?'坐镇山门，宗门实力 +'+Sages.bonus(h):court?'镇守国都，王朝守城战力 +'+Sages.defense(h):
      '修仙历 '+n.since+' 年从'+h.name+'出山，现居'+place+'。';
    view(n.name+' · '+sageLabel(h),[
      report(getRealmFullName(n.r,n.stage),place,['战力',Sages.strength(n)],['年龄',y-n.born+' 岁'],['距你',here?'已抵达':distance(v.x,v.y)+' 格']),
      notice(effect),
      guide('战力构成',['境界',getRealmCombatPower(n.r,n.stage)+' 基础战力'],['本命功法','战力 +'+Sages.skill(n)+'%，已计入排名。']),
      notes('生平记录',(p.mountains.sageNews||[]).filter(e=>e.text.includes(n.name)).map(e=>e.t+'年 · '+e.text))
    ],[
      !here&&['前往'+place,go(v,place),'抵达后点榜单姓名，可论道、请教或切磋'],
      ...masterActions(n,Sages.strength(n),()=>h.sage===n&&!n.hidden&&(elder?!distance(v.x,v.y):at(v)),()=>meetSage(h,back))
    ],back);
  }
  function sageNews(back,filter='全部'){
    const box=sheet('强者更替',back);
    const list=p.mountains.sageNews||[];
    report('近年变动',list.length?'最近 '+list.length+' 条':'每十年结算')(box);
    guide('更替规则',['老祖','老祖坐镇可提升宗门实力。空缺三十年后，优先由实力靠前、尚无老祖的山门补位。'],
      ['供奉','在世王朝各聘一名供奉守城。供奉离世后空缺三十年，亡国后退隐。'],
      ['隐士','出山后才会公开姓名和行踪。上古复苏可提前出山。'],
      ['飞升','渡劫大圆满者可飞升，仙路断绝时须等天门重开。'])(box);
    const tabs=el(box,'div','sky-tabs'),feed=el(box,'div','sky-feed');
    for(const title of ['全部','出山','继任','突破','离榜','飞升']){
      const button=link(tabs,'',()=>sageNews(back,title),title);
      button.setAttribute('aria-pressed',String(title===filter));
    }
    let date,group;
    for(const {t,text} of list){
      const type=text.includes('出山')?'出山':text.includes('接任')?'继任':text.includes('飞升')?'飞升':/陨落|坐化|退隐/.test(text)?'离榜':'突破';
      if(filter!=='全部'&&type!==filter)continue;
      if(t!==date){
        date=t;group=el(feed,'section','sky-entry-group');el(group,'div','sky-year',t+' 年');
      }
      el(group,'div','sky-entry',text);
    }
    if(!group)notice(list.length?'近期暂无此类变动。':'尚无变动。强者出山、突破、陨落或飞升后会在此留名。')(box);
  }

  function boards(which){
    const titles=['天骄榜','天榜','绝世强者榜','富豪榜','丹道榜','魔头榜','飞升仙史','宗门榜'];
    const desc=['百岁内修士的战力','比较天下修士的战力','只看大乘、渡劫期的战力','比较随身灵石，不计族产','比较炼丹造诣','查恶名与积怨','查飞升者和时代更迭','查各宗实力与盟友'];
    if(which===undefined)return view('风云榜',[
      report(REALMS[r].name,'你的实力与声名',['战力',fmtPrice(g.getPlayerCombatPower())],['名望',w.fame],['丹术',w.dan||0]),
      guide('榜单收录范围',['人物','只列公开成名的修士、已结识的高手和你。'],['寻访','点姓名看资料，未见过的修士可托商会打听。'])
    ],[
      section('修为与战力'),...titles.slice(0,3).map((t,i)=>[t,()=>boards(i),desc[i]]),
      [titles[7],()=>boards(7),desc[7]],
      section('财富、技艺与声名'),...titles.slice(3,7).map((t,i)=>[t,()=>boards(i+3),desc[i+3]])
    ]);
    if(which===6)return chronicle(true, '全部',()=>boards());
    const box=sheet(titles[which],()=>boards());
    box.classList.add('world-panel');
    function entry(body,place,self){
      const tr=el(body,'tr',self?'sky-self':'');
      const cell=el(tr,'td','sky-index');
      if(place<=3)el(cell,'b','place-'+place,place);
      else cell.textContent=place;
      if(self)tr.setAttribute('aria-current','true');
      return tr;
    }
    if(which===7){
      const rows=Pavilion.alive().sort((a,b)=>Pavilion.power(b)-Pavilion.power(a));
      const place=rows.findIndex(s=>s.id===p.sect);
      facts(['本宗排名',place<0?'未入宗': '第 '+(place+1)+' 名'],['本宗实力',place<0?'—':Pavilion.power(rows[place])],['上榜宗门',rows.length])(box);
      const body=ledger(box,['排名','宗门','坐镇老祖','门人','实力'],true);
      rows.forEach((s,i)=>{
        const tr=entry(body,i+1,i===place);
        const name=link(el(tr,'td'),'',()=>Pavilion.foreign(s,()=>boards(7)),s.name);
        if(i===place)el(name,'span','rank-mark','本宗');
        const elder=el(tr,'td');
        if(s.sage)link(elder,'',()=>meetSage(s,()=>boards(7)),s.sage.name);
        else elder.textContent='—';
        el(tr,'td','',s.population);
        el(tr,'td','',Pavilion.power(s));
      });
      guide('排名依据',['实力','老祖、门人、底蕴、灵脉、威望、忠诚与护山阵等共同决定实力。'],['查看','点宗名查看驻地、盟友与敌对宗门。'])(box);
      return;
    }
    const all=[{name:p.name,sect:school?school.name+sectTitle(p).replace(/^宗门/,''):'散修',r:p.realmIndex,age:y-(p.birthYear??-17),power:g.getPlayerCombatPower(),gold:bag.lingshi,evil:p.infamy||0,dan:w.dan||0,self:true},
      ...Sages.publicList(p),
      ...people().filter(n=>n.r>=4||n.founded||n.guard||n.evil>=50).map(n=>({...n,power:getRealmCombatPower(n.r,n.stage)+(n.treasure||0),remote:n})),
      ...alive().filter(n=>g.knowsPerson(n)&&n.realmIndex>=3&&!n.isMinor&&!isJourneyActor(n)&&!['puppet','concubine'].includes(n.role)).map(n=>({person:n,name:n.name,sect:n.sect,r:n.realmIndex,age:n.age,power:getRealmCombatPower(n.realmIndex,n.stageIndex),gold:n.purse,evil:n.resentment,dan:school?.roster[n.id]?.alchemy||0}))];
    const key=['power','power','power','gold','dan','evil'][which];
    const rows=all.filter(a=>a[key]>0&&(which!==0||a.age!=null&&a.age<=100)&&(which!==2||a.r>=6)).sort((a,b)=>b[key]-a[key]);
    const rank=rows.findIndex(a=>a.self);
    const unit=['战力','战力','战力','灵石','丹术','恶名'][which];
    facts(['我的排名',rank<0?'未上榜':'第 '+(rank+1)+' 名'],['我的'+unit,all[0][key]||0],['上榜人数',rows.length])(box);
    if(!rows.length)notice('暂无符合条件的修士')(box);
    const shown=which===2?rows:rows.slice(0,12);
    if(which!==2&&rank>=12)shown.push(rows[rank]);
    if(shown.length){
      const body=ledger(box,['排名','修士',which===0?'年龄':'身份','境界',unit],true);
      shown.forEach((a,i)=>{
        const tr=entry(body,(a.self?rank:i)+1,a.self);
        const cell=el(tr,'td');
        const person=link(cell,'',()=>ranked(a,which),a.name);
        if(a.self)el(person,'span','rank-mark','你');
        const office=a.host?sageLabel(a.host):a.sect||'未知';
        el(tr,'td','',which===0?a.age+' 岁':office);
        el(tr,'td','',REALMS[a.r].name);
        const value=a[key];
        if(value>=1e7){
          const amount=el(el(tr,'td'),'button','rank-value',value>=1e8?(value/1e8).toFixed(1)+'亿':Math.floor(value/1e4)+'万');
          const short=amount.textContent;
          amount.setAttribute('aria-label',unit+' '+value);
          amount.onclick=()=>{amount.textContent=amount.textContent===short?value:short;};
        }else el(tr,'td',value>=1e6?'rank-wide':'',value);
      });
    }
    if(which===2)row(box,'强者更替',()=>sageNews(()=>boards(2)),'查出山、突破、离榜与继任');
    guide('上榜规则',['依据',desc[which]+'，按'+unit+'从高到低排列。'],
      ['范围','收录你、公开成名和已结识的修士。'+(shown.length<rows.length?'显示前十二名和你自己的名次。':'')],
      ['寻访','点姓名看详情或打听行踪。'])(box);
  }
  function karma(){
    const list=w.karma.filter(k=>!k.done);
    const due=list.filter(k=>k.ready),later=list.filter(k=>!k.ready).sort((a,b)=>a.due-b.due);
    const event=k=>[(k.good?'恩 · ':'仇 · ')+k.name,()=>settle(k),k.why,k.ready?(k.good?'收礼或传善':'赔偿或应战'):Math.ceil(k.due/10)*10+' 年来访'];
    view('恩怨与回报',[
      due.length?due.length+' 桩恩怨等你回应':later.length?'尚有 '+later.length+' 桩旧事等待回音':'暂无未了的恩怨',
      '救援、施粥会结善缘，夺宝、覆宗会结仇。恩情满 30 年、仇怨满 50 年后，后人在逢十之年来访。',
      notes('近期已了结',w.karma.filter(k=>k.done).slice(0,5).map(k=>k.name+' · '+k.why))
    ],[
      section('已登门'),...due.map(event),section('尚未登门'),...later.map(event),
      section('结下新缘'),['前往四城',atlas,'进城施粥救孤，积累名望与善缘']
    ],()=>showMemory());
  }
  function settle(k){
    view(k.why+' · '+k.name,[k.year+' 年结下此缘。',k.ready?(k.good?'后人携礼来访。':'后人携剑登门，要讨一份公道。'):Math.ceil(k.due/10)*10+' 年会有回音。修习因果大道可提前推演。'],[
      !k.ready&&w.way===4&&['推演因果',spend(3,()=>{k.ready=true;},()=>settle(k)),'让对方提前登门',insight(3)],
      k.ready&&k.good&&['收下谢礼',act(()=>{k.done=true;bag.lingshi+=120;return '获得120灵石。';},karma),'获得 120 灵石'],
      k.ready&&k.good&&['将善意传下去',act(()=>{k.done=true;fame(8);bag.lingshi+=5;return '名望 +8，灵石 +5。';},karma),'名望 +8，灵石 +5'],
      k.ready&&!k.good&&['提出赔偿',k.offered===y||bag.lingshi<160?null:act(()=>{
        k.offered=y;
        if(k.why==='覆宗')return '覆宗之仇，来人只愿一战。';
        if((p.infamy||0)>w.fame+25||k.why==='威压朝廷'&&b.sin>0)return '对方不肯收下赔礼。先积攒名望、消减劫罚，或应战了结。';
        bag.lingshi-=160;k.done=true;p.infamy=Math.max(0,(p.infamy||0)-10);return '旧怨和解，恶名 −10。';},karma),'接受后恶名 −10，拒绝不扣款',k.offered===y?'今年已提出':cash(160)],
      k.ready&&!k.good&&['应战',fight('寻仇剑客',p.realmIndex,()=>{k.done=true;bag.lingshi+=5;return '一战了旧怨。';},false),'同境斗法，获胜得 5 灵石']
    ],karma);
  }
  function willing(n){
    if(n.getRelation(p.id)<0)return n.name+'与你不睦，婉拒了建议。';
    if(n.familyPath==='wander')return n.name+'想继续远游，暂不愿安定下来。';
    return '';
  }
  function family(){
    const related=JourneyLife.kin(g);persist();
    const f=w.family,b=w.ancestor,children=alive().filter(n=>n.childOfPlayer),adults=children.filter(n=>!n.isMinor&&!n.isChild);
    const ancestor=b&&['拜访旧族',()=>view(b.name,[b.ancestor+'的画像仍悬在正堂，族谱上写着'+b.heir+'的名字。'],[
      !b.met&&['与后人相认',act(()=>{b.met=true;fame(10);bag.lingshi+=8;return '后人赠你前世札记，得8灵石。';},family),'名望 +10，灵石 +8'],
      b.met&&!p.master&&!b.taught&&p.realmIndex<4&&['拜后人为师',act(()=>{b.taught=true;return invite({name:b.ancestor[0]+randName().slice(1),r:4,stage:1,gender:'男',age:138,sect:'散修',gold:300},'teacher');},family),'化神族老 · 尚未拜师']
    ],family),b.name];
    if(!f||f.extinct)return view('家族',['亲人相认、成亲或有子女后，自动记入家谱。','成年后可以经商、入仕、修炼或开宗。家族收益可换成灵石，家风随子女传承。'],[ancestor],showPlayerStatus);
    const kin=children.map(n=>n.name+' · '+U.roots[U.childRoot(f,n)]+' · '+(n.isMinor?'未成年':n.getRealmName())+(f.heir===n.id?' · 家主':''));
    view(f.name+' · '+coords(f),[
      '家主 · '+f.head+'　'+U.roots[f.root]+' · 闭关 +'+f.root*2+'%',
      '每十年族产 +'+(f.members-1)*3+'，另计子女经营所得。成年子女可继承产业与家风，指定家主额外保留主修功法和首件战力法宝。',
      notes('亲属',[...related.filter(n=>!n.childOfPlayer).map(n=>n.name+' · '+(n.role==='parent'?'父母':n.siblingOfPlayer?'手足':'配偶')),f.retained?'旧谱旁支 '+f.retained+' 人':'']),
      facts(['族人',f.members],['族产',f.fund],['灵石',fmtPrice(bag.lingshi)]),
      notes('族谱与家风',[...f.tree.slice(-6),...kin,...(p.lineageTraits||[]).map(k=>LINEAGE_TRAITS[k]?.name),f.match&&'旁支联姻 · '+f.match]),
      !adults.length&&'子女成年后，可在这里资助修行、引荐入宗或推举家主。'
    ],[
      section('族地往来'),
      ancestor,!at(f)&&['返回族地',go(f,f.name),'规划返乡路线'],
      section('经营家族'),
      ['支取族产',f.fund?act(()=>{bag.lingshi+=f.fund;f.fund=0;},family):null,f.fund?'将 '+f.fund+' 族产全部转为灵石':'目前没有可支取的族产'],
      ['祭祖传脉',(p.lineageTraits||[]).length<2&&f.fund>=100?()=>view('选择家风',['世代相传，最多两种。'],Object.entries(LINEAGE_TRAITS).filter(([k])=>!p.lineageTraits?.includes(k)).map(([k,v])=>[v.name,act(()=>{f.fund-=100;(p.lineageTraits||=[]).push(k);},family),v.desc]),family):null,'选择世代相传的家风',(p.lineageTraits||[]).length>=2?'已有两种家风':f.fund<100?'还缺 '+(100-f.fund)+' 族产':'100 族产'],
      section('培养后人'),...adults.map(n=>['教导 '+n.name,()=>view(n.name,[n.getRealmName()+' · '+n.sect],[
        ['推举家主',f.heir===n.id?null:act(()=>{if(willing(n))return willing(n);f.heir=n.id;f.head=n.name;f.tree.push(n.name+'接任家主');f.tree=f.tree.slice(-12);},family),'接受后接掌，继承时保留主修功法和首件战力法宝',f.heir===n.id?'现任家主':''],
        ...(!n.errand&&n.familyPath!=='founder'?[
          ['建议经商',n.familyPath==='trade'?null:act(()=>{if(willing(n))return willing(n);n.familyPath='trade';},family),'每十年族产 +30'],
          ['举荐入仕',n.familyPath==='court'||!local?null:act(()=>{
            if(willing(n))return willing(n);
            if(local.rep<10||local.gold<20)return local.name+'暂不接受举荐，需当地声望 10 且国库充足。';
            n.familyPath='court';n.serves=local.id;},family),local?local.name+'每十年声望 +3、族产 +12':'需在一国境内'],
          ['资助开宗',n.realmIndex>=3&&n.sect==='散修'&&f.fund>=300&&p.mountains.serial<24?act(()=>{
            if(willing(n))return willing(n);
            const pos=Pavilion.freeSites()[0];if(!pos)return '目前没有可建山门的灵地。';
            const s=Pavilion.addSchool(n.name+'门','正',pos,n.name);
            f.fund-=300;n.sect=s.name;n.familyPath='founder';n.foundedSchool=s.id;s.leader=n.name;f.tree.push(n.name+'开创'+s.name);
          },family):null,'元婴散修 · 300 族产，每十年送回 3 株灵药']
        ]:[]),
        ['资助修行',f.fund>=60&&n.exp<REALMS[n.realmIndex].expPerStage?act(()=>{f.fund-=60;n.exp=Math.min(REALMS[n.realmIndex].expPerStage,n.exp+Math.ceil(REALMS[n.realmIndex].expPerStage*.2));},family):null,'增加本阶段两成修为',n.exp>=REALMS[n.realmIndex].expPerStage?'修为已满':f.fund<60?'还缺 '+(60-f.fund)+' 族产':'60 族产'],
        n.sect==='散修'&&n.familyPath!=='founder'&&!n.errand&&!n.role&&!n.masterNpcId&&!p.disciples.includes(n.id)&&['引荐入宗',()=>view('引荐入宗',[
          notice('子女自行决定去留，宗门会考察境界与家声。')
        ],Pavilion.alive().filter(s=>s.minRealm<=n.realmIndex).map(s=>[s.name,act(()=>{
          if(willing(n))return willing(n);
          if(s.rivals.includes(p.sect)||n.realmIndex===s.minRealm&&w.fame<s.fame/3&&p.sect!==s.id)return s.name+'暂不接受引荐。';
          n.sect=s.name;n.familyPath='sect';return n.name+'通过考校，拜入'+s.name+'。';
        },family),REALMS[s.minRealm].name+' 起可入门']),family),'为散修子女递交拜帖']
      ],family),({trade:'经商',court:'入仕',founder:'掌门',sect:'入宗'}[n.familyPath]||'修行')+' · '+U.roots[U.childRoot(f,n)]+' · '+n.getRealmName()])
    ],showPlayerStatus);
  }
  function cave(){
    const h=w.home;
    if(!h)return view('开辟洞府',['灵气 '+map.getCell(map.playerX,map.playerY).qi+' 阶 · 在此开辟独立洞府。','自带一阶药园，每十年产 1 株灵药。可用于炼丹、养兽或换取灵石。',facts(['当前坐标',coords({x:map.playerX,y:map.playerY})],['随身灵石',fmtPrice(bag.lingshi)])],[
      ['开辟洞府',pay(120,()=>{w.home={x:map.playerX,y:map.playerY,crop:0,garden:1,array:0,guards:0,beast:0,law:[]};return '辟出一畦灵田。';},cave),'在此种药、布阵，日后可炼成随身洞天',cash(120)]
    ],showPlayerStatus);
    const inside=at(h)||h.portable;
    const collect=Math.floor(h.crop/10);
    const growth=h.garden*(w.way===2?2:1);
    view('洞天福地 · '+coords(h),[
      inside?(h.portable?'随身洞天 · 各地均可经营':'你在洞府内'):'你在府外，返回后才能经营和享受聚灵阵加成。',
      '药园每十年增加 '+growth*10+' 年药龄。每 10 年药龄可收 1 株，积满千年再收可得参王和 20 灵石。',
      facts(['药龄',h.crop+' 年'],['灵药',w.herbs+' 株'],['灵石',fmtPrice(bag.lingshi)],['灵力',g.currentSpirit()]),
      notes('阵法与守备',['聚灵阵 '+h.array+' 阶 · 府内闭关 +'+h.array*8+'%',h.ward?'护府阵已成，可防兽潮':'尚未布置护府大阵','护道人 '+h.guards+' 位，灵兽 '+h.beast+' 阶，兽卵 '+(w.eggs||0)+' 枚',h.law.length&&'小世界 · '+h.law.join('、')])
    ],inside?[
      section('药园 · '+h.garden+' 阶'),
      ['扩建药园',h.garden<5?pay(h.garden*90,()=>{h.garden++;},cave):null,'提升药龄增长速度',h.garden<5?cash(h.garden*90):'已满五阶'],
      ['收取灵药',collect?act(()=>{w.herbs+=collect;if(h.crop>=1000){bag.lingshi+=20;reward('千年参王',120);}h.crop%=10;},cave):null,collect?'收获 '+collect+' 株灵药':'尚未成熟',h.crop>=1000?'另得参王与灵石':'收取后扣除对应药龄'],
      section('布阵与守备'),['护府大阵',!h.ward?pay(100,()=>{h.ward=true;},cave):null,'防止兽潮损伤药园',h.ward?'已布阵':cash(100)],
      ['布置聚灵阵',h.array<4?pay(180,()=>{h.array++;JourneyLife.train(p,6);},cave):null,'每阶府内闭关 +8%',h.array>=4?'已满四阶':cash(180)],
      ['供养护道人',h.guards<4?pay(220,()=>{h.guards++;},cave):null,'每位战力 +2%',h.guards>=4?'已满四位':cash(220)],
      [h.beast===5?'神兽守府':'培育灵兽',h.beast<5&&(w.eggs||w.herbs>=6)?act(()=>{if(w.eggs)w.eggs--;else w.herbs-=6;h.beast++;JourneyLife.train(p,7);},cave):null,'每阶战力 +'+(w.way===7?6:2.5)+'%',h.beast>=5?'已满五阶':w.eggs?'消耗 1 枚兽卵':'需 1 枚兽卵或 6 株灵药'],
      section('洞天与法则'),!h.portable&&['炼成随身洞天',p.realmIndex>=5?spend(25,()=>{h.portable=true;},cave):null,'外出也能经营洞府、享受聚灵阵加成',p.realmIndex<5?'需合体期':insight(25)],
      h.portable&&['演化小世界',p.realmIndex>=7&&h.law.length<3?spend(30,()=>{h.law.push(['日月','山海','生灵'][h.law.length]);},cave):null,'每重提高 4% 闭关加成，第三重另加 5% 战力',h.law.length>=3?'已演化三重法则':p.realmIndex<7?'需渡劫期':insight(30)],
      section('灵药去处'),['修行',dao,'丹道炼药，御兽增力'],['交易灵药',trade,'在城中出售或购买']
    ]:[['回府',go(h,'洞府'),'规划行程，返回洞府']],showPlayerStatus);
  }
  function dao(){
    const desc=['剑域 · 战力 +20%，可斩开禁地','以灵药炼制破境丹与延寿丹','灵药成长翻倍，闭关 +12%','消耗灵力，瞬至四城','推演未结的恩怨','延寿、寻访故人转世','闭关 +10%，可立护城大阵','每阶灵兽战力加成升至6%'];
    const goals=['装备剑法获胜','炼丹次数','闭关年数','赶路格数','结下恩怨','救助百姓','布置聚灵阵','培育灵兽'];
    const pill=getPillForBreakthrough(p.realmIndex,p.stageIndex);
    const a=[];
    if(w.way===0)a.push(['一剑开山',w.sites.some(v=>v.known&&v.kind==='禁地'&&!v.claim&&map.getCell(v.x,v.y)?.type==='normal')?spend(4,()=>{w.sites.find(v=>v.known&&v.kind==='禁地'&&!v.claim&&map.getCell(v.x,v.y)?.type==='normal').claim=true;reward('剑域残锋',100);},dao):null,'直接取得剑域残锋，战力 +100','需已知未探禁地 · '+insight(4)+'']);
    if(w.way===1&&pill){
      // 材料费至少覆盖坊市回收价，避免低价买草反复炼丹套现。
      const fee=Math.floor(pill.price*.5);
      a.push(['炼制'+pill.name,w.herbs>=6&&bag.lingshi>=fee?act(()=>{
        if(w.herbs<6||bag.lingshi<fee)return;
        bag.lingshi-=fee;w.herbs-=6;w.dan=(w.dan||0)+1;JourneyLife.train(p,1);
        bag.pills[pill.id]=(bag.pills[pill.id]||0)+1;
      },dao):null,'6 株灵药 · 辅料 '+cash(fee)]);
    }
    if(w.way===1||w.way===5)a.push(['还阳延寿',w.herbs>=8&&p.lifeCurrent<p.lifeMax?spend(6,()=>{w.herbs-=8;if(w.way===1)w.dan=(w.dan||0)+1;p.lifeCurrent=Math.min(p.lifeMax,p.lifeCurrent+40);},dao):null,'恢复最多 40 年寿元',p.lifeCurrent>=p.lifeMax?'寿元已满':'8 株灵药 · '+insight(6)]);
    if(w.way===2)a.push(['停驻流年',w.still!==y?spend(5,()=>{w.still=y;p.lifeCurrent=Math.min(p.lifeMax,p.lifeCurrent+10);},dao):null,'恢复 10 年寿元，不超过寿元上限',w.still===y?'今年已施展':insight(5)]);
    if(w.way===3)towns.forEach((v,i)=>a.push(['遁至'+v.name,here!==i&&!p.route&&!JourneyLife.gate(p,b.land[i])?spend(4,()=>{map.playerX=v.x;map.playerY=v.y;map.save();g.updateMarketBtn();g.updateNpcBtn();g.setActivity('idle');return '已至'+v.name+'。';},()=>window.skyPanel('home')):null,'立即抵达城中',here===i?'已在此城':p.route?'请先完成行程':JourneyLife.gate(p,b.land[i])||insight(4)]));
    if(w.way===4)a.push(['追溯因果',karma,'在恩怨与回报中提前了结恩怨']);
    if(w.way===5){
      const dead=g.memoryStore.getDead().filter(n=>!isJourneyActor(n)&&!isWanning(n,p)&&!isMortalAhe(n,p)&&!n.role&&n.metPlayer&&!w.reborn?.includes(n.id));
      a.push(['寻找转世',dead.length?()=>view('寻访故人',['转世之身没有前世的身份与关系。'],dead.slice(-8).map(n=>[n.name,spend(15,()=>{(w.reborn||=[]).push(n.id);return invite({name:randName(),gender:n.gender,age:20,r:0,stage:0,gold:10,sect:'散修'});},dao),insight(15)]),dao):null,'寻访已故修士，转世后关系重置',dead.length?'每人 '+insight(15):'暂无可寻的故人']);
    }
    if(w.way===6)a.push(['布四方阵',spend(8,()=>{w.towns.forEach(c=>c.threat=U.clamp(c.threat-30));},dao),insight(8)+' · 四城妖患 −30']);
    if(w.way===7)a.push(['指引灵兽',cave,'到洞府培育灵兽']);
    if(w.way===0)a.push(['剑域试锋',w.duelYear!==y?fight('问剑山剑魁',p.realmIndex,()=>{w.duelYear=y;fame(5);bag.lingshi+=3;return '剑域压过群峰，名望 +5，灵石 +3。';},false):null,'同境斗法，胜后名望 +5、灵石 +3',w.duelYear===y?'今年已完成':'每年一次']);
    view('修行 · '+(U.ways[w.way]||'初入道途'),[
      w.way<0?'完成下方修习，自动掌握第一门专长。':desc[w.way],
      '同时发挥一种专长，已掌握的可以随时切换。化神后，经历足够即可领悟法则。',
      facts(['境界',REALMS[r].name],['灵力',g.currentSpirit()],['灵药',w.herbs]),
      era[0]+' · '+era[1]+' 当地灵气 ×'+ +(QI_MULT[map.getCell(map.playerX,map.playerY).qi]*JourneyLife.qi(g)).toFixed(2)
    ],[
      section('修习与施展'),
      ['炼制回血丹',w.herbs>=2?act(()=>{w.herbs-=2;bag.huixuedan=(bag.huixuedan||0)+1;w.dan=(w.dan||0)+1;JourneyLife.train(p,1);},dao):null,'消耗 2 株灵药，丹道修习一次'],
      ['洞府',cave,'种药、布阵与养兽'],...a,
      ...[0,4].flatMap(m=>[section(m?'天地法则 · 化神起':'日常修习'),...[0,1,6,7,2,3,4,5].slice(m,m+4).map(i=>{
        const ready=w.practice[i]>=JourneyLife.limits[i]&&r>=JourneyLife.min[i];
        return [U.ways[i],w.way!==i&&ready?act(()=>{w.way=i;},dao):null,desc[i],goals[i]+' '+w.practice[i]+'/'+JourneyLife.limits[i],w.way===i?'已修':ready?'切换':''];
      })])
    ],showPlayerStatus);
  }

  function auction(){
    const round=Math.floor(y/20);
    if(w.auction?.round!==round){
      w.auction={round,bid:80,lot:['青玉铃','九曜剑','照月镜','流霞鼎'][round%4],power:(p.realmIndex+1)*30,log:[]};persist();
    }
    const a=w.auction,choose=raise=>people().filter(n=>n.gold>=raise&&n.gold*.65>=raise).sort((x,z)=>z.gold-x.gold)[0];
    const close=n=>{
      a.winner=n?n.name:p.name;
      if(n){n.gold-=a.bid;n.treasure=(n.treasure||0)+a.power;}
      else{bag.lingshi-=a.bid;reward(a.lot,a.power);}
      return a.winner+'以 '+a.bid+' 灵石拍下'+a.lot+'。';
    };
    const bid=step=>bag.lingshi>=a.bid+step?act(()=>{
      a.bid+=step;const other=choose(a.bid+20);
      if(!other)return close();
      a.bid+=20;a.leader=other.id;a.log.unshift(other.name+'跟至 '+a.bid+' 灵石。');a.log.length=Math.min(4,a.log.length);
    },auction):null;
    view('云津拍卖会',[
      report(a.lot,'战力 +'+a.power,[a.winner?'落槌价':'当前出价',a.bid],['随身灵石',fmtPrice(bag.lingshi)]),
      a.winner?notice((a.winner==='流拍'?'本届流拍':'得主 · '+a.winner)+'　下届 '+(round+1)*20+' 年'):notice('无人跟价即成交，立即扣除全款。',true),
      notes('最近出价',a.log)
    ],a.winner?[]:[
      section('选择出价'),...[20,100].map(n=>[n===20?'加价二十':'加价一百',bid(n),'出价 '+(a.bid+n)+' 灵石',bag.lingshi<a.bid+n?'还缺 '+(a.bid+n-bag.lingshi)+' 灵石':'']),
      section('退出竞拍'),['收槌让拍',act(()=>{const n=people().find(n=>n.id===a.leader&&n.gold>=a.bid)||choose(a.bid);if(n)return close(n);a.winner='流拍';},auction),'让其他修士竞得，本届不再出价']
    ],trade);
  }
  function materials(){
    const pill=getPillForBreakthrough(r,p.stageIndex),stock=p.rareHerbs||[];
    const h=herbTerms(r,map.getCell(map.playerX,map.playerY).qi,g.owns('偷天瓶'));
    const actions=[];
    RARE_HERBS.forEach(({name,price},i)=>{
      if(!stock[i])return;
      actions.push(section(name+' × '+stock[i]));
      if(pill&&i===h.tier){
        const fee=Math.max(0,Math.ceil(pill.price*.6)-Math.round(price*1.5));
        actions.push(['炼制'+pill.name,bag.lingshi>=fee?act(()=>{
          if(!stock[i]||bag.lingshi<fee)return;
          stock[i]--;bag.lingshi-=fee;bag.pills[pill.id]=(bag.pills[pill.id]||0)+1;
          w.dan=(w.dan||0)+1;JourneyLife.train(p,1);
        },materials):null,'用 1 株作药引，得突破丹 × 1',amount(fee)+' 灵石'+(bag.lingshi<fee?' · 不足':'')]);
      }
      actions.push(['出售一株',act(()=>{
        if(!stock[i])return;
        stock[i]--;bag.lingshi+=price;g.trackStat('lingshiEarned',price);
      },materials),'灵石 +'+amount(price)]);
    });
    view('珍稀药材',[
      report(h.rare?h.rare.name:'金丹期起可采得',h.rare?'此地采得几率 '+h.chance+'%':'历练 · 采药',['随身灵石',amount(bag.lingshi)],['下次突破',pill?.name||'已圆满']),
      notice(!actions.length?'暂无珍稀药材。到灵气浓郁处采药更容易找到。':!pill?'已至渡劫圆满，可出售药材。':'同阶药材可请丹师炼成下一次突破所需的丹药。')
    ],actions,trade);
  }
  function trade(){
    view('天下商会',[
      report(w.profit?'可领 '+fmtPrice(w.profit)+' 灵石':'货物与灵石',spot<0?'野外':L[spot].name,['随身灵石',fmtPrice(bag.lingshi)],['矿石',w.goods],['灵药',w.herbs]),
      guide('交易地点与分红规则',['行商','先比价，再到城中货栈买卖。'],['产业','入城开办，每十年分红。'],['野外','在野外也能竞拍和领取分红。'])
    ],[
      section('交易与收益'),
      w.profit>0&&['支取分红',act(()=>{bag.lingshi+=w.profit;w.profit=0;},trade),'领取 '+w.profit+' 灵石'],
      (r>=2||p.rareHerbs?.some(Boolean))&&['珍稀药材',materials,'炼突破丹、出售 · '+(p.rareHerbs||[]).reduce((a,b)=>a+b,0)+' 株'],
      ['天下拍卖会',auction,'远程叫价 · 每二十年一届'],
      ['商路经营',routes,'跨国行商、委托商队'],spot>=0?['当地货栈',()=>town(spot),'在'+L[spot].name+'批量交易']:['前往城镇',()=>showMap(),'抵达后可买卖货物'],
      section('经营与委托'),
      ['产业管理',()=>properties(undefined,trade),'家业、商会与剧情产业'],

      r<=5&&p.sectRank!==7&&['四城镇妖悬赏',atlas,'挑选城镇，击杀妖兽领赏'],['黑市',()=>view('暗巷黑市',[report('暗巷交易',w.intel===y?'今年已购买情报':'可打听至宝',['灵石',fmtPrice(bag.lingshi)],['法宝',bag.items.length+' 件'],['恶名',p.infamy||0]),notice('销赃立即失去法宝及其战力，恶名 +5。',true)],[
        ['购买情报',w.intel!==y?pay(25,()=>{w.intel=y;g.initIntel();const r=Object.entries(p.legends||{}).find(([,v])=>v.owner&&v.owner!=='player'&&g.memoryStore.getById(v.owner)?.isAlive);if(r){const n=g.memoryStore.getById(r[1].owner);g.noteIntel(r[0],'黑市密报',n);return r[0]+'在'+n.name+'手中。';}bag.lingshi+=2;return '情报指向一卷残经，灵石 +2。';},trade):null,'打听持宝人，线索记入记忆录',w.intel===y?'今年已购买':cash(25)],
        section('出售法宝'),...bag.items.map((item,i)=>['销赃 · '+item.name,act(()=>{bag.items.splice(i,1);bag.lingshi+=Math.max(10,Math.floor(item.power/2));p.infamy=(p.infamy||0)+5;},trade),'获得 '+Math.max(10,Math.floor(item.power/2))+' 灵石','失去 '+item.power+' 法宝战力'])
      ],trade),'情报 · 销赃']
    ]);
  }
  if(!w.serial||!p.mountains.sagesReady||!w.retreats){
    U.populate(w,y);Sages.schools(p,y,true);Sages.realms(p,w,y,true);persist();
  }
  ({home,dao,cave,family,properties,materials,routes,tavern:lives,trade,atlas,karma,story,chronicle:()=>chronicle(false),kingdoms,local:()=>spot>=0?town(spot):atlas(),city:()=>here<0?atlas():city(here)})[page]();
};
