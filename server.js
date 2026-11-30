const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Game Arcade server is running");
});

app.get("/api/games", (req, res) => {
  const games = [
    { id: 1, name: "Tic-Tac-Toe", minPlayers: 1, maxPlayers: 2 },
    { id: 2, name: "Connect Four", minPlayers: 1, maxPlayers: 2 },
    { id: 3, name: "Rock Paper Scissors", minPlayers: 1, maxPlayers: 4 },
    { id: 4, name: "Memory Match", minPlayers: 1, maxPlayers: 4 },
    { id: 5, name: "Hangman", minPlayers: 1, maxPlayers: 4 },
  ];
  res.json(games);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});