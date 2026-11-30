const express = require("express");

const app = express();
const PORT = 3000;

const games = [
  { id: 1, name: "Tic-Tac-Toe", minPlayers: 1, maxPlayers: 2 },
  { id: 2, name: "Connect Four", minPlayers: 1, maxPlayers: 2 },
  { id: 3, name: "Rock Paper Scissors", minPlayers: 1, maxPlayers: 4 },
  { id: 4, name: "Memory Match", minPlayers: 1, maxPlayers: 4 },
  { id: 5, name: "Hangman", minPlayers: 1, maxPlayers: 4 },
]
const { createGame, makeMove } = require("./games/tictactoe");

let ticTacToe = createGame();

app.get("/api/tictactoe", (req, res) => {
  res.json(ticTacToe);
});

app.post("/api/tictactoe/move", express.json(), (req, res) => {
  const result = makeMove(ticTacToe, Number(req.body.position));
  if (!result.ok) {
    return res.status(400).json(result);
  }
  res.json(result.state);
}); 
;

app.get("/", (req, res) => {
  res.send("Game Arcade server is running");
});

app.get("/api/games", (req, res) => {
  res.json(games);
});

app.get("/api/games/:id", (req, res) => {
  const game = games.find((g) => g.id === Number(req.params.id));
  if (!game) {
    return res.status(404).json({ error: "Game not found" });
  }
  res.json(game);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});