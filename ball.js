class Ball {
  constructor() {
    this.x = Math.floor(Math.random() * Config.width);
    this.y = Math.floor(Math.random() * Config.height);
    this.vx = Math.cos(Math.floor(Math.random() * 100)) * Config.speed;
    this.vy = Math.sin(Math.floor(Math.random() * 100)) * Config.speed;
    this.r = Config.radius;
  }
  draw() {
    noStroke();
    fill(255, 0, 0);
    circle(this.x, this.y, this.r * 2);
    this.update();
  }

  getCoord() {
    return { x: this.x, y: this.y };
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // colisão esquerda / direita
    if (this.x - this.r <= 0 || this.x + this.r >= Config.width) {
      this.vx *= -1; // retorna no angulo inverso ( entra 20, sai -20)
    }

    // colisão cima / baixo
    if (this.y - this.r <= 0 || this.y + this.r >= Config.height) {
      this.vy *= -1;
    }
  }
}
