/*
 * Drives the states of interactive inline logos (app/Views/partials/brand_logo.php).
 * Only logos rendered with data-brand-interactive react. See DESIGN.md "Logo motion".
 *   is-private  a password field has focus: the sheet tucks into the folder
 *   is-busy     a form containing a password field was submitted: the X turns
 */
(() => {
    const logos = () => document.querySelectorAll('.brand-logo[data-brand-interactive]');
    const setState = (name, on) => logos().forEach((logo) => logo.classList.toggle(name, on));
    const isPassword = (target) => target instanceof HTMLInputElement && target.type === 'password';

    document.addEventListener('focusin', (event) => {
        if (isPassword(event.target)) setState('is-private', true);
    });
    document.addEventListener('focusout', (event) => {
        if (isPassword(event.target)) setState('is-private', false);
    });
    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (!event.defaultPrevented && form instanceof HTMLFormElement && form.querySelector('input[type="password"]')) {
            setState('is-private', false);
            setState('is-busy', true);
        }
    });
    // Returning via the back/forward cache must not leave the logo spinning.
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) setState('is-busy', false);
    });
})();
