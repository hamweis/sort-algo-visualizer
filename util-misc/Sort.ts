export function createRandomArray(length: number, valueSize: number = 500) {
    const unsortedArray = new Array<number>();
    for (let i = 0; i < length; i++) {
        unsortedArray.push(Math.floor(Math.random() * valueSize))
    }
    return unsortedArray
}

export function bubbleSort(unsortedArray: number[]) {
    const sortedArray = [...unsortedArray]
    let unsorted = true
    let iteration = 1
    let index = 0
    let swapped = false
    while (unsorted) {
        while (index < (sortedArray.length - iteration)) {
            if (sortedArray[index] > sortedArray[index + 1]) {
                console.log(`${sortedArray[index]} is greater than ${sortedArray[index + 1]}`)
                const storeValue = sortedArray[index]
                sortedArray[index] = sortedArray[index + 1]
                sortedArray[index + 1] = storeValue
                swapped = true
            }
            console.log(`array now: ${sortedArray}`)
            index++
        }
        if (!swapped) {
            unsorted = false
        } else {
            swapped = false
            iteration++
            index = 0
        }
    }
    return sortedArray;
}

export function cocktailSort(unsortedArray: number[]) {
    const sortedArray = [...unsortedArray]
    let unsorted = true
    let iteration = 1
    let index = 0
    let swappedRight = false
    let swappedLeft = false
    while (unsorted) {
        while (index < (sortedArray.length - iteration)) {
            if (sortedArray[index] > sortedArray[index + 1]) {
                console.debug(`${sortedArray[index]} is greater than ${sortedArray[index + 1]}`)
                const storeValue = sortedArray[index]
                sortedArray[index] = sortedArray[index + 1]
                sortedArray[index + 1] = storeValue
                swappedRight = true
            }
            console.debug(`${index} going right: array now: ${sortedArray}`)
            index++
        }
        while (index > (iteration - 1)) {
            if (sortedArray[index] < sortedArray[index - 1]) {
                console.debug(`${sortedArray[index]} is smaller than ${sortedArray[index + 1]}`)
                const storeValue = sortedArray[index]
                sortedArray[index] = sortedArray[index - 1]
                sortedArray[index - 1] = storeValue
                swappedLeft = true
            }
            console.debug(`${index} going left: array now: ${sortedArray}`)
            index--
        }
        if (!swappedRight && !swappedLeft) {
            unsorted = false
        } else {
            swappedRight = false
            swappedLeft = false
            iteration++
            index = iteration - 1
        }
    }
    return sortedArray;
}

export function insertSort(unsortedArray: number[]) {
    let sortedArray: number[] = []
    for (const element of unsortedArray) {
        let newElementSorted
        while (!newElementSorted) {
            const leftHalf = sortedArray.length / 2
            if (element > leftHalf) {
                if (leftHalf < element) {

                }
            }
            const rightIndex = leftHalf + 1

        }
    }
    return sortedArray;
}