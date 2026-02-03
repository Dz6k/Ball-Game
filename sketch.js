// --
const game = new Game();

// --

function setup() {
  game.start();
}

function draw() {
  background(220);
  if (game.state == "playing") {
    if (keyIsDown(65)) game.player.move(-1, 0); // A ←
    if (keyIsDown(68)) game.player.move(1, 0); // D →
    if (keyIsDown(87)) game.player.move(0, -1); // W ↑
    if (keyIsDown(83)) game.player.move(0, 1); // S ↓
  }
  game.update();
}
