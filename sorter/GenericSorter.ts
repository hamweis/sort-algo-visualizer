export abstract class GenericSorter<T> {

    private sorted: boolean
    arrayToSort: T[]
    iteration: number
    index: number
    lastIndexMoved: number

    protected constructor() {
        this.sorted = false
        this.iteration = 1
        this.index = 0
        this.arrayToSort = []
        this.lastIndexMoved = 0
    }

    abstract getName(): string;

    abstract nextSortStep(): void;

    setArray(unsortedArray: T[]): void {
        this.arrayToSort = unsortedArray
        this.sorted = false
        this.iteration = 1
        this.index = 0
    }

    getLastIndexMoved(): number {
        return this.lastIndexMoved
    }

    getArray(): T[] {
        return this.arrayToSort
    }

    setSorted(newValue: boolean) {
        this.sorted = newValue
    }

    isSorted() {
        return this.sorted
    }

    reset() {
        // this.sorted = true
        this.arrayToSort = []
    }
}