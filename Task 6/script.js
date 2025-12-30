document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("passwordInput");
    const toggleBtn = document.getElementById("toggleBtn");
    const strengthBar = document.getElementById("strengthBar");
    const strengthLabel = document.getElementById("strengthLabel");
    
    // Requirements elements
    const requirements = {
        length: document.getElementById("req-length"),
        upper: document.getElementById("req-upper"),
        lower: document.getElementById("req-lower"),
        number: document.getElementById("req-number"),
        special: document.getElementById("req-special")
    };

    // Toggle Password Visibility
    toggleBtn.addEventListener("click", () => {
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        toggleBtn.textContent = type === "password" ? "👁️" : "🙈";
    });

    // Main Validation Function
    passwordInput.addEventListener("input", () => {
        const val = passwordInput.value;
        let score = 0;

        // 1. Define Regex Patterns
        const patterns = {
            length: val.length >= 8,
            upper: /[A-Z]/.test(val),
            lower: /[a-z]/.test(val),
            number: /[0-9]/.test(val),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(val)
        };

        // 2. Update Checklist UI
        for (let key in patterns) {
            if (patterns[key]) {
                requirements[key].classList.add("valid");
                requirements[key].classList.remove("invalid");
                score++;
            } else {
                requirements[key].classList.remove("valid");
                requirements[key].classList.add("invalid");
            }
        }

        // 3. Update Progress Bar & Label
        updateStrengthMeter(score);
    });

    function updateStrengthMeter(score) {
        let width = (score / 5) * 100; // Calculate percentage (0% to 100%)
        let color = "red";
        let label = "Very Weak";

        if (score <= 2) {
            color = "#ff4d4d"; // Red
            label = "Weak";
        } else if (score === 3) {
            color = "#ffc107"; // Yellow
            label = "Medium";
        } else if (score >= 4) {
            color = "#28a745"; // Green
            label = "Strong";
        }

        if (score === 0) width = 0; // Handle empty input

        strengthBar.style.width = `${width}%`;
        strengthBar.style.backgroundColor = color;
        strengthLabel.textContent = label;
        strengthLabel.style.color = color;
    }
})