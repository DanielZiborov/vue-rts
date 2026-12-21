export function createUnit(id, groupId, x, y) {
  const ranged = id % 2 === 0
  const combat = ranged
    ? { role: 'ranged', roleName: 'Стрелок', attackRange: 190, attackPower: 8, attackSpeed: 0.8 }
    : { role: 'melee', roleName: 'Мечник', attackRange: 62, attackPower: 18, attackSpeed: 1.2 }

  return {
    id,
    type: 'unit',
    groupId,
    x,
    y,
    health: 100,
    maxHealth: 100,
    attackPower: combat.attackPower,
    speed: ranged ? 105 : 120,
    attackSpeed: combat.attackSpeed,
    attackCooldown: 0,
    target: null,
    path: [],
    commandQueue: [],
    activeCommand: null,
    role: combat.role,
    roleName: combat.roleName,
    attackType: combat.role,
    attackRange: combat.attackRange,
  }

}

export function findUnit(state, unitId) {
  return state.units.find(unit => unit.id === unitId)
}
