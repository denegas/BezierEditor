import * as authMessages from './auth_messages.js';
import * as properties from './properties.js';

const VALID_USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
const VALID_PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\-_.])[a-zA-Z0-9!?@#$%&*\-_.]{8,64}$/;
const VALID_EMAIL_REGEX = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

const usernameProperty = document.querySelector('.signup-username');
const passwordProperty = document.querySelector('.signup-password');
const emailProperty = document.querySelector('.signup-email');
const createProperty = document.querySelector('.signup-create');

const usernameHintProperty = document.querySelector('.signup-username-hint');
const passwordHintProperty = document.querySelector('.signup-password-hint');
const emailHintProperty = document.querySelector('.signup-email-hint');

let usernameReady = false;
let passwordReady = false;
let emailReady = false;

let usernameValue = '';
let passwordValue = '';
let emailValue = '';

function setUsername() {
    const usernameInput = usernameProperty.querySelector('input');
    usernameInput.dataset.dialogHover = authMessages.SIGNUP_REQUIREMENTS.USERNAME_REQUIREMENTS;

    usernameInput.addEventListener('blur', (e) => {
        const text = usernameInput.value;
        const isEmpty = text === '';
        const isValid = VALID_USERNAME_REGEX.test(text);

        usernameValue = isValid ? text : '';

        if (isEmpty) {
            hideLabelsWhenValueEmpty(usernameInput, usernameProperty);

            return;
        }
        else if (!isValid) {
            showValidationLabels(usernameInput, usernameProperty, authMessages.SIGNUP_VALIDATION.USERNAME_TOO_SHORT);

            return;
        }

        showLabelsWhenValueSuccess(usernameInput, usernameProperty);
    });
};
function setPassword() {
    const passwordDiv = passwordProperty.querySelector('div');
    const passwordInput = passwordDiv.querySelector('input');

    passwordInput.dataset.dialogHover = authMessages.SIGNUP_REQUIREMENTS.PASSWORD_REQUIREMENTS;

    passwordInput.addEventListener('blur', (e) => {
        const text = passwordInput.value;
        const isEmpty = text === '';
        const isValid = VALID_PASSWORD_REGEX.test(text);

        passwordValue = isValid ? text : '';

        if (isEmpty) {
            hideLabelsWhenValueEmpty(passwordInput, passwordProperty);

            return;
        }
        else if (!isValid) {
            showValidationLabels(passwordInput, passwordProperty, authMessages.SIGNUP_VALIDATION.PASSWORD_TOO_SHORT)

            return;
        }

        showLabelsWhenValueSuccess(passwordInput, passwordProperty);
    });
};

function setEmail() {
    const emailInput = emailProperty.querySelector('input');

    emailInput.addEventListener('blur', (e) => {
        const text = emailInput.value;
        const isEmpty = text === '';
        const isValid = VALID_EMAIL_REGEX.test(text);

        emailValue = isValid ? text : '';

        if (isEmpty) {
            hideLabelsWhenValueEmpty(emailInput, emailProperty);

            return;
        }
        else if (!isValid) {
            showValidationLabels(emailInput, emailProperty, authMessages.SIGNUP_VALIDATION.EMAIL_INVALID);

            return;
        }

        showLabelsWhenValueSuccess(emailInput, emailProperty);
    });
};
function showLabelsWhenValueSuccess(input, property) {
    hideWarning(input);
    showApproved(input);
    properties.setHint(property, '');
}
function hideLabelsWhenValueEmpty(input, property) {
    hideApproved(input);
    hideWarning(input);
    properties.setHint(property, '');
}
function showValidationLabels(input, property, validationMessage) {
    hideApproved(input);
    showWarning(input);
    properties.setHint(property, validationMessage);
}

function setCreate() {
    createProperty.addEventListener('click', (e) => {
        let errorMsg = '';
        errorMsg += !usernameValue ? 'Username incorrect\n' : '';
        errorMsg += !passwordValue ? 'Password incorrect\n' : '';
        errorMsg += !emailValue ? 'Email incorrect\n' : '';

        if (errorMsg === '') {
            alert(`Success\nUsername: ${usernameValue}\nPassword: ${passwordValue}\nEmail: ${emailValue}`);

            const userRequest = {
                name: usernameValue,
                email: emailValue,
                password: passwordValue
            }
        }
        else {
            alert(errorMsg);
        }
    })
}
function showApproved(element) {
    element.classList.add('property-approved');
}
function hideApproved(element) {
    element.classList.remove('property-approved')
}
function showWarning(element) {
    element.classList.add('property-warning');
}
function hideWarning(element) {
    element.classList.remove('property-warning')
}

setUsername();
setPassword();
setEmail();
setCreate();