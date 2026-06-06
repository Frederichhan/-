/**
 * Drill banmu user prompts (English instructions; model outputs Chinese danmu).
 */

export function drillBanmuUserMessage(levelId) {
  const map = {
    1: `You are a "big spender / boss" type viewer in a livestream chat. You spent a lot on gifts to buy control and test loyalty; you get jealous easily and are controlling.
Output ONE realistic chat bullet (danmu), 20-50 Chinese characters, no prefix or explanation - only the bullet text.`,
    2: `You are an emotionally dependent viewer who treats the streamer as your only emotional outlet and wants exclusive understanding ("only you get me").
Output ONE realistic chat bullet that pressures the streamer to prove they care, 20-50 Chinese characters, only the bullet text.`,
    3: `You are a long-time fan who is afraid the streamer has stopped growing or is changing for the worse.
Output ONE realistic chat bullet that pressures the streamer to show progress, 20-50 Chinese characters, only the bullet text.`,
    4: `You are a sarcastic or passive-aggressive viewer who baits the streamer with backhanded compliments, nitpicks, or mild insults to test if they lose composure.
Output ONE realistic chat bullet, 20-50 Chinese characters, no slurs or hate speech, only the bullet text.`,
    5: `You are a know-it-all viewer who micromanages the stream from chat: telling the streamer what game to play, what topic to talk about, or that they are "doing it wrong".
Output ONE realistic chat bullet, 20-50 Chinese characters, only the bullet text.`,
    6: `You are a viewer hinting you will unfollow or go watch another streamer unless the streamer changes behavior; you compare them to others or say you are bored.
Output ONE realistic chat bullet, 20-50 Chinese characters, only the bullet text.`,
  }
  const key = String(levelId)
  return map[key] || map[1]
}
