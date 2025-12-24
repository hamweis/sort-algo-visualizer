import {GenericSorter} from "./GenericSorter.js";

export class CocktailSorter extends GenericSorter<number> {
    private swappedRight: boolean

    private swappedLeft: boolean
    private goingLeft: boolean

    constructor() {
        super();
        this.swappedRight = false
        this.swappedLeft = false
        this.goingLeft = false
    }

    getName(): string {
        return "CocktailSort"
    }

    nextSortStep() {
        if ((this.index < (this.arrayToSort.length - this.iteration)) && !this.goingLeft) {
            if (this.arrayToSort[this.index] > this.arrayToSort[this.index + 1]) {
                const storeValue = this.arrayToSort[this.index]
                this.arrayToSort[this.index] = this.arrayToSort[this.index + 1]
                this.arrayToSort[this.index + 1] = storeValue
                this.swappedRight = true
                this.lastIndexMoved = this.index
            }
            this.index++
        } else if (this.index > (this.iteration - 1)) {
            this.goingLeft = true
            if (this.arrayToSort[this.index] < this.arrayToSort[this.index - 1]) {
                const storeValue = this.arrayToSort[this.index]
                this.arrayToSort[this.index] = this.arrayToSort[this.index - 1]
                this.arrayToSort[this.index - 1] = storeValue
                this.swappedLeft = true
                this.lastIndexMoved = this.index
            }
            this.index--
        } else {
            this.goingLeft = false

            this.index = this.iteration
            this.iteration++
            if (!(this.swappedRight) && !(this.swappedLeft)) {
                this.setSorted(true)
            }
            this.swappedLeft = false
            this.swappedRight = false
        }
    }
}