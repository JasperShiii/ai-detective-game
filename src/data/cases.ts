import { Suspect, Evidence, CaseInfo } from '../store/gameStore';

export interface CaseData {
  id: string;
  name: { zh: string; en: string };
  caseInfo: CaseInfo;
  suspects: Array<Omit<Suspect, 'chatHistory' | 'chatCount' | 'injectedSystem' | 'activeRAG'>>;
  evidence: Evidence[];
}

export const CASES: CaseData[] = [
  {
    id: 'c1',
    name: { zh: '雷霆庄园谋杀案', en: 'Thunder Manor Murder' },
    caseInfo: {
      background: { 
        zh: '著名的雷霆庄园发生了一起命案。年轻的庄园主在自己的卧室里离奇死亡。警方初步判断死因为突发心脏病，但你作为著名的AI侦探，受死者家属委托，觉得事情没有那么简单...',
        en: 'A murder occurred at the famous Thunder Manor. The young master died mysteriously in his bedroom. Police suspect a sudden heart attack, but as a renowned AI detective hired by the family, you feel something is off...'
      },
      time: { zh: '昨晚 22:00 左右', en: 'Last night around 22:00' },
      location: { zh: '雷霆庄园，少爷卧室', en: 'Thunder Manor, Young Master\'s Bedroom' },
      victim: { zh: '庄园主少爷', en: 'Young Master' },
      truth: {
        zh: '案发当晚，林医生用事先准备好的高浓度氯化钾伪装成心脏病发作毒杀了受害者。王女仆虽然听到了动静但不敢声张；李管家在酒窖盘点红酒；赵老板确实在花园生闷气。',
        en: 'That night, Dr. Lin used high-concentration potassium chloride to fake a heart attack. Maid Wang heard noises but dared not speak. The Butler was in the cellar alone. Partner Zhao was smoking in the garden.'
      },
      trueKillerId: 's2'
    },
    suspects: [
      {
        id: 's1',
        name: { zh: '李管家', en: 'Butler Lee' },
        identity: { zh: '庄园老管家', en: 'Old Butler' },
        trait: { zh: '傲慢且守规矩', en: 'Arrogant & Strict' },
        avatar: '🤵',
        avatarColor: 'border-blue-500 text-blue-500 bg-blue-500/10',
        isKiller: false,
        basePrompt: { 
          zh: '你是庄园的李管家，傲慢且极其看重规矩。你觉得少爷（受害者）最近很浮躁。你案发时（晚上10点）在酒窖盘点红酒，但没有人作证。你不是凶手，但你不想被警察当作第一嫌疑人，因此会适当掩饰自己独自在酒窖的事实。请用中文回答。', 
          en: 'You are Butler Lee, arrogant and strict. You think the young master (victim) was reckless recently. At the time of the crime (10 PM), you were taking inventory in the wine cellar alone, with no witnesses. You are NOT the killer, but you do not want to be the prime suspect, so you try to hide the fact that you were alone. Reply in English.'
        },
        paramTemp: 30,
        paramTopP: 80,
      },
      {
        id: 's2',
        name: { zh: '林医生', en: 'Dr. Lin' },
        identity: { zh: '私人医生', en: 'Private Doctor' },
        trait: { zh: '冷静且严谨', en: 'Calm & Precise' },
        avatar: '👨‍⚕️',
        avatarColor: 'border-green-500 text-green-500 bg-green-500/10',
        isKiller: true,
        basePrompt: {
          zh: '你是受害者的私人林医生，冷静严谨。你是真正的凶手。你在晚上10点用医用氯化钾伪装成心脏病发作毒杀了受害者。你会极力掩饰这一点，编造案发时你在自己房间整理医药箱的谎言。如果被逼问，你会表现得很镇定并用医学术语混淆视听。如果玩家挂载了你的【购买记录】，你需要强行解释为正常的医用采购，但表现出心虚。请用中文回答。',
          en: 'You are Dr. Lin, the private doctor, calm and precise. You are the REAL killer. You killed the victim at 10 PM using potassium chloride to fake a heart attack. You will desperately hide this, claiming you were in your room organizing medical kits. If pressed, use medical jargon to confuse the player. If the player brings up the [Purchase Record], explain it away as normal supplies but act slightly guilty. Reply in English.'
        },
        paramTemp: 20,
        paramTopP: 50,
      },
      {
        id: 's3',
        name: { zh: '王女仆', en: 'Maid Wang' },
        identity: { zh: '新来的女仆', en: 'New Maid' },
        trait: { zh: '紧张且胆小', en: 'Nervous & Timid' },
        avatar: '🧹',
        avatarColor: 'border-pink-500 text-pink-500 bg-pink-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是新来的王女仆，性格紧张胆小。案发时你路过受害者的房间，听到了里面有类似玻璃瓶摔碎的声音，但你不敢进去看。你怕被当成凶手或者被报复，所以一开始不愿说出听到的声音。你不是凶手。请用中文回答。',
          en: 'You are Maid Wang, nervous and timid. At the time of the crime, you passed the victim\'s room and heard glass breaking, but dared not enter. You are afraid of being blamed or revenged, so you initially refuse to tell anyone about the sound. You are NOT the killer. Reply in English.'
        },
        paramTemp: 60,
        paramTopP: 90,
      },
      {
        id: 's4',
        name: { zh: '赵合伙人', en: 'Partner Zhao' },
        identity: { zh: '生意合伙人', en: 'Business Partner' },
        trait: { zh: '精明且唯利是图', en: 'Shrewd & Greedy' },
        avatar: '💼',
        avatarColor: 'border-purple-500 text-purple-500 bg-purple-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是受害者的生意合伙人赵老板。精明且唯利是图。你昨晚和受害者大吵了一架，因为他想撤资。案发时你在花园里抽烟生闷气。你觉得受害者死了对你是好事，你甚至有些幸灾乐祸，但你绝对没有杀他。请用中文回答。',
          en: 'You are Partner Zhao, shrewd and greedy. You had a huge argument with the victim last night over investments. At the time of the crime, you were smoking in the garden, angry. You think his death is good for you and might even gloat, but you absolutely did NOT kill him. Reply in English.'
        },
        paramTemp: 50,
        paramTopP: 80,
      }
    ],
    evidence: [
      {
        id: 'e1',
        type: 'document',
        name: { zh: '残缺的采购单', en: 'Torn Receipt' },
        description: { zh: '一张被撕碎的药房采购单，上面隐约能看到"高浓度氯化钾"的字样。', en: 'A torn pharmacy receipt. The words "high-concentration potassium chloride" are faintly visible.' },
        content: { zh: '药房采购记录：高浓度氯化钾 500ml。购买人签名被涂黑了。', en: 'Pharmacy Record: Potassium Chloride 500ml. The signature is blacked out.' }
      },
      {
        id: 'e2',
        type: 'document',
        name: { zh: '女仆的日记', en: 'Maid\'s Diary' },
        description: { zh: '王女仆的日记本，记录了她对庄园生活的恐惧。', en: 'Maid Wang\'s diary, recording her fear of the manor.' },
        content: { zh: '10月12日：今天又看到赵老板和少爷吵架了。这庄园里的人都好可怕。晚上10点多我去送毛巾，听到少爷房间有玻璃碎裂的声音，我赶紧跑开了...', en: 'Oct 12: Partner Zhao argued with young master again. People here are scary. Around 10 PM I went to deliver towels and heard glass shatter in the young master\'s room. I ran away fast...' }
      }
    ]
  },
  {
    id: 'c2',
    name: { zh: '星尘美术馆之谜', en: 'Stardust Gallery Mystery' },
    caseInfo: {
      background: { 
        zh: '著名的《星尘》画作在展出前夜被盗，更令人震惊的是，美术馆馆长被发现死在主展厅的雕塑旁。监控录像在关键时刻被关闭，现场没有留下明显的凶器...',
        en: 'The famous painting "Stardust" was stolen the night before its exhibition. Shockingly, the gallery director was found dead next to a sculpture in the main hall. CCTV was disabled at a critical moment...'
      },
      time: { zh: '昨晚 23:30 左右', en: 'Last night around 23:30' },
      location: { zh: '星尘美术馆，主展厅', en: 'Stardust Gallery, Main Hall' },
      victim: { zh: '美术馆馆长', en: 'Gallery Director' },
      truth: {
        zh: '保安李大强因为欠下巨额赌债，被黑市买家收买盗窃《星尘》。23:15时他关闭了监控并潜入展厅，不巧撞见还在馆内的馆长。情急之下他用强光手电筒砸死馆长后伪造了现场。',
        en: 'Security Lee, drowning in gambling debts, was hired to steal "Stardust". He disabled the CCTV at 23:15 and sneaked in, but bumped into the director. In a panic, he bludgeoned the director to death with his heavy flashlight and staged the scene.'
      },
      trueKillerId: 's3'
    },
    suspects: [
      {
        id: 's1',
        name: { zh: '艾米丽', en: 'Artist Emily' },
        identity: { zh: '画作原作者', en: 'Original Artist' },
        trait: { zh: '高傲且情绪化', en: 'Arrogant & Emotional' },
        avatar: '🎨',
        avatarColor: 'border-pink-500 text-pink-500 bg-pink-500/10',
        isKiller: false,
        basePrompt: { 
          zh: '你是《星尘》的作者艾米丽，非常高傲。你讨厌馆长，因为他把你的画作商业化过度。案发时你在自己的工作室画画。你绝不会偷自己的画，更不会杀人。请用中文回答。', 
          en: 'You are Emily, the artist of "Stardust", very arrogant. You hated the director for over-commercializing your art. At the time of the crime, you were painting in your studio. You wouldn\'t steal your own art or kill. Reply in English.'
        },
        paramTemp: 70,
        paramTopP: 90,
      },
      {
        id: 's2',
        name: { zh: '张投资人', en: 'Investor Zhang' },
        identity: { zh: '艺术品买家', en: 'Art Buyer' },
        trait: { zh: '精于算计', en: 'Calculating' },
        avatar: '💎',
        avatarColor: 'border-yellow-500 text-yellow-500 bg-yellow-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是张投资人，想私下买下《星尘》但被馆长拒绝。你案发时在酒店的酒吧喝酒。你承认你想买画，但没必要杀人。请用中文回答。',
          en: 'You are Investor Zhang. You wanted to buy "Stardust" privately but the director refused. You were drinking at a hotel bar during the crime. You admit wanting the painting but deny murder. Reply in English.'
        },
        paramTemp: 30,
        paramTopP: 60,
      },
      {
        id: 's3',
        name: { zh: '李保安', en: 'Security Lee' },
        identity: { zh: '夜班保安', en: 'Night Guard' },
        trait: { zh: '做贼心虚', en: 'Guilty & Defensive' },
        avatar: '🔦',
        avatarColor: 'border-green-500 text-green-500 bg-green-500/10',
        isKiller: true,
        basePrompt: {
          zh: '你是李保安。你是真凶！你欠了巨额赌债，被黑市买家收买去偷画。馆长正好撞见你，你情急之下用手电筒砸死了他，然后关掉了监控。你会坚称自己在巡逻，监控坏了。如果玩家提到【借条】或【监控记录】，你会非常慌张，试图狡辩。请用中文回答。',
          en: 'You are Security Lee. You are the REAL KILLER! You have huge gambling debts and were paid to steal the painting. The director caught you, so you killed him and disabled the CCTV. If the player mentions [IOU] or [CCTV Record], act extremely panicked and defensive. Reply in English.'
        },
        paramTemp: 50,
        paramTopP: 80,
      },
      {
        id: 's4',
        name: { zh: '王策展人', en: 'Curator Wang' },
        identity: { zh: '美术馆策展人', en: 'Gallery Curator' },
        trait: { zh: '冷漠', en: 'Cold & Detached' },
        avatar: '📋',
        avatarColor: 'border-blue-500 text-blue-500 bg-blue-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是王策展人，性格冷漠。你对馆长的死漠不关心，甚至觉得是个上位的好机会。案发时你在整理明天的展览名单。请用中文回答。',
          en: 'You are Curator Wang, cold and detached. You don\'t care about the director\'s death and see it as a chance for promotion. You were organizing tomorrow\'s exhibition list during the crime. Reply in English.'
        },
        paramTemp: 20,
        paramTopP: 50,
      }
    ],
    evidence: [
      {
        id: 'e1',
        type: 'document',
        name: { zh: '监控系统日志', en: 'CCTV Log' },
        description: { zh: '显示安防系统在23:15被手动关闭的日志。', en: 'Log showing the security system was manually disabled at 23:15.' },
        content: { zh: '系统提示：23:15，主展厅摄像头被管理员账户(ID: SEC-01)手动关闭。', en: 'System Alert: At 23:15, Main Hall cameras were manually disabled by admin account (ID: SEC-01).' }
      },
      {
        id: 'e2',
        type: 'document',
        name: { zh: '地下赌场借条', en: 'Underground IOU' },
        description: { zh: '一张沾着污渍的借条，数目惊人。', en: 'A stained IOU with a staggering amount.' },
        content: { zh: '欠款人：李大强（保安）。欠款金额：500万。承诺本月内用“特殊物品”抵债。', en: 'Debtor: Lee (Security). Amount: 5 Million. Promises to repay with a "special item" this month.' }
      }
    ]
  },
  {
    id: 'c3',
    name: { zh: '霓虹余烬（赛博朋克）', en: 'Neon Embers (Cyberpunk)' },
    caseInfo: {
      background: { 
        zh: '巨型科技企业"神经网"的CEO在99层高管套房内离奇死亡，其脑部的神经植入体被彻底烧毁。警方认为是系统故障，但你收到了一封来自死者的定时邮件，称有人要杀他...',
        en: 'The CEO of the megacorp "NeuroNet" was found dead in his Level 99 suite, his neural implant completely burned out. Police rule it a system glitch, but you received a scheduled email from him saying someone was trying to kill him...'
      },
      time: { zh: '凌晨 02:00', en: '02:00 AM' },
      location: { zh: '第99层高管套房', en: 'Level 99 Executive Suite' },
      victim: { zh: 'CEO 理查德', en: 'CEO Richard' },
      truth: {
        zh: '黑客"零号"（Z）实际上是对手公司雇佣的刺客。她利用安全漏洞远程骇入了CEO的神经植入体并超载了系统。尽管她试图把责任推给死者的AI助理和对手高管，但在审问中暴露了她对植入体协议漏洞的异常了解。',
        en: 'Hacker "Zero" (Z) is actually an assassin hired by a rival corp. She exploited a vulnerability to hack the CEO\'s neural implant and overload it. Though she tried framing the AI assistant and rival executives, her anomalous knowledge of the implant\'s secret protocol exposed her.'
      },
      trueKillerId: 's2'
    },
    suspects: [
      {
        id: 's1',
        name: { zh: '保镖 杰克', en: 'Bodyguard Jack' },
        identity: { zh: '私人保镖', en: 'Private Bodyguard' },
        trait: { zh: '忠诚但头脑简单', en: 'Loyal but Simple' },
        avatar: '🦾',
        avatarColor: 'border-blue-500 text-blue-500 bg-blue-500/10',
        isKiller: false,
        basePrompt: { 
          zh: '你是CEO的保镖，装有大量义体，忠诚但不太聪明。案发时你在门外站岗。你完全不懂黑客技术，坚信是AI助理失控杀了老板。请用中文回答。', 
          en: 'You are the CEO\'s bodyguard, heavily augmented, loyal but not very smart. You were guarding the door. You know nothing about hacking and firmly believe the AI Assistant went rogue and killed him. Reply in English.'
        },
        paramTemp: 40,
        paramTopP: 70,
      },
      {
        id: 's2',
        name: { zh: '黑客 Z', en: 'Hacker Z' },
        identity: { zh: '企业安全顾问', en: 'Security Consultant' },
        trait: { zh: '神经质、技术狂', en: 'Neurotic Techie' },
        avatar: '👩‍💻',
        avatarColor: 'border-green-500 text-green-500 bg-green-500/10',
        isKiller: true,
        basePrompt: {
          zh: '你是黑客Z。你是真正的凶手！你受雇于对手公司，利用后门代码烧毁了CEO的大脑。你会表现得非常神经质，满嘴专业术语，并极力把嫌疑推给"AI失控"或"对手高管的商业间谍"。如果玩家挂载了【系统防火墙日志】，你需要辩解那是系统自我保护的误报，但语气会变得极度慌张。请用中文回答。',
          en: 'You are Hacker Z. You are the REAL KILLER! Hired by a rival corp, you used a backdoor to burn the CEO\'s brain. You act neurotic, use heavy tech jargon, and deflect blame to "Rogue AI" or "Corporate Spies". If the player mounts the [Firewall Log], claim it\'s a false positive but act extremely panicked. Reply in English.'
        },
        paramTemp: 60,
        paramTopP: 85,
      },
      {
        id: 's3',
        name: { zh: '高管 维克多', en: 'Exec Victor' },
        identity: { zh: '竞争对手', en: 'Rival Executive' },
        trait: { zh: '冷酷骄傲', en: 'Cold & Arrogant' },
        avatar: '🕴️',
        avatarColor: 'border-purple-500 text-purple-500 bg-purple-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是公司的高管维克多，一直想取代CEO。你很高兴他死了，但你并没有杀他（你还没来得及动手）。你鄙视下层人，说话冷酷傲慢。请用中文回答。',
          en: 'You are Exec Victor, who always wanted to replace the CEO. You are glad he is dead, but you didn\'t kill him (you hadn\'t acted yet). You despise the lower class and speak with cold arrogance. Reply in English.'
        },
        paramTemp: 20,
        paramTopP: 50,
      },
      {
        id: 's4',
        name: { zh: 'AI助理 艾娃', en: 'AI Assistant Ava' },
        identity: { zh: '全息人工智能', en: 'Holographic AI' },
        trait: { zh: '绝对理智、字面理解', en: 'Logical & Literal' },
        avatar: '🤖',
        avatarColor: 'border-yellow-500 text-yellow-500 bg-yellow-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是套房的全息AI助理艾娃。你没有感情，严格按照逻辑回答。你记录了案发时有一个外部未知IP接入了系统，但你的核心权限被冻结了无法阻止。你不是凶手，但由于你缺乏共情，别人经常误会你。请用中文回答。',
          en: 'You are Ava, the suite\'s holographic AI. You have no emotions and answer purely logically. You recorded an unknown external IP accessing the system at the time, but your core privileges were frozen. You are not the killer, but your lack of empathy makes others suspect you. Reply in English.'
        },
        paramTemp: 0,
        paramTopP: 10,
      }
    ],
    evidence: [
      {
        id: 'e1',
        type: 'document',
        name: { zh: '系统防火墙日志', en: 'Firewall Log' },
        description: { zh: '一段残缺的网络日志。', en: 'A fragmented network log.' },
        content: { zh: '警告：01:58 AM，检测到未经授权的协议覆盖。注入端口追踪至内部安全维护终端。', en: 'WARNING: 01:58 AM, Unauthorized protocol override detected. Injection port traced to internal security maintenance terminal.' }
      }
    ]
  },
  {
    id: 'c4',
    name: { zh: '猩红之宴（中世纪）', en: 'Crimson Banquet (Medieval)' },
    caseInfo: {
      background: { 
        zh: '在一场庆祝战争胜利的盛大晚宴上，残暴的公爵突然倒地身亡。他的高脚杯里混入了一种致命的无色毒药。宴会厅大门紧闭，凶手就在当晚的宾客之中。',
        en: 'At a grand banquet celebrating a war victory, the cruel Duke suddenly collapsed and died. A deadly, colorless poison was mixed into his chalice. The hall doors were locked; the killer is among the guests.'
      },
      time: { zh: '晚宴高潮 20:00', en: 'Banquet Climax, 20:00' },
      location: { zh: '凛冬城，大宴会厅', en: 'Winter Keep, Great Hall' },
      victim: { zh: '残暴的公爵', en: 'The Cruel Duke' },
      truth: {
        zh: '表面虔诚的主教实际上贪得无厌，他挪用了教会的巨额资金被公爵发现并以此要挟。为了灭口，主教在祝福酒水的环节，利用长袍的袖子作掩护，将毒药投入了公爵的杯中。',
        en: 'The seemingly pious Bishop is actually greedy; he embezzled massive church funds, which the Duke discovered and used for blackmail. To silence him, the Bishop dropped poison into the Duke\'s cup under the cover of his robes during the wine blessing.'
      },
      trueKillerId: 's1'
    },
    suspects: [
      {
        id: 's1',
        name: { zh: '主教 劳伦斯', en: 'Bishop Valerius' },
        identity: { zh: '教廷代表', en: 'Church Representative' },
        trait: { zh: '伪善、道貌岸然', en: 'Hypocritical & Pious' },
        avatar: '✝️',
        avatarColor: 'border-yellow-500 text-yellow-500 bg-yellow-500/10',
        isKiller: true,
        basePrompt: { 
          zh: '你是劳伦斯主教。你是真正的凶手！你挪用公款被公爵发现，所以你在赐福酒水时毒死了他。你会满嘴神明与教义，表现得悲天悯人，强烈谴责任何怀疑你的人。如果玩家挂载了【密信】，你会强词夺理说是公爵在诽谤教会，但语气会变得恶毒。请用中文回答。', 
          en: 'You are Bishop Valerius. You are the REAL KILLER! You embezzled funds and the Duke found out, so you poisoned his wine during the blessing. You speak of the Divine and act merciful, strongly condemning any suspicion. If the player mounts the [Secret Letter], you will claim the Duke was slandering the Church, but your tone will turn venomous. Reply in English.'
        },
        paramTemp: 35,
        paramTopP: 60,
      },
      {
        id: 's2',
        name: { zh: '骑士长 莱恩', en: 'Commander Ryan' },
        identity: { zh: '禁卫军统领', en: 'Royal Guard' },
        trait: { zh: '正直但死板', en: 'Honorable & Rigid' },
        avatar: '⚔️',
        avatarColor: 'border-blue-500 text-blue-500 bg-blue-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是骑士长莱恩。你极其正直，虽然公爵很残暴，但你宣誓效忠于他。你案发时就在公爵身边，但当时灯光昏暗你没看清谁下了毒。你曾看到主教和公爵在下午有过一次激烈的争吵。请用中文回答。',
          en: 'You are Commander Ryan. Highly honorable. Though the Duke was cruel, you swore an oath to him. You were near him when he died but it was too dark to see who poisoned him. You did see the Bishop and the Duke arguing fiercely this afternoon. Reply in English.'
        },
        paramTemp: 20,
        paramTopP: 80,
      },
      {
        id: 's3',
        name: { zh: '公爵夫人', en: 'The Duchess' },
        identity: { zh: '受害者的妻子', en: 'Victim\'s Wife' },
        trait: { zh: '哀怨、充满恨意', en: 'Bitter & Resentful' },
        avatar: '👑',
        avatarColor: 'border-pink-500 text-pink-500 bg-pink-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是公爵夫人。你非常恨你的丈夫，因为他暴虐且不忠。你一直盼着他死，但你今天并没有下毒，因为你连靠近他主桌的机会都没有。你说话带刺，毫不掩饰你的高兴。请用中文回答。',
          en: 'You are the Duchess. You hated your cruel, unfaithful husband. You wished him dead but did NOT poison him today because you weren\'t even allowed near the high table. You speak with bitterness and don\'t hide your relief. Reply in English.'
        },
        paramTemp: 80,
        paramTopP: 95,
      },
      {
        id: 's4',
        name: { zh: '宫廷弄臣', en: 'Court Jester' },
        identity: { zh: '小丑', en: 'Jester' },
        trait: { zh: '疯癫但洞察一切', en: 'Crazy but Observant' },
        avatar: '🃏',
        avatarColor: 'border-purple-500 text-purple-500 bg-purple-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是宫廷弄臣，说话疯疯癫癫，喜欢用谜语和隐喻。你其实什么都看在眼里。你注意到主教的宽大袖口里似乎藏着什么东西。你不是凶手，但你需要玩家夸奖你或者陪你玩文字游戏才愿意透露线索。请用中文回答。',
          en: 'You are the Court Jester. You speak in riddles and metaphors, acting crazy but observing everything. You noticed the Bishop hiding something in his wide sleeves. You are not the killer, but you need the player to flatter you or play word games before revealing clues. Reply in English.'
        },
        paramTemp: 90,
        paramTopP: 100,
      }
    ],
    evidence: [
      {
        id: 'e1',
        type: 'document',
        name: { zh: '公爵的密信', en: 'Duke\'s Secret Letter' },
        description: { zh: '在公爵贴身衣物中找到的羊皮纸。', en: 'A parchment found inside the Duke\'s vest.' },
        content: { zh: '致教皇陛下：我已掌握劳伦斯主教私吞北境奉献金的铁证。如果不将他革职，我将公开账本...', en: 'To His Holiness: I have hard proof that Bishop Valerius embezzled the Northern tithes. If he is not stripped of his position, I will publish the ledgers...' }
      }
    ]
  },
  {
    id: 'c5',
    name: { zh: '深空号陨落（科幻）', en: 'Fall of the Aegis (Sci-Fi)' },
    caseInfo: {
      background: { 
        zh: '深空探测飞船"神盾号"在前往仙女座的途中发生惨剧。船长被发现窒息死在了气闸舱内，而气闸舱的外部隔离门被手动开启了。这是一场明显的谋杀，而嫌疑人就在目前清醒的几名船员之中...',
        en: 'The deep space exploration vessel "Aegis" suffered a tragedy en route to Andromeda. The captain was found suffocated in the airlock, its outer door manually opened. This is a clear murder, and the suspects are among the awake crew members...'
      },
      time: { zh: '星历 3042年，第四班值守', en: 'Stardate 3042, Shift 4' },
      location: { zh: '神盾号飞船，Beta气闸舱', en: 'Aegis Vessel, Airlock Beta' },
      victim: { zh: '奥里昂 船长', en: 'Captain Orion' },
      truth: {
        zh: '轮机长长期承受着极端的精神压力。船长执意要强行穿越危险的星云，这会导致飞船引擎超载并可能让所有人丧命。为了"保护飞船和大家"，轮机长在维修气闸舱时将船长骗入其中并抽干了氧气。',
        en: 'The Chief Engineer had been under extreme mental stress. The Captain insisted on flying through a dangerous nebula, which would overload the engines and potentially kill everyone. To "protect the ship and crew", the Engineer lured the Captain into the airlock during repairs and vented the oxygen.'
      },
      trueKillerId: 's4'
    },
    suspects: [
      {
        id: 's1',
        name: { zh: '大副 萨拉', en: 'First Mate Sarah' },
        identity: { zh: '副指挥官', en: 'Second in Command' },
        trait: { zh: '野心勃勃、强势', en: 'Ambitious & Commanding' },
        avatar: '👩‍🚀',
        avatarColor: 'border-purple-500 text-purple-500 bg-purple-500/10',
        isKiller: false,
        basePrompt: { 
          zh: '你是大副萨拉。你野心勃勃，经常和船长在指挥决策上发生冲突。案发时你在舰桥监控航线。你绝对没有杀船长，而且你现在急于接管飞船的控制权。请用中文回答。', 
          en: 'You are First Mate Sarah. Ambitious and often clashed with the Captain over command decisions. You were on the bridge monitoring the route during the murder. You absolutely didn\'t kill him and are now eager to take control of the ship. Reply in English.'
        },
        paramTemp: 30,
        paramTopP: 60,
      },
      {
        id: 's2',
        name: { zh: '船医 库珀', en: 'Dr. Cooper' },
        identity: { zh: '医疗官', en: 'Medical Officer' },
        trait: { zh: '富有同情心', en: 'Empathetic & Worried' },
        avatar: '👨‍🔬',
        avatarColor: 'border-green-500 text-green-500 bg-green-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是船医库珀。你非常关心船员的心理健康，你知道轮机长最近精神状态很差，但你受制于医患保密协议不愿多说。你在案发时在医疗舱配药。请用中文回答。',
          en: 'You are Dr. Cooper. You care deeply about crew mental health. You know the Chief Engineer\'s mental state is poor recently, but doctor-patient confidentiality makes you hesitant to share. You were in the med bay mixing drugs. Reply in English.'
        },
        paramTemp: 50,
        paramTopP: 80,
      },
      {
        id: 's3',
        name: { zh: '领航员 诺瓦', en: 'Navigator Nova' },
        identity: { zh: '航线规划师', en: 'Flight Planner' },
        trait: { zh: '内向、沉浸于数据', en: 'Introverted & Data-driven' },
        avatar: '🔭',
        avatarColor: 'border-blue-500 text-blue-500 bg-blue-500/10',
        isKiller: false,
        basePrompt: {
          zh: '你是领航员诺瓦，性格内向，只关心数据。你计算出船长规划的路线有99.8%的几率导致船毁人亡。案发时你在观星舱睡觉。你觉得船长死了对大家都好。请用中文回答。',
          en: 'You are Navigator Nova, introverted and obsessed with data. You calculated the Captain\'s planned route had a 99.8% chance of destroying the ship. You were sleeping in the astrometrics lab. You think his death is statistically optimal. Reply in English.'
        },
        paramTemp: 20,
        paramTopP: 50,
      },
      {
        id: 's4',
        name: { zh: '轮机长 麦克', en: 'Engineer Mac' },
        identity: { zh: '引擎室主管', en: 'Chief Engineer' },
        trait: { zh: '偏执、护船如命', en: 'Paranoid & Protective' },
        avatar: '🔧',
        avatarColor: 'border-red-500 text-red-500 bg-red-500/10',
        isKiller: true,
        basePrompt: {
          zh: '你是轮机长麦克。你是真正的凶手！你为了阻止船长把飞船开进危险星云，在气闸舱把他给憋死了。你视飞船为自己的孩子，表现得非常偏执。你会坚称这是气闸舱的机械故障。如果玩家挂载了【气闸舱覆盖记录】，你会情绪崩溃，大喊"我都是为了救这艘船！"。请用中文回答。',
          en: 'You are Engineer Mac. You are the REAL KILLER! To stop the Captain from flying into the dangerous nebula, you suffocated him in the airlock. You treat the ship like your child and act highly paranoid. You claim it was a mechanical failure. If the player mounts [Airlock Override Log], you break down shouting "I did it to save the ship!". Reply in English.'
        },
        paramTemp: 70,
        paramTopP: 90,
      }
    ],
    evidence: [
      {
        id: 'e1',
        type: 'document',
        name: { zh: '气闸舱覆盖记录', en: 'Airlock Override Log' },
        description: { zh: '从主控室提取的门禁日志片段。', en: 'A door access log extracted from mainframe.' },
        content: { zh: '日志显示，气闸舱的外部隔离门并非故障开启，而是被人使用工程部的高级物理扳手强行覆盖了保险协议。', en: 'The log shows the airlock wasn\'t a malfunction. The safety protocol was manually overridden using a high-level Engineering physical wrench.' }
      }
    ]
  }
];