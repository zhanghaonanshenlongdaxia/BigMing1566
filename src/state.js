import { gameData, getAllCards, getPromotionCondition, getRankName } from './data.js';

const STARTING_DECK_SIZE = 8;
const HAND_SIZE = 4;

function shuffle(items) {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function drawCards(nextState, count) {
  for (let i = 0; i < count; i += 1) {
    if (nextState.drawPile.length === 0 && nextState.discardPile.length > 0) {
      nextState.drawPile = shuffle(nextState.discardPile);
      nextState.discardPile = [];
      nextState.log = [...(nextState.log || []), '弃牌堆已洗回抽牌堆。'];
    }

    if (nextState.drawPile.length === 0) return;
    const card = nextState.drawPile.shift();
    nextState.hand.push(card);
  }
}

function createInitialFactions() {
  return Object.fromEntries(
    Object.entries(gameData.factions).map(([key, faction]) => [
      key,
      {
        name: faction.name,
        color: faction.color,
        power: faction.initialPower,
        relation: 0,
        description: faction.description,
      },
    ])
  );
}

function createInitialPlayer() {
  const startingDeck = shuffle(getAllCards().slice(0, STARTING_DECK_SIZE).map((card) => ({ ...card })));
  const hand = [];
  const drawPile = [...startingDeck];
  const discardPile = [];
  const stateLike = { drawPile, discardPile, hand };
  drawCards(stateLike, HAND_SIZE);

  return {
    name: '新科进士',
    faction: null,
    rank: 9,
    stats: {
      power: 10,
      reputation: 10,
      wealth: 10,
      popularity: 10,
    },
    maxActionPoints: 3,
    actionPoints: 3,
    deck: startingDeck,
    hand,
    drawPile: stateLike.drawPile,
    discardPile,
  };
}

function cloneState(state) {
  return {
    ...state,
    player: {
      ...state.player,
      stats: { ...state.player.stats },
      deck: state.player.deck.map((card) => ({ ...card })),
      hand: state.player.hand.map((card) => ({ ...card })),
      drawPile: state.player.drawPile.map((card) => ({ ...card })),
      discardPile: state.player.discardPile.map((card) => ({ ...card })),
    },
    factions: Object.fromEntries(
      Object.entries(state.factions).map(([key, faction]) => [key, { ...faction }])
    ),
  };
}

function applyEffectToState(nextState, effect) {
  Object.entries(effect || {}).forEach(([key, value]) => {
    if (key === 'factionRelation') {
      const factionKeys = Object.keys(nextState.factions);
      if (factionKeys.length === 0) return;
      const randomFaction = factionKeys[Math.floor(Math.random() * factionKeys.length)];
      nextState.factions[randomFaction].relation += value;
      return;
    }

    if (nextState.player.stats[key] !== undefined) {
      nextState.player.stats[key] += value;
    }
  });
}

function evaluateState(nextState) {
  const { player } = nextState;

  if (player.stats.power <= 0) {
    return { gameOver: true, reason: '权力尽失，被罢官免职。' };
  }

  if (player.stats.reputation <= 0) {
    return { gameOver: true, reason: '声名狼藉，无颜立于朝堂。' };
  }

  if (player.stats.wealth <= 0) {
    return { gameOver: true, reason: '家财散尽，官场关系难以维系。' };
  }

  if (player.stats.popularity <= 0) {
    return { gameOver: true, reason: '民心尽失，引发动荡。' };
  }

  if (player.rank === 1) {
    return { win: true, reason: '你已官至一品，成为朝堂重臣。' };
  }

  return { gameOver: false, win: false };
}

export function createInitialGameState() {
  return {
    player: createInitialPlayer(),
    factions: createInitialFactions(),
    currentEvent: null,
    turn: 1,
    log: ['踏入官场的第一天，你需要先决定依附哪一股势力。'],
  };
}

export function chooseFaction(state, factionKey) {
  const factionData = gameData.factions[factionKey];
  if (!factionData) {
    return { state, message: '无效的派系选择。' };
  }

  const nextState = cloneState(state);
  nextState.player.faction = factionKey;
  applyEffectToState(nextState, factionData.effects);
  nextState.log = [...nextState.log, `你选择了加入${factionData.name}。`];

  return {
    state: nextState,
    message: `你已加入${factionData.name}。${factionData.description}`,
    outcome: evaluateState(nextState),
  };
}

export function useCard(state, cardId) {
  const nextState = cloneState(state);
  const cardIndex = nextState.player.hand.findIndex((card) => card.id === cardId);

  if (cardIndex === -1) {
    return { state, message: '未找到这张卡牌。' };
  }

  const card = nextState.player.hand[cardIndex];
  if (nextState.player.actionPoints < card.cost) {
    return { state, message: `本回合行动点不足，无法使用《${card.name}》。` };
  }

  nextState.player.actionPoints -= card.cost;
  applyEffectToState(nextState, card.effect);
  nextState.player.hand.splice(cardIndex, 1);
  nextState.player.discardPile.push(card);
  nextState.log = [...nextState.log, `你使用了《${card.name}》。`];

  return {
    state: nextState,
    message: `《${card.name}》已生效。`,
    outcome: evaluateState(nextState),
  };
}

export function applyEventChoice(state, event, choiceIndex) {
  const choice = event?.choices?.[choiceIndex];
  if (!choice) {
    return { state, message: '无效的事件选项。' };
  }

  const nextState = cloneState(state);
  applyEffectToState(nextState, choice.effect);
  nextState.currentEvent = null;
  nextState.log = [...nextState.log, `事件《${event.title}》：${choice.text}`];

  return {
    state: nextState,
    message: `${choice.text}`,
    outcome: evaluateState(nextState),
  };
}

export function startRandomEvent(state, event) {
  const nextState = cloneState(state);
  nextState.currentEvent = event;
  nextState.log = [...nextState.log, `朝堂风闻：${event.title}`];
  return {
    state: nextState,
    message: `触发事件：${event.title}`,
  };
}

export function endTurn(state) {
  const nextState = cloneState(state);
  nextState.player.discardPile.push(...nextState.player.hand.splice(0, nextState.player.hand.length));
  nextState.turn += 1;
  nextState.player.actionPoints = nextState.player.maxActionPoints;
  nextState.player.stats.power += 2;
  nextState.player.stats.reputation += 1;
  nextState.player.stats.wealth += 1;
  nextState.player.stats.popularity += 1;
  nextState.log = [...nextState.log, '回合结束，剩余手牌进入弃牌堆。'];
  drawCards(nextState.player, HAND_SIZE);

  const promotion = getPromotionCondition(nextState.player.rank);
  let promotionMessage = '';
  if (promotion && nextState.player.rank > 1) {
    const canPromote = Object.entries(promotion).every(
      ([key, required]) => nextState.player.stats[key] >= required
    );

    if (canPromote) {
      nextState.player.rank -= 1;
      promotionMessage = `你已晋升为${getRankName(nextState.player.rank)}。`;
    }
  }

  nextState.log = [
    ...nextState.log,
    `第${nextState.turn}回合开始。`,
    promotionMessage,
  ].filter(Boolean);

  return {
    state: nextState,
    message: promotionMessage || `新的一回合开始。已补充行动点，并抽取 ${HAND_SIZE} 张手牌。`,
    outcome: evaluateState(nextState),
  };
}
