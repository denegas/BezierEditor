import * as authMessages from '../auth/auth_messages.js';
import * as properties from '../components/properties.js';

const VALID_USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
const VALID_PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\-_.])[a-zA-Z0-9!?@#$%&*\-_.]{8,64}$/;
const VALID_EMAIL_REGEX = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

const usernameProperty = document.querySelector('.signup-username');
const passwordProperty = document.querySelector('.signup-password');
const emailProperty = document.querySelector('.signup-email');
const createProperty = document.querySelector('.signup-create');

const propertiesData = {
    Username: {
        Value: '',
        Html: usernameProperty,
        DialogMsg: authMessages.SIGNUP_REQUIREMENTS.USERNAME_REQUIREMENTS,
        Regex: VALID_USERNAME_REGEX,
    },
    Password: {
        Value: '',
        Html: passwordProperty,
        DialogMsg: authMessages.SIGNUP_REQUIREMENTS.PASSWORD_REQUIREMENTS,
        Regex: VALID_PASSWORD_REGEX,
    },
    Email: {
        Value: '',
        Html: emailProperty,
        DialogMsg: null,
        Regex: VALID_EMAIL_REGEX,
    },
}

function setInputProperty(propertyName) {
    const propertyData = propertiesData[propertyName]
    const propertyHtml = propertyData.Html;
    const dialogMsg = propertyData.DialogMsg;
    const regex = propertyData.Regex;

    const inputHtml = propertyHtml.querySelector('input');

    if (dialogMsg) {
        inputHtml.dataset.dialogHover = dialogMsg;
    }

    inputHtml.addEventListener('blur', (e) => {
        const text = inputHtml.value;
        const isEmpty = text === '';
        const isValid = regex.test(text);

        propertyData.Value = isValid ? text : '';

        if (isEmpty) {
            hideLabelsWhenValueEmpty(inputHtml, propertyHtml);

            return;
        }
        else if (!isValid) {
            // will change this line when implementing different validation errors
            showValidationLabels(inputHtml, propertyHtml, authMessages.SIGNUP_VALIDATION.USERNAME_TOO_SHORT);

            return;
        }

        showLabelsWhenValueSuccess(inputHtml, propertyHtml);
    });
}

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

function setCreateProperty() {
    createProperty.addEventListener('click', (e) => {
        let errorMsg = '';
        for (const key in propertiesData) {
            const propertyData = propertiesData[key];
            errorMsg += !propertyData.Value ? `${key} incorrect\n` : '';
        }

        if (errorMsg === '') {
            let successMsg = '';
            
            for (const key in propertiesData) {
                const propertyData = propertiesData[key];
                successMsg += `${key}: ${propertyData.Value}\n`
            }

            alert(successMsg);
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

setInputProperty('Username');
setInputProperty('Password');
setInputProperty("Email");
setCreateProperty();