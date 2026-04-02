import { CNH_CLASSES } from './module/config/classes.js';
import { CNHActor, registerActorHooks } from './module/documents/actor.js';
import { CNHItem } from './module/documents/item.js';
import { CNHActorSheet } from './module/sheets/actor-sheet.js';
import { CNHItemSheet } from './module/sheets/item-sheet.js';

Hooks.once('init', async () => {
  console.log('CNH | Inicializando sistema Caves & Hexes');

  CONFIG.CNH = { classes: CNH_CLASSES };
  CONFIG.Actor.documentClass = CNHActor;
  CONFIG.Item.documentClass = CNHItem;

  Actors.unregisterSheet('core', foundry.appv1.sheets.ActorSheet);
  Items.unregisterSheet('core', foundry.appv1.sheets.ItemSheet);
  Actors.registerSheet('cnh', CNHActorSheet, { makeDefault: true });
  Items.registerSheet('cnh', CNHItemSheet, { makeDefault: true });

  Handlebars.registerHelper('eq', (a, b) => a === b);
  Handlebars.registerHelper('includes', (arr, value) => Array.isArray(arr) && arr.includes(value));
  Handlebars.registerHelper('json', value => JSON.stringify(value));

  game.settings.register('cnh', 'defaultClassKey', {
    name: 'Classe padrão',
    hint: 'Classe aplicada por padrão a novos personagens criados com automações/macros customizadas.',
    scope: 'world',
    config: true,
    type: String,
    choices: Object.fromEntries(Object.entries(CNH_CLASSES).map(([key, value]) => [key, value.label])),
    default: 'guerreiro'
  });

  registerActorHooks();
});
