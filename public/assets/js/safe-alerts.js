// SweetAlert2 renders `title` and the positional second argument as HTML.
// Application alerts show server messages, filenames and remote responses, so
// both are treated as text. Explicit `html:` templates remain available.
(function () {
    const Swal = window.Swal;
    if (!Swal || typeof Swal.fire !== 'function' || Object.prototype.hasOwnProperty.call(Swal, '__extplorerTextAlerts')) return;

    const fire = Swal.fire;
    const asText = (value) => (value === undefined || value === null ? undefined : String(value));

    // A dialog without its own labels would show the English ones of the library.
    const withLabels = (params) => {
        if (typeof i18n === 'undefined') return params;
        return {
            ...(params.showCancelButton && !params.cancelButtonText ? { cancelButtonText: i18n.t('cancel') } : {}),
            ...(params.showCloseButton && !params.closeButtonAriaLabel ? { closeButtonAriaLabel: i18n.t('close') } : {}),
            ...params,
            // Own colours are dark, so their text stays white in both themes.
            ...(params.confirmButtonColor ? { customClass: { ...params.customClass, confirmButton: 'swal2-on-dark' } } : {})
        };
    };

    // Phones show short messages at the bottom, within reach of the thumb. The time stops while someone is on the message.
    const phone = window.matchMedia ? window.matchMedia('(max-width: 767.98px)') : { matches: false };
    const asToast = (params) => {
        if (!params.toast) return params;
        return {
            ...params,
            // Below the toolbar, where neither the bar with Undo nor the buttons at the foot of a form are.
            position: phone.matches ? 'bottom' : 'top-end',
            didOpen: (toast) => {
                for (const event of ['mouseenter', 'focusin']) toast.addEventListener(event, Swal.stopTimer);
                for (const event of ['mouseleave', 'focusout']) toast.addEventListener(event, Swal.resumeTimer);
                params.didOpen?.(toast);
            }
        };
    };

    // Set while a dialog must stay open; other messages are dropped until then.
    Swal.exclusive = false;
    Swal.fire = function (...args) {
        if (Swal.exclusive) return Promise.resolve({ isConfirmed: false, isDenied: false, isDismissed: true });
        const first = args[0];
        if (args.length > 0 && (first === null || typeof first !== 'object')) {
            const [title, text, icon] = args;
            return fire.call(this, { titleText: asText(title), text: asText(text), icon });
        }
        if (args.length === 1 && Object.prototype.hasOwnProperty.call(first, 'title')
            && !Object.prototype.hasOwnProperty.call(first, 'titleText')) {
            const { title, ...params } = first;
            return fire.call(this, { ...asToast(withLabels(params)), titleText: asText(title) });
        }
        return fire.apply(this, args);
    };
    Object.defineProperty(Swal, '__extplorerTextAlerts', { value: true });

    // The focus trap of an open Bootstrap dialog listens on the document and would pull the focus
    // out of a message shown above it.
    document.addEventListener('focusin', (event) => {
        if (event.target instanceof Element && event.target.closest('.swal2-container')) event.stopImmediatePropagation();
    }, true);
})();
