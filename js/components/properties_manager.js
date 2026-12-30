import * as common from '../common.js';

const VISIBILITY_ON_PATH = '../assets/icons/visibility_on.svg';
const VISIBILITY_OFF_PATH = '../assets/icons/visibility_off.svg';
const VISIBILITY_DIALOG = 'Toggle to show/hide.';

const TEMPLATES_PATH = '/html/components/properties.html';
const templatesDocument = await common.getExternalDocument(TEMPLATES_PATH);

function propertyPasswordVisibility(html) {
    const inputHtml = html.querySelector('.property-input')
    const toggleHtml = html.querySelector('.property-toggle');
    const toggleIconHtml = toggleHtml.querySelector('.property-toggle-icon');

    toggleHtml.dataset.dialogHover = VISIBILITY_DIALOG;

    let isPasswordVisible = false;

    toggleHtml.addEventListener('click', (event) => {
        isPasswordVisible = !isPasswordVisible;

        toggleIconHtml.dataset.svg = isPasswordVisible ? VISIBILITY_ON_PATH : VISIBILITY_OFF_PATH;
        inputHtml.type = isPasswordVisible ? 'text' : 'password';
    });
}
/**
 * 
 * @param {*} name property template name. current list: text, password, button
 * @param {*} container container to append this html into
 * @returns created property html
 */
function createPropertyHtml(name, container, classes) {
    const template = templatesDocument.querySelector(`#property-template-${name}`);

    if (template === null) throw new Error(`Cannot find a property template with the name: ${name}`);
    const html = template.cloneNode(true);

    if (classes !== null) {
        html.classList.add(classes);
    }

    container.appendChild(html);
    return html;
}

export function createPropertyText(container, classes, htmlData) {
    const html = createPropertyHtml('text', container, classes);

    if (htmlData) {
        html.querySelector('.property-label').textContent = htmlData.labelTextContent;
        html.querySelector('.property-input').placeholder = htmlData.inputPlaceholder;
    }

    return html;
}

export function createPropertyPassword(container, classes, htmlData) {
    const html = createPropertyHtml('password', container, classes);

    if (htmlData) {
        html.querySelector('.property-label').textContent = htmlData.labelTextContent;
        html.querySelector('.property-input').placeholder = htmlData.inputPlaceholder;
    }

    propertyPasswordVisibility(html);

    return html;
}

export function createPropertyButton(container, classes, htmlData) {
    const html = createPropertyHtml('button', container, classes);

    if (htmlData) {
        html.textContent = htmlData.textContent;
    }

    return html;
}

export function createPropertyWithName(name, container, classes, htmlData) {
    switch (name) {
        case 'text':
            return createPropertyText(container, classes, htmlData);
            break;
        case 'password':
            return createPropertyPassword(container, classes, htmlData);
            break;
        case 'button':
            return createPropertyButton(container, classes, htmlData);
            break;
        default:
            throw new Error('Unspecified name');
            break;
    }
}