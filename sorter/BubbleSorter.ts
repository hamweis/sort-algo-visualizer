import {GenericSorter} from "./GenericSorter.js";

export class BubbleSorter extends GenericSorter<number> {

    private swapped: boolean

    constructor() {
        super();
        this.swapped = false
    }

    nextSortStep(): void {
        if ((this.index < (this.arrayToSort.length - this.iteration))) {
            if (this.arrayToSort[this.index] > this.arrayToSort[this.index + 1]) {
                const storeValue = this.arrayToSort[this.index]
                this.arrayToSort[this.index] = this.arrayToSort[this.index + 1]
                this.arrayToSort[this.index + 1] = storeValue
                this.swapped = true
                this.lastIndexMoved = this.index
            }
            this.index++
        } else {
            this.index = 0
            this.iteration++
            if (!(this.swapped)) {
                this.setSorted(true)
            }
            this.swapped = false
        }
    }

    getName(): string {
        return "BubbleSort";
    }
}