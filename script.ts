import {createRandomArray} from "./util-misc/Sort.js";
import {SorterFactory} from "./sorter/SorterFactory.js";

const listDiv = document.querySelector("#list-div")

const generateRandomButton = document.querySelector("#generateRandom")?.addEventListener("click", async () => {
    unsortedArray = <number[]>createRandomArray(getLengthInput(), height)
    sorterFactory.resetAll()
    await delay(5)
    console.log("drawing new list")
    drawCanvas(unsortedArray)
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const sorterFactory = new SorterFactory()

const height: number = window.innerHeight - 80
const width: number = window.innerWidth - 80

const sortButton = document.querySelector("#sort")?.addEventListener("click", async () => {
    const sorter = sorterFactory.getSorter(getSortAlgorithmInput())
    sorter?.setArray(unsortedArray)
    console.log(`starting array: ${sorter!.getArray()}`)
    while (!(sorter!.isSorted())) {
        await delay(5)
        if (sorter?.getArray().length != 0) {
            drawCanvas(sorter!.getArray(), sorter!.getLastIndexMoved())
        }
        sorter!.nextSortStep()
    }
    console.log(`done`)
    if (sorter?.getArray().length != 0) {
        console.log("drawing old list")
        await delay(5)
        drawCanvas(sorter!.getArray())
    }
})

let unsortedArray: number[] = []
const defaultArraySize = 65

function drawCanvas(list: number[], lastIndexMoved: number | undefined = undefined) {
    let currentCanvas = listDiv?.querySelector("canvas")
    if (currentCanvas) {
        listDiv?.removeChild(currentCanvas)
    }
    currentCanvas = document.createElement("canvas")
    currentCanvas.width = width
    currentCanvas.height = height
    const length = list.length
    for (let index = 0; index < length; index++) {
        const element = list[index]
        const context2d = currentCanvas.getContext("2d")
        if (lastIndexMoved && lastIndexMoved === index) {
            context2d!.fillStyle = "red"
        } else {
            context2d!.fillStyle = "blue"
        }
        context2d!.fillRect(((width / length) * index), height, Math.round(width / length), -(element + 1))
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