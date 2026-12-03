const radius = document.querySelector('#radius');
const size = document.querySelector('#size');
const color = document.querySelector('#color');
const box = document.querySelector('#box');
function update() {
    box.style.borderRadius = radius.value + '%';
    box.style.width = box.style.height = size.value + 'px';
    box.style.backgroundColor = color.value;
    document.querySelector('#radius-value').textContent = radius.value;
    document.querySelector('#size-value').textContent = size.value;
    document.querySelector('#code').textContent =
        `width: ${size.value}px;\nheight: ${size.value}px;\nborder-radius: ${radius.value}%;\nbackground: ${color.value};`;
}
[radius, size, color].forEach((input) => input.addEventListener('input', update));
update();
