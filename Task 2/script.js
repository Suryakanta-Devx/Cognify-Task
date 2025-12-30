// 1. Select DOM elements
const textInput = document.getElementById('textInput');
const checkBtn = document.getElementById('checkBtn');
const resultDiv = document.getElementById('result');

// 2. The Palindrome Logic Function (Using Loops)
function isPalindrome(str) {
    // Sanitize: regex removes non-alphanumeric chars
    // [^a-z0-9] means "anything that isn't a letter or number"
    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Edge case: Empty string is technically a palindrome
    if (cleanStr.length === 0) return true;

    // Two-pointer loop technique
    let left = 0;
    let right = cleanStr.length - 1;

    while (left < right) {
        if (cleanStr[left] !== cleanStr[right]) {
            return false; // Mismatch found
        }
        left++;
        right--;
    }

    return true; // Loop finished with no mismatches
}

// 3. The Function to Update the UI
function handleCheck() {
    const userText = textInput.value;

    if (userText.trim() === "") {
        resultDiv.textContent = "Please enter some text.";
        resultDiv.className = "result-message"; // Reset color
        return;
    }

    if (isPalindrome(userText)) {
        resultDiv.textContent = `✅ "${userText}" is a Palindrome!`;
        resultDiv.className = "result-message success"; // Adds green color
    } else {
        resultDiv.textContent = `❌ "${userText}" is NOT a Palindrome.`;
        resultDiv.className = "result-message error"; // Adds red color
    }
}

// 4. Add Event Listeners (Click and Enter Key)
checkBtn.addEventListener('click', handleCheck);

// Allow pressing "Enter" key to submit
textInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        handleCheck();
    }
});