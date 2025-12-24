import {createRandomArray} from "./util-misc/Sort.js";
import {SorterFactory} from "./sorter/SorterFactory.js";

const listDiv = document.querySelector("#list-div")

const generateRandomButton = document.querySelector("#generateRandom")?.addEventListener("click", () => {
    unsortedArray = <number[]>createRandomArray(getLengthInput(), height)
    drawCanvas(unsortedArray, undefined)
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const sorterFactory = new SorterFactory()

const height: number = window.innerHeight - 50
const width: number = window.innerWidth - 50

const sortButton = document.querySelector("#sort")?.addEventListener("click", async () => {
    const sorter = sorterFactory.getSorter(getSortAlgorithmInput())
    sorter?.setArray(unsortedArray)
    console.log(`starting array: ${sorter!.getArray()}`)
    let unsorted = !(sorter!.isSorted())
    while (unsorted) {
        drawCanvas(sorter!.getArray(), sorter!.getLastIndexMoved())
        await delay(5)
        sorter!.nextSortStep()
        unsorted = !(sorter!.isSorted())
    }
    console.log(`done`)
    drawCanvas(sorter!.getArray(), undefined)
    unsorted = false
})

let unsortedArray: number[] = []
const defaultArraySize = 65

function drawCanvas(list: number[], lastIndexMoved: number | undefined) {
    let currentCanvas = listDiv?.querySelector("canvas")
    if (currentCanvas) {
        listDiv?.removeChild(currentCanvas)
    }
    currentCanvas = document.createElement("canvas")
    currentCanvas.width = width
    currentCanvas.height = height

    for (let index = 0; index < list.length; index++) {
        const element = list[index]
        const context2d = currentCanvas.getContext("2d")
        if (lastIndexMoved && lastIndexMoved === index) {
            context2d!.fillStyle = "red"
        } else {
            context2d!.fillStyle = "blue"
        }
        context2d!.fillRect(((width / getLengthInput()) * index), height, Math.round(width / getLengthInput()), -(element + 1))
    }
    listDiv?.append(currentCanvas)
}

function getLengthInput(): number {
    const userInput = (<HTMLInputElement>document.querySelector("#amount")).value
    if (userInput) {
        return parseInt(userInput)
    } else {
        return defaultArraySize
    }
}

function getSortAlgorithmInput(): string {
    return (<HTMLSelectElement>document.querySelector("select")).value.toString()
}