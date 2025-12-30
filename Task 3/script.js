// 1. Select Elements
const gradeInput = document.getElementById('gradeInput');
const addBtn = document.getElementById('addBtn');
const calcBtn = document.getElementById('calcBtn');
const gradeList = document.getElementById('gradeList');
const resultBox = document.getElementById('result');

// 2. Initialize Array to store grades
let grades = [];

// 3. Function to Add a Grade
function addGrade() {
    const value = parseFloat(gradeInput.value);

    // Validation: Check if it's a number and between 0-100
    if (isNaN(value) || value < 0 || value > 100 || gradeInput.value === "") {
        alert("Please enter a valid number between 0 and 100.");
        return;
    }

    // Add to Array
    grades.push(value);

    // Update UI (Visual List)
    const listItem = document.createElement('li');
    listItem.textContent = `Grade ${grades.length}: ${value}`;
    gradeList.appendChild(listItem);

    // Clear input field
    gradeInput.value = "";
    gradeInput.focus();
}

// 4. Function to Calculate Average (Using Loops)
function calculateAverage() {
    if (grades.length === 0) {
        resultBox.textContent = "No grades entered yet.";
        return;
    }

    let sum = 0;

    // Loop through the array to sum up values
    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }

    // Calculate Average
    const average = sum / grades.length;

    // Determine Letter Grade
    let letter = '';
    if (average >= 90) letter = 'A';
    else if (average >= 80) letter = 'B';
    else if (average >= 70) letter = 'C';
    else if (average >= 60) letter = 'D';
    else letter = 'F';

    // Display Result (fixed to 2 decimal places)
    resultBox.innerHTML = `Average: ${average.toFixed(2)} <br> Grade: ${letter}`;
}

// 5. Event Listeners
addBtn.addEventListener('click', addGrade);
calcBtn.addEventListener('click', calculateAverage);

// Allow "Enter" key to add grade
gradeInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addGrade();
    }
});