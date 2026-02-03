class Game {
  constructor() {
    this.maxBalls = 10;
    this.player = null;
    this.time = 40 * 1000;
    this.state = "finished";
    this.scoreLimit = 100;
    this.balls = [];
    this.timer = new Timer();
  }

  #createEnemies() {
    for (let i = 0; i < this.maxBalls; i++) {
      const ball_ojb = new Ball();
      this.balls.push(ball_ojb);
    }
  }

  #addMoreenemies() {
    // debugger;
    if (this.balls.length < this.maxBalls + 1) {
      const newObj = new Ball();
      this.balls.push(newObj);
    }
  }
  start() {
    if (this.state === "playing") return;
    this.draw();
    this.player = new Player();
    this.#createEnemies();
    this.state = "playing";
    this.timer.init();
  }

  update() {
    if (this.time <= this.timer.getMs()) {
      fill("ORANGE");
      textSize(40);
      textAlign(CENTER);
      textStyle(BOLDITALIC);
      text(
        `Game Over! Voce fez ${this.player.pontos} Pontos.`,
        Config.width / 2,
        Config.height / 2,
      );
      this.state = "finished";
      return;
    }

    this.player.draw();

    if (this.balls.length === 0 || this.scoreLimit === this.player.pontos) {
      fill("black");
      textSize(40);
      textAlign(CENTER);
      textStyle(BOLDITALIC);
      text("Voce Ganhou", Config.width / 2, Config.height / 2);
      this.balls = [];
      this.state = "finished";
      this.timer.stop();
    }

    this.balls = this.balls.filter((ball) => {
      const collided = this.player.collide(ball);

      if (collided) {
        this.player.raio++;
        this.player.pontos++;
        return false; // remove do array
      }

      ball.draw();
      return true; // mantém no array
    });

    this.#addMoreenemies();
    // console.log(this.balls);
  }

  draw() {
    createCanvas(Config.width, Config.height);
  }
}
