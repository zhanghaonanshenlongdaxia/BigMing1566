// 游戏工具函数

// 获取官职名称
export function getRankName(rank) {
    const rankNames = {
        1: '一品大学士',
        2: '二品尚书',
        3: '三品侍郎',
        4: '四品知府',
        5: '五品知州',
        6: '六品知县',
        7: '七品主事',
        8: '八品典史',
        9: '九品巡检'
    };
    return rankNames[rank] || '未知官职';
}

// 获取卡牌类型名称
export function getCardTypeName(type) {
    const typeNames = {
        'memorial': '奏折类',
        'impeach': '弹劾类',
        'faction': '结党类',
        'reform': '改革类',
        'resource': '资源类'
    };
    return typeNames[type] || '未知类型';
}

// 格式化资源显示
export function formatResource(resource) {
    return {
        power: '权力',
        reputation: '声望',
        wealth: '财富',
        popularity: '民心'
    }[resource] || resource;
}

// 随机事件生成器
export function generateRandomEvent() {
    const events = [
        {
            title: '地方灾情',
            description: '你管辖的地区发生严重旱灾，百姓流离失所。',
            choices: [
                { text: '开仓放粮（消耗财富，增加民心）', effect: { wealth: -5, popularity: +10 } },
                { text: '隐瞒不报（保持现状）', effect: {} },
                { text: '向朝廷求援（可能影响声望）', effect: { reputation: -3, popularity: +5 } }
            ]
        },
        {
            title: '科举考试',
            description: '三年一度的科举考试即将举行，你需要选拔人才。',
            choices: [
                { text: '公正选拔（增加声望）', effect: { reputation: +8 } },
                { text: '接受贿赂（增加财富）', effect: { wealth: +10, reputation: -5 } },
                { text: '推荐亲信（增加权力）', effect: { power: +5, popularity: -3 } }
            ]
        },
        {
            title: '外敌入侵',
            description: '北方游牧民族侵犯边境，朝廷需要应对。',
            choices: [
                { text: '主战（消耗资源，可能增加声望）', effect: { wealth: -8, power: +5 } },
                { text: '主和（保持稳定）', effect: {} },
                { text: '建议防守（消耗较少）', effect: { wealth: -3, power: +2 } }
            ]
        }
    ];
    
    return events[Math.floor(Math.random() * events.length)];
}

// 派系效果计算
export function calculateFactionEffects(faction, playerStats) {
    const effects = {
        yan: {
            power: 5,
            wealth: 10,
            reputation: -5,
            popularity: -8
        },
        qing: {
            power: -3,
            wealth: -5,
            reputation: 10,
            popularity: 8
        },
        eunuch: {
            power: 3,
            wealth: 8,
            reputation: -3,
            popularity: -5
        },
        emperor: {
            power: 8,
            wealth: 5,
            reputation: 5,
            popularity: 3
        }
    };
    
    return effects[faction] || {};
}

// 晋升条件检查
export function checkPromotionConditions(player) {
    const conditions = {
        9: { power: 15, reputation: 15, wealth: 15, popularity: 15 }, // 九品升八品
        8: { power: 25, reputation: 25, wealth: 25, popularity: 25 }, // 八品升七品
        7: { power: 35, reputation: 35, wealth: 35, popularity: 35 }, // 七品升六品
        6: { power: 45, reputation: 45, wealth: 45, popularity: 45 }, // 六品升五品
        5: { power: 55, reputation: 55, wealth: 55, popularity: 55 }, // 五品升四品
        4: { power: 65, reputation: 65, wealth: 65, popularity: 65 }, // 四品升三品
        3: { power: 75, reputation: 75, wealth: 75, popularity: 75 }, // 三品升二品
        2: { power: 85, reputation: 85, wealth: 85, popularity: 85 }  // 二品升一品
    };
    
    const condition = conditions[player.rank];
    if (!condition) return false;
    
    return (
        player.stats.power >= condition.power &&
        player.stats.reputation >= condition.reputation &&
        player.stats.wealth >= condition.wealth &&
        player.stats.popularity >= condition.popularity
    );
}

// 卡牌效果应用
export function applyCardEffect(card, player, factions) {
    const effects = {
        'memorial': {
            power: 5,
            reputation: 2
        },
        'impeach': {
            power: -3,
            reputation: -5
        },
        'faction': {
            // 改善与随机派系的关系
            factionRelation: Math.floor(Math.random() * 10) + 1
        },
        'reform': {
            power: 2,
            reputation: 2,
            wealth: 2,
            popularity: 2
        }
    };
    
    const effect = effects[card.type];
    if (!effect) return;
    
    // 应用效果
    Object.keys(effect).forEach(key => {
        if (key === 'factionRelation') {
            // 随机选择一个派系改善关系
            const factionKeys = Object.keys(factions);
            const randomFaction = factionKeys[Math.floor(Math.random() * factionKeys.length)];
            factions[randomFaction].relation += effect[key];
        } else if (player.stats[key] !== undefined) {
            player.stats[key] += effect[key];
        }
    });
}

// 游戏状态检查
export function checkGameState(player, factions) {
    // 检查是否游戏结束
    if (player.stats.power <= 0) {
        return { gameOver: true, reason: '权力尽失，被罢官免职' };
    }
    
    if (player.stats.reputation <= 0) {
        return { gameOver: true, reason: '声名狼藉，无颜立于朝堂' };
    }
    
    if (player.stats.wealth <= 0) {
        return { gameOver: true, reason: '家财散尽，无法维持官场关系' };
    }
    
    if (player.stats.popularity <= 0) {
        return { gameOver: true, reason: '民心尽失，引发民变' };
    }
    
    // 检查是否晋升
    if (checkPromotionConditions(player)) {
        player.rank--;
        return { promoted: true, newRank: getRankName(player.rank) };
    }
    
    return { gameOver: false };
}