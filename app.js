/**
 * Sorting Visualizer Application
 */

(function() {
    'use strict';

    // State
    let array = [];
    let sortedIndices = new Set();
    let isRunning = false;
    let stopRequested = false;
    let generator = null;

    // Settings
    let settings = {
        algorithm: 'bubble',
        arraySize: 50,
        speed: 50
    };

    // DOM Elements
    const elements = {
        barsContainer: document.getElementById('barsContainer'),
        algorithm: document.getElementById('algorithm'),
        arraySize: document.getElementById('arraySize'),
        sizeValue: document.getElementById('sizeValue'),
        speed: document.getElementById('speed'),
        speedValue: document.getElementById('speedValue'),
        generate: document.getElementById('generate'),
        sort: document.getElementById('sort'),
        stop: document.getElementById('stop'),
        comparisons: document.getElementById('comparisons'),
        swaps: document.getElementById('swaps'),
        time: document.getElementById('time'),
        algorithmInfo: document.getElementById('algorithmInfo')
    };

    // Initialize
    function init() {
        setupEventListeners();
        updateAlgorithmInfo();
        generateArray();
    }

    function setupEventListeners() {
        elements.algorithm.addEventListener('change', (e) => {
            settings.algorithm = e.target.value;
            updateAlgorithmInfo();
        });

        elements.arraySize.addEventListener('input', (e) => {
            settings.arraySize = parseInt(e.target.value);
            elements.sizeValue.textContent = settings.arraySize;
            if (!isRunning) {
                generateArray();
            }
        });

        elements.speed.addEventListener('input', (e) => {
            settings.speed = parseInt(e.target.value);
            elements.speedValue.textContent = settings.speed;
        });

        elements.generate.addEventListener('click', () => {
            if (!isRunning) {
                generateArray();
            }
        });

        elements.sort.addEventListener('click', startSort);
        elements.stop.addEventListener('click', stopSort);
    }

    function updateAlgorithmInfo() {
        const info = SortingAlgorithms.info[settings.algorithm];
        elements.algorithmInfo.innerHTML = `
            <h3>${info.name}</h3>
            <p class="complexity">${info.complexity}</p>
            <p class="description">${info.description}</p>
        `;
    }

    function generateArray() {
        array = [];
        sortedIndices.clear();

        for (let i = 0; i < settings.arraySize; i++) {
            array.push(Math.random() * 0.9 + 0.1); // Values between 0.1 and 1
        }

        // Reset stats
        elements.comparisons.textContent = '0';
        elements.swaps.textContent = '0';
        elements.time.textContent = '0ms';

        renderBars();
    }

    function renderBars(comparing = [], swapping = [], pivot = null) {
        elements.barsContainer.innerHTML = '';

        array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${value * 100}%`;

            if (sortedIndices.has(index)) {
                bar.classList.add('sorted');
            } else if (swapping.includes(index)) {
                bar.classList.add('swapping');
            } else if (comparing.includes(index)) {
                bar.classList.add('comparing');
            }

            if (pivot === index) {
                bar.classList.add('pivot');
            }

            elements.barsContainer.appendChild(bar);
        });
    }

    function setState(arr, comparing, swapping, comparisons, swaps, newSorted = [], pivot = null) {
        if (newSorted.length > 0) {
            newSorted.forEach(i => sortedIndices.add(i));
        }

        elements.comparisons.textContent = comparisons;
        elements.swaps.textContent = swaps;

        renderBars(comparing, swapping, pivot);

        return { arr, comparing, swapping, comparisons, swaps };
    }

    async function startSort() {
        if (isRunning) return;

        isRunning = true;
        stopRequested = false;
        sortedIndices.clear();

        // Update UI
        elements.sort.disabled = true;
        elements.generate.disabled = true;
        elements.stop.disabled = false;
        elements.arraySize.disabled = true;
        elements.algorithm.disabled = true;

        const startTime = performance.now();

        // Get the sorting generator
        const sortFunc = SortingAlgorithms[settings.algorithm];
        generator = sortFunc(array, setState);

        try {
            let result = generator.next();

            while (!result.done && !stopRequested) {
                await sleep(settings.speed);
                result = generator.next();

                // Update time
                const elapsed = Math.round(performance.now() - startTime);
                elements.time.textContent = `${elapsed}ms`;
            }

            if (!stopRequested) {
                // Mark all as sorted
                for (let i = 0; i < array.length; i++) {
                    sortedIndices.add(i);
                }
                renderBars();

                // Final time
                const totalTime = Math.round(performance.now() - startTime);
                elements.time.textContent = `${totalTime}ms`;
            }

        } catch (error) {
            console.error('Sorting error:', error);
        }

        finishSort();
    }

    function stopSort() {
        stopRequested = true;
    }

    function finishSort() {
        isRunning = false;
        generator = null;

        // Update UI
        elements.sort.disabled = false;
        elements.generate.disabled = false;
        elements.stop.disabled = true;
        elements.arraySize.disabled = false;
        elements.algorithm.disabled = false;
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Start
    init();
})();
