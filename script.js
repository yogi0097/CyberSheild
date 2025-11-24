// Initialize particles background
document.addEventListener('DOMContentLoaded', function() {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#00f3ff" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#00f3ff",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" },
                resize: true
            }
        },
        retina_detect: true
    });

    // Check if user has previously set a theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    // Check if user has accepted cookies
    if (!localStorage.getItem('cookiesAccepted')) {
        document.getElementById('cookie-consent').classList.remove('hidden');
    }
    
    // Initialize tool history if not exists
    if (!localStorage.getItem('toolHistory')) {
        localStorage.setItem('toolHistory', JSON.stringify([]));
    }
});

// Custom cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursorFollower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// Add hover effect to interactive elements
const hoverElements = document.querySelectorAll('button, a, .tool-card, input, textarea, select');

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorFollower.classList.add('hover');
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorFollower.classList.remove('hover');
    });
});

// Theme toggle functionality
document.getElementById('theme-toggle').addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (theme === 'light') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Cookie consent functionality
document.getElementById('cookie-accept').addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'true');
    document.getElementById('cookie-consent').classList.add('hidden');
});

document.getElementById('cookie-reject').addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'false');
    document.getElementById('cookie-consent').classList.add('hidden');
});

// FAQ toggle functionality
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
    
    const icon = element.querySelector('i');
    if (faqItem.classList.contains('active')) {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    } else {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    document.querySelectorAll('.modal').forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Password suggestion function
function fillPasswordSuggestion(password) {
    document.getElementById('password-input').value = password;
    updatePasswordStrength();
}

// Tool functions
function analyzeUrl() {
    const url = document.getElementById('url-input').value.trim();
    const errorElement = document.getElementById('url-error');
    const resultBox = document.getElementById('phishing-result');
    const loadingElement = document.getElementById('phishing-loading');
    const exportElement = document.getElementById('phishing-export');
    
    // Basic validation
    if (!url) {
        errorElement.style.display = 'block';
        return;
    }
    
    // URL format validation - now accepts all types of URLs
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    if (!urlPattern.test(url)) {
        errorElement.textContent = 'Please enter a valid URL (HTTP, HTTPS, or other formats accepted)';
        errorElement.style.display = 'block';
        return;
    }
    
    errorElement.style.display = 'none';
    loadingElement.style.display = 'block';
    resultBox.style.display = 'none';
    exportElement.style.display = 'none';
    
    // Simulate analysis with delay
    setTimeout(() => {
        loadingElement.style.display = 'none';
        resultBox.style.display = 'block';
        exportElement.style.display = 'flex';
        
        // Simulate analysis with realistic results
        const isSuspicious = Math.random() > 0.7;
        const domainAge = Math.floor(Math.random() * 10) + 1;
        const hasSSL = Math.random() > 0.2;
        const riskScore = Math.floor(Math.random() * 100);
        
        let status, statusColor, details;
        
        if (isSuspicious) {
            status = 'Potential phishing risk detected';
            statusColor = 'var(--danger)';
            details = 'This URL exhibits characteristics commonly associated with phishing websites. Exercise caution when visiting.';
        } else {
            status = 'No phishing indicators detected';
            statusColor = 'var(--success)';
            details = 'This URL appears to be safe based on our analysis.';
        }
        
        resultBox.innerHTML = `
            <h3>Analysis Result</h3>
            <p><strong>URL:</strong> ${url}</p>
            <p><strong>Status:</strong> <span style="color: ${statusColor}">${status}</span></p>
            <p><strong>Risk Score:</strong> ${riskScore}/100</p>
            <p><strong>Details:</strong> ${details}</p>
            <p><strong>Domain Age:</strong> ${domainAge} years</p>
            <p><strong>SSL Certificate:</strong> ${hasSSL ? 'Valid' : 'Invalid or Missing'}</p>
        `;
        
        // Save to history
        saveToHistory('Phishing Scan', url, isSuspicious ? 'Potential Risk' : 'Safe');
    }, 2000);
}

function updatePasswordStrength() {
    const password = document.getElementById('password-input').value;
    const strengthBar = document.getElementById('password-strength-bar');
    const strengthText = document.getElementById('password-strength-text');
    
    if (!password) {
        strengthBar.style.width = '0%';
        strengthBar.style.backgroundColor = '';
        strengthText.textContent = '';
        return;
    }
    
    let strength = 0;
    let feedback = [];
    
    // Length check
    if (password.length >= 8) strength += 25;
    else feedback.push('Use at least 8 characters');
    
    // Uppercase check
    if (/[A-Z]/.test(password)) strength += 25;
    else feedback.push('Include uppercase letters');
    
    // Numbers check
    if (/[0-9]/.test(password)) strength += 25;
    else feedback.push('Include numbers');
    
    // Special characters check
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    else feedback.push('Include special characters');
    
    // Update strength bar
    strengthBar.style.width = `${strength}%`;
    
    // Set color based on strength
    if (strength <= 25) {
        strengthBar.style.backgroundColor = 'var(--danger)';
        strengthText.textContent = 'Very Weak';
        strengthText.style.color = 'var(--danger)';
    } else if (strength <= 50) {
        strengthBar.style.backgroundColor = 'var(--warning)';
        strengthText.textContent = 'Weak';
        strengthText.style.color = 'var(--warning)';
    } else if (strength <= 75) {
        strengthBar.style.backgroundColor = 'var(--accent)';
        strengthText.textContent = 'Good';
        strengthText.style.color = 'var(--accent)';
    } else {
        strengthBar.style.backgroundColor = 'var(--success)';
        strengthText.textContent = 'Strong';
        strengthText.style.color = 'var(--success)';
    }
}

function updateSignupPasswordStrength() {
    const password = document.getElementById('signup-password').value;
    const strengthBar = document.getElementById('signup-password-strength-bar');
    const strengthText = document.getElementById('signup-password-strength-text');
    
    if (!password) {
        strengthBar.style.width = '0%';
        strengthBar.style.backgroundColor = '';
        strengthText.textContent = '';
        return;
    }
    
    let strength = 0;
    let feedback = [];
    
    // Length check
    if (password.length >= 8) strength += 25;
    else feedback.push('Use at least 8 characters');
    
    // Uppercase check
    if (/[A-Z]/.test(password)) strength += 25;
    else feedback.push('Include uppercase letters');
    
    // Numbers check
    if (/[0-9]/.test(password)) strength += 25;
    else feedback.push('Include numbers');
    
    // Special characters check
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    else feedback.push('Include special characters');
    
    // Update strength bar
    strengthBar.style.width = `${strength}%`;
    
    // Set color based on strength
    if (strength <= 25) {
        strengthBar.style.backgroundColor = 'var(--danger)';
        strengthText.textContent = 'Very Weak';
        strengthText.style.color = 'var(--danger)';
    } else if (strength <= 50) {
        strengthBar.style.backgroundColor = 'var(--warning)';
        strengthText.textContent = 'Weak';
        strengthText.style.color = 'var(--warning)';
    } else if (strength <= 75) {
        strengthBar.style.backgroundColor = 'var(--accent)';
        strengthText.textContent = 'Good';
        strengthText.style.color = 'var(--accent)';
    } else {
        strengthBar.style.backgroundColor = 'var(--success)';
        strengthText.textContent = 'Strong';
        strengthText.style.color = 'var(--success)';
    }
}

function checkPassword() {
    const password = document.getElementById('password-input').value;
    const errorElement = document.getElementById('password-error');
    const resultBox = document.getElementById('password-result');
    const exportElement = document.getElementById('password-export');
    
    if (!password) {
        errorElement.style.display = 'block';
        return;
    }
    
    errorElement.style.display = 'none';
    
    // Calculate password strength
    let strength = 0;
    let feedback = [];
    
    if (password.length >= 8) strength++;
    else feedback.push('Use at least 8 characters');
    
    if (/[A-Z]/.test(password)) strength++;
    else feedback.push('Include uppercase letters');
    
    if (/[0-9]/.test(password)) strength++;
    else feedback.push('Include numbers');
    
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    else feedback.push('Include special characters');
    
    let strengthText = '';
    let strengthColor = '';
    let crackTime = '';
    
    switch(strength) {
        case 4:
            strengthText = 'Very Strong';
            strengthColor = 'var(--success)';
            crackTime = 'Centuries';
            break;
        case 3:
            strengthText = 'Strong';
            strengthColor = 'var(--success)';
            crackTime = 'Years';
            break;
        case 2:
            strengthText = 'Medium';
            strengthColor = 'var(--warning)';
            crackTime = 'Months';
            break;
        case 1:
            strengthText = 'Weak';
            strengthColor = 'var(--danger)';
            crackTime = 'Days';
            break;
        default:
            strengthText = 'Very Weak';
            strengthColor = 'var(--danger)';
            crackTime = 'Minutes';
    }
    
    resultBox.innerHTML = `
        <h3>Password Strength</h3>
        <p><strong>Strength:</strong> <span style="color: ${strengthColor}">${strengthText}</span></p>
        <p><strong>Feedback:</strong> ${feedback.length ? feedback.join(', ') : 'No suggestions. Good job!'}</p>
        <p><strong>Estimated Crack Time:</strong> ${crackTime}</p>
        <p><strong>Recommendations:</strong> Use a password manager to generate and store unique passwords for each account.</p>
    `;
    
    exportElement.style.display = 'flex';
    
    // Save to history
    saveToHistory('Password Check', '••••••••', strengthText);
}

function analyzeEmail() {
    const emailContent = document.getElementById('email-input').value.trim();
    const errorElement = document.getElementById('email-error');
    const resultBox = document.getElementById('email-result');
    const loadingElement = document.getElementById('email-loading');
    const exportElement = document.getElementById('email-export');
    
    if (!emailContent) {
        errorElement.style.display = 'block';
        return;
    }
    
    errorElement.style.display = 'none';
    loadingElement.style.display = 'block';
    resultBox.style.display = 'none';
    exportElement.style.display = 'none';
    
    // Simulate analysis with delay
    setTimeout(() => {
        loadingElement.style.display = 'none';
        resultBox.style.display = 'block';
        exportElement.style.display = 'flex';
        
        // Simulate analysis with realistic results
        const hasSuspiciousLinks = emailContent.includes('http://') || Math.random() > 0.5;
        const hasUrgentLanguage = /urgent|immediately|action required|verify your account/i.test(emailContent);
        const hasSuspiciousSender = Math.random() > 0.7;
        const riskLevel = hasSuspiciousLinks && hasUrgentLanguage ? 'High' : 
                         hasSuspiciousLinks || hasUrgentLanguage ? 'Medium' : 'Low';
        
        let status, statusColor, details;
        
        if (riskLevel === 'High') {
            status = 'High risk email detected';
            statusColor = 'var(--danger)';
            details = 'This email exhibits multiple characteristics of phishing attempts. Do not click any links or download attachments.';
        } else if (riskLevel === 'Medium') {
            status = 'Potential security concerns';
            statusColor = 'var(--warning)';
            details = 'This email has some suspicious elements. Verify the sender before taking any action.';
        } else {
            status = 'No significant threats detected';
            statusColor = 'var(--success)';
            details = 'This email appears to be safe based on our analysis.';
        }
        
        resultBox.innerHTML = `
            <h3>Analysis Result</h3>
            <p><strong>Status:</strong> <span style="color: ${statusColor}">${status}</span></p>
            <p><strong>Risk Level:</strong> ${riskLevel}</p>
            <p><strong>Details:</strong> ${details}</p>
            <p><strong>Detected Issues:</strong></p>
            <ul>
                <li>Suspicious links: ${hasSuspiciousLinks ? 'Yes' : 'No'}</li>
                <li>Urgent language: ${hasUrgentLanguage ? 'Yes' : 'No'}</li>
                <li>Suspicious sender: ${hasSuspiciousSender ? 'Yes' : 'No'}</li>
            </ul>
        `;
        
        // Save to history
        saveToHistory('Email Analysis', 'Email content analyzed', riskLevel + ' Risk');
    }, 2000);
}

function checkBreach() {
    const email = document.getElementById('breach-email').value.trim();
    const errorElement = document.getElementById('breach-error');
    const resultBox = document.getElementById('breach-result');
    const loadingElement = document.getElementById('breach-loading');
    const exportElement = document.getElementById('breach-export');
    
    // Basic validation - now accepts all email domains
    if (!email || !email.includes('@')) {
        errorElement.style.display = 'block';
        return;
    }
    
    errorElement.style.display = 'none';
    loadingElement.style.display = 'block';
    resultBox.style.display = 'none';
    exportElement.style.display = 'none';
    
    // Simulate analysis with delay
    setTimeout(() => {
        loadingElement.style.display = 'none';
        resultBox.style.display = 'block';
        exportElement.style.display = 'flex';
        
        // Simulate random results
        const breached = Math.random() > 0.7;
        
        if (breached) {
            const breaches = ['Adobe (2013)', 'LinkedIn (2016)', 'Collection #1 (2019)', 'Yahoo (2013-2014)', 'Facebook (2019)'];
            const selectedBreaches = breaches.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 1);
            
            resultBox.innerHTML = `
                <h3>Breach Check Result</h3>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Status:</strong> <span style="color: var(--danger)">Compromised in ${selectedBreaches.length} data breach(es)</span></p>
                <p><strong>Breaches:</strong> ${selectedBreaches.join(', ')}</p>
                <p><strong>Recommendation:</strong> Change your password for these services immediately and enable two-factor authentication where available. Consider using a password manager to generate unique passwords.</p>
            `;
            
            // Save to history
            saveToHistory('Breach Check', email, `Compromised (${selectedBreaches.length} breaches)`);
        } else {
            resultBox.innerHTML = `
                <h3>Breach Check Result</h3>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Status:</strong> <span style="color: var(--success)">No known breaches found</span></p>
                <p><strong>Details:</strong> This email address does not appear in any known data breaches in our database.</p>
                <p><strong>Recommendation:</strong> Continue practicing good password hygiene and enable two-factor authentication on important accounts.</p>
            `;
            
            // Save to history
            saveToHistory('Breach Check', email, 'No breaches found');
        }
    }, 2000);
}

function processEncryption() {
    const text = document.getElementById('encryption-text').value.trim();
    const key = document.getElementById('encryption-key').value;
    const action = document.getElementById('encryption-action').value;
    const resultBox = document.getElementById('encryption-result');
    const exportElement = document.getElementById('encryption-export');
    
    if (!text) {
        resultBox.innerHTML = `
            <h3>Error</h3>
            <p>Please enter text to ${action}.</p>
        `;
        return;
    }
    
    // Simple encryption/decryption simulation
    let result;
    const usedKey = key || 'auto-generated-key-' + Math.random().toString(36).substring(2, 10);
    
    if (action === 'encrypt') {
        // Simple "encryption" - in a real app, use proper encryption
        result = btoa(text).split('').reverse().join('');
    } else {
        // Simple "decryption"
        try {
            result = atob(text.split('').reverse().join(''));
        } catch (e) {
            result = 'Error: Invalid encrypted text';
        }
    }
    
    resultBox.innerHTML = `
        <h3>${action === 'encrypt' ? 'Encryption' : 'Decryption'} Result</h3>
        <p><strong>${action === 'encrypt' ? 'Encrypted Text' : 'Decrypted Text'}:</strong></p>
        <div style="background: var(--input-bg); padding: 1rem; border-radius: 5px; margin: 1rem 0; word-break: break-all;">
            ${result}
        </div>
        <p><strong>Key Used:</strong> ${usedKey}</p>
        <p><strong>Note:</strong> This is a demonstration. For real encryption, use industry-standard algorithms like AES-256.</p>
    `;
    
    exportElement.style.display = 'flex';
    
    // Save to history
    saveToHistory('Encryption Tool', `${action} operation`, 'Completed');
}

function saveToHistory(tool, input, result) {
    let history = JSON.parse(localStorage.getItem('toolHistory')) || [];
    history.unshift({
        tool,
        input,
        result,
        timestamp: new Date().toISOString()
    });
    
    // Keep only the last 20 items
    history = history.slice(0, 20);
    localStorage.setItem('toolHistory', JSON.stringify(history));
}

function exportResult(tool, format) {
    // In a real application, this would generate a file for download
    alert(`${format.toUpperCase()} export for ${tool} would be downloaded in a real application.`);
}

// User account functions
function loginUser() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation
    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }
    
    // Simulate login process
    alert('Login functionality would be implemented in a real application');
    closeModal('login-modal');
}

function signupUser() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    const agreeTerms = document.getElementById('signup-terms').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (!agreeTerms) {
        alert('Please agree to the Terms of Service and Privacy Policy');
        return;
    }
    
    // Simulate signup process
    alert('Account creation would be implemented in a real application');
    closeModal('signup-modal');
}

function resetPassword() {
    const email = document.getElementById('reset-email').value;
    
    if (!email) {
        alert('Please enter your email address');
        return;
    }
    
    // Simulate password reset
    alert('Password reset link would be sent to your email in a real application');
    closeModal('forgot-password-modal');
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletter-email').value;
    
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    
    alert('Thank you for subscribing to our newsletter!');
    document.getElementById('newsletter-email').value = '';
}