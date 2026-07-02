// -------------------- PASSWORD CHECKER --------------------
function checkPassword() {
    let password = document.getElementById("passwordInput").value;
    let result = document.getElementById("passwordResult");

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@$!%*?&#]/.test(password)) strength++;

    if (strength <= 1) {
        result.textContent = "Weak Password ❌";
        result.style.color = "red";
    } else if (strength === 2 || strength === 3) {
        result.textContent = "Medium Password ⚠️";
        result.style.color = "orange";
    } else {
        result.textContent = "Strong Password ✅";
        result.style.color = "lime";
    }
}

// -------------------- PHISHING DETECTOR --------------------
function checkURL() {
    let url = document.getElementById("urlInput").value;
    let result = document.getElementById("urlResult");

    let suspiciousKeywords = ["login", "verify", "bank", "update", "secure", "free"];

    let danger = suspiciousKeywords.some(word => url.toLowerCase().includes(word));

    if (url.startsWith("http://")) {
        result.textContent = "⚠ Not Secure (HTTP detected)";
        result.style.color = "orange";
    } 
    else if (danger) {
        result.textContent = "🚨 Suspicious URL (Possible Phishing)";
        result.style.color = "red";
    } 
    else {
        result.textContent = "✅ URL Looks Safe (Basic check)";
        result.style.color = "lime";
    }
}

// -------------------- CAESAR CIPHER --------------------
function encryptText() {
    let text = document.getElementById("textInput").value;
    let shift = parseInt(document.getElementById("shiftInput").value);
    document.getElementById("cipherResult").textContent = caesar(text, shift);
}

function decryptText() {
    let text = document.getElementById("textInput").value;
    let shift = parseInt(document.getElementById("shiftInput").value);
    document.getElementById("cipherResult").textContent = caesar(text, -shift);
}

function caesar(str, shift) {
    return str.split("").map(char => {
        let code = char.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
        }
        else if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
        }
        return char;
    }).join("");
}