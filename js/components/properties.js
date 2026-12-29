const VISIBILITY_ON_PATH = '../assets/icons/visibility_on.svg';
const VISIBILITY_OFF_PATH = '../assets/icons/visibility_off.svg';
const visibilityDialog = 'Toggle to show/hide.';

document.querySelectorAll('.property-password').forEach(html => {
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
});