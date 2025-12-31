import {GenericSorter} from "./GenericSorter.js";
import {BubbleSorter} from "./BubbleSorter.js";
import {CocktailSorter} from "./CocktailSorter.js";

export class SorterFactory {

    private sorters: Array<GenericSorter<number>>

    constructor() {
        this.sorters = new Array<GenericSorter<number>>()
        this.sorters.push(new BubbleSorter())
        this.sorters.push(new CocktailSorter())
    }

    getSorter(sorterName: string) {
        return this.sorters.find((sorter) => sorter.getName() === sorterName)
    }

    resetAll() {
        for (const sorter of this.sorters) {
            sorter.reset()
        }
    }
}