const usernameProperty = document.querySelector('.signup-username');
const passwordProperty = document.querySelector('.signup-password');
const emailProperty = document.querySelector('.signup-email');
const createProperty = document.querySelector('.signup-create');

const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\-_.])[a-zA-Z0-9!?@#$%&*\-_.]{8,64}$/;
const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

const usernameDialog = 'Must contain 3-18 characters. Can contain numbers, "_" and "-". Capital letters do not matter.';
const passwordDialog = 'Must contain: 8-64 characters, capital letters, numbers and special characters (!?@#$%&*-_.).';

let usernameReady = false;
let passwordReady = false;
let emailReady = false;

let usernameValue = '';
let passwordValue = '';
let emailValue = '';

function setUsername() {
    const input = usernameProperty.querySelector('input');
    input.dataset.dialogHover = usernameDialog;

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = usernameRegex.test(text);

        showWarning(!isEmpty && !validated);
        usernameReady = !isEmpty && validated;

        usernameValue = text;
    });
    function showWarning(show) {
        if (show) {
            input.classList.add('property-warning');
        }
        else {
            input.classList.remove('property-warning')
        }
    }
};
function setPassword() {
    const div = passwordProperty.querySelector('div');
    const input = div.querySelector('input');

    input.dataset.dialogHover = passwordDialog;

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = passwordRegex.test(text);

        passwordReady = !isEmpty && validated;
        passwordValue = text;

        if (isEmpty) {
            showApproved(input, false);
            showWarning(input, false);
        }
        else if (validated) {
            showWarning(input, false);
            showApproved(input, true);
        }
        else if (!validated) {
            showApproved(input, false);
            showWarning(input, true);
        }
    });
};
function setEmail() {
    const input = emailProperty.querySelector('input');

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = emailRegex.test(text);

        showWarning(!isEmpty && !validated);
        emailReady = !isEmpty && validated;

        emailValue = text;
    });
    function showWarning(input, show) {
        if (show) {
            input.classList.add('property-warning');
        }
        else {
            input.classList.remove('property-warning')
        }
    }
};
function setCreate() {
    createProperty.addEventListener('click', (e) => {
        let errorMsg = '';
        errorMsg += !usernameReady ? 'Username incorrect\n' : '';
        errorMsg += !passwordReady ? 'Password incorrect\n' : '';
        errorMsg += !emailReady ? 'Email incorrect\n' : '';

        if (errorMsg === '') {
            alert(`Success\nUsername: ${usernameValue}\nPassword: ${passwordValue}\nEmail: ${emailValue}`);

            const userRequest = {
                name: usernameValue,
                email: emailValue,
                password: passwordValue
            }
        }
        else {
            alert(errorMsg);
        }
    })
}
function showApproved(el, show) {
    if (show) {
        el.classList.add('property-approved');
    }
    else {
        el.classList.remove('property-approved')
    }
}
function showWarning(el, show) {
    if (show) {
        el.classList.add('property-warning');
    }
    else {
        el.classList.remove('property-warning')
    }
}

setUsername();
setPassword();
setEmail();
setCreate();