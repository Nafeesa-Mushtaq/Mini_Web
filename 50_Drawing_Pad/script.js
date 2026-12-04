const canvas = document.querySelector('#canvas');
const context = canvas.getContext('2d');
const color = document.querySelector('#color');
const size = document.querySelector('#size');
const undo = document.querySelector('#undo');
let pointer = null;
let backup = null;
function blank() {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
}
function position(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
        x: ((event.clientX - bounds.left - canvas.clientLeft) * canvas.width) / canvas.clientWidth,
        y: ((event.clientY - bounds.top - canvas.clientTop) * canvas.height) / canvas.clientHeight
    };
}
canvas.addEventListener('pointerdown', (event) => {
    if (pointer !== null || (event.pointerType === 'mouse' && event.button !== 0)) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    const point = position(event);
    context.strokeStyle = context.fillStyle = color.value;
    context.lineWidth = Number(size.value);
    context.lineCap = context.lineJoin = 'round';
    context.beginPath();
    context.arc(point.x, point.y, Number(size.value) / 2, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.moveTo(point.x, point.y);
});
canvas.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    const point = position(event);
    context.lineTo(point.x, point.y);
    context.stroke();
    context.beginPath();
    context.moveTo(point.x, point.y);
});
function stop(event) {
    if (event.pointerId === pointer) pointer = null;
}
canvas.addEventListener('pointerup', stop);
canvas.addEventListener('pointercancel', stop);
canvas.addEventListener('lostpointercapture', stop);
size.addEventListener(
    'input',
    () => (document.querySelector('#size-value').textContent = size.value)
);
document.querySelector('#clear').addEventListener('click', () => {
    backup = context.getImageData(0, 0, canvas.width, canvas.height);
    blank();
    undo.disabled = false;
    document.querySelector('#status').textContent = 'Canvas cleared. You can undo this.';
});
undo.addEventListener('click', () => {
    if (backup) context.putImageData(backup, 0, 0);
    backup = null;
    undo.disabled = true;
    document.querySelector('#status').textContent = 'Drawing restored.';
});
document.querySelector('#save').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'my-drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    document.querySelector('#status').textContent = 'Drawing saved as a PNG.';
});
blank();
