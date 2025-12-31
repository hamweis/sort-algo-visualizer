export class GenericSorter {
    constructor() {
        this.sorted = false;
        this.iteration = 1;
        this.index = 0;
        this.arrayToSort = [];
        this.lastIndexMoved = 0;
    }
    setArray(unsortedArray) {
        this.arrayToSort = unsortedArray;
        this.sorted = false;
        this.iteration = 1;
        this.index = 0;
    }
    getLastIndexMoved() {
        return this.lastIndexMoved;
    }
    getArray() {
        return this.arrayToSort;
    }
    setSorted(newValue) {
        this.sorted = newValue;
    }
    isSorted() {
        return this.sorted;
    }
    reset() {
        // this.sorted = true
        this.arrayToSort = [];
    }
}
