<div align="center">

![Header](https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3,12&height=200&section=header&text=Sorting%20Visualizer&fontSize=45&fontAlignY=35&desc=Watch%20Algorithms%20In%20Action&descAlignY=55&animation=twinkling)



An interactive visualization tool for understanding how different sorting algorithms work. Watch algorithms sort arrays in real-time with beautiful animations.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge&logo=github)](https://parsa-faraji.github.io/sorting-visualizer)
[![CI](https://github.com/parsa-faraji/sorting-visualizer/actions/workflows/ci.yml/badge.svg)](https://github.com/parsa-faraji/sorting-visualizer/actions)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

</div>

---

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

**[Try the Live Demo](https://parsa-faraji.github.io/sorting-visualizer)** - No installation needed!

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
