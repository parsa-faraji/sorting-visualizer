# Sorting Algorithm Visualizer

An interactive visualization tool for understanding how different sorting algorithms work. Watch algorithms sort arrays in real-time with beautiful animations.

![Sorting Visualizer](https://img.shields.io/badge/Algorithms-Visualization-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **6 Sorting Algorithms**:
  - Bubble Sort
  - Selection Sort
  - Insertion Sort
  - Merge Sort
  - Quick Sort
  - Heap Sort

- **Interactive Controls**:
  - Adjustable array size (10-200 elements)
  - Variable animation speed
  - Start/Stop functionality
  - Generate new random arrays

- **Real-time Statistics**:
  - Comparison counter
  - Swap counter
  - Elapsed time

- **Visual Feedback**:
  - Color-coded bars for comparing, swapping, and sorted elements
  - Algorithm complexity information
  - Responsive design

## Demo

Open `index.html` in any modern browser to run the visualizer.

## How It Works

Each sorting algorithm is implemented as a JavaScript generator function, yielding control back to the visualization system after each comparison or swap. This allows for smooth, step-by-step animation of the sorting process.

## Algorithm Complexities

| Algorithm | Time (Best) | Time (Average) | Time (Worst) | Space |
|-----------|-------------|----------------|--------------|-------|
| Bubble    | O(n)        | O(n²)          | O(n²)        | O(1)  |
| Selection | O(n²)       | O(n²)          | O(n²)        | O(1)  |
| Insertion | O(n)        | O(n²)          | O(n²)        | O(1)  |
| Merge     | O(n log n)  | O(n log n)     | O(n log n)   | O(n)  |
| Quick     | O(n log n)  | O(n log n)     | O(n²)        | O(log n) |
| Heap      | O(n log n)  | O(n log n)     | O(n log n)   | O(1)  |

## Technologies

- Vanilla JavaScript with generator functions
- CSS3 with gradients and animations
- HTML5

## Author

Built by [Parsa Faraji Alamouti](https://github.com/parsa-faraji)

## License

MIT License
