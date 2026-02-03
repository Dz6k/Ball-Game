class Player {
  constructor() {
    this.xlimit = Config.width;
    this.ylimit = Config.height;
    this.x = Config.width / 2;
    this.y = Config.height / 2;
    this.pontos = 0;
    this.raio = 10;
    this.velociade = 10;
  }

  getCoord() {
    return { x: this.x, y: this.y };
  }

  move(x, y) {
    const xOffset = x * 4;
    const yOffset = y * 4;

    if (this.x + xOffset >= Config.width) return;
    if (this.x + xOffset <= 0) return;
    if (this.y + yOffset >= Config.height) return;
    if (this.y + yOffset <= 0) return;

    this.x += x * 4;
    this.y += y * 4;
  }

  draw() {
    fill(0, 0, 255);
    circle(this.x, this.y, this.raio * 2);
  }
  collide(data) {
    if (dist(data.x, data.y, this.x, this.y) < data.r + this.raio) {
      return true;
    }
    return false;
  }

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
