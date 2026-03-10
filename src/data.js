// 游戏数据配置

export const gameData = {
    // 官职系统
    ranks: [
        { id: 9, name: '九品巡检', power: 10, reputation: 10, wealth: 10, popularity: 10 },
        { id: 8, name: '八品典史', power: 15, reputation: 15, wealth: 15, popularity: 15 },
        { id: 7, name: '七品主事', power: 25, reputation: 25, wealth: 25, popularity: 25 },
        { id: 6, name: '六品知县', power: 35, reputation: 35, wealth: 35, popularity: 35 },
        { id: 5, name: '五品知州', power: 45, reputation: 45, wealth: 45, popularity: 45 },
        { id: 4, name: '四品知府', power: 55, reputation: 55, wealth: 55, popularity: 55 },
        { id: 3, name: '三品侍郎', power: 65, reputation: 65, wealth: 65, popularity: 65 },
        { id: 2, name: '二品尚书', power: 75, reputation: 75, wealth: 75, popularity: 75 },
        { id: 1, name: '一品大学士', power: 85, reputation: 85, wealth: 85, popularity: 85 }
    ],
    
    // 派系数据
    factions: {
        yan: {
            name: '严党',
            description: '权臣派系，以严嵩、严世蕃为首，权力集中，贪污腐败，但深得皇帝宠信',
            color: '#8b0000',
            initialPower: 40,
            effects: {
                power: 5,
                wealth: 10,
                reputation: -5,
                popularity: -8
            }
        },
        qing: {
            name: '清流',
            description: '改革派系，以徐阶、海瑞为首，清廉正直，锐意改革，深得民心',
            color: '#006400',
            initialPower: 30,
            effects: {
                power: -3,
                wealth: -5,
                reputation: 10,
                popularity: 8
            }
        },
        eunuch: {
            name: '宦官',
            description: '内廷派系，以吕芳、冯保为首，内廷势力，信息灵通，皇帝近臣',
            color: '#4b0082',
            initialPower: 25,
            effects: {
                power: 3,
                wealth: 8,
                reputation: -3,
                popularity: -5
            }
        },
        emperor: {
            name: '皇权',
            description: '皇帝派系，以嘉靖皇帝为首，皇权至上，平衡各方，最终裁决',
            color: '#d4af37',
            initialPower: 50,
            effects: {
                power: 8,
                wealth: 5,
                reputation: 5,
                popularity: 3
            }
        }
    },
    
    // 卡牌数据
    cards: [
        // 奏折类
        {
            id: 1,
            name: '奏折',
            type: 'memorial',
            cost: 2,
            description: '向皇帝上书，陈述政见',
            effect: {
                power: 5,
                reputation: 2
            }
        },
        {
            id: 2,
            name: '密奏',
            type: 'memorial',
            cost: 3,
            description: '秘密向皇帝汇报',
            effect: {
                power: 8,
                reputation: 1
            }
        },
        {
            id: 3,
            name: '题本',
            type: 'memorial',
            cost: 1,
            description: '正式公文上奏',
            effect: {
                power: 3,
                reputation: 3
            }
        },
        
        // 弹劾类
        {
            id: 4,
            name: '弹劾',
            type: 'impeach',
            cost: 3,
            description: '公开弹劾政敌',
            effect: {
                power: -3,
                reputation: -5
            }
        },
        {
            id: 5,
            name: '参奏',
            type: 'impeach',
            cost: 2,
            description: '参与弹劾',
            effect: {
                power: -2,
                reputation: -3
            }
        },
        {
            id: 6,
            name: '检举',
            type: 'impeach',
            cost: 4,
            description: '检举贪污腐败',
            effect: {
                power: -5,
                reputation: -8
            }
        },
        
        // 结党类
        {
            id: 7,
            name: '结党',
            type: 'faction',
            cost: 1,
            description: '建立派系关系',
            effect: {
                factionRelation: 5
            }
        },
        {
            id: 8,
            name: '拉拢',
            type: 'faction',
            cost: 2,
            description: '拉拢其他官员',
            effect: {
                factionRelation: 8
            }
        },
        {
            id: 9,
            name: '联盟',
            type: 'faction',
            cost: 3,
            description: '建立政治联盟',
            effect: {
                factionRelation: 12
            }
        },
        
        // 改革类
        {
            id: 10,
            name: '改革',
            type: 'reform',
            cost: 4,
            description: '推行新政改革',
            effect: {
                power: 2,
                reputation: 2,
                wealth: 2,
                popularity: 2
            }
        },
        {
            id: 11,
            name: '变法',
            type: 'reform',
            cost: 5,
            description: '推行重大变法',
            effect: {
                power: 3,
                reputation: 3,
                wealth: 3,
                popularity: 3
            }
        },
        {
            id: 12,
            name: '整顿',
            type: 'reform',
            cost: 3,
            description: '整顿吏治',
            effect: {
                power: 1,
                reputation: 4,
                wealth: 1,
                popularity: 4
            }
        }
    ],
    
    // 历史事件
    events: [
        {
            id: 1,
            title: '改稻为桑',
            description: '朝廷推行改稻为桑政策，要求浙江农民改种桑树',
            choices: [
                {
                    text: '严格执行（增加权力，减少民心）',
                    effect: { power: 10, popularity: -15 }
                },
                {
                    text: '适度执行（平衡各方）',
                    effect: { power: 5, popularity: -5 }
                },
                {
                    text: '为民请命（减少权力，增加民心）',
                    effect: { power: -10, popularity: 15 }
                }
            ]
        },
        {
            id: 2,
            title: '浙江贪腐案',
            description: '浙江发生重大贪腐案件，涉及多名官员',
            choices: [
                {
                    text: '严查到底（增加声望，可能得罪权贵）',
                    effect: { reputation: 15, power: -5 }
                },
                {
                    text: '从轻处理（保持现状）',
                    effect: { reputation: -5, power: 5 }
                },
                {
                    text: '包庇隐瞒（增加财富，严重损害声望）',
                    effect: { wealth: 20, reputation: -20 }
                }
            ]
        },
        {
            id: 3,
            title: '海瑞上疏',
            description: '海瑞上疏批评皇帝，引发朝堂震动',
            choices: [
                {
                    text: '支持海瑞（增加声望，得罪皇帝）',
                    effect: { reputation: 20, power: -10 }
                },
                {
                    text: '反对海瑞（增加权力，损害声望）',
                    effect: { power: 10, reputation: -15 }
                },
                {
                    text: '保持中立（各方都不满意）',
                    effect: { reputation: -5, power: -5 }
                }
            ]
        }
    ],
    
    // 随机事件
    randomEvents: [
        {
            title: '地方灾情',
            description: '你管辖的地区发生严重旱灾，百姓流离失所',
            choices: [
                {
                    text: '开仓放粮（消耗财富，增加民心）',
                    effect: { wealth: -10, popularity: 15 }
                },
                {
                    text: '隐瞒不报（保持现状）',
                    effect: { popularity: -5 }
                },
                {
                    text: '向朝廷求援（可能影响声望）',
                    effect: { reputation: -5, popularity: 10 }
                }
            ]
        },
        {
            title: '科举考试',
            description: '三年一度的科举考试即将举行，你需要选拔人才',
            choices: [
                {
                    text: '公正选拔（增加声望）',
                    effect: { reputation: 10 }
                },
                {
                    text: '接受贿赂（增加财富）',
                    effect: { wealth: 15, reputation: -8 }
                },
                {
                    text: '推荐亲信（增加权力）',
                    effect: { power: 8, popularity: -5 }
                }
            ]
        },
        {
            title: '外敌入侵',
            description: '北方游牧民族侵犯边境，朝廷需要应对',
            choices: [
                {
                    text: '主战（消耗资源，可能增加声望）',
                    effect: { wealth: -15, power: 10 }
                },
                {
                    text: '主和（保持稳定）',
                    effect: { reputation: -5 }
                },
                {
                    text: '建议防守（消耗较少）',
                    effect: { wealth: -5, power: 5 }
                }
            ]
        }
    ]
};

// 获取官职名称
export function getRankName(rankId) {
    const rank = gameData.ranks.find(r => r.id === rankId);
    return rank ? rank.name : '未知官职';
}

// 获取派系信息
export function getFactionInfo(factionKey) {
    return gameData.factions[factionKey] || null;
}

// 获取卡牌信息
export function getCardInfo(cardId) {
    return gameData.cards.find(card => card.id === cardId) || null;
}

// 获取随机事件
export function getRandomEvent() {
    const events = gameData.randomEvents;
    return events[Math.floor(Math.random() * events.length)];
}

// 获取历史事件
export function getHistoricalEvent(eventId) {
    return gameData.events.find(event => event.id === eventId) || null;
}

// 获取所有派系
export function getAllFactions() {
    return Object.entries(gameData.factions).map(([key, faction]) => ({
        key,
        ...faction
    }));
}

// 获取所有卡牌
export function getAllCards() {
    return gameData.cards;
}

// 获取晋升条件
export function getPromotionCondition(currentRank) {
    const nextRank = gameData.ranks.find(r => r.id === currentRank - 1);
    return nextRank ? {
        power: nextRank.power,
        reputation: nextRank.reputation,
        wealth: nextRank.wealth,
        popularity: nextRank.popularity
    } : null;
}