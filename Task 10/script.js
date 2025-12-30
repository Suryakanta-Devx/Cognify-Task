// --- 1. Shared State ---
let bankBalance = 0;
const DELAY_MS = 1500; // Simulated time to read/write database

// DOM Elements
const balanceDisplay = document.getElementById('balance-display');
const logDisplay = document.getElementById('main-log');
const threads = [
    { id: 1, el: document.getElementById('thread-1') },
    { id: 2, el: document.getElementById('thread-2') },
    { id: 3, el: document.getElementById('thread-3') }
];

// --- 2. The Mutex (Lock) Implementation ---
// JavaScript is single-threaded, but async functions can simulate concurrency.
// This Mutex ensures only one async function enters the "critical section" at a time.
class Mutex {
    constructor() {
        this.queue = [];
        this.locked = false;
    }

    lock() {
        return new Promise((resolve) => {
            if (this.locked) {
                this.queue.push(resolve);
            } else {
                this.locked = true;
                resolve();
            }
        });
    }

    unlock() {
        if (this.queue.length > 0) {
            const nextResolve = this.queue.shift();
            nextResolve();
        } else {
            this.locked = false;
        }
    }
}

const mutex = new Mutex();

// --- 3. UI Helpers ---
function updateBalanceUI() {
    balanceDisplay.textContent = bankBalance;
    // visual pop effect
    balanceDisplay.style.transform = "scale(1.2)";
    setTimeout(() => balanceDisplay.style.transform = "scale(1)", 200);
}

function updateThreadUI(threadId, status, message, progress) {
    const t = threads.find(t => t.id === threadId);
    const statusEl = t.el.querySelector('.status');
    const logEl = t.el.querySelector('.log');
    const fillEl = t.el.querySelector('.fill');
    
    // Reset classes
    t.el.classList.remove('working', 'waiting', 'done');
    
    if (status === 'WORKING') t.el.classList.add('working');
    if (status === 'WAITING') t.el.classList.add('waiting');
    if (status === 'DONE') t.el.classList.add('done');

    statusEl.textContent = status;
    logEl.textContent = message;
    fillEl.style.width = progress + '%';
}

function reset() {
    bankBalance = 0;
    balanceDisplay.textContent = 0;
    threads.forEach(t => updateThreadUI(t.id, 'Idle', 'Ready', 0));
}

// --- 4. The "Thread" Worker ---
async function runThread(threadId, useLock) {
    updateThreadUI(threadId, 'WAITING', 'Attempting to access...', 10);

    if (useLock) {
        // SYNCHRONIZED: Wait for the lock
        await mutex.lock();
    }

    // --- CRITICAL SECTION START ---
    updateThreadUI(threadId, 'WORKING', 'Reading Balance...', 40);
    
    // Simulate "Read" from database (capturing current value)
    let tempBalance = bankBalance; 
    
    // Simulate complex processing delay (latency)
    await new Promise(r => setTimeout(r, DELAY_MS));
    
    // Perform calculation
    tempBalance += 10;
    
    updateThreadUI(threadId, 'WORKING', 'Writing Balance...', 80);
    
    // Write back to shared resource
    bankBalance = tempBalance;
    updateBalanceUI();
    // --- CRITICAL SECTION END ---

    if (useLock) {
        mutex.unlock();
    }

    updateThreadUI(threadId, 'DONE', 'Finished.', 100);
}

// --- 5. Event Listeners ---

document.getElementById('btn-race').addEventListener('click', () => {
    reset();
    // Launch all 3 "threads" at roughly the same time without locks
    runThread(1, false);
    runThread(2, false);
    runThread(3, false);
});

document.getElementById('btn-sync').addEventListener('click', () => {
    reset();
    // Launch all 3 "threads" but enforce locking
    runThread(1, true);
    runThread(2, true);
    runThread(3, true);
});

document.getElementById('btn-reset').addEventListener('click', reset);