import * as validationRegexes from './validation_regexes.js';
import * as validationMessages from './validation_messages.js';
import * as propertyCreator from './property_creator.js';
import * as fetches from '../fetching/fetches.js';
import * as fakeFetches from '../fetching/fake_fetches.js';

const emailHtml = document.querySelector('.signup-email');
const usernameHtml = document.querySelector('.signup-username');
const passwordHtml = document.querySelector('.signup-password');
const createHtml = document.querySelector('.signup-confirm');

const properties = {
    email: { value: '', isValid: false },
    username: { value: '', isValid: false },
    password: { value: '', isValid: false },
}

function onValueChange(name, value, isValid) {
    if (name === 'username') {
        value = value.toLowerCase();
    }

    const property = properties[name];
    properties[name].value = value;
    properties[name].isValid = isValid;
}

propertyCreator.createProperty('email', emailHtml, validationRegexes.EMAIL, validationMessages.EMAIL, onValueChange);
propertyCreator.createProperty('username', usernameHtml, validationRegexes.USERNAME, validationMessages.USERNAME, onValueChange);
propertyCreator.createProperty('password', passwordHtml, validationRegexes.PASSWORD, validationMessages.PASSWORD, onValueChange);

createHtml.addEventListener('click', (event) => {
    let allValid = true;
    for (const key in properties) {
        const property = properties[key];

        allValid = property.isValid;
    }

    const user = {
        name: properties.username.value,
        email: properties.email.value,
        password: properties.password.value,
    }

    fetches.fetchAndLog(fakeFetches.fetchUserRequest, user);

    window.location.href = '/html/account.html';
})