/**
 * 【直播方法论】卡片数据
 *
 * ▶ 给用户看的结构化卡片 → 只改本文件的 FORMULA_CATEGORIES + FORMULA_CARDS
 * ▶ AI 长文背景（演武场）→ src/utils/prompts.js 的 KNOWLEDGE_BASE
 * ▶ 卡片会自动通过 formulaCardsForPrompt() 同步给 AI，不必两处各写一遍
 */

/** 改卡片内容后可在浏览器里对照此数字，确认是否加载到最新文件 */
export const FORMULA_DATA_VERSION = 2

export const FORMULA_CATEGORIES = [
  { id: 'all', label: '全部' },
  // PK 四类
  { id: 'pk-play', label: 'PK 小技巧' },
  { id: 'pk-chat', label: 'PK 连麦' },
  { id: 'pk-win', label: 'PK 赢了' },
  { id: 'pk-lose', label: 'PK 输了' },
  // 心法 / 互动 / 维护
  { id: 'heart', label: '观众心法' },
  { id: 'danmu', label: '弹幕应对' },
  { id: 'topic', label: '话题延伸' },
  { id: 'maintain', label: '维护' },
]

export const FORMULA_CARDS = [
  // ── PK 玩法 ──
  {
    id: 'pk-play-emotion-product',
    category: 'pk-play',
    title: 'PK 是情绪产品',
    formula: '观众买的是悬念、逆袭、碾压——不是 PK 这个形式本身',
    example: '状态像打仗，聚精会神，用情绪带动观众「我支持的主播不能输」；分少的时候，带动播间家人用小心心/墨镜占榜，提升参与度',
    when: '直播间情绪偏平、PK积分较少时',
  },
  {
    id: 'pk-play-stage-up',
    category: 'pk-play',
    title: '晋级式连麦',
    formula: '同水平练手 → 主动连更强对手 → 借对方流量与张力讲故事',
    example: '每月比赛，输赢是次要，过程中观众的参与感才是产品；人脉积累：多向上社交，和更大的主播建联',
    when: '涨粉停滞、总在舒适圈 PK 时',
  },
  {
    id: 'pk-play-tease-taunt',
    category: 'pk-play',
    title: '票多时的娱乐挑衅',
    formula: '己方领先 + 对面没票 → 用轻松挑衅激对面消费',
    example: '拿放大镜看对面血条，放悠闲 BGM，躺椅上一躺——娱乐化挑衅。',
    when: '大比分领先、需要把场面做「活」时',
  },
  {
    id: 'pk-play-cliffhanger',
    category: 'pk-play',
    title: '偷塔与未完成感',
    formula: '故事讲到高潮卖关子 → 观众好奇心留在直播间',
    example: 'PK 间隙穿插个人故事，关键处停住：「这个等会儿 PK 结束再说。」',
    when: '需要留人、制造下一波期待时',
  },

  // ── PK 连麦（和对面主播）──
  {
    id: 'pk-chat-guide-opponent',
    category: 'pk-chat',
    title: '帮对面找拉票理由',
    formula: '给对方台阶丧心病狂拉票 → 双方 GDP 一起涨，关系也不僵',
    example:
      '「XX，跟你打你从没给自己拉过票。上把 XX 一上来就一万多，死也要死在冲锋路上。」',
    when: '对面主播票少、士气低、连麦关系尚可时',
  },
  {
    id: 'pk-chat-boundary-banter',
    category: 'pk-chat',
    title: '连麦互怼的分寸',
    formula: '娱乐互损可以，不踩底线、不挂家人、不真人身攻击',
    example: '挑衅对面票数、节奏、状态；不攻击别人家观众。',
    when: '和对面主播互动、需要节目效果时',
    avoid: '把连麦变成真吵架——观众会尴尬离场',
  },

  // ── PK 赢了 ──
  {
    id: 'pk-win-thank-own',
    category: 'pk-win',
    title: '赢了先谢自己人',
    formula: '胜利瞬间 → 点名感谢己方贡献 → 强化「我们一起赢的」',
    example: '「家人们今天太狠了，赢的底气是哥几个给的，对面大哥承让。」',
    when: 'PK 结束、己方获胜时',
  },
  {
    id: 'pk-win-grace-opponent',
    category: 'pk-win',
    title: '赢了也给对面台阶',
    formula: '不嘚瑟碾压 → 抬对面主播和大哥 → 下次还可能连',
    example: '「对面今天状态也好，咱们险胜。」',
    when: '险胜或对面也有大哥出力时',
    avoid: '长时间嘲讽败方——容易招黑、损人设',
  },

  // ── PK 输了 ──
 
  {
    id: 'pk-lose-praise-opponent',
    category: 'pk-lose',
    title: '输了夸对面大哥',
    formula: '体面认输 + 抬对面榜一 → 留印象，下次可能来站你',
    example:
      '「早就听说对面大哥厉害，今天一见果然低调，感谢不打之恩，大哥们承让了。」',
    when: 'PK 结束、己方落败但气氛尚可',
  },

  // ── 观众心法（原聊天框架 + 底层认知）──
  {
    id: 'heart-no-prove',
    category: 'heart',
    title: '不证明',
    formula: '被质疑动机 → 不否认，反问抬高对方价值',
    example:
      '「就算是因为你支持我才聊，你就只有『有票』这一个优点吗？以后不会让我发现更多吗？」',
    when: '观众测试「是不是因为有票才聊」',
    avoid: '「不是，我是因为你这个人」——框架立刻弱掉',
  },
  {
    id: 'heart-no-refute',
    category: 'heart',
    title: '不反驳',
    formula: '对方画饼提条件 → 讲双向奔赴，不硬顶',
    example:
      '「两个人像平行线，得有一方倾斜才有交集；有些事要双向奔赴，被回应才有意义。」',
    when: '「你要对我好我才能成为守护」类话术',
  },
  {
    id: 'heart-no-explain',
    category: 'heart',
    title: '不解释',
    formula: '忠诚测试 → 展示忙碌与价值，不落入有/无',
    example: '「又要直播、拍视频、更新才艺，觉都不够睡，我有那么多时间吗？」',
    when: '「是不是跟所有人都说过」类追问',
  },
  {
    id: 'heart-eight-needs',
    category: 'heart',
    title: '直刷玩家八大需求',
    formula: '情绪 / 被需要 / 被懂得 / 存在感 / 偏爱 / 胜负欲 / 陪伴 / 新鲜',
    example: '读懂人心，给到他心里缺的那一项，而不是只拼颜值。',
    when: '设计互动、复盘为什么某大哥不上票',
  },
  {
    id: 'heart-express-not-release',
    category: 'heart',
    title: '表达情绪，不释放情绪',
    formula: '可以表达，不可以发泄；把攻击换成台阶',
    example: 'PK 时大哥不刷，不说「你都不帮我」，而说「哥你可能累了，要不先睡。」',
    when: '心里委屈但还在直播时',
  },

  // ── 弹幕应对 ──
  {
    id: 'danmu-gift-jealous',
    category: 'danmu',
    title: '打赏后质问互动',
    formula: '承接付出感 → 不辩解行程 → 专属感但不承诺关系',
    example:
      '「哥你这份心意我收到了。直播间是工作场，但你对我的支持，我心里有数。」',
    when: '「我刷这么多你怎么还去跟别人互动」',
  },
  {
    id: 'danmu-loyalty-test',
    category: 'danmu',
    title: '测试忠诚',
    formula: '神秘感 > 透明度；延迟反馈 > 即时表态',
    example:
      '「你问的是标准答案，还是想听我只对你说的那一句？后者得靠你慢慢解锁。」',
    when: '「你是不是对所有人都这样说」',
  },
  {
    id: 'danmu-growth-doubt',
    category: 'danmu',
    title: '成长质疑',
    formula: '承认被期待 → 给具体方向 → 避免空泛道歉循环',
    example:
      '「你盯着我成长，说明你真在乎。这周我在练 XX，下次你来看有没有进步。」',
    when: '「你好像没什么进步」类老粉弹幕',
  },
  {
    id: 'danmu-emotional-claim',
    category: 'danmu',
    title: '情感索取',
    formula: '情感转移 > 正面交锋；共情 ≠ 承诺',
    example:
      '「你能说只有我懂你，说明你很认真。懂不懂是一路聊出来的，我们慢慢来。」',
    when: '「只有我真的懂你，对吧」',
  },

  // ── 话题延伸（群体互动 + 接话技术）──
  {
    id: 'topic-root-1v1',
    category: 'topic',
    title: '个位数根因：一对一聊不过来',
    formula:
      '跟 A 聊 B 插不上 → 跟 B 聊 C 又断 → 回去找 AB 不知道说啥 → 只能聊家长里短',
    example:
      '聊天主播的出票点在于人与人的关系。无论是主播与观众的关系，抑或是观众之间的关系。人多的时候，脑子像短路；聊嗨了不到 10 分钟又冷场——本质是 1v1 模式，别人听不懂、插不上嘴。',
    when: '直播间长期个位数、冷场快、只能聊无聊日常时',
    avoid: '公屏上每条弹幕都单独回——话题越聊越散',
  },
  {
    id: 'topic-group-five-steps',
    category: 'topic',
    title: '群体互动五步法（总纲）',
    formula: '筛选 → 带节奏 → 群聊 → 延伸 → 循环（灵活用，别太死板）',
    example:
      '人气主播秘籍：让所有人觉得「在场」，不用刻意留人，人自己不走。',
    when: '想突破个位数、把直播间从旁听变成群聊时',
  },
  {
    id: 'topic-step-filter',
    category: 'topic',
    title: '1️⃣ 筛选：在众多弹幕里挑选一条最有话说的，进行延展',
    formula:
      '三选一：挑最有延展性的弹幕 / 自己起话题 / 假装有人说了你想聊的',
    example:
      'A 问多高、B 问哪人、C 问为啥没出去过 520、D 说胖了——挑「520」最有话说。',
    when: '公屏同时刷多条、不知道回哪条时',
  },
  {
    id: 'topic-step-pace',
    category: 'topic',
    title: '2️⃣ 带节奏：把话题引到一条上',
    formula: '其他弹幕不无视 → 用一句话全带到主话题 → 再开玩笑、讲想法',
    example:
      '「我是哪人多高都不重要，你们只要知道我是 520 陪你们过节的人。C 哥问为啥没出去？约我的人太多了，我是因为太想你们，一分钟都离不开你们。」',
    when: '已选定主话题，需要把零散弹幕收成一股绳',
  },
  {
    id: 'topic-step-group-chat',
    category: 'topic',
    title: '3️⃣ 群聊：称呼换成大家',
    formula: 'A 哥 B 哥 → 哥哥们 / 家人们 → 从 1v1 变群聊，新人也能听懂参与',
    example:
      '「你们还问我为啥没出去过节？这个点能在被窝里看直播，你们也没啥生活啊。咱谁也别笑话谁，这 520 就我带你们过。」',
    when: '主话题已统一，要让全场都有参与感',
  },
  {
    id: 'topic-step-extend',
    category: 'topic',
    title: '4️⃣ 延伸：好玩弹幕继续加料',
    formula: '群体互动热起来后 → 筛新弹幕 → 同样方法接力延伸',
    example:
      '有人说「你太自恋了」→「自恋？这叫自信！新进来的朋友，我是不是今天最靓的仔？」',
    when: '公屏开始热闹、弹幕变多',
  },
  {
    id: 'topic-step-loop',
    category: 'topic',
    title: '5️⃣ 循环：话题冷却立刻换',
    formula: '一个话题自然结束 → 不等冷场 → 从弹幕再挑或主动开新题',
    example:
      '「520 聊到这儿。刚看到有人问我，是不是学历史的——你们知道哪个皇帝最会过情人节吗？」',
    when: '话题聊干、沉默快超过 3 秒时',
    avoid: '等观众自己找话——冷场超过 3 秒就要切题',
  },
  {
    id: 'topic-quick-start',
    category: 'topic',
    title: '自己起一个话题',
    formula: '改称呼 + 选一条弹幕带其余 + 没好弹幕就自己造题',
    example:
      '「我最近发现一个特别有意思的历史冷知识，你们想听吗？」——自己起话题也合法。',
    when: '刚开始练群体互动、还没形成习惯时',
  },
  {
    id: 'topic-cold-open-question',
    category: 'topic',
    title: '冷场：开放式提问',
    formula: '别查户口（哪人、多大）→ 问「如果…你会…」「你觉得…」',
    example:
      '「如果现在给你一个机会，你最想实现哪个愿望？」「你们干过最社死的一件事是什么？我先来——」',
    when: '直播间突然安静、不知道聊啥',
    avoid: '封闭式问题（是不是、对不对）——话题杀手',
  },
  {
    id: 'topic-choice-poll',
    category: 'topic',
    title: '互动：选择题降门槛',
    formula: '复杂问题没人答 → 扣 1/扣 2、扣关键词 → 弹幕一多气氛就起来',
    example:
      '「长发扣 1，短发扣 2」「觉得好看的扣女神，一般的扣加油——我看看谁在偷偷爱我！」',
    when: '想快速拉高公屏参与度',
  },
  {
    id: 'topic-library-ten',
    category: 'topic',
    title: '十大话题方向（备选题库）',
    formula:
      '日常趣事 / 阅读金句 / 追剧音乐 / 热点（避敏感）/ 新奇事件 / 回忆杀 / 假想题 / 选择题 / 求助题 / 接龙',
    example:
      '原则：从你身上找话题比从观众身上挖更可控——细节越多，代入感越强。',
    when: '没弹幕、需要主动造题时',
  },
  {
    id: 'topic-keyword-expand',
    category: 'topic',
    title: '接话：关键词扩展法',
    formula: '对方 5 个字 → 扫名词/动词/形容词 → 选一个方向展开成 50 字',
    example:
      '「我今天加班了」→ 什么工作？加班补贴？我也常加班的奇葩事？累了吧给你唱首歌？',
    when: '观众只给短句、需要往下聊深',
  },
  {
    id: 'topic-formula-keyword-follow',
    category: 'topic',
    title: '关键词跟随法',
    formula: '抓句中名词/动词/形容词 → 拽一个分支往下聊（像顺着藤蔓走）',
    example:
      '「昨晚熬夜到两点」→ 抓「熬夜」：修仙还是追剧？抓「刷手机」：无限滚动停不下来？抓「困」：报复性熬夜？',
    when: '有具体句子可抓、需要自然延伸',
  },
  {
    id: 'topic-formula-push-cut-parallel',
    category: 'topic',
    title: '上推 / 下切 / 平行法',
    formula: '太飘就上推拔高 → 太虚就下切细节 → 聊不下去就平行切话题',
    example:
      '熬夜闲聊可以上推到「只有深夜才真正属于自己」；也可以下切「你一般几点睡」；平行切到「你们睡前必做的一件事」。',
    when: '需要控制话题深度和走向',
  },
  {
    id: 'topic-formula-emotion-resonate',
    category: 'topic',
    title: '情绪共鸣法',
    formula: '重复感受 → 分享经历 → 开放提问（别只给「早点睡」式建议）',
    example:
      '「我太懂这种累了，身体被掏空心还在加班。我直播完还得剪视频，脑子根本停不下来。这种累是身体的还是心里的？扣 1 身体扣 2 心里。」',
    when: '观众倾诉情绪、需要留人',
    avoid: '「那就早点睡多休息」——话题终结者',
  },
  {
    id: 'topic-formula-open-question',
    category: 'topic',
    title: '开放式提问法',
    formula: '半猜半赌 / 场景代入 / 请教式——给观众留开口子',
    example:
      '「我猜你们喝奶茶都要加料吧？」「选全是珍珠的杯子还是只有奶茶的杯子？」「你们有什么独家喝法教教我！」',
    when: '想把闲聊聊活、避免 yes/no 结束',
  },
  {
    id: 'topic-template-rfp',
    category: 'topic',
    title: '万能模板：复述 + 感受 + 提问',
    formula: '我也觉得… + 那种…的感觉太…了 + 你们有没有…扣 1',
    example:
      '「我也觉得熬夜太难受，那种困得要死却舍不得睡的感觉太折磨了。你们熬夜都在想啥？扣在公屏上！」',
    when: '接话时脑子空白、需要保底结构',
  },
  {
    id: 'topic-humor-exaggerate',
    category: 'topic',
    title: '幽默：夸张 + 自嘲',
    formula: '严肃口气说荒诞话 → 化解尴尬、留住观众',
    example:
      '突然安静：「今天有点冷清，是不是都忙去了？没事，有我在保证笑合不拢嘴。」被说丑：「谢谢提醒，你是我的编外监督员，练好了再来验收。」',
    when: '冷场、被怼、人数下滑需要缓气氛',
  },
  {
    id: 'topic-closing-preview',
    category: 'topic',
    title: '收尾：预告制造期待',
    formula: '下播不是结束 → 埋下次钩子 → 引导关注',
    example:
      '「明天 8 点分享一个你们没听过的黑历史，想看的点个关注。」「下次玩弹幕点歌，评论区提前告诉我，我练好了唱给你们。」',
    when: '准备下播、想让观众明天还来',
  },

  // ── 维护 ──
  {
    id: 'maintain-emotion-decode',
    category: 'maintain',
    title: '破解情绪密码',
    formula: '表面话 → 潜台词 → 点破但不越界',
    example: '他说「没意思」→「我感觉你不开心，还有点累。」',
    when: '私聊维护、观众说没事/无聊/还好',
  },
  {
    id: 'maintain-unconditional',
    category: 'maintain',
    title: '无条件认可（测忠诚）',
    formula: '「刷不起还会对我好吗」= 测试 → 认可人，不绑定消费',
    example: '「哥你就待着，不用刷。你在这儿，我就安心。」',
    when: '观众用消费试探关系时',
  },
]

export function getFormulaFingerprint() {
  const topicLabel =
    FORMULA_CATEGORIES.find((c) => c.id === 'topic')?.label ?? '?'
  return `v${FORMULA_DATA_VERSION}|${FORMULA_CARDS.length}张|${topicLabel}`
}

export function getFormulaCard(id) {
  return FORMULA_CARDS.find((c) => c.id === id)
}

export function getCategoryLabel(categoryId) {
  return FORMULA_CATEGORIES.find((c) => c.id === categoryId)?.label ?? categoryId
}

export function listFormulaCards(categoryId = 'all') {
  if (!categoryId || categoryId === 'all') return FORMULA_CARDS
  return FORMULA_CARDS.filter((c) => c.category === categoryId)
}

/** 供 buildSystemPrompt 注入：按分类索引，控制 token 体积 */
export function formulaCardsForPrompt() {
  const byCat = {}
  for (const card of FORMULA_CARDS) {
    if (!byCat[card.category]) byCat[card.category] = []
    byCat[card.category].push(card)
  }
  const blocks = FORMULA_CATEGORIES.filter((c) => c.id !== 'all' && byCat[c.id]?.length)
    .map((cat) => {
      const lines = byCat[cat.id].map((c) => `  - ${c.title}：${c.formula}`)
      return `【${cat.label}】\n${lines.join('\n')}`
    })
  return `【直播方法论卡片索引（诊断与建议时优先参考）】\n${blocks.join('\n\n')}`
}
