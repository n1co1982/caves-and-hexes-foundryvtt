import { getClassForActor, THIEF_ABILITY_KEYS } from '../config/classes.js';

function spellTemplate() {
  return {
    enabled: false,
    1: { max: 0, value: 0 },
    2: { max: 0, value: 0 },
    3: { max: 0, value: 0 },
    4: { max: 0, value: 0 },
    5: { max: 0, value: 0 },
    6: { max: 0, value: 0 }
  };
}

function thiefTemplate(value='') {
  const out = {};
  for (const key of THIEF_ABILITY_KEYS) out[key] = value;
  return out;
}

export function applyClassProgressionData(system) {
  const cnhClass = getClassForActor({ system });
  if (!cnhClass) return system;

  const level = Math.max(1, Number(system.details.level || 1));
  const row = cnhClass.levels[level] ?? cnhClass.levels[cnhClass.maxLevel];
  if (!row) return system;

  system.details.class = cnhClass.label;
  system.details.classKey = cnhClass.key;
  system.details.primeRequisite = cnhClass.primeRequisite;
  system.details.xp.next = cnhClass.levels[level + 1]?.xp ?? 0;

  system.hp.hd = row.hd;
  system.thac0.value = row.thac0;
  system.thac0.bba = row.ab;
  system.saves.death.value = row.saves.death;
  system.saves.wand.value = row.saves.wand;
  system.saves.paralysis.value = row.saves.paralysis;
  system.saves.breath.value = row.saves.breath;
  system.saves.spell.value = row.saves.spell;
  system.movement.base = cnhClass.movementBase;
  system.languages.value = [...cnhClass.languages];

  system.classData.features = [...cnhClass.features];
  system.classData.turnUndead = foundry.utils.deepClone(cnhClass.turnUndead ?? {});
  system.classData.executionMultiplier = row.classData?.executionMultiplier ?? '';
  system.classData.ladinagem = row.classData?.thievery ?? '';
  system.classData.thiefAbilities = thiefTemplate(row.classData?.thievery ?? '');
  system.classData.armor = cnhClass.armor;
  system.classData.weapons = cnhClass.weapons;
  system.classData.prerequisites = cnhClass.prerequisites;
  system.classData.spellcasting = cnhClass.spellcasting;

  system.spells = spellTemplate();
  const hasSpells = ['divine', 'arcane', 'arcane-spontaneous'].includes(cnhClass.spellcasting);
  system.spells.enabled = hasSpells;
  if (hasSpells && row.spells) {
    for (const [circle, max] of Object.entries(row.spells)) {
      if (!system.spells[circle]) system.spells[circle] = { max: 0, value: 0 };
      system.spells[circle].max = max;
      system.spells[circle].value = max;
    }
  }
  return system;
}

export class CNHActor extends Actor {
  prepareDerivedData() {
    super.prepareDerivedData();
    const system = this.system;
    if (this.type !== 'character') return;
    applyClassProgressionData(system);

    const armorItems = this.items.filter(i => i.type === 'armor' && i.system.equipped);
    const shieldBonus = armorItems.reduce((sum, i) => sum + (Number(i.system.ac || 0) < 0 ? Number(i.system.ac || 0) : 0), 0);
    const armorBase = armorItems.reduce((best, i) => Math.min(best, Number(i.system.ac ?? 9)), 9);
    const dex = Number(system.scores.dex?.value || 10);
    const dexMod = Math.floor((dex - 10) / 3);
    const ac = armorBase + shieldBonus - dexMod;
    system.ac.armor = armorBase;
    system.ac.shield = shieldBonus;
    system.ac.mod = -dexMod;
    system.ac.value = ac;
    system.aac.value = 19 - ac;

    const hdMatch = String(system.hp.hd).match(/^(\d+)d(\d+)([+-]\d+)?/i);
    if (hdMatch && (system.hp.max ?? 0) <= 1) {
      const dice = Number(hdMatch[1]);
      const size = Number(hdMatch[2]);
      const flat = Number(hdMatch[3] || 0);
      const con = Number(system.scores.con?.value || 10);
      const conMod = Math.floor((con - 10) / 3);
      const cappedDice = Math.min(dice, 9);
      system.hp.max = Math.max(1, Math.ceil((cappedDice * (size + 1)) / 2) + flat + (dice <= 9 ? conMod * cappedDice : 0));
      system.hp.value = Math.min(Math.max(Number(system.hp.value || system.hp.max), 0), system.hp.max);
    }
  }
}

export function registerActorHooks() {
  Hooks.on('preCreateActor', (actor, data) => {
    if (data.type !== 'character') return;
    const system = foundry.utils.deepClone(data.system ?? actor.system ?? {});
    if (!system.details?.classKey && !system.details?.class) return;
    applyClassProgressionData(system);
    actor.updateSource({ system });
  });

  Hooks.on('preUpdateActor', (actor, change) => {
    if (actor.type !== 'character') return;
    const classKey = foundry.utils.getProperty(change, 'system.details.classKey') ?? foundry.utils.getProperty(change, 'system.details.class');
    const level = foundry.utils.getProperty(change, 'system.details.level');
    if (classKey == null && level == null) return;
    const merged = foundry.utils.mergeObject(foundry.utils.deepClone(actor.system), change.system ?? {}, { inplace: false, insertKeys: true, insertValues: true, overwrite: true });
    if (classKey != null) {
      merged.details.classKey = classKey;
      merged.details.class = classKey;
    }
    applyClassProgressionData(merged);
    change.system = merged;
  });
}
