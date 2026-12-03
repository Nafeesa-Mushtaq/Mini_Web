const length = document.querySelector('#length');
const output = document.querySelector('#password');
const status = document.querySelector('#status');
function randomIndex(max) {
    const values = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;
    do {
        crypto.getRandomValues(values);
    } while (values[0] >= limit);
    return values[0] % max;
}
function generate() {
    const groups = ['abcdefghijklmnopqrstuvwxyz'];
    if (document.querySelector('#uppercase').checked) groups.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (document.querySelector('#numbers').checked) groups.push('0123456789');
    if (document.querySelector('#symbols').checked) groups.push('!@#$%&*?+-_=');
    const all = groups.join('');
    const password = groups.map((group) => group[randomIndex(group.length)]);
    while (password.length < Number(length.value)) password.push(all[randomIndex(all.length)]);
    for (let i = password.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [password[i], password[j]] = [password[j], password[i]];
    }
    output.value = password.join('');
    status.textContent = 'New password generated.';
}
length.addEventListener('input', () => {
    document.querySelector('#length-value').textContent = length.value;
    generate();
});
document
    .querySelectorAll('fieldset input:not(:disabled)')
    .forEach((input) => input.addEventListener('change', generate));
document.querySelector('#generate').addEventListener('click', generate);
document.querySelector('#copy').addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(output.value);
        status.textContent = 'Copied to clipboard.';
    } catch {
        output.focus();
        output.select();
        status.textContent = 'Password selected. Press Ctrl+C or Command+C to copy.';
    }
});
generate();
