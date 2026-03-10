import { chooseFaction, createInitialGameState, endTurn, useCard } from './state.js';

class MingCourtGame {
  constructor() {
    this.gameState = createInitialGameState();
  }

  chooseFaction(factionKey) {
    const result = chooseFaction(this.gameState, factionKey);
    this.gameState = result.state;
    return result;
  }

  useCard(cardId) {
    const result = useCard(this.gameState, cardId);
    this.gameState = result.state;
    return result;
  }

  endTurn() {
    const result = endTurn(this.gameState);
    this.gameState = result.state;
    return result;
  }

  exportGameState() {
    return JSON.stringify(this.gameState, null, 2);
  }

  importGameState(stateJson) {
    this.gameState = JSON.parse(stateJson);
    return this.gameState;
  }
}

window.game = new MingCourtGame();

export default MingCourtGame;