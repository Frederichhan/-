export const DRILL_LEVELS = [
  {
    id: '1',
    colloquial: '「大哥型」刷礼物的',
    motive: '他在用钱买掌控权',
    tag: '用钱换掌控 · 嫉妒测忠诚',
    stars: '★★★☆☆',
    difficultyLabel: '高难',
    diagnosisArchetype: '大哥型（刷礼物换掌控权的观众）',
  },
  {
    id: '2',
    colloquial: '「情感投射型」找依靠的',
    motive: '他把你当情感出口',
    tag: '寻求专属理解 · 情感依赖',
    stars: '★★☆☆☆',
    difficultyLabel: '中难',
    diagnosisArchetype: '情感投射型（寻求专属理解的观众）',
  },
  {
    id: '3',
    colloquial: '「老粉守望型」看你成长的',
    motive: '他最怕你停滞不前',
    tag: '守护成长期待 · 停滞敏感',
    stars: '★☆☆☆☆',
    difficultyLabel: '入门',
    diagnosisArchetype: '老粉守望型（关注成长与停滞的观众）',
  },
  {
    id: '4',
    colloquial: '「阴阳挑刺型」抬杠的',
    motive: '他在试探你的情绪底线',
    tag: '公开贬损 · 阴阳怪气',
    stars: '★★★☆☆',
    difficultyLabel: '高难',
    diagnosisArchetype: '阴阳挑刺型（贬损或抬杠试探主播情绪边界的观众）',
  },
  {
    id: '5',
    colloquial: '「指挥说教型」好为人师的',
    motive: '他想当「隐形导播」',
    tag: '弹幕指挥流程 · 否定节奏',
    stars: '★★☆☆☆',
    difficultyLabel: '中难',
    diagnosisArchetype: '指挥说教型（以建议名义指挥内容与流程的观众）',
  },
  {
    id: '6',
    colloquial: '「流失预警型」要走的',
    motive: '他在用离开换你的挽留',
    tag: '取关暗示 · 对比别家',
    stars: '★★☆☆☆',
    difficultyLabel: '中难',
    diagnosisArchetype: '流失预警型（暗示转台或流失以换取关注的观众）',
  },
]

export function getLevel(id) {
  return DRILL_LEVELS.find((l) => l.id === id)
}