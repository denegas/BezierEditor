import * as authMessages from './auth_messages.js';
import * as properties from './properties.js';

const usernameProperty = document.querySelector('.signup-username');
const passwordProperty = document.querySelector('.signup-password');
const emailProperty = document.querySelector('.signup-email');
const createProperty = document.querySelector('.signup-create');

const usernameHintProperty = document.querySelector('.signup-username-hint');
const passwordHintProperty = document.querySelector('.signup-password-hint');
const emailHintProperty = document.querySelector('.signup-email-hint');

const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\-_.])[a-zA-Z0-9!?@#$%&*\-_.]{8,64}$/;
const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

let usernameReady = false;
let passwordReady = false;
let emailReady = false;

let usernameValue = '';
let passwordValue = '';
let emailValue = '';

function setUsername() {
    const input = usernameProperty.querySelector('input');
    input.dataset.dialogHover = authMessages.SIGNUP_REQUIREMENTS.USERNAME_REQUIREMENTS;

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = usernameRegex.test(text);

        usernameValue = validated ? text : '';
        
        if (isEmpty) {
            showApproved(input, false);
            showWarning(input, false);
            properties.setHint(usernameProperty, '');
        }
        else if (validated) {
            showWarning(input, false);
            showApproved(input, true);
            properties.setHint(usernameProperty, '');
        }
        else if (!validated) {
            showApproved(input, false);
            showWarning(input, true);
            properties.setHint(usernameProperty, authMessages.SIGNUP_VALIDATION.USERNAME_TOO_SHORT);
        }
    });
};
function setPassword() {
    const div = passwordProperty.querySelector('div');
    const input = div.querySelector('input');

    input.dataset.dialogHover = authMessages.SIGNUP_REQUIREMENTS.PASSWORD_REQUIREMENTS;

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = passwordRegex.test(text);

        passwordValue = validated ? text : '';

        if (isEmpty) {
            showApproved(input, false);
            showWarning(input, false);
            properties.setHint(passwordProperty, '');
        }
        else if (validated) {
            showWarning(input, false);
            showApproved(input, true);
            properties.setHint(passwordProperty, '');
        }
        else if (!validated) {
            showApproved(input, false);
            showWarning(input, true);
            properties.setHint(passwordProperty, authMessages.SIGNUP_VALIDATION.PASSWORD_TOO_SHORT);
        }
    });
};
function setEmail() {
    const input = emailProperty.querySelector('input');

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = emailRegex.test(text);

        emailValue = validated ? text : '';

        if (isEmpty) {
            showApproved(input, false);
            showWarning(input, false);
            properties.setHint(emailProperty, '');
        }
        else if (validated) {
            showWarning(input, false);
            showApproved(input, true);
            properties.setHint(emailProperty, '');
        }
        else if (!validated) {
            showApproved(input, false);
            showWarning(input, true);
            properties.setHint(emailProperty, authMessages.SIGNUP_VALIDATION.EMAIL_INVALID);
        }
    });
};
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
function showApproved(el, show) {
    if (show) {
        el.classList.add('property-approved');
    }
    else {
        el.classList.remove('property-approved')
    }
}
function showWarning(el, show) {
    if (show) {
        el.classList.add('property-warning');
    }
    else {
        el.classList.remove('property-warning')
    }
}

setUsername();
setPassword();
setEmail();
setCreate();