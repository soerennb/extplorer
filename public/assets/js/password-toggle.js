/** Buttons of app/Views/password_toggle.php. */
for (const button of document.querySelectorAll('[data-password-toggle]')) {
    const field = document.getElementById(button.dataset.passwordToggle);
    if (!field) continue;
    const show = (visible) => {
        field.type = visible ? 'text' : 'password';
        button.setAttribute('aria-pressed', String(visible));
        button.setAttribute('aria-label', visible ? button.dataset.labelHide : button.dataset.labelShow);
        button.firstElementChild.className = visible ? 'ri-eye-off-line' : 'ri-eye-line';
    };
    button.hidden = false;
    button.addEventListener('click', () => show(field.type === 'password'));
    // A visible password would otherwise end up in the browser's history of entries.
    field.form?.addEventListener('submit', () => show(false));
}
