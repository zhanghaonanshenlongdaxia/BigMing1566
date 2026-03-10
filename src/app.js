import Phaser from 'phaser';
import { getAllFactions, getRandomEvent, getRankName } from './data.js';
import { applyEventChoice, chooseFaction, createInitialGameState, endTurn, startRandomEvent, useCard } from './state.js';

const backgroundSvg = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAyNCIgaGVpZ2h0PSI3NjgiIHZpZXdCb3g9IjAgMCAxMDI0IDc2OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAyNCIgaGVpZ2h0PSI3NjgiIGZpbGw9IiMxYTFhMmUiLz48cGF0aCBkPSJNLTQwOC41MDEgMTI5LjkzNEMtNDYxLjA1MyAxMjEuMjc4IC00OTIuNTQ3IDY3LjY1MDggLTQ3Ny4wNDQgMjIuMDE1OEMtNDYxLjU0MSAtMjMuNjE5MiAtNDAyLjQ1NyAtNDcuMTAyNCAtMzQ5LjkwNSAtMzguNDQ2NEMtMjk3LjM1MyAtMjkuNzkwNCAtMjY1Ljg1OSAyMy44MzY4IC0yODEuMzYyIDY5LjQ3MThDLTI5Ni44NjUgMTE1LjEwNyAtMzU1Ljk0OSAxMzguNTkgLTQwOC41MDEgMTI5LjkzNFoiIGZpbGw9IiMyNzMxNDciLz48cGF0aCBkPSJNMTE1NS44OSA2NDkuOTQ0QzExMDEuMzcgNjU5LjI4NCAxMDY3LjI4IDcxNC4yMzggMTA4My4xOCA3NjEuMDE1QzEwOTkuMDggODA3Ljc5MiAxMTYxLjk5IDgyOC4xMDEgMTIxNi41MSA4MTguNzYxQzEyNzEuMDMgODA5LjQyMSAxMzA1LjEyIDc1NC40NjcgMTI4OS4yMiA3MDcuNjlDMTI3My4zMiA2NjAuOTEzIDEyMTAuNDEgNjQwLjYwNCAxMTU1Ljk4IDY0OS45NDRaIiBmaWxsPSIjMjczMTQ3Ii8+PC9zdmc+';
const cardBackSvg = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIzMDAiIHJ4PSIxNSIgZmlsbD0iIzE2MjEzZSIvPjxyZWN0IHg9IjUiIHk9IjUiIHdpZHRoPSIxOTAiIGhlaWdodD0iMjkwIiByeD0iMTAiIGZpbGw9IiMyNzMxNDciLz48cGF0aCBkPSJNNTAgNzVMMTUwIDc1TTUwIDEyNUwxNTAgMTI1TTUwIDE3NUwxNTAgMTc1IiBzdHJva2U9IiNiODg2MGIiIHN0cm9rZS13aWR0aD0iMiIvPjx0ZXh0IHg9IjEwMCIgeT0iMjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTRjNzk5IiBmb250LWZhbWlseT0iU2ltU3VuIiBmb250LXNpemU9IjE0Ij7lrqLmiLc8L3RleHQ+PC9zdmc+';
const buttonSvg = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMTUwIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iNTAiIHJ4PSIxMCIgZmlsbD0iIzI3MzE0NyIvPjxyZWN0IHg9IjIiIHk9IjIiIHdpZHRoPSIxNDYiIGhlaWdodD0iNDYiIHJ4PSI4IiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNiODg2MGIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNkNGFmMzciLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4=';

class CourtScene extends Phaser.Scene {
  constructor() {
    super('CourtScene');
  }

  preload() {
    this.load.image('background', backgroundSvg);
    this.load.image('card-back', cardBackSvg);
    this.load.image('button-bg', buttonSvg);
  }

  create() {
    this.gameState = createInitialGameState();
    this.ui = {};
    this.activeModal = null;

    this.add.image(512, 384, 'background');
    this.add.text(512, 76, '大明官场风云', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '42px',
      color: '#d4af37',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4,
    }).setOrigin(0.5);

    this.add.text(512, 122, '第一阶段重构版 · Phaser 主入口 + 外置数据', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '18px',
      color: '#c9b18b',
    }).setOrigin(0.5);

    this.createPanels();
    this.refreshUI();
    this.showInfoDialog(
      '入仕启程',
      '你已进入官场原型的第一阶段重构版本。当前重点是统一数据源、收敛状态逻辑，并为下一步完整主循环铺路。',
      [{ label: '开始', onClick: () => {} }]
    );
  }

  createPanels() {
    this.ui.playerPanel = this.createPanel(206, 250, 350, 220, '官员信息');
    this.ui.factionPanel = this.createPanel(818, 250, 350, 220, '派系势力');
    this.ui.turnPanel = this.createPanel(512, 250, 170, 90, '回合');
    this.ui.cardPanel = this.createPanel(512, 545, 900, 220, '手牌');
    this.ui.logPanel = this.createPanel(512, 700, 900, 90, '廷议记录');

    this.ui.playerText = this.add.text(78, 206, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '18px',
      color: '#e6d5b8',
      lineSpacing: 8,
    });

    this.ui.factionText = this.add.text(690, 206, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '16px',
      color: '#e6d5b8',
      lineSpacing: 8,
      wordWrap: { width: 256 },
    });

    this.ui.turnText = this.add.text(512, 266, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '24px',
      color: '#f3d27a',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.ui.turnSubText = this.add.text(512, 300, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '15px',
      color: '#d8c5a0',
      align: 'center',
      lineSpacing: 6,
    }).setOrigin(0.5);

    this.ui.logText = this.add.text(84, 704, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '16px',
      color: '#dcc9a0',
      wordWrap: { width: 840 },
      lineSpacing: 6,
    });

    this.ui.eventText = this.add.text(512, 346, '', {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '15px',
      color: '#d9c48d',
      align: 'center',
      wordWrap: { width: 220 },
      lineSpacing: 6,
    }).setOrigin(0.5, 0.5);

    this.ui.cardSlots = this.add.container(0, 0);

    this.createButton(250, 650, '选择派系', () => this.openFactionDialog());
    this.createButton(512, 650, '结束回合', () => this.handleAction(endTurn(this.gameState)));
    this.createButton(774, 650, '随机事件', () => this.openRandomEvent());
  }

  createPanel(x, y, width, height, title) {
    const bg = this.add.rectangle(x, y, width, height, 0x16213e, 0.76).setStrokeStyle(2, 0xb8860b);
    const heading = this.add.text(x, y - height / 2 + 22, title, {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '22px',
      color: '#d4af37',
      fontStyle: 'bold',
    }).setOrigin(0.5, 0.5);
    return { bg, heading };
  }

  createButton(x, y, label, onClick) {
    const bg = this.add.image(x, y, 'button-bg').setDisplaySize(200, 54).setInteractive({ useHandCursor: true });
    const text = this.add.text(x, y, label, {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '20px',
      color: '#1a1a2e',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    bg.on('pointerdown', () => {
      if (this.activeModal) return;
      onClick();
    });
    return { bg, text };
  }

  refreshUI() {
    const { player, factions, turn, log } = this.gameState;

    this.ui.playerText.setText([
      `姓名：${player.name}`,
      `官职：${getRankName(player.rank)}`,
      `派系：${player.faction ? factions[player.faction].name : '未选择'}`,
      '',
      `权力：${player.stats.power}`,
      `声望：${player.stats.reputation}`,
      `财富：${player.stats.wealth}`,
      `民心：${player.stats.popularity}`,
      `行动点：${player.actionPoints}/${player.maxActionPoints}`,
    ]);

    this.ui.factionText.setText(
      Object.entries(factions).map(([key, faction]) => {
        const selected = player.faction === key ? '【已加入】' : '';
        return `${faction.name}${selected}\n势力：${faction.power}  关系：${faction.relation}`;
      })
    );

    this.ui.turnText.setText(`第 ${turn} 回合`);
    this.ui.turnSubText.setText([
      `抽牌堆：${player.drawPile.length}    弃牌堆：${player.discardPile.length}`,
      `手牌：${player.hand.length}    初始牌组：${player.deck.length}`,
    ]);
    this.ui.eventText.setText(
      this.gameState.currentEvent
        ? `当前事件\n${this.gameState.currentEvent.title}`
        : '当前无待处理事件\n可选择派系、出牌或触发随机事件'
    );
    this.ui.logText.setText(log.slice(-3).join('\n'));
    this.renderCards();
  }

  renderCards() {
    this.ui.cardSlots.removeAll(true);
    const cards = this.gameState.player.hand;

    if (cards.length === 0) {
      const empty = this.add.text(512, 546, '当前没有手牌。点击“结束回合”将弃牌并重新抽取 4 张。', {
        fontFamily: 'SimSun, STKaiti',
        fontSize: '18px',
        color: '#c9b18b',
      }).setOrigin(0.5);
      this.ui.cardSlots.add(empty);
      return;
    }

    const gap = 150;
    const startX = 512 - ((cards.length - 1) * gap) / 2;

    cards.forEach((card, index) => {
      const x = startX + index * gap;
      const bg = this.add.image(x, 546, 'card-back').setDisplaySize(124, 176).setInteractive({ useHandCursor: true });
      const name = this.add.text(x, 494, card.name, {
        fontFamily: 'SimSun, STKaiti',
        fontSize: '18px',
        color: '#f3d27a',
        fontStyle: 'bold',
      }).setOrigin(0.5);
      const type = this.add.text(x, 524, `${card.type} · 消耗${card.cost}`, {
        fontFamily: 'SimSun, STKaiti',
        fontSize: '13px',
        color: '#d8c5a0',
      }).setOrigin(0.5);
      const desc = this.add.text(x, 566, `${card.description}\n效果：${this.describeEffect(card.effect)}`, {
        fontFamily: 'SimSun, STKaiti',
        fontSize: '12px',
        color: '#e6d5b8',
        align: 'center',
        wordWrap: { width: 96 },
        lineSpacing: 4,
      }).setOrigin(0.5);

      bg.on('pointerdown', () => {
        if (this.activeModal) return;
        this.handleAction(useCard(this.gameState, card.id));
      });

      this.ui.cardSlots.add([bg, name, type, desc]);
    });
  }

  handleAction(result) {
    if (!result) return;
    this.gameState = result.state;
    this.refreshUI();

    if (result.outcome?.gameOver) {
      this.showInfoDialog('仕途终结', result.outcome.reason, [{ label: '知道了', onClick: () => {} }]);
      return;
    }

    if (result.outcome?.win) {
      this.showInfoDialog('权倾朝野', result.outcome.reason, [{ label: '继续观望', onClick: () => {} }]);
      return;
    }

    if (result.message) {
      this.showInfoDialog('廷议结果', result.message, [{ label: '继续', onClick: () => {} }]);
    }
  }

  openFactionDialog() {
    const options = getAllFactions().map((faction) => ({
      label: faction.name,
      onClick: () => this.handleAction(chooseFaction(this.gameState, faction.key)),
      description: `${faction.description}\n初始效果：权力${this.formatSigned(faction.effects.power)} / 声望${this.formatSigned(faction.effects.reputation)} / 财富${this.formatSigned(faction.effects.wealth)} / 民心${this.formatSigned(faction.effects.popularity)}`,
    }));

    this.showChoiceDialog('选择派系', '确定你在官场中的第一层依附关系。', options);
  }

  openRandomEvent() {
    const event = getRandomEvent();
    const started = startRandomEvent(this.gameState, event);
    this.gameState = started.state;
    this.refreshUI();

    this.showChoiceDialog(
      event.title,
      event.description,
      event.choices.map((choice, index) => ({
        label: `选项 ${index + 1}`,
        description: `${choice.text}\n影响：${this.describeEffect(choice.effect)}`,
        onClick: () => this.handleAction(applyEventChoice(this.gameState, event, index)),
      }))
    );
  }

  showInfoDialog(title, body, buttons) {
    this.showChoiceDialog(
      title,
      body,
      buttons.map((button) => ({
        label: button.label,
        onClick: button.onClick,
      }))
    );
  }

  showChoiceDialog(title, body, options) {
    if (this.activeModal) {
      this.activeModal.forEach((item) => item.destroy());
      this.activeModal = null;
    }

    const overlay = this.add.rectangle(512, 384, 1024, 768, 0x05070d, 0.7).setInteractive();
    const panel = this.add.rectangle(512, 384, 720, 420, 0x1a1a2e, 0.96).setStrokeStyle(3, 0xb8860b);
    const heading = this.add.text(512, 228, title, {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '30px',
      color: '#d4af37',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    const content = this.add.text(512, 292, body, {
      fontFamily: 'SimSun, STKaiti',
      fontSize: '18px',
      color: '#e6d5b8',
      align: 'center',
      wordWrap: { width: 560 },
      lineSpacing: 8,
    }).setOrigin(0.5, 0);

    const nodes = [overlay, panel, heading, content];
    options.forEach((option, index) => {
      const y = 380 + index * 70;
      const bg = this.add.image(512, y, 'button-bg').setDisplaySize(260, 52).setInteractive({ useHandCursor: true });
      const label = this.add.text(512, y, option.label, {
        fontFamily: 'SimSun, STKaiti',
        fontSize: '18px',
        color: '#1a1a2e',
        fontStyle: 'bold',
      }).setOrigin(0.5);
      const desc = option.description
        ? this.add.text(512, y + 28, option.description, {
            fontFamily: 'SimSun, STKaiti',
            fontSize: '13px',
            color: '#d4c29a',
            align: 'center',
            wordWrap: { width: 520 },
          }).setOrigin(0.5, 0)
        : null;

      bg.on('pointerdown', () => {
        this.activeModal?.forEach((item) => item.destroy());
        this.activeModal = null;
        option.onClick?.();
      });

      nodes.push(bg, label);
      if (desc) nodes.push(desc);
    });

    this.activeModal = nodes;
  }

  formatSigned(value) {
    return value >= 0 ? `+${value}` : `${value}`;
  }

  describeEffect(effect) {
    return Object.entries(effect || {})
      .map(([key, value]) => `${key}${this.formatSigned(value)}`)
      .join(' / ');
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 1024,
  height: 768,
  parent: 'game-canvas',
  backgroundColor: '#0a0a1a',
  scene: [CourtScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
});
