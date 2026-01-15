/**
 * Sorting Algorithms
 * Each algorithm is a generator function that yields visualization states
 */

const SortingAlgorithms = {
    info: {
        bubble: {
            name: 'Bubble Sort',
            complexity: 'Time: O(n²) | Space: O(1)',
            description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they\'re in the wrong order. The pass through the list is repeated until the list is sorted.'
        },
        selection: {
            name: 'Selection Sort',
            complexity: 'Time: O(n²) | Space: O(1)',
            description: 'Divides the input into a sorted and unsorted region. It repeatedly selects the smallest element from the unsorted region and moves it to the sorted region.'
        },
        insertion: {
            name: 'Insertion Sort',
            complexity: 'Time: O(n²) | Space: O(1)',
            description: 'Builds the sorted array one item at a time. It picks each element and inserts it into its correct position among the previously sorted elements.'
        },
        merge: {
            name: 'Merge Sort',
            complexity: 'Time: O(n log n) | Space: O(n)',
            description: 'A divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves back together.'
        },
        quick: {
            name: 'Quick Sort',
            complexity: 'Time: O(n log n) avg | Space: O(log n)',
            description: 'Selects a pivot element and partitions the array around it, placing smaller elements before and larger elements after. Recursively sorts the partitions.'
        },
        heap: {
            name: 'Heap Sort',
            complexity: 'Time: O(n log n) | Space: O(1)',
            description: 'Converts the array into a max heap, then repeatedly extracts the maximum element and rebuilds the heap until sorted.'
        }
    },

    // Bubble Sort
    *bubble(arr, setState) {
        const n = arr.length;
        let comparisons = 0;
        let swaps = 0;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                // Comparing
                comparisons++;
                yield setState(arr, [j, j + 1], [], comparisons, swaps);

                if (arr[j] > arr[j + 1]) {
                    // Swapping
                    swaps++;
                    yield setState(arr, [], [j, j + 1], comparisons, swaps);
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    yield setState(arr, [], [j, j + 1], comparisons, swaps);
                }
            }
            // Mark as sorted
            yield setState(arr, [], [], comparisons, swaps, [n - 1 - i]);
        }

        return { comparisons, swaps };
    },

    // Selection Sort
    *selection(arr, setState) {
        const n = arr.length;
        let comparisons = 0;
        let swaps = 0;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;

            for (let j = i + 1; j < n; j++) {
                comparisons++;
                yield setState(arr, [minIdx, j], [], comparisons, swaps);

                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }

            if (minIdx !== i) {
                swaps++;
                yield setState(arr, [], [i, minIdx], comparisons, swaps);
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                yield setState(arr, [], [i, minIdx], comparisons, swaps);
            }

            yield setState(arr, [], [], comparisons, swaps, [i]);
        }

        return { comparisons, swaps };
    },

    // Insertion Sort
    *insertion(arr, setState) {
        const n = arr.length;
        let comparisons = 0;
        let swaps = 0;

        for (let i = 1; i < n; i++) {
            let key = arr[i];
            let j = i - 1;

            yield setState(arr, [i], [], comparisons, swaps);

            while (j >= 0 && arr[j] > key) {
                comparisons++;
                yield setState(arr, [j, j + 1], [], comparisons, swaps);

                swaps++;
                arr[j + 1] = arr[j];
                yield setState(arr, [], [j, j + 1], comparisons, swaps);

                j--;
            }

            if (j >= 0) comparisons++;
            arr[j + 1] = key;
            yield setState(arr, [], [], comparisons, swaps);
        }

        return { comparisons, swaps };
    },

    // Merge Sort
    *merge(arr, setState) {
        let comparisons = 0;
        let swaps = 0;

        function* mergeSort(start, end) {
            if (start >= end) return;

            const mid = Math.floor((start + end) / 2);

            yield* mergeSort(start, mid);
            yield* mergeSort(mid + 1, end);

            // Merge
            const left = arr.slice(start, mid + 1);
            const right = arr.slice(mid + 1, end + 1);

            let i = 0, j = 0, k = start;

            while (i < left.length && j < right.length) {
                comparisons++;
                yield setState(arr, [start + i, mid + 1 + j], [], comparisons, swaps);

                if (left[i] <= right[j]) {
                    arr[k] = left[i];
                    i++;
                } else {
                    arr[k] = right[j];
                    j++;
                }
                swaps++;
                yield setState(arr, [], [k], comparisons, swaps);
                k++;
            }

            while (i < left.length) {
                arr[k] = left[i];
                swaps++;
                yield setState(arr, [], [k], comparisons, swaps);
                i++;
                k++;
            }

            while (j < right.length) {
                arr[k] = right[j];
                swaps++;
                yield setState(arr, [], [k], comparisons, swaps);
                j++;
                k++;
            }
        }

        yield* mergeSort(0, arr.length - 1);
        return { comparisons, swaps };
    },

    // Quick Sort
    *quick(arr, setState) {
        let comparisons = 0;
        let swaps = 0;

        function* partition(low, high) {
            const pivot = arr[high];
            let i = low - 1;

            for (let j = low; j < high; j++) {
                comparisons++;
                yield setState(arr, [j, high], [], comparisons, swaps, [], high);

                if (arr[j] < pivot) {
                    i++;
                    if (i !== j) {
                        swaps++;
                        yield setState(arr, [], [i, j], comparisons, swaps, [], high);
                        [arr[i], arr[j]] = [arr[j], arr[i]];
                        yield setState(arr, [], [i, j], comparisons, swaps, [], high);
                    }
                }
            }

            if (i + 1 !== high) {
                swaps++;
                yield setState(arr, [], [i + 1, high], comparisons, swaps);
                [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
                yield setState(arr, [], [i + 1, high], comparisons, swaps);
            }

            return i + 1;
        }

        function* quickSort(low, high) {
            if (low < high) {
                const pi = yield* partition(low, high);
                yield* quickSort(low, pi - 1);
                yield* quickSort(pi + 1, high);
            }
        }

        yield* quickSort(0, arr.length - 1);
        return { comparisons, swaps };
    },

    // Heap Sort
    *heap(arr, setState) {
        const n = arr.length;
        let comparisons = 0;
        let swaps = 0;

        function* heapify(size, root) {
            let largest = root;
            const left = 2 * root + 1;
            const right = 2 * root + 2;

            if (left < size) {
                comparisons++;
                yield setState(arr, [largest, left], [], comparisons, swaps);
                if (arr[left] > arr[largest]) {
                    largest = left;
                }
            }

            if (right < size) {
                comparisons++;
                yield setState(arr, [largest, right], [], comparisons, swaps);
                if (arr[right] > arr[largest]) {
                    largest = right;
                }
            }

            if (largest !== root) {
                swaps++;
                yield setState(arr, [], [root, largest], comparisons, swaps);
                [arr[root], arr[largest]] = [arr[largest], arr[root]];
                yield setState(arr, [], [root, largest], comparisons, swaps);

                yield* heapify(size, largest);
            }
        }

        // Build max heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            yield* heapify(n, i);
        }

        // Extract elements from heap
        for (let i = n - 1; i > 0; i--) {
            swaps++;
            yield setState(arr, [], [0, i], comparisons, swaps);
            [arr[0], arr[i]] = [arr[i], arr[0]];
            yield setState(arr, [], [], comparisons, swaps, [i]);

            yield* heapify(i, 0);
        }

        return { comparisons, swaps };
    }
};

window.SortingAlgorithms = SortingAlgorithms;
