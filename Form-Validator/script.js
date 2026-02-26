const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password_confirm = document.getElementById('password-confirm');

function showError(inputElement, err_message) {
    const formControl = inputElement.parentElement;
    console.log(formControl);
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = err_message;
}

function showSuccess(inputElement) {
    const formControl = inputElement.parentElement;
    formControl.className = 'form-control success';
}

function isValidPassword(password) {
    const strongPasswordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    return strongPasswordRegex.test(password);
}

function getFieldName(input) {
    const fieldName = input.id.split("-")[0];
    return fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
}

function checkRequired(inputArr) {
    inputArr.forEach(function (input) {
        if (input.value.trim() === '') {
            showError(input, `${getFieldName(input)} is required.`);
        } else {
            showSuccess(input);
        }
    });
}

function checkLength(input, min, max) {
    if (input.value.length > 0) {
        if (input.value.length < min) {
            showError(
                input,
                `${getFieldName(input)} should have at least ${min} characters.`
            );
        } else if (input.value.length > max) {
            showError(
                input,
                `${getFieldName(input)} can have at have ${max} characters only.`
            );
        } else {
            showSuccess(input);
        }
    }
}

function checkEmail(email_input) {
    const emailRegex =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (emailRegex.test(email_input.value)) {
        showSuccess(email_input);
    } else {
        showError(email_input, "Email id is invalid.");
    }
}

function checkPasswordMatch(password_input, password_confirm_input) {
    if (password_input.value > 0) {
        if (password_input.value !== password_confirm_input.value) {
            showError(password_confirm_input, 'Password does not match.');
        }
    }
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    checkRequired([username, email, password, password_confirm]);
    checkLength(username, 3, 15);
    checkLength(password, 6, 25);
    checkEmail(email);
    checkPasswordMatch(password, password_confirm);
});
