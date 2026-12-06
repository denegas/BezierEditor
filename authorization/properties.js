const visibilityDialog = 'Toggle to show/hide.';

document.querySelectorAll('.property-password').forEach(el => {
    const div = el.querySelector('div');
    const divButton = div.querySelector('button');
    const divButtonImg = divButton.querySelector('img');
    const divInput = div.querySelector('input');
    
    divButton.dataset.dialogHover = visibilityDialog;

    let passwordVisible = false;

    divButton.addEventListener('click', (e) => {
        passwordVisible = !passwordVisible;

        divButtonImg.src = passwordVisible ? 'images/visibility_visible.svg' : 'images/visibility_hidden.svg';
        divInput.type = passwordVisible ? 'text' : 'password';
    });
});