const passage = document.querySelector('#passage').textContent.trim().replace(/\s+/g, ' ');
const typing = document.querySelector('#typing');
const status = document.querySelector('#status');
let started = null;
let ended = null;
let timer = null;
typing.maxLength = passage.length;
function update() {
    const seconds = started === null ? 0 : ((ended ?? performance.now()) - started) / 1000;
    let correct = 0;
    [...typing.value].forEach((character, index) => {
        if (character === passage[index]) correct++;
    });
    document.querySelector('#time').textContent = Math.floor(seconds) + 's';
    document.querySelector('#speed').textContent =
        seconds > 0 ? Math.round(correct / 5 / (seconds / 60)) : 0;
    document.querySelector('#accuracy').textContent =
        (typing.value.length ? Math.round((correct / typing.value.length) * 100) : 100) + '%';
}
typing.addEventListener('input', () => {
    if (started === null && typing.value.length) {
        started = performance.now();
        timer = setInterval(update, 200);
        status.textContent = 'Keep going…';
    }
    if (typing.value === passage) {
        ended = performance.now();
        clearInterval(timer);
        typing.disabled = true;
        status.textContent = 'Passage complete. Nice work!';
    }
    update();
});
typing.addEventListener('paste', (event) => {
    event.preventDefault();
    status.textContent = 'Type the words yourself to practice.';
});
typing.addEventListener('drop', (event) => event.preventDefault());
document.querySelector('#restart').addEventListener('click', () => {
    clearInterval(timer);
    started = ended = timer = null;
    typing.value = '';
    typing.disabled = false;
    update();
    status.textContent = 'Ready when you are.';
    typing.focus();
});
