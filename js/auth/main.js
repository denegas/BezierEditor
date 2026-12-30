import * as propertiesLoader from './properties_loader.js';

const SIGNUP_PROPERTIES_ORDER = ['EMAIL', 'USERNAME', 'PASSWORD', 'SIGNUP_CONFIRM', 'LOGIN_REDIRECT'];
const LOGIN_PROPERTIES_ORDER = ['USERNAME', 'PASSWORD', 'LOGIN_CONFIRM', 'SIGNUP_REDIRECT'];

const urlParams = new URLSearchParams(window.location.search);
const authTypeParam = urlParams.get('authtype');

let orderToLoad;
switch (authTypeParam) {
    case 'signup':
        orderToLoad = SIGNUP_PROPERTIES_ORDER;
        break;
    case 'login':
        orderToLoad = LOGIN_PROPERTIES_ORDER;
        break;
}

propertiesLoader.loadAllProperties(orderToLoad);