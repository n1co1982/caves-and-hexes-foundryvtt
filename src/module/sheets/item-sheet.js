export class CNHItemSheet extends foundry.appv1.sheets.ItemSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ['cnh', 'sheet', 'item'],
      width: 560,
      height: 520,
      submitOnChange: true,
      submitOnClose: true,
      resizable: true
    });
  }

  get template() {
    return 'systems/cnh/templates/item/item-sheet.hbs';
  }

  async getData(options={}) {
    const context = await super.getData(options);
    context.system = context.item.system;
    return context;
  }
}
