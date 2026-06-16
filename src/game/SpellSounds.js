/**
 * Официальные звуки способностей из Dota 2 Wiki (Fandom).
 * Источник: https://dota2.fandom.com — in-game sound samples.
 */
const WIKIA = 'https://static.wikia.nocookie.net/dota2_gamepedia/images'

export const ITEM_SOUNDS = {
  manta: `${WIKIA}/7/7f/Manta_Style_Mirror_Image.mp3/revision/latest?cb=20191227195454`,
}

export const SPELL_SOUNDS = {
  'lina-lsa': {
    cast: `${WIKIA}/1/15/Light_Strike_Array_cast.mp3/revision/latest?cb=20141206200648`,
    impact: `${WIKIA}/6/61/Light_Strike_Array_effect.mp3/revision/latest?cb=20141206200654`,
  },
  'sven-hammer': {
    cast: `${WIKIA}/3/39/Storm_Hammer_cast.mp3/revision/latest?cb=20141123141721`,
    impact: `${WIKIA}/f/f1/Storm_Hammer_target.mp3/revision/latest?cb=20141206134853`,
  },
  'vs-missile': {
    cast: `${WIKIA}/b/bd/Magic_Missile_cast1.mp3/revision/latest?cb=20141201161220`,
    impact: `${WIKIA}/a/a3/Magic_Missile_target.mp3/revision/latest?cb=20141201161243`,
  },
  'axe-call': {
    cast: `${WIKIA}/d/d1/Berserker%27s_Call_cast.mp3/revision/latest?cb=20141127225909`,
    impact: `${WIKIA}/b/b3/Berserker%27s_Call.mp3/revision/latest?cb=20150711193622`,
  },
  'lion-impale': {
    cast: `${WIKIA}/c/c0/Earth_Spike.mp3/revision/latest?cb=20141210201220`,
    impact: `${WIKIA}/8/89/Earth_Spike_target1.mp3/revision/latest?cb=20141205140347`,
  },
  'shadow-shaman-hex': {
    cast: `${WIKIA}/a/af/Hex_%28Shadow_Shaman%29.mp3/revision/latest?cb=20141206205302`,
    impact: `${WIKIA}/8/83/Hex_frog.mp3/revision/latest?cb=20141210201258`,
  },
  'invoker-emp': {
    cast: `${WIKIA}/e/e4/Invoker_E.M.P..mp3/revision/latest?cb=20191216014148`,
    impact: `${WIKIA}/e/e4/Invoker_E.M.P..mp3/revision/latest?cb=20191216014148`,
  },
  'elder-titan-split': {
    cast: `${WIKIA}/2/23/Earth_Splitter_cast.mp3/revision/latest?cb=20141126135134`,
    delay: `${WIKIA}/3/38/Earth_Splitter_crack.mp3/revision/latest?cb=20141126135140`,
    impact: `${WIKIA}/2/22/Earth_Splitter_end1.mp3/revision/latest?cb=20141126135146`,
  },
  'puck-rift': {
    cast: `${WIKIA}/2/26/Waning_Rift.mp3/revision/latest?cb=20140526020750`,
    impact: `${WIKIA}/2/26/Waning_Rift.mp3/revision/latest?cb=20140526020750`,
  },
  'rubick-lift': {
    cast: `${WIKIA}/c/c4/Telekinesis_cast.mp3/revision/latest?cb=20141208153113`,
    impact: `${WIKIA}/c/c3/Telekinesis_stun.mp3/revision/latest?cb=20141208153119`,
  },
  'mk-boundless': {
    cast: `${WIKIA}/3/3d/Boundless_Strike_pre_cast_1.mp3/revision/latest?cb=20161216023930`,
    impact: `${WIKIA}/d/d5/Boundless_Strike_cast_1.mp3/revision/latest?cb=20161216023914`,
  },
}

export function getSpellSounds(spellId) {
  return SPELL_SOUNDS[spellId] ?? null
}
