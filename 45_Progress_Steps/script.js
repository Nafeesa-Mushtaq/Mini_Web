const steps = [
    ['Choose a place', 'Pick somewhere you can comfortably reach and enjoy in a day.'],
    ['Check the essentials', 'Look at the weather, opening times, and your route before leaving.'],
    ['Pack a small bag', 'Bring water, a snack, your keys, and a charged phone.'],
    ['You’re ready', 'Take your time, enjoy the day, and leave the place as you found it.']
];
let current = 0;
const next = document.querySelector('#next');
const previous = document.querySelector('#previous');
function render() {
    document.querySelector('#count').textContent = 'STEP ' + (current + 1) + ' OF 4';
    document.querySelector('#title').textContent = steps[current][0];
    document.querySelector('#text').textContent = steps[current][1];
    document.querySelectorAll('#steps li').forEach((step, index) => {
        step.classList.toggle('complete', index < current);
        if (index === current) step.setAttribute('aria-current', 'step');
        else step.removeAttribute('aria-current');
    });
    previous.disabled = current === 0;
    next.textContent = current === 3 ? 'Start again' : 'Next step';
}
next.addEventListener('click', () => {
    current = (current + 1) % steps.length;
    render();
});
previous.addEventListener('click', () => {
    if (current > 0) current--;
    render();
});
