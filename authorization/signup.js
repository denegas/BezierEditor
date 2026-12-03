const usernameProperty = document.querySelector('.signup-username');
const passwordProperty = document.querySelector('.signup-password');
const emailProperty = document.querySelector('.signup-email');
const createProperty = document.querySelector('.signup-create');

const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\-_.])[a-zA-Z0-9!?@#$%&*\-_.]{8,64}$/;
const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

let usernameReady = false;
let passwordReady = false;
let emailReady = false;

let usernameValue = '';
let passwordValue = '';
let emailValue = '';

function setUsername() {
    const input = usernameProperty.querySelector('input');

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

    input.addEventListener('blur', (e) => {
        const text = input.value;
        const isEmpty = text === '';
        const validated = passwordRegex.test(text);

        showWarning(!isEmpty && !validated);
        passwordReady = !isEmpty && validated;
        
        passwordValue = text;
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
    function showWarning(show) {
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
            fetch()
        }
        else {
            alert(errorMsg);
        }
    })
}

setUsername();
setPassword();
setEmail();
setCreate();