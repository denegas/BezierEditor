const dialog = document.querySelector('.dialog');
const dialogDelay = 500; // in ms

function enable(el) {
    dialog.style.display = 'block';
    dialog.textContent = el.dataset.dialogHover;

    const elRect = el.getBoundingClientRect();
    const dialogRect = dialog.getBoundingClientRect();

    dialog.style.left = `${elRect.left}px`;
    dialog.style.top = `${elRect.top - dialogRect.height}px`;
}
function disable() {
    dialog.style.display = 'none';
}

document.querySelectorAll('[data-dialog-hover]').forEach(el => {
    let enter;

    function onEnter() {
        enter = setTimeout(() => {
            enable(el);
            enter = null;
        }, dialogDelay);
    }
    function onLeave() {
        if (enter) {
            clearTimeout(enter);
            enter = null;
        }
        else {
            disable();
        }
    }

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);
});