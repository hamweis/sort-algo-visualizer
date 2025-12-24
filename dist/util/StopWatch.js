export class StopWatch {
    constructor() {
        this.startingSecond = 0;
        this.stopSecond = 0;
    }
    start() {
        this.reset();
        this.startingSecond = Date.now();
    }
    stop() {
        this.stopSecond = Date.now();
        return this;
    }
    print() {
        console.log(`time elapsed: ${this.stopSecond - this.startingSecond}`);
    }
    store() {
        return this.stopSecond - this.startingSecond;
    }
    reset() {
        this.startingSecond = 0;
        this.stopSecond = 0;
    }
}
