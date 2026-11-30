function createGame() {
  return {
    board: Array(9).fill(null),
    currentPlayer: "X",
    winner: null,
    isOver: false,
  };
}

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function makeMove(state, position) {
  if (state.isOver || state.board[position] !== null) {
    return { ok: false, error: "Invalid move" };
  }

  state.board[position] = state.currentPlayer;

  for (const [a, b, c] of LINES) {
    const v = state.board[a];
    if (v && v === state.board[b] && v === state.board[c]) {
      state.winner = v;
      state.isOver = true;
    }
  }

  if (!state.isOver && state.board.every((cell) => cell !== null)) {
    state.isOver = true;
  }

  state.currentPlayer = state.currentPlayer === "X" ? "O" : "X";
  return { ok: true, state };
}

module.exports = { createGame, makeMove };