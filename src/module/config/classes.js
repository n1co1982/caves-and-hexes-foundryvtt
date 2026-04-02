export const CNH_CLASSES = {
  anao: {
    key: 'anao',
    label: 'Anão',
    primeRequisite: 'str',
    prerequisites: 'CON 9',
    hitDie: '1d8',
    maxLevel: 12,
    movementBase: 120,
    languages: ['Anão', 'Comum', 'Alinhamento', 'Gnomo', 'Goblin', 'Kobold'],
    armor: 'Todas, incluindo escudos.',
    weapons: 'Só não utilizam armas grandes.',
    spellcasting: 'none',
    features: [
      'Audição Apurada',
      'Conhecimento Arquitetônico',
      'Visão Noturna 60 pés'
    ],
    levels: {
      1: { xp: 0, hd: '1d8', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      2: { xp: 2200, hd: '2d8', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      3: { xp: 4400, hd: '3d8', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      4: { xp: 8800, hd: '4d8', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      5: { xp: 17000, hd: '5d8', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      6: { xp: 35000, hd: '6d8', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      7: { xp: 70000, hd: '7d8', thac0: 14, ab: 5, saves: { death: 4, wand: 5, paralysis: 6, breath: 7, spell: 8 } },
      8: { xp: 140000, hd: '8d8', thac0: 14, ab: 5, saves: { death: 4, wand: 5, paralysis: 6, breath: 7, spell: 8 } },
      9: { xp: 270000, hd: '9d8', thac0: 14, ab: 5, saves: { death: 4, wand: 5, paralysis: 6, breath: 7, spell: 8 } },
      10: { xp: 400000, hd: '9d8+3', thac0: 12, ab: 7, saves: { death: 2, wand: 3, paralysis: 4, breath: 4, spell: 6 } },
      11: { xp: 530000, hd: '9d8+6', thac0: 12, ab: 7, saves: { death: 2, wand: 3, paralysis: 4, breath: 4, spell: 6 } },
      12: { xp: 660000, hd: '9d8+9', thac0: 12, ab: 7, saves: { death: 2, wand: 3, paralysis: 4, breath: 4, spell: 6 } }
    }
  },
  clerigo: {
    key: 'clerigo',
    label: 'Clérigo',
    primeRequisite: 'wis',
    prerequisites: 'SAB 9',
    hitDie: '1d6',
    maxLevel: 14,
    movementBase: 120,
    languages: ['Comum', 'Alinhamento'],
    armor: 'Qualquer, incluindo escudos.',
    weapons: 'Não usam armas cortantes ou perfurantes.',
    spellcasting: 'divine',
    features: ['Expulsar Mortos-Vivos', 'Magia Divina'],
    turnUndead: {
      '1': ['7', '9', '11', '-', '-', '-', '-', '-', '-', '-'],
      '2': ['5', '7', '9', '11', '-', '-', '-', '-', '-', '-'],
      '3': ['3', '5', '7', '9', '11', '-', '-', '-', '-', '-'],
      '4': ['E', '3', '5', '7', '9', '11', '-', '-', '-', '-'],
      '5': ['E', 'E', '3', '5', '7', '9', '11', '-', '-', '-'],
      '6': ['D', 'E', 'E', '3', '5', '7', '9', '11', '-', '-'],
      '7': ['D', 'D', 'E', 'E', '3', '5', '7', '9', '11', '-'],
      '8': ['D', 'D', 'D', 'E', 'E', '3', '5', '7', '9', '11'],
      '9': ['D', 'D', 'D', 'D', 'E', 'E', '3', '5', '7', '9'],
      '10': ['D', 'D', 'D', 'D', 'D', 'E', 'E', '3', '5', '7'],
      '11': ['D', 'D', 'D', 'D', 'D', 'D', 'E', 'E', '3', '5']
    },
    levels: {
      1: { xp: 0, hd: '1d6', thac0: 19, ab: 0, saves: { death: 11, wand: 12, paralysis: 14, breath: 16, spell: 15 }, spells: { 1: 1 } },
      2: { xp: 1600, hd: '2d6', thac0: 19, ab: 0, saves: { death: 11, wand: 12, paralysis: 14, breath: 16, spell: 15 }, spells: { 1: 2 } },
      3: { xp: 3200, hd: '3d6', thac0: 19, ab: 0, saves: { death: 11, wand: 12, paralysis: 14, breath: 16, spell: 15 }, spells: { 1: 2, 2: 1 } },
      4: { xp: 6400, hd: '4d6', thac0: 19, ab: 0, saves: { death: 11, wand: 12, paralysis: 14, breath: 16, spell: 15 }, spells: { 1: 2, 2: 2 } },
      5: { xp: 12800, hd: '5d6', thac0: 17, ab: 2, saves: { death: 9, wand: 10, paralysis: 12, breath: 14, spell: 12 }, spells: { 1: 2, 2: 2, 3: 1, 4: 1 } },
      6: { xp: 26000, hd: '6d6', thac0: 17, ab: 2, saves: { death: 9, wand: 10, paralysis: 12, breath: 14, spell: 12 }, spells: { 1: 2, 2: 2, 3: 2, 4: 1, 5: 1 } },
      7: { xp: 52000, hd: '7d6', thac0: 17, ab: 2, saves: { death: 9, wand: 10, paralysis: 12, breath: 14, spell: 12 }, spells: { 1: 3, 2: 3, 3: 2, 4: 2, 5: 1 } },
      8: { xp: 110000, hd: '8d6', thac0: 17, ab: 2, saves: { death: 9, wand: 10, paralysis: 12, breath: 14, spell: 12 }, spells: { 1: 3, 2: 3, 3: 3, 4: 2, 5: 2 } },
      9: { xp: 220000, hd: '9d6', thac0: 14, ab: 5, saves: { death: 6, wand: 7, paralysis: 9, breath: 11, spell: 9 }, spells: { 1: 4, 2: 4, 3: 3, 4: 3, 5: 2 } },
      10: { xp: 330000, hd: '9d6+1', thac0: 14, ab: 5, saves: { death: 6, wand: 7, paralysis: 9, breath: 11, spell: 9 }, spells: { 1: 4, 2: 4, 3: 4, 4: 3, 5: 3 } },
      11: { xp: 440000, hd: '9d6+2', thac0: 14, ab: 5, saves: { death: 6, wand: 7, paralysis: 9, breath: 11, spell: 9 }, spells: { 1: 5, 2: 5, 3: 4, 4: 4, 5: 3 } },
      12: { xp: 550000, hd: '9d6+3', thac0: 14, ab: 5, saves: { death: 6, wand: 7, paralysis: 9, breath: 11, spell: 9 }, spells: { 1: 5, 2: 5, 3: 5, 4: 4, 5: 4 } },
      13: { xp: 660000, hd: '9d6+4', thac0: 12, ab: 7, saves: { death: 3, wand: 5, paralysis: 7, breath: 8, spell: 7 }, spells: { 1: 6, 2: 5, 3: 5, 4: 5, 5: 4 } },
      14: { xp: 770000, hd: '9d6+5', thac0: 12, ab: 7, saves: { death: 3, wand: 5, paralysis: 7, breath: 8, spell: 7 }, spells: { 1: 6, 2: 6, 3: 5, 4: 5, 5: 4 } }
    }
  },
  elfo: {
    key: 'elfo',
    label: 'Elfo',
    primeRequisite: 'int,str',
    prerequisites: 'INT 9',
    hitDie: '1d6',
    maxLevel: 10,
    movementBase: 120,
    languages: ['Comum', 'Élfico', 'Alinhamento', 'Gnoll', 'Hobgoblin', 'Orc'],
    armor: 'Todas; conjura com couro ou metal élfico.',
    weapons: 'Todas.',
    spellcasting: 'arcane-spontaneous',
    features: [
      'Audição Apurada',
      'Imunidade à paralisia de carniçal',
      'Ler Magia espontâneo',
      'Olhos Aguçados',
      'Visão Noturna 60 pés'
    ],
    levels: {
      1: { xp: 0, hd: '1d6', thac0: 19, ab: 0, saves: { death: 12, wand: 13, paralysis: 13, breath: 15, spell: 15 }, spells: { 1: 1 } },
      2: { xp: 4000, hd: '2d6', thac0: 19, ab: 0, saves: { death: 12, wand: 13, paralysis: 13, breath: 15, spell: 15 }, spells: { 1: 2 } },
      3: { xp: 8000, hd: '3d6', thac0: 19, ab: 0, saves: { death: 12, wand: 13, paralysis: 13, breath: 15, spell: 15 }, spells: { 1: 2, 2: 1 } },
      4: { xp: 16000, hd: '4d6', thac0: 17, ab: 2, saves: { death: 10, wand: 11, paralysis: 11, breath: 13, spell: 12 }, spells: { 1: 2, 2: 2 } },
      5: { xp: 32000, hd: '5d6', thac0: 17, ab: 2, saves: { death: 10, wand: 11, paralysis: 11, breath: 13, spell: 12 }, spells: { 1: 2, 2: 2, 3: 1 } },
      6: { xp: 64000, hd: '6d6', thac0: 17, ab: 2, saves: { death: 10, wand: 11, paralysis: 11, breath: 13, spell: 12 }, spells: { 1: 2, 2: 2, 3: 2 } },
      7: { xp: 120000, hd: '7d6', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 9, breath: 10, spell: 10 }, spells: { 1: 3, 2: 2, 3: 2, 4: 1 } },
      8: { xp: 250000, hd: '8d6', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 9, breath: 10, spell: 10 }, spells: { 1: 3, 2: 3, 3: 2, 4: 2 } },
      9: { xp: 400000, hd: '9d6', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 9, breath: 10, spell: 10 }, spells: { 1: 3, 2: 3, 3: 3, 4: 2, 5: 1 } },
      10: { xp: 600000, hd: '9d6+2', thac0: 12, ab: 7, saves: { death: 6, wand: 7, paralysis: 8, breath: 8, spell: 8 }, spells: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 2 } }
    }
  },
  guerreiro: {
    key: 'guerreiro',
    label: 'Guerreiro',
    primeRequisite: 'str',
    prerequisites: 'FOR 9',
    hitDie: '1d8',
    maxLevel: 14,
    movementBase: 120,
    languages: ['Comum', 'Alinhamento'],
    armor: 'Todas, inclusive escudos.',
    weapons: 'Todas.',
    spellcasting: 'none',
    features: ['Lutador Adaptável'],
    levels: {
      1: { xp: 0, hd: '1d8', thac0: 18, ab: 1, saves: { death: 12, wand: 13, paralysis: 14, breath: 15, spell: 16 } },
      2: { xp: 1800, hd: '2d8', thac0: 18, ab: 1, saves: { death: 12, wand: 13, paralysis: 14, breath: 15, spell: 16 } },
      3: { xp: 3600, hd: '3d8', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 13, breath: 14, spell: 15 } },
      4: { xp: 7200, hd: '4d8', thac0: 16, ab: 3, saves: { death: 10, wand: 11, paralysis: 12, breath: 13, spell: 14 } },
      5: { xp: 14400, hd: '5d8', thac0: 16, ab: 3, saves: { death: 10, wand: 11, paralysis: 12, breath: 13, spell: 14 } },
      6: { xp: 28800, hd: '6d8', thac0: 15, ab: 4, saves: { death: 9, wand: 10, paralysis: 11, breath: 12, spell: 13 } },
      7: { xp: 58000, hd: '7d8', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 10, breath: 9, spell: 12 } },
      8: { xp: 110000, hd: '8d8', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 10, breath: 9, spell: 12 } },
      9: { xp: 220000, hd: '9d8', thac0: 13, ab: 6, saves: { death: 7, wand: 8, paralysis: 9, breath: 8, spell: 11 } },
      10: { xp: 330000, hd: '9d8+2', thac0: 12, ab: 7, saves: { death: 6, wand: 7, paralysis: 8, breath: 7, spell: 10 } },
      11: { xp: 440000, hd: '9d8+4', thac0: 12, ab: 7, saves: { death: 6, wand: 7, paralysis: 8, breath: 7, spell: 10 } },
      12: { xp: 550000, hd: '9d8+6', thac0: 11, ab: 8, saves: { death: 5, wand: 6, paralysis: 7, breath: 6, spell: 9 } },
      13: { xp: 660000, hd: '9d8+8', thac0: 10, ab: 9, saves: { death: 4, wand: 5, paralysis: 6, breath: 5, spell: 8 } },
      14: { xp: 770000, hd: '9d8+10', thac0: 10, ab: 9, saves: { death: 4, wand: 5, paralysis: 6, breath: 5, spell: 8 } }
    }
  },
  ladrao: {
    key: 'ladrao',
    label: 'Ladrão',
    primeRequisite: 'dex',
    prerequisites: 'DES 9',
    hitDie: '1d6',
    maxLevel: 14,
    movementBase: 120,
    languages: ['Comum', 'Gíria de Ladrão', 'Alinhamento'],
    armor: 'Couro.',
    weapons: 'Armas brancas de 1 mão, armas de arremesso e disparo.',
    spellcasting: 'none',
    features: [
      'Conexões no Submundo',
      'Execução',
      'Ladinagem',
      'Superar Armadilhas (+4 em saves)',
      'Surpresa automática após esgueirar',
      'Usar Runas e Pergaminhos',
      'Veneno (-4 no save do alvo)'
    ],
    levels: {
      1: { xp: 0, hd: '1d6', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, classData: { executionMultiplier: 'x2', thievery: '2:6' } },
      2: { xp: 1300, hd: '2d6', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, classData: { executionMultiplier: 'x2', thievery: '2:6' } },
      3: { xp: 2600, hd: '3d6', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, classData: { executionMultiplier: 'x2', thievery: '2:6' } },
      4: { xp: 5200, hd: '4d6', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, classData: { executionMultiplier: 'x2', thievery: '2:6' } },
      5: { xp: 10400, hd: '5d6', thac0: 17, ab: 2, saves: { death: 12, wand: 13, paralysis: 11, breath: 14, spell: 13 }, classData: { executionMultiplier: 'x3', thievery: '3:6' } },
      6: { xp: 21000, hd: '6d6', thac0: 17, ab: 2, saves: { death: 12, wand: 13, paralysis: 11, breath: 14, spell: 13 }, classData: { executionMultiplier: 'x3', thievery: '3:6' } },
      7: { xp: 42000, hd: '7d6', thac0: 17, ab: 2, saves: { death: 12, wand: 13, paralysis: 11, breath: 14, spell: 13 }, classData: { executionMultiplier: 'x3', thievery: '3:6' } },
      8: { xp: 84000, hd: '8d6', thac0: 17, ab: 2, saves: { death: 12, wand: 13, paralysis: 11, breath: 14, spell: 13 }, classData: { executionMultiplier: 'x3', thievery: '3:6' } },
      9: { xp: 170000, hd: '9d6', thac0: 14, ab: 5, saves: { death: 10, wand: 11, paralysis: 9, breath: 12, spell: 10 }, classData: { executionMultiplier: 'x4', thievery: '4:6' } },
      10: { xp: 290000, hd: '9d6+2', thac0: 14, ab: 5, saves: { death: 10, wand: 11, paralysis: 9, breath: 12, spell: 10 }, classData: { executionMultiplier: 'x4', thievery: '4:6' } },
      11: { xp: 410000, hd: '9d6+4', thac0: 14, ab: 5, saves: { death: 10, wand: 11, paralysis: 9, breath: 12, spell: 10 }, classData: { executionMultiplier: 'x4', thievery: '4:6' } },
      12: { xp: 530000, hd: '9d6+6', thac0: 14, ab: 5, saves: { death: 10, wand: 11, paralysis: 9, breath: 12, spell: 10 }, classData: { executionMultiplier: 'x4', thievery: '4:6' } },
      13: { xp: 650000, hd: '9d6+8', thac0: 12, ab: 7, saves: { death: 8, wand: 9, paralysis: 7, breath: 10, spell: 8 }, classData: { executionMultiplier: 'x5 + morte em save falho', thievery: '5:6' } },
      14: { xp: 770000, hd: '9d6+10', thac0: 12, ab: 7, saves: { death: 8, wand: 9, paralysis: 7, breath: 10, spell: 8 }, classData: { executionMultiplier: 'x5 + morte em save falho', thievery: '5:6' } }
    }
  },
  mago: {
    key: 'mago',
    label: 'Mago',
    primeRequisite: 'int',
    prerequisites: 'INT 9',
    hitDie: '1d4',
    maxLevel: 14,
    movementBase: 120,
    languages: ['Comum', 'Alinhamento'],
    armor: 'Nenhuma.',
    weapons: 'Cajados, adagas e bestas.',
    spellcasting: 'arcane',
    features: ['Grimório', 'Pesquisa mágica', 'Criação de itens mágicos no 9º nível'],
    levels: {
      1: { xp: 0, hd: '1d4', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, spells: { 1: 1 } },
      2: { xp: 2500, hd: '2d4', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, spells: { 1: 2 } },
      3: { xp: 5000, hd: '3d4', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, spells: { 1: 2, 2: 1 } },
      4: { xp: 10000, hd: '4d4', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, spells: { 1: 2, 2: 2 } },
      5: { xp: 20000, hd: '5d4', thac0: 19, ab: 0, saves: { death: 13, wand: 14, paralysis: 13, breath: 16, spell: 15 }, spells: { 1: 2, 2: 2, 3: 1 } },
      6: { xp: 40000, hd: '6d4', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 11, breath: 14, spell: 12 }, spells: { 1: 2, 2: 2, 3: 2 } },
      7: { xp: 80000, hd: '7d4', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 11, breath: 14, spell: 12 }, spells: { 1: 3, 2: 2, 3: 2, 4: 1 } },
      8: { xp: 150000, hd: '8d4', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 11, breath: 14, spell: 12 }, spells: { 1: 3, 2: 3, 3: 2, 4: 2 } },
      9: { xp: 300000, hd: '9d4', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 11, breath: 14, spell: 12 }, spells: { 1: 3, 2: 3, 3: 3, 4: 2, 5: 1 } },
      10: { xp: 450000, hd: '9d4+1', thac0: 17, ab: 2, saves: { death: 11, wand: 12, paralysis: 11, breath: 14, spell: 12 }, spells: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 2 } },
      11: { xp: 600000, hd: '9d4+2', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 8, breath: 11, spell: 8 }, spells: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 } },
      12: { xp: 750000, hd: '9d4+3', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 8, breath: 11, spell: 8 }, spells: { 1: 4, 2: 4, 3: 3, 4: 3, 5: 3, 6: 2 } },
      13: { xp: 900000, hd: '9d4+4', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 8, breath: 11, spell: 8 }, spells: { 1: 4, 2: 4, 3: 4, 4: 3, 5: 3, 6: 3 } },
      14: { xp: 1050000, hd: '9d4+5', thac0: 14, ab: 5, saves: { death: 8, wand: 9, paralysis: 8, breath: 11, spell: 8 }, spells: { 1: 4, 2: 4, 3: 4, 4: 4, 5: 3, 6: 3 } }
    }
  },
  pequenino: {
    key: 'pequenino',
    label: 'Pequenino',
    primeRequisite: 'dex,str',
    prerequisites: 'CON 9, DES 9',
    hitDie: '1d6',
    maxLevel: 8,
    movementBase: 120,
    languages: ['Comum', 'Pequenino', 'Alinhamento'],
    armor: 'Qualquer armadura e escudo do seu tamanho.',
    weapons: 'Armas apropriadas ao tamanho; sem arco longo ou espada de duas mãos.',
    spellcasting: 'none',
    features: [
      'Audição Apurada',
      'Desenvoltura (+1 para acertar à distância)',
      'Pequeno, Leve e Solto (+2 CA vs criaturas grandes)',
      'Pés-Leves'
    ],
    levels: {
      1: { xp: 0, hd: '1d6', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      2: { xp: 2000, hd: '2d6', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      3: { xp: 4000, hd: '3d6', thac0: 19, ab: 0, saves: { death: 8, wand: 9, paralysis: 10, breath: 13, spell: 12 } },
      4: { xp: 8000, hd: '4d6', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      5: { xp: 16000, hd: '5d6', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      6: { xp: 32000, hd: '6d6', thac0: 17, ab: 2, saves: { death: 6, wand: 7, paralysis: 8, breath: 10, spell: 10 } },
      7: { xp: 64000, hd: '7d6', thac0: 14, ab: 5, saves: { death: 4, wand: 5, paralysis: 6, breath: 7, spell: 8 } },
      8: { xp: 120000, hd: '8d6', thac0: 14, ab: 5, saves: { death: 4, wand: 5, paralysis: 6, breath: 7, spell: 8 } }
    }
  }
};

export const CNH_CLASS_KEYS = Object.keys(CNH_CLASSES);

export function getClassByKey(key) {
  if (!key) return null;
  return CNH_CLASSES[key.toLowerCase()] ?? null;
}

export function getClassForActor(actor) {
  const classKey = actor?.system?.details?.classKey || actor?.system?.details?.class;
  return getClassByKey(classKey);
}


export const THIEF_ABILITY_KEYS = ['abrirFechaduras','desarmarArmadilhas','escalar','esconderSombras','moverSilencio','pungar','escapar'];
