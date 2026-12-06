const dialog = document.querySelector('.dialog');
const dialogDelay = 500; // in ms

const dialogCancelEvents = [
    'pointerdown',
    'pointerup',
    'keydown',
]

document.querySelectorAll('[data-dialog-hover]').forEach(el => {
    let enterTimeout;
    let active = false;

    function enable() {
        active = true;

        dialog.style.display = 'block';
        dialog.textContent = el.dataset.dialogHover;

        const elRect = el.getBoundingClientRect();
        const dialogRect = dialog.getBoundingClientRect();

        dialog.style.left = `${elRect.left}px`;
        dialog.style.top = `${elRect.top - dialogRect.height - 4}px`;
    }
    function disable() {
        active = false;

        dialog.style.display = 'none';
    }
    function onCancel() {
        onLeave();
        document.addEventListener('pointermove', onEnter, { once: true });
    }

    function onEnter() {
        enterTimeout = setTimeout(() => {
            enable(el);
            enterTimeout = null;

            dialogCancelEvents.forEach(event => {
                document.addEventListener(event, onCancel);
            });
        }, dialogDelay);
    }
    function onLeave() {
        if (enterTimeout) {
            clearTimeout(enterTimeout);
            enterTimeout = null;
        }
        else {
            disable();

            dialogCancelEvents.forEach(event => {
                document.removeEventListener(event, onCancel);
            });
            document.removeEventListener('pointermove', enable);
        }
    }

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);
});