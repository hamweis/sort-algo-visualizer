var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a, _b;
import { createRandomArray } from "./util-misc/Sort.js";
import { SorterFactory } from "./sorter/SorterFactory.js";
const listDiv = document.querySelector("#list-div");
const generateRandomButton = (_a = document.querySelector("#generateRandom")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
    unsortedArray = createRandomArray(getLengthInput(), height);
    drawCanvas(unsortedArray, undefined);
});
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const sorterFactory = new SorterFactory();
const height = window.innerHeight - 50;
const width = window.innerWidth - 50;
const sortButton = (_b = document.querySelector("#sort")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    const sorter = sorterFactory.getSorter(getSortAlgorithmInput());
    sorter === null || sorter === void 0 ? void 0 : sorter.setArray(unsortedArray);
    console.log(`starting array: ${sorter.getArray()}`);
    let unsorted = !(sorter.isSorted());
    while (unsorted) {
        drawCanvas(sorter.getArray(), sorter.getLastIndexMoved());
        yield delay(5);
        sorter.nextSortStep();
        unsorted = !(sorter.isSorted());
    }
    console.log(`done`);
    drawCanvas(sorter.getArray(), undefined);
    unsorted = false;
}));
let unsortedArray = [];
const defaultArraySize = 65;
function drawCanvas(list, lastIndexMoved) {
    let currentCanvas = listDiv === null || listDiv === void 0 ? void 0 : listDiv.querySelector("canvas");
    if (currentCanvas) {
        listDiv === null || listDiv === void 0 ? void 0 : listDiv.removeChild(currentCanvas);
    }
    currentCanvas = document.createElement("canvas");
    currentCanvas.width = width;
    currentCanvas.height = height;
    for (let index = 0; index < list.length; index++) {
        const element = list[index];
        const context2d = currentCanvas.getContext("2d");
        if (lastIndexMoved && lastIndexMoved === index) {
            context2d.fillStyle = "red";
        }
        else {
            context2d.fillStyle = "blue";
        }
        context2d.fillRect(((width / getLengthInput()) * index), height, Math.round(width / getLengthInput()), -(element + 1));
    }
    listDiv === null || listDiv === void 0 ? void 0 : listDiv.append(currentCanvas);
}
function getLengthInput() {
    const userInput = document.querySelector("#amount").value;
    if (userInput) {
        return parseInt(userInput);
    }
    else {
        return defaultArraySize;
    }
}
function getSortAlgorithmInput() {
    return document.querySelector("select").value.toString();
}
