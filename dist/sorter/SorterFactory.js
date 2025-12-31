import {BubbleSorter} from "./BubbleSorter.js";
import {CocktailSorter} from "./CocktailSorter.js";

export class SorterFactory {
    constructor() {
        this.sorters = new Array();
        this.sorters.push(new BubbleSorter());
        this.sorters.push(new CocktailSorter());
    }

    getSorter(sorterName) {
        return this.sorters.find((sorter) => sorter.getName() === sorterName);
    }

    resetAll() {
        for (const sorter of this.sorters) {
            sorter.reset();
        }
    }
}
