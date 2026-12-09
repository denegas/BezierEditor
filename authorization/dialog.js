const dialog = document.querySelector('.dialog');
const DIALOG_DELAY_MS = 500;

const dialogCancelEvents = [
    'pointerdown',
    'pointerup',
    'keydown',
]

document.querySelectorAll('[data-dialog-hover]').forEach(element => {
    let enterTimeout;
    let active = false;

    function enable() {
        active = true;

        dialog.style.display = 'block';
        dialog.textContent = element.dataset.dialogHover;

        const elRect = element.getBoundingClientRect();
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
            enable(element);
            enterTimeout = null;

            dialogCancelEvents.forEach(event => {
                document.addEventListener(event, onCancel);
            });
        }, DIALOG_DELAY_MS);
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

    element.addEventListener('pointerenter', onEnter);
    element.addEventListener('pointerleave', onLeave);
    element.addEventListener('pointercancel', onLeave);
});