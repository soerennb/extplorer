/*
 * Swipe-to-dismiss for dialogs shown as bottom sheets on phones (see ui.css).
 * The gesture starts on the sheet header only, so scrolling the body is never hijacked.
 * Dialogs with a static backdrop (unsaved work) ignore the gesture.
 */
(() => {
    const phone = window.matchMedia('(max-width: 575.98px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const DISMISS_DISTANCE = 96;
    const DISMISS_VELOCITY = 0.6; // px per ms
    let drag = null;

    const sheetFor = (target) => {
        if (!phone.matches || !(target instanceof Element)) return null;
        const actions = target.closest('.mobile-actions-header') && !target.closest('button') && target.closest('.mobile-actions-sheet');
        if (actions) return { modal: actions, dialog: actions, instance: { hide: () => actions.querySelector('.btn-close').click() } };
        const header = target.closest('.modal-header');
        const modal = header && header.closest('.modal.show');
        if (!modal || target.closest('button, a, input, select, textarea')) return null;
        const dialog = modal.querySelector('.modal-dialog');
        if (!dialog || /modal-fullscreen/.test(dialog.className)) return null;
        const instance = window.bootstrap && window.bootstrap.Modal.getInstance(modal);
        if (!instance || (instance._config && instance._config.backdrop === 'static')) return null;
        return { modal, dialog, instance };
    };

    document.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1) return;
        const sheet = sheetFor(event.target);
        if (!sheet) return;
        drag = { ...sheet, startY: event.touches[0].clientY, startTime: event.timeStamp, dy: 0 };
        sheet.modal.classList.add('sheet-dragging');
    }, { passive: true });

    document.addEventListener('touchmove', (event) => {
        if (!drag) return;
        drag.dy = Math.max(0, event.touches[0].clientY - drag.startY);
        drag.dialog.style.transform = drag.dy > 0 ? `translateY(${drag.dy}px)` : '';
    }, { passive: true });

    const end = (event) => {
        if (!drag) return;
        const { modal, dialog, instance, dy, startTime } = drag;
        const velocity = dy / Math.max(1, event.timeStamp - startTime);
        drag = null;
        modal.classList.remove('sheet-dragging');
        dialog.style.transform = '';
        if (dy > DISMISS_DISTANCE || (dy > 24 && velocity > DISMISS_VELOCITY)) {
            if (!reduce.matches) dialog.style.transform = `translateY(${dy}px)`;
            requestAnimationFrame(() => {
                dialog.style.transform = '';
                instance.hide();
            });
        }
    };
    document.addEventListener('touchend', end);
    document.addEventListener('touchcancel', end);
})();
