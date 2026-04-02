import { getClassByKey } from '../config/classes.js';

export class CNHActorSheet extends foundry.appv1.sheets.ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ['cnh', 'sheet', 'actor'],
      width: 860,
      height: 780,
      tabs: [{ navSelector: '.tabs', contentSelector: '.sheet-body', initial: 'principal' }],
      submitOnChange: true,
      submitOnClose: true,
      resizable: true
    });
  }

  get template() {
    return this.actor.type === 'monster'
      ? 'systems/cnh/templates/actor/monster-sheet.hbs'
      : 'systems/cnh/templates/actor/character-sheet.hbs';
  }

  async getData(options={}) {
    const context = await super.getData(options);
    const actor = context.actor;
    const system = actor.system;
    const items = actor.items.contents.map(i => i.toObject());
    context.system = system;
    context.config = CONFIG.CNH;
    context.classConfig = getClassByKey(system.details.classKey);
    context.weapons = items.filter(i => i.type === 'weapon');
    context.armors = items.filter(i => i.type === 'armor');
    context.spells = items.filter(i => i.type === 'spell');
    context.equipment = items.filter(i => i.type === 'equipment');
    context.features = items.filter(i => i.type === 'feature');
    context.isCharacter = actor.type === 'character';
    context.isMonster = actor.type === 'monster';
    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);
    if (!this.isEditable) return;
    html.find('[data-action="item-create"]').on('click', this._onItemCreate.bind(this));
    html.find('[data-action="item-delete"]').on('click', this._onItemDelete.bind(this));
    html.find('[data-action="item-edit"]').on('click', this._onItemEdit.bind(this));
    html.find('[data-action="roll-weapon"]').on('click', this._onWeaponRoll.bind(this));
    html.find('[data-action="roll-ladinagem"]').on('click', this._onLadinagemRoll.bind(this));
    html.find('[data-action="roll-save"]').on('click', this._onSaveRoll.bind(this));
  }

  async _onItemCreate(event) {
    event.preventDefault();
    const type = event.currentTarget.dataset.type;
    const nameMap = { weapon: 'Nova arma', armor: 'Nova armadura', spell: 'Nova magia', equipment: 'Novo equipamento', feature: 'Nova habilidade' };
    await this.actor.createEmbeddedDocuments('Item', [{ name: nameMap[type] ?? 'Novo item', type }]);
  }

  async _onItemDelete(event) {
    const li = event.currentTarget.closest('[data-item-id]');
    if (!li) return;
    await this.actor.deleteEmbeddedDocuments('Item', [li.dataset.itemId]);
  }

  _onItemEdit(event) {
    const li = event.currentTarget.closest('[data-item-id]');
    if (!li) return;
    this.actor.items.get(li.dataset.itemId)?.sheet.render(true);
  }

  async _onWeaponRoll(event) {
    const li = event.currentTarget.closest('[data-item-id]');
    const item = this.actor.items.get(li?.dataset.itemId);
    if (!item) return;
    const meleeBonus = Number(this.actor.system.thac0.bba || 0) + Number(item.system.bonus || 0);
    const formula = `1d20 + ${meleeBonus}`;
    const roll = await (new Roll(formula)).evaluate();
    roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor: this.actor }), flavor: `${item.name} — jogada de ataque` });
  }

  async _onLadinagemRoll(event) {
    const ability = event.currentTarget.dataset.ability;
    const target = this.actor.system.classData.thiefAbilities?.[ability];
    if (!target) return;
    const [num, den] = String(target).split(':').map(Number);
    const roll = await (new Roll('1d6')).evaluate();
    const success = roll.total <= num;
    roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      flavor: `Ladinagem: ${ability} (${target}) — ${success ? 'sucesso' : 'falha'}`
    });
  }

  async _onSaveRoll(event) {
    const save = event.currentTarget.dataset.save;
    const target = foundry.utils.getProperty(this.actor.system, `saves.${save}.value`);
    const roll = await (new Roll('1d20')).evaluate();
    const success = roll.total >= Number(target);
    roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      flavor: `Salvaguarda (${save}) alvo ${target} — ${success ? 'sucesso' : 'falha'}`
    });
  }
}
