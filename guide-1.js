// 按需载入。所有入口沿用游戏的地点、费用与境界判断。
window.openGuide=function(g,tab='home'){
  const p=g.player,t=p.guide,view=Pavilion.view;
  const go=id=>()=>window.openGuide(g,id),home=go('home'),sky=id=>()=>UnderHeaven.open(id);
  const change=fn=>()=>{
    const state=p.guide||={...Trail.fresh(),on:false,quiet:false};
    fn(state);g.save();Trail.render(g);window.openGuide(g,tab);
  };
  const settings=[
    t?.on&&['隐藏指引',change(a=>a.on=false),'游历记录旁随时可看'],
    [t?.skip?'恢复教学':'跳过教学',change(a=>{a.skip=!a.skip;a.on=true;}),t?.skip?'从未完成处继续':'仅提示下一步'],
    [t?.quiet?'清静模式 · 已开':'清静模式 · 已关',change(a=>a.quiet=!a.quiet),t?.quiet?'减少闭关、修整和赶路奇遇，元婴前折叠部分玩法。点此恢复。':'点此减少随机打扰，保留主线和战斗。']
  ];
  if(tab==='settings')return view('游戏设置',[],[
    '界面提示',!t?.on&&['开启指引',change(a=>a.on=true),'显示下一步建议与操作提示'],
    ...settings.slice(0,2),'游历偏好',settings[2]
  ],null);
  const market=()=>g.currentTown()?showMarket('pill'):showMap([MARKET_POSITIONS[0]]);
  const book=[
    ['闭关积累修为，突破大境界可延寿。','小境界修满即可突破。升入下一大境界前须完成本境主线，可拒绝委托。散修也能飞升。',['闭关',()=>g.planRetreat()],['突破准备',()=>g.prepareRealm()]],
    ['斗法前先看气血、灵力和双方战力。','同境强敌可先练到后期。修整恢复气血，地图调息补灵力。斗法可自动，雷劫要自己应对。',['练习斗法',()=>g.openPractice()],['查看背包',()=>showInventory()]],
    ['路费不足时，探索采药换灵石。','到城镇进坊市买丹药、功法。产业需要本金，换来逐年收入，飞升无需置产。',[g.currentTown()?'打开坊市':'地图找坊市',market],['产业与年收',sky('properties')]],
    ['在附近认识修士，记忆录里回看往事。','交谈、赠礼能增进交情。师徒和姻缘随你选择，主线人物还受剧情影响。',['查看附近',()=>showNpcHere()],['记忆录',()=>showMemory()]],
    ['入宗可领俸禄，做事务可攒贡献换丹药。','想专心修炼就保持散修。想经营宗门，可在宗门里看晋升条件与山门驻地。',['宗门与职位',()=>Pavilion.home()]],
    ['地图看路程与灵力，王朝看疆界与战事。','跨境前先看通行条件。若不想经营，按当前任务赶路即可。',['打开地图',()=>showMap()],['各国往来',sky('kingdoms')]],
    ['家族可以培养后人，留下传承。','想体验下一代再考虑安家。独行也能走完这一世，往事可在天下纪年回看。',['家族',sky('family')],['天下纪年',sky('chronicle')]]
  ];
  const levels=['学会闭关、探索和突破，留意余寿。','主线有去处时先看地图，远行前调息。','战力不够先练到后期，坊市可补功法。','突破前查看雷劫，先补足气血和灵力。','遇强敌可先返回历练，别带伤硬拼。','渡劫时先削雷再用护盾，给后几道留灵力。','留意主线约定，出发前补足气血。','修至大圆满再赴约。九劫要为最后两道留足灵力。'];
  if(Number.isInteger(tab)){
    const [title,detail,...actions]=book[tab];
    return view(Trail.topics[tab],[title,detail],actions,home);
  }
  const progress=Trail.progress(p),count=progress.filter(Boolean).length;
  if(tab==='steps')return view('入门六步',[
    '顺序自由，已做过的事会自动记下。看坊市不用买东西。'
  ],[...Trail.stages.map((name,i)=>[(progress[i]?'✓ ':'')+name,[()=>showPlayerStatus(),()=>g.planRetreat(),()=>g.chooseExploration(),()=>showMap([MARKET_POSITIONS[0]]),market,()=>g.prepareRealm()][i],['看寿元与气血','修炼一次','在野外采药','查看路线',g.currentTown()?'看看丹药':'先到城镇','修为满再突破'][i]]),
  '随缘体验 · 均可跳过',[t?.done.talk?'✓ 结识修士':'结识修士',()=>showNpcHere(),'找附近的人交谈'],['了解宗门',go(4),'散修也能飞升']],home);
  if(tab==='levels')return view('八境修行',['按当前境界给出建议，随时可以回头探索。'],REALMS.map((r,i)=>[(p.realmIndex===i?'当前 · ':'')+r.name,go(i===0?0:i<3?5:1),levels[i]]),home);
  if(tab==='paths')return view('随心游历',['独自修行也能飞升。随时换个玩法，无需选定身份。'],[
    ['逍遥散修',()=>showCurrentTasks(),'看主线，独自修行'],['宗门修士',()=>Pavilion.home(),'入门、晋升、护山'],['山中隐士',sky('cave'),'开府种药'],['为人师表',go(3),'结交修士、收徒'],['行商',sky('routes'),'往来各地赚差价'],['王朝',sky('kingdoms'),'看战局与任职'],['家族',sky('family'),'安家与传承'],['悟道',sky('dao'),'选择修行加成']
  ],home);
  const tip=Trail.next(g),card=document.createElement('div');card.className='trail-card';
  const add=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;card.append(n);return n;};
  add('small',getRealmFullName(p.realmIndex,p.stageIndex)+' · 建议下一步');
  add('b',tip.name);add('div',tip.detail);
  add('button',tip.label).onclick=()=>{if(p===g.player&&card.isConnected){closePlayerStatus();tip.run();}};
  view('修仙指南',[card],[
    !t?.on&&['开启指引',change(a=>a.on=true),'在主界面显示下一步，点亮对应按钮'],
    ['重看新手教程',Trail.tour,'逐步认识主界面按钮'],
    ['入门六步',go('steps'),'完成 '+count+' / 6'],['八境修行',go('levels'),levels[p.realmIndex]],
    ['随心游历',go('paths'),'宗门、经商、家族等都可跳过'],
    '按需查阅',...Trail.topics.map((name,i)=>[name,go(i),['闭关与突破','斗法与雷劫','采药与买卖','交友与师徒','俸禄与贡献','地图与国界','家族与后人'][i]]),
    '指引设置',
    ...settings
  ],null);
};
