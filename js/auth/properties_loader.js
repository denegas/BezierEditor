import * as propertiesData from './properties_data.js';

import * as validationRegexes from './validation_regexes.js';
import * as validationMessages from './validation_messages.js';

import * as propertiesManager from '../components/properties_manager.js';
import * as propertyFunctionality from '../components/property_functionality.js';

import * as fetches from '../fetching/fetches.js';
import * as fakeFetches from '../fetching/fake_fetches.js';

const propertiesHtml = document.querySelector('.properties')
const propertyValidationsData = {};

function onValueChange(name, value, isValid) {
    if (name === 'username') {
        value = value.toLowerCase();
    }

    const property = propertyValidationsData[name];
    propertyValidationsData[name].value = value;
    propertyValidationsData[name].isValid = isValid;
}

function onConfirmClick() {
    let allValid = true;
    for (const key in propertyValidationsData) {
        const propertyValidationData = propertyValidationsData[key];

        allValid = propertyValidationData.isValid;
    }

    const user = {
        name: propertyValidationsData.username.value,
        email: propertyValidationsData.email.value,
        password: propertyValidationsData.password.value,
    }

    console.log(propertyValidationsData);

    fetches.fetchAndLog(fakeFetches.fetchUserRequest, user);

    // window.location.href = '/html/account.html';
}

function loadProperty(propertyData) {
    const name = propertyData.name;
    const propertyName = propertyData.propertyName;
    const propertyType = propertyData.propertyType;
    const propertyClasses = propertyData.propertyClasses;
    const propertyHtmlData = propertyData.propertyHtmlData;

    const propertyHtml = propertiesManager.createPropertyWithName(propertyName, propertiesHtml, propertyClasses, propertyHtmlData);

    if (propertyType === 'field') {
        const nameCapitalized = name.toUpperCase();
        propertyFunctionality.createPropertyFieldValidation(name, propertyHtml, validationRegexes[nameCapitalized], validationMessages[nameCapitalized], onValueChange);

        const propertyValidationData = {
            value: '',
            isValid: false,
        };
        propertyValidationsData[name] = propertyValidationData;
    }
    if (name === 'confirm') {
        propertyHtml.addEventListener('click', onConfirmClick);
    }
}

export function loadAllProperties(propertiesOrder) {
    for (const propertyIndex of propertiesOrder) {
        const propertyData = propertiesData[propertyIndex];
        loadProperty(propertyData);
    }
}