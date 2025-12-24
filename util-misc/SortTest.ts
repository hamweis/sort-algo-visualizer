import {bubbleSort, cocktailSort, createRandomArray} from "./Sort";
import {StopWatch} from "./StopWatch";

const testUnsorted = createRandomArray(45, 1000)

const unevenUnsorted = [...createRandomArray(40, 200), ...createRandomArray(40, 10)]

const stopwatch = new StopWatch()
stopwatch.start()
const sorted = bubbleSort(testUnsorted)
const bubbleTime = stopwatch.stop().store()

stopwatch.start()
const sorted2 = cocktailSort(testUnsorted)
const cocktailTime = stopwatch.stop().store()

console.log(`bubble took: ${bubbleTime}, cocktail took ${cocktailTime}`)
console.log("########################")

stopwatch.start()
bubbleSort((unevenUnsorted))
const bubbleTimeUneven = stopwatch.stop().store()

stopwatch.start()
cocktailSort(unevenUnsorted)
const cocktailTimeUneven = stopwatch.stop().store()

console.log(`bubble took: ${bubbleTimeUneven}, cocktail took ${cocktailTimeUneven}`)

