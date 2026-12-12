const VISIBLE_IMAGE_PATH_TO_FILE = '../assets/images/visibility_visible.svg';
const HIDDEN_IMAGE_PATH_TO_FILE = '../assets/images/visibility_hidden.svg';
const visibilityDialog = 'Toggle to show/hide.';

document.querySelectorAll('.property-password').forEach(el => {
    const div = el.querySelector('div');
    const divButton = div.querySelector('button');
    const divButtonImg = divButton.querySelector('img');
    const divInput = div.querySelector('input');
    
    divButton.dataset.dialogHover = visibilityDialog;

    let isPasswordVisible = false;

    divButton.addEventListener('click', (e) => {
        isPasswordVisible = !isPasswordVisible;

        divButtonImg.src = isPasswordVisible ? VISIBLE_IMAGE_PATH_TO_FILE : HIDDEN_IMAGE_PATH_TO_FILE;
        divInput.type = isPasswordVisible ? 'text' : 'password';
    });
});

export function setHint(property, text) {
    const hint = property.nextElementSibling;
    const isTextEmpty = text === '';
    
    hint.style.display = isTextEmpty ? '' : 'block';
    hint.textContent = text;
    property.style.marginBottom = isTextEmpty ? '' : '0';
}