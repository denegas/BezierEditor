import * as regexList from './regex_list.js';
import * as messages from './messages.js';

/**
 * @param {*} name name of the property in uncapitalized snake case
 * @param {*} html property html
 * @param {*} onValueChanged function to run on value change, passes name, value and isValid arguments
 */
export function createProperty(name, html, onValueChange) {
    const capitalizedName = name.toUpperCase();

    const inputHtml = html.querySelector('.property-input');
    const hintHtml = html.querySelector('.property-hint');
    const propertyRegexList = regexList[capitalizedName];
    const propertyMessages = messages[capitalizedName];
    const dialogMsg = propertyMessages.REQUIREMENTS;

    function showHint(show, msg = '') {
        hintHtml.style.display = show ? 'block' : 'none';
        hintHtml.textContent = msg;
    }

    function showHighlight(show, highlight) {
        if (show) {
            inputHtml.classList.add(`property-highlight-${highlight}`);
        }
        else {
            inputHtml.classList.remove(`property-highlight-${highlight}`);
        }
    }

    function highlightInput(state, msg) {
        switch (state) {
            case 'invalid':
                showHighlight(true, 'invalid');
                showHighlight(false, 'valid');
                showHint(true, msg);
                break;
            case 'valid':
                showHighlight(false, 'invalid');
                showHighlight(true, 'valid');
                showHint(false);
                break;
            case 'hidden':
                showHighlight(false, 'invalid');
                showHighlight(false, 'valid');
                showHint(false);
                break;
        }
    }

    function onUserInput() {
        const value = inputHtml.value;
        const isEmpty = value === '';
        let isValid = false;
        let validationName;

        for (const key in propertyRegexList) {
            const regex = propertyRegexList[key];
            isValid = regex.test(value);
            validationName = key;

            if (!isValid) break;
        }

        if (isEmpty) {
            highlightInput('hidden');
        }
        else if (isValid) {
            highlightInput('valid');
        }
        else if (!isValid) {
            const msg = propertyMessages[validationName];
            highlightInput('invalid', msg);
        }

        onValueChange?.(name, value, isValid);
    }

    if (dialogMsg) {
        inputHtml.dataset.dialogHover = dialogMsg;
    }

    inputHtml.addEventListener('blur', onUserInput);
    inputHtml.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            onUserInput();
        }
    });
}