class Timer {
  constructor() {
    this.startTime = null;
    this.running = false;
  }

  init() {
    this.startTime = performance.now();
    this.running = true;
  }

  getMs() {
    if (!this.running || this.startTime === null) return 0;
    return performance.now() - this.startTime;
  }

  stop() {
    this.running = false;
  }
}
