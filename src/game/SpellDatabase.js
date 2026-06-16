import { Spell, SpellType, Difficulty } from '../entities/Spell.js'

/**
 * База способностей с таймингами из Liquipedia (patch 7.41d).
 *
 * Источники:
 * - https://liquipedia.net/dota2/Manta_Style (split time 0.1s)
 * - https://liquipedia.net/dota2/Light_Strike_Array
 * - https://liquipedia.net/dota2/Storm_Hammer
 * - https://liquipedia.net/dota2/Magic_Missile
 * - https://liquipedia.net/dota2/Berserker%27s_Call
 */
export const SPELL_DEFINITIONS = [
  {
    id: 'lina-lsa',
    name: 'Light Strike Array',
    heroName: 'Lina',
    heroSlug: 'lina',
    abilitySlug: 'lina_light_strike_array',
    type: SpellType.DELAYED_AOE,
    difficulty: Difficulty.EASY,
    disjointable: false,
    castPointMs: 450,
    effectDelayMs: 500,
    castRange: 700,
    stunDuration: 1.6,
    description: 'Cast point 0.45s + delay 0.5s. Не disjointable — нужен точный тайминг.',
  },
  {
    id: 'sven-hammer',
    name: 'Storm Hammer',
    heroName: 'Sven',
    heroSlug: 'sven',
    abilitySlug: 'sven_storm_bolt',
    type: SpellType.PROJECTILE,
    difficulty: Difficulty.EASY,
    disjointable: true,
    castPointMs: 200,
    projectileSpeed: 1000,
    castRange: 600,
    stunDuration: 1.25,
    description: 'Cast point 0.2s + снаряд ~600ms. Disjointable при активации manta.',
  },
  {
    id: 'vs-missile',
    name: 'Magic Missile',
    heroName: 'Vengeful Spirit',
    heroSlug: 'vengefulspirit',
    abilitySlug: 'vengefulspirit_magic_missile',
    type: SpellType.PROJECTILE,
    difficulty: Difficulty.EASY,
    disjointable: true,
    castPointMs: 300,
    projectileSpeed: 1350,
    castRange: 650,
    stunDuration: 1.4,
    description: 'Cast point 0.3s + снаряд 1350 speed. Классика для тренировки.',
  },
  {
    id: 'axe-call',
    name: "Berserker's Call",
    heroName: 'Axe',
    heroSlug: 'axe',
    abilitySlug: 'axe_berserkers_call',
    type: SpellType.INSTANT,
    difficulty: Difficulty.MEDIUM,
    disjointable: false,
    castPointMs: 300,
    castRange: 315,
    stunDuration: 0,
    description: 'Cast point 0.3s, мгновенный эффект. Нужно manta в последние 100ms каста.',
  },
  {
    id: 'lion-impale',
    name: 'Earth Spike',
    heroName: 'Lion',
    heroSlug: 'lion',
    abilitySlug: 'lion_impale',
    type: SpellType.PROJECTILE,
    difficulty: Difficulty.MEDIUM,
    disjointable: true,
    castPointMs: 300,
    projectileSpeed: 1600,
    castRange: 650,
    stunDuration: 1.4,
    description: 'Быстрый снаряд 1600 speed. Реакция + предсказание.',
  },
  {
    id: 'shadow-shaman-hex',
    name: 'Hex',
    heroName: 'Shadow Shaman',
    heroSlug: 'shadow_shaman',
    abilitySlug: 'shadow_shaman_voodoo',
    type: SpellType.INSTANT,
    difficulty: Difficulty.MEDIUM,
    disjointable: false,
    castPointMs: 0,
    castRange: 500,
    stunDuration: 2.4,
    description: 'Мгновенный каст (0 cast point). Самый жёсткий тайминг.',
  },
  {
    id: 'invoker-emp',
    name: 'EMP',
    heroName: 'Invoker',
    heroSlug: 'invoker',
    abilitySlug: 'invoker_emp',
    type: SpellType.DELAYED_AOE,
    difficulty: Difficulty.HARD,
    disjointable: false,
    castPointMs: 0,
    effectDelayMs: 2900,
    castRange: 950,
    stunDuration: 0,
    description: 'Задержка 2.9s после каста. Долгое ожидание, точный тайминг в конце.',
  },
  {
    id: 'elder-titan-split',
    name: 'Earth Splitter',
    heroName: 'Elder Titan',
    heroSlug: 'elder_titan',
    abilitySlug: 'elder_titan_earth_splitter',
    type: SpellType.DELAYED_AOE,
    difficulty: Difficulty.HARD,
    disjointable: false,
    castPointMs: 600,
    effectDelayMs: 2900,
    castRange: 2400,
    stunDuration: 3,
    description: 'Cast 0.6s + delay 2.9s. Один из сложнейших manta dodge.',
  },
  {
    id: 'puck-rift',
    name: 'Waning Rift',
    heroName: 'Puck',
    heroSlug: 'puck',
    abilitySlug: 'puck_waning_rift',
    type: SpellType.INSTANT,
    difficulty: Difficulty.MEDIUM,
    disjointable: false,
    castPointMs: 0,
    castRange: 400,
    stunDuration: 2.25,
    description: 'Мгновенный silence + damage в радиусе 400.',
  },
  {
    id: 'rubick-lift',
    name: 'Telekinesis',
    heroName: 'Rubick',
    heroSlug: 'rubick',
    abilitySlug: 'rubick_telekinesis',
    type: SpellType.DELAYED_AOE,
    difficulty: Difficulty.MEDIUM,
    disjointable: false,
    castPointMs: 100,
    effectDelayMs: 1000,
    castRange: 550,
    stunDuration: 1.0,
    description: 'Подъём 1.0s. Нужно manta перед приземлением (impact ~1.1s).',
  },
  {
    id: 'mk-boundless',
    name: 'Boundless Strike',
    heroName: 'Monkey King',
    heroSlug: 'monkey_king',
    abilitySlug: 'monkey_king_boundless_strike',
    type: SpellType.INSTANT,
    difficulty: Difficulty.MEDIUM,
    disjointable: false,
    castPointMs: 400,
    castRange: 1100,
    stunDuration: 1.1,
    description: 'Cast point 0.4s, удар посохом по линии. Не disjointable — точный manta на impact.',
  },
]

export function createSpell(id) {
  const def = SPELL_DEFINITIONS.find((s) => s.id === id)
  if (!def) throw new Error(`Spell not found: ${id}`)
  return new Spell(def)
}

export function getSpellsByDifficulty(difficulty) {
  return SPELL_DEFINITIONS.filter((s) => s.difficulty === difficulty).map((d) => new Spell(d))
}

export function getAllSpells() {
  return SPELL_DEFINITIONS.map((d) => new Spell(d))
}
