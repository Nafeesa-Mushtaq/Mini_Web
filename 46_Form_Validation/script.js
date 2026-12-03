const form = document.querySelector('#form');
const name = document.querySelector('#name');
const password = document.querySelector('#password');
const confirm = document.querySelector('#confirm');
const status = document.querySelector('#status');
function validate() {
    name.setCustomValidity(
        name.value.trim().length < 2 ? 'Enter at least two non-space characters for your name.' : ''
    );
    confirm.setCustomValidity(
        confirm.value && confirm.value !== password.value ? 'The passwords do not match.' : ''
    );
    status.textContent = '';
}
[name, password, confirm].forEach((input) => input.addEventListener('input', validate));
form.addEventListener('submit', (event) => {
    event.preventDefault();
    validate();
    if (!form.reportValidity()) return;
    status.textContent = 'Looks good, ' + name.value.trim() + '! All fields passed the checks.';
    form.reset();
    password.type = confirm.type = 'password';
});
document.querySelector('#show').addEventListener('change', (event) => {
    password.type = confirm.type = event.target.checked ? 'text' : 'password';
});
