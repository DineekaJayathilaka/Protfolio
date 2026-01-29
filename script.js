// Array of roles to cycle through
const roles = [
    "Web Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Backend Developer"
];

let currentRoleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeText() {
    const currentRole = roles[currentRoleIndex];
    
    if (isDeleting) {
        // Delete characters
        typingElement.textContent = currentRole.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        
        if (currentCharIndex === 0) {
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        }
    } else {
        // Type characters
        typingElement.textContent = currentRole.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        
        if (currentCharIndex === currentRole.length) {
            // Wait before starting to delete
            setTimeout(() => {
                isDeleting = true;
            }, 2000); // Wait 2 seconds before deleting
        }
    }
    
    // Adjust typing speed
    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(typeText, typingSpeed);
}

// Start the typing animation when page loads
window.addEventListener("DOMContentLoaded", () => {
    typeText();
});
