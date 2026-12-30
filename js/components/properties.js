const VISIBILITY_ON_PATH = '../assets/icons/visibility_on.svg';
const VISIBILITY_OFF_PATH = '../assets/icons/visibility_off.svg';
const visibilityDialog = 'Toggle to show/hide.';

function propertyPasswordVisibility(html) {
    const inputHtml = html.querySelector('.property-input')
    const toggleHtml = html.querySelector('.property-toggle');
    const toggleIconHtml = toggleHtml.querySelector('.property-toggle-icon');

    toggleHtml.dataset.dialogHover = visibilityDialog;

    let isPasswordVisible = false;

    toggleHtml.addEventListener('click', (event) => {
        isPasswordVisible = !isPasswordVisible;

        toggleIconHtml.dataset.svg = isPasswordVisible ? VISIBILITY_ON_PATH : VISIBILITY_OFF_PATH;
        inputHtml.type = isPasswordVisible ? 'text' : 'password';
    });
}

function createPropertyHtml(name, classes = Array(1).fill('')) {
    const template = document.querySelector(`#property-template-${name}`);
    if (template === null) throw new Error(`Cannot find a property template with the name: ${name}`);

    template.classList.add(...classes);
    const html = template.cloneNode(true);

    return html;
}

function createPropertyText(name, classes, labelTextContent = 'Text', inputPlaceholder = 'text') {
    const html = createPropertyHtml(name, classes);

    html.querySelector('.property-label').textContent = labelTextContent;
    html.querySelector('.property-input').placeholder = inputPlaceholder;

    return html;
}

function createPropertyPassword(name, classes, labelTextContent = 'Password', inputPlaceholder = 'password') {
    const html = createPropertyText(name, classes, labelTextContent, inputPlaceholder);

    propertyPasswordVisibility(html);

    return html;
}

function createPropertyButton(name, classes, textContent = 'Button') {
    const html = createPropertyHtml(name, classes);

    html.textContent = textContent;

    return html;
}