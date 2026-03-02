// Toggle between login and signup forms
function toggleForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const successPage = document.getElementById('successPage');

    successPage.classList.add('hidden');
    clearAllErrors('login');
    clearAllErrors('signup');

    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');
}

// Clear all error messages for a form
function clearAllErrors(formType) {
    const errorElements = document.querySelectorAll('[id^="' + formType + '-"][id$="-error"]');
    errorElements.forEach(el => {
        el.textContent = '';
    });
}

// Show error message for a specific field
function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Show general error message
function showGeneralError(formType, message) {
    const errorElement = document.getElementById(formType + '-general-error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear general error
function clearGeneralError(formType) {
    const errorElement = document.getElementById(formType + '-general-error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

// Show success page
function showSuccessPage(title, message) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const successPage = document.getElementById('successPage');

    loginForm.classList.add('hidden');
    signupForm.classList.add('hidden');
    successPage.classList.remove('hidden');

    document.getElementById('success-title').textContent = title;
    document.getElementById('success-message').textContent = message;
}

// Go back to login from success page
function goToLogin() {
    const loginForm = document.getElementById('loginForm');
    const successPage = document.getElementById('successPage');

    successPage.classList.add('hidden');
    loginForm.classList.remove('hidden');
    clearAllErrors('login');
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
function isValidPassword(password) {
    return password.length >= 6;
}

// Handle Login Form Submission
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    clearAllErrors('login');
    clearGeneralError('login');

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    let hasError = false;

    // Validation
    if (!email) {
        showFieldError('login-email', 'Email is required');
        hasError = true;
    } else if (!isValidEmail(email)) {
        showFieldError('login-email', 'Please enter a valid email address');
        hasError = true;
    }

    if (!password) {
        showFieldError('login-password', 'Password is required');
        hasError = true;
    }

    if (hasError) {
        return;
    }

    // Simulate API call (replace with actual backend call)
    setTimeout(() => {
        // Get stored users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Show success page
            showSuccessPage('Welcome ' + user.name, 'You have successfully logged in!');
            document.getElementById('login-form').reset();
        } else {
            showGeneralError('login', 'Invalid email or password');
        }
    }, 500);
});

// Handle Signup Form Submission
document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
    clearAllErrors('signup');
    clearGeneralError('signup');

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;

    let hasError = false;

    // Validation
    if (!name) {
        showFieldError('signup-name', 'Name is required');
        hasError = true;
    } else if (name.length < 3) {
        showFieldError('signup-name', 'Name must be at least 3 characters');
        hasError = true;
    }

    if (!email) {
        showFieldError('signup-email', 'Email is required');
        hasError = true;
    } else if (!isValidEmail(email)) {
        showFieldError('signup-email', 'Please enter a valid email address');
        hasError = true;
    }

    if (!password) {
        showFieldError('signup-password', 'Password is required');
        hasError = true;
    } else if (!isValidPassword(password)) {
        showFieldError('signup-password', 'Password must be at least 6 characters');
        hasError = true;
    }

    if (!confirmPassword) {
        showFieldError('signup-confirm', 'Please confirm your password');
        hasError = true;
    } else if (password !== confirmPassword) {
        showFieldError('signup-confirm', 'Passwords do not match');
        hasError = true;
    }

    if (hasError) {
        return;
    }

    // Simulate API call (replace with actual backend call)
    setTimeout(() => {
        // Get existing users from localStorage
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // Check if email already exists
        if (users.some(u => u.email === email)) {
            showGeneralError('signup', 'Email already registered. Please use a different email or login');
            return;
        }

        // Add new user
        users.push({
            name: name,
            email: email,
            password: password
        });

        // Save to localStorage
        localStorage.setItem('users', JSON.stringify(users));

        // Show success page
        showSuccessPage('Account Created!', 'Welcome ' + name + '! Your account has been created successfully.');
        document.getElementById('signup-form').reset();
    }, 500);
});
