import * as propertyCreator from './property_creator.js';

const emailHtml = document.querySelector('.signup-email');
const usernameHtml = document.querySelector('.signup-username');
const passwordHtml = document.querySelector('.signup-password');
const createHtml = document.querySelector('.signup-create')

const properties = {
    email: { value: '', isValid: false },
    username: { value: '', isValid: false },
    password: { value: '', isValid: false },
}

function onValueChange(name, value, isValid) {
    const property = properties[name];
    properties[name].value = value;
    properties[name].isValid = isValid;
}

propertyCreator.createProperty('email', emailHtml, onValueChange);
propertyCreator.createProperty('username', usernameHtml, onValueChange);
propertyCreator.createProperty('password', passwordHtml, onValueChange);

createHtml.addEventListener('click', (event) => {
    alert(`email: ${properties.email.value}, username: ${properties.username.value}, password: ${properties.password.value}`)
})