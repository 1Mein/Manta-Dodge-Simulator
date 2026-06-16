/**
 * Базовая сущность — все игровые объекты наследуются от неё.
 */
export class Entity {
  constructor(id, name) {
    this.id = id
    this.name = name
    this.position = { x: 0, y: 0 }
    this.active = true
  }

  update(_deltaMs) {}

  reset() {
    this.active = true
  }
}
