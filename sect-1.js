// 首次进入山门后载入。结算始终由 Pavilion 处理。
window.sectPanel=function({p,s,world,view,save,home,year,chief,senior,standing,available,income,wage,bonus,support,power,
  members,link,buildings,hall,roster,person,recruit,ranking,visitors,news,shrine,locate,councilHall,issues,policies,level,profile}){
  const rank=standing(s),cash=wage(p),gain=Math.round((bonus(p)-1)*100),total=p.sectContribution||0;
  const elder=senior(),head=chief();
  const signed=v=>v>=0?'+'+v:String(v);
  const duty=['宗门事务',p.lastSectDutyYear===year()?null:()=>showSectDuties(s),p.lastSectDutyYear===year()?'本年已办结':'赚贡献，助山门'];
  const notice=head&&s.issue?'急报 · '+issues[s.issue.kind][0]:elder&&s.offer?s.offer.name+'求见，可邀入山':head&&s.envoy?'邻宗求盟，待你答复':
    s.weapons?.length&&elder?'法宝已铸成，可到炼器阁领取':s.treasury<=0?'府库见底，门心不稳':s.luck<55?'山洪风险 · 每十年 6%':s.crowned?'天下第一 · 修炼额外 +10%':'';
  view('我的宗门',[Pavilion.currentPost(),Pavilion.promotionCard(),notice],[
    '我的修行',duty,['贡献兑换',exchange,'换丹药与护法'],
    ['俸禄与晋升',career,'年俸自动到账'],['山门驻地',()=>locate(s),'查看驻地与同门'],
    '宗门经营 · 天下第 '+rank,['宗门概况',overview,'实力 '+power(s)+(s.sage?' · 老祖坐镇':'')],['山门营造',buildings,'府库 '+s.treasury+' 灵石'],
    ['门人谱',roster,members(s).length+' 人入册'+(elder?' · 任职':'')],
    elder&&['收徒大典',recruit,'每二十年择一亲传'],
    head&&[s.issue?'议事堂 · 待决':'议事堂',councilHall,policies[s.policy]],
    elder&&s.offer&&['接见来客',admit,s.offer.name+' · '+REALMS[s.offer.realm].name],
    head&&s.envoy&&world.schools[s.envoy]&&!world.schools[s.envoy].fallen&&!s.allies.includes(s.envoy)&&!s.rivals.includes(s.envoy)&&['回复盟书',treaty,world.schools[s.envoy]?.name],
    elder&&s.weapons?.length>0&&['领取新铸法宝',()=>hall('炼器阁'),s.weapons[0].name],
    ['天下宗门',ranking,s.allies.length+' 盟 · '+s.rivals.length+' 敌'],
    '传承与见闻',['故人来往',visitors,'主线故人与客卿'],['祖师祠堂',()=>shrine(s),'传承与身后事'],
    ['山门纪年',news,'收支、任职与大事'],world.echo&&['拜访旧宗',()=>shrine(world.schools[world.echo]),'前世传承']
  ],null);
  function career(){
    view('俸禄与晋升',[Pavilion.currentPost(),Pavilion.promotionCard(),'累计实领 '+(p.sectPayTotal||0)+' 灵石 · 累计贡献 '+total,'年俸来自门下商号，按职位、实力和净收分配，自动存入背包。',
      ['查看晋升规则','累计贡献用于晋升，兑换和处罚只扣可用额度。离宗清空两项贡献及未用资格。',
        '元婴起可到山门接受与境界相符的礼聘。正式受聘后才获得管理权限。']],
      [['前往山门',()=>locate(s),'查看同门或离宗'],duty,['贡献兑换',exchange],['宗门概况',overview]],home);
  }
  function overview(){
    const info=[
      ['府库',s.treasury,'十年 '+signed(income(s)),'经营产业、门人经商和结盟都能增收。灵石可建殿、铸宝、炼丹。府库耗尽每十年忠诚 −7。',['山门营造',buildings]],
      ['实力',power(s),'宗门战 +'+support(p)+'%','老祖、门人、底蕴、灵脉、威望、忠诚和护山阵决定排名。每十年评榜，第一名获额外 10% 修炼加成，还会吸引化神修士。',['天下宗门',ranking]],
      ['灵脉',s.vein+' 阶','每阶修炼 +2%','每升一阶，十年收入 +12、实力 +8，上限九阶。真传镇守三次升阶，宗主可向敌宗争夺。已镇守 '+(s.veinWork||0)+' / 3。',head?['天下宗门',ranking]:duty],
      ['底蕴',s.lore,'天阶功法需 70','献录功法 +4，兴建或扩建 +2。每 20 点提升修炼 1%。长老在二级藏经阁可用 3 轴残卷自创功法，需底蕴 30。',['藏经阁',()=>hall('藏经阁')]],
      ['威望',s.fame,'66 起提升招徒资质','建设、胜战、考核和出使可提升。85 起有强者投效，也可能收到盟书。',elder?['收徒大典',recruit]:['门人谱',roster]],
      ['忠诚',s.loyalty,s.loyalty>=80?'当值门人效率提升':'80 起提升办事效率','调度弟子或增发俸禄可提高。低于 40，门人容易离心。达到 90，忠心门人每三十年可献残卷或巡防。',head?['议事堂',councilHall]:['门人谱',roster]],
      ['气运',s.luck,s.luck<55?'有山洪风险':'70 起发现古矿','祠堂每级每十年额外 +1。气运低于 55 可能山洪，护山阵能减少损失。70 起每三十年得灵矿与残卷，90 起可引来天灵根修士。',['营造祠堂',()=>hall('祖师祠堂')]],
      ['贡献',available(p),'累计 '+total,'完成宗门事务、参与大比或打赢宗门战。累计用于晋升，可用额度兑换资源。',['贡献兑换',exchange]]
    ];
    view('宗门概况',[s.sage&&('坐镇老祖 · '+s.sage.name+'　'+getRealmFullName(s.sage.r,s.sage.stage)+' · 实力 +'+Sages.bonus(s)),s.name+' · '+s.population+' 名门人 · '+members(s).length+' 人入册',s.history[0]],
      info.map(([key,v,hint,desc,go])=>[key+' · '+v,()=>view(key+' · '+v,[hint,desc],[go],overview),hint]));
  }
  function exchange(message){
    const aid=p.sectAid||{},bag=p.inventory,rows=[];
    function add(label,cost,hint,grant,lock){
      const shortage=cost-available(p);
      rows.push([label,lock||shortage>0?null:()=>view('确认兑换',[label+' · '+hint,'可用贡献 '+available(p)+' → '+(available(p)-cost)+'，累计贡献不变。'],
        [['确认兑换',()=>{
          if(available(p)<cost||p.sect!==s.id)return home();
          p.sectSpent=(p.sectSpent||0)+cost;grant();
          save('兑换'+label+'，可用贡献 −'+cost+'。');exchange('已兑换 · '+label);
        },'消耗 '+cost+' 贡献']],()=>exchange()),lock||cost+' 贡献 · '+hint+(shortage>0?' · 差 '+shortage:'')]);
    }
    function pass(key,label,cost,hint){
      add(label,cost,hint,()=>{(p.sectAid||={})[key]=true;},aid[key]?'已备好 · '+hint:'');
    }
    rows.push('修行资格');
    pass('retreat','灵脉深处闭关',85,'下次闭关所得 +50%');
    pass('ward','请长老护法',140,'下次大境界突破 +15 个百分点或雷劫伤害 −15%');
    pass('rift','秘境优先令',120,'下次普通探索直入秘境');
    rows.push('修炼物资');
    const pill=getPillForBreakthrough(p.realmIndex,p.stageIndex);
    if(pill)add(pill.name,50+35*pill.forRealm,'下一阶段突破丹',()=>bag.pills[pill.id]=(bag.pills[pill.id]||0)+1);
    const tier=Math.max(0,Math.floor(p.realmIndex/2)-1);
    add(RARE_HERBS[tier].name,70+60*tier,'炼丹或出售',()=>{(p.rareHerbs||=[0,0,0])[tier]++;});
    const treasure=TREASURES[Math.min(p.realmIndex+1,TREASURES.length-1)];
    add(treasure.name,180+40*p.realmIndex,'法宝 · 战力 +'+treasure.power,()=>bag.items.push({...treasure}));
    const skills=SKILLS.filter(a=>a.minRealm<=p.realmIndex&&!p.skills.includes(a.id)&&(a.grade!=='天'||s.lore>=70)).sort((a,b)=>b.power-a.power).slice(0,4);
    if(skills.length)rows.push(s.lore<70?'功法传授 · 底蕴 70 开放天阶':'功法传授');
    for(const a of skills)add(a.name,(a.grade==='天'?500:120)+50*a.minRealm,a.grade+'阶 · '+a.type+' '+a.power,()=>p.skills.push(a.id));
    view('贡献兑换',[message||'兑换只扣可用贡献，晋升进度保留。'],rows,home,[['可用',available(p)],['累计',total],['修炼','+'+gain+'%'],['年俸',cash]]);
  }
  function admit(){
    const o=s.offer;
    if(!o||!senior())return home();
    view('接见 · '+o.name,[REALMS[o.realm].name+'初期 · '+UnderHeaven.roots[o.root],'入册后可在门人谱任职，不占亲传名额。'],[
      ['邀入山门',()=>{
        if(!senior()||s.offer!==o)return home();
        const life=REALMS[o.realm].lifeMax,n=game.generator.createRandomNPC(o.realm,{name:o.name,sect:s.name,realmIndex:o.realm,stageIndex:0,lifeCurrent:life-60,lifeMax:life,age:60,isPermanent:true});
        game.memoryStore.add(n);game.placeNpcOnMap(n);game.mapSystem.save();
        s.roster[n.id]={...profile(s),root:o.root,faith:65};s.population++;delete s.offer;save(n.name+'入山修行。');person(n);
      }],['婉拒',()=>{delete s.offer;save(o.name+'辞别山门。');home();}]
    ]);
  }
  function treaty(){
    const t=world.schools[s.envoy];
    if(!t||!chief())return home();
    view(t.name+' · 求盟',['缔盟后每十年府库 +15，宗门战加成 +3 个百分点。'],[
      ['接受盟约',()=>{if(!chief()||t.fallen||s.rivals.includes(t.id))return home();link(s,t,'allies');delete s.envoy;save('与'+t.name+'结盟。');home();}],
      ['婉拒',()=>{delete s.envoy;save('谢绝'+t.name+'的盟约。');home();}]
    ]);
  }
};
