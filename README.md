# Manta Dodge — Dota 2 Simulator

Тренажёр для отработки **Manta Style** dodge в Dota 2. Построен на Vue 3 с entity-архитектурой.

## Механика

- **Manta Style** даёт **0.1 секунды** (100ms) неуязвимости при активации Mirror Image
- **Disjointable** способности (снаряды) — можно активировать manta до попадания
- **Undisjointable** (LSA, Berserker's Call) — нужно попасть окном invuln в момент impact

## Запуск

```bash
npm install
npm run dev
```

## Управление

- **Space** — активировать Manta Style
- **Enter** — начать раунд / повторить

## Архитектура (сущности)

```
src/entities/
  Entity.js      — базовый класс
  Hero.js        — герой игрока + MantaItem
  Enemy.js       — вражеский кастер
  Spell.js       — способность с таймингами

src/game/
  SpellDatabase.js — данные способностей (Liquipedia 7.41d)
  GameEngine.js    — игровой цикл и логика dodge
```

## Источники таймингов

- [Manta Style](https://liquipedia.net/dota2/Manta_Style) — split time 0.1s, cooldown 34s
- [Light Strike Array](https://liquipedia.net/dota2/Light_Strike_Array) — cast 0.45s + delay 0.5s
- [Storm Hammer](https://liquipedia.net/dota2/Storm_Hammer) — cast 0.2s + projectile
- [Magic Missile](https://liquipedia.net/dota2/Magic_Missile) — cast 0.3s, speed 1350
- [Berserker's Call](https://liquipedia.net/dota2/Berserker%27s_Call) — cast 0.3s instant

Иконки: `cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/`
