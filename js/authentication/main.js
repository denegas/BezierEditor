import * as properties from './properties.js';

const emailHtml = document.querySelector('.signup-email');
const usernameHtml = document.querySelector('.signup-username');
const passwordHtml = document.querySelector('.signup-password');
const createHtml = document.querySelector('.signup-create')

let emailValue;
let usernameValue;
let passwordValue;

createHtml.addEventListener('click', (event) => {
    alert(`email: ${emailValue}, username: ${usernameValue}, password: ${passwordValue}`)
})

properties.createProperty('EMAIL', emailHtml, (value) => {emailValue = value});
properties.createProperty('USERNAME', usernameHtml, (value) => {usernameValue = value});
properties.createProperty('PASSWORD', passwordHtml, (value) => {passwordValue = value});