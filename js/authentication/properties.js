import * as regexList from './regex_list.js';
import * as messages from './messages.js';

/**
 * @param {*} name name of the property fully capitalized
 * @param {*} html property html
 */
export function createProperty(name, html, onValid) {
    const inputHtml = html.querySelector('.property-input');
    const hintHtml = html.querySelector('.property-hint');
    const propertyRegexList = regexList[name];
    const propertyMessages = messages[name];
    const dialogMsg = propertyMessages.REQUIREMENTS;

    function showWarning(key) {
        const msg = propertyMessages[key];

        hintHtml.textContent = msg;
        hintHtml.style.display = 'block';
        inputHtml.classList.add('property-warning');
    }
    function hideWarning() {
        hintHtml.style.display = 'none';
        hintHtml.textContent = '';
        inputHtml.classList.remove('property-warning');
    }

    function onUserInput() {
        const value = inputHtml.value;
        const isEmpty = value === '';

        for (const key in propertyRegexList) {
            const regex = propertyRegexList[key];
            const isValid = regex.test(value);

            if (isValid || isEmpty) {
                hideWarning();
            }
            else {
                showWarning(key);
                break;
            }

            if (isValid) {
                onValid?.(value);
            }
        }
    }

    if (dialogMsg) {
        html.dataset.dialogHover = dialogMsg;
    }

    inputHtml.addEventListener('blur', onUserInput);
    inputHtml.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            onUserInput();
        }
    });
}