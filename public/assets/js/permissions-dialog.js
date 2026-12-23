/**
 * Permissions that differ between the items start undecided and stay as they are unless the user changes them.
 * @param {string[]} modes Octal modes of the selected items
 * @param {string} target What the permissions belong to
 * @returns {Promise<[(mode: string) => string, boolean]|undefined>} New mode for an old one, and whether it applies recursively
 */
async function askFilePermissions(modes, target) {
    const mixed = new Set(modes.map((mode) => mode.slice(-3))).size > 1;
    const { escapeHtml, i18nText } = AppDialogs;
    const e = escapeHtml;
    const label = e(i18nText('octal_mode', 'Permissions (octal)'));
    const roleLabels = {
        owner: i18nText('perm_owner', 'Owner'),
        group: i18nText('perm_group', 'Group'),
        others: i18nText('perm_others', 'Others')
    };
    const actionLabels = {
        read: i18nText('perm_read', 'Read'),
        write: i18nText('perm_write', 'Write'),
        execute: i18nText('perm_execute', 'Execute')
    };
    const gridRows = Object.keys(roleLabels).map((role) => {
        const cells = Object.keys(actionLabels).map((action) => {
            const aria = e(`${roleLabels[role]} ${actionLabels[action]}`);
            return `<td><label class="perm-cell"><input class="form-check-input" type="checkbox" id="swal-perm-${role}-${action}" data-perm-role="${role}" data-perm-action="${action}" aria-label="${aria}"></label></td>`;
        }).join('');
        return `<tr><th class="text-start small fw-semibold">${e(roleLabels[role])}</th>${cells}</tr>`;
    }).join('');
    const html = `<div class="text-start perm-options">` +
        `<p class="small text-break fw-semibold mb-2">${e(target)}</p>` +
        (mixed ? `<p class="small" id="swal-perms-mixed">${e(i18nText('permissions_mixed', 'The selected items have different permissions. Boxes with a dash stay as they are.'))}</p>` : '') +
        `<table class="table table-sm small mb-2"><thead><tr><th></th><th>${e(actionLabels.read)}</th><th>${e(actionLabels.write)}</th><th>${e(actionLabels.execute)}</th></tr></thead><tbody>${gridRows}</tbody></table>` +
        `<p class="form-text mt-0 mb-2">${e(i18nText('permissions_execute_help', 'For folders, Execute means that the folder can be opened.'))}</p>` +
        `<div class="form-check mt-2 text-start"><input class="form-check-input" type="checkbox" id="swal-perms-recursive"><label class="form-check-label" for="swal-perms-recursive">${e(i18nText('apply_recursively', 'Apply recursively'))}</label></div>` +
        `<details class="mt-3" id="swal-perms-advanced"><summary class="small">${e(i18nText('advanced', 'Advanced'))}</summary><div id="swal-perms-advanced-fields" hidden>` +
        `<div class="row g-2 align-items-end mt-1 mb-2">` +
        `<div class="col-7">` +
        `<label for="swal-perms-mode" class="form-label small fw-semibold">${label}</label>` +
        `<input id="swal-perms-mode" class="form-control form-control-sm" inputmode="numeric" autocomplete="off" aria-label="${label}">` +
        `</div>` +
        `<div class="col-5">` +
        `<div class="form-label small fw-semibold">${e(i18nText('perm_presets', 'Presets'))}</div>` +
        `<div class="btn-group btn-group-sm w-100" role="group" aria-label="${e(i18nText('perm_presets', 'Presets'))}">` +
        `<button type="button" class="btn btn-outline-secondary" data-perm-preset="644">644</button>` +
        `<button type="button" class="btn btn-outline-secondary" data-perm-preset="755">755</button>` +
        `<button type="button" class="btn btn-outline-secondary" data-perm-preset="700">700</button>` +
        `</div></div></div>` +
        `<div class="form-text text-start" id="swal-perms-preview" aria-live="polite"></div>` +
        `<div class="form-text text-start">${e(i18nText('permissions_help', 'Three octal digits such as 755 (owner, group, others).'))}</div></div></details>` +
        `</div>`;
    const result = await Swal.fire({
        title: i18nText('perms', 'Permissions'),
        html,
        showCloseButton: true,
        didOpen: () => {
            // The dialog counts fields in the closed section as reachable and would keep the Tab key before them.
            const advanced = document.getElementById('swal-perms-advanced');
            const showAdvanced = () => { document.getElementById('swal-perms-advanced-fields').hidden = !advanced.open; };
            advanced.addEventListener('toggle', showAdvanced);
            const input = document.getElementById('swal-perms-mode');
            const preview = document.getElementById('swal-perms-preview');
            const checkboxes = [...document.querySelectorAll('[data-perm-role]')];
            const roleKeys = ['owner', 'group', 'others'];
            const permLabel = (key) => roleLabels[key];
            const syncPreview = () => {
                if (!preview) return;
                const value = String(input.value || '').trim();
                if (!/^[0-7]{3,4}$/.test(value)) { preview.textContent = ''; return; }
                const bits = value.slice(-3).split('').map(Number);
                preview.textContent = bits.map((digit, index) => {
                    const letters = `${digit & 4 ? 'r' : '-'}${digit & 2 ? 'w' : '-'}${digit & 1 ? 'x' : '-'}`;
                    return `${permLabel(roleKeys[index])}: ${letters}`;
                }).join(' · ');
            };
            const syncFromInput = () => {
                if (!input) return;
                const value = String(input.value || '').trim();
                if (!/^[0-7]{3,4}$/.test(value)) {
                    checkboxes.forEach((cb) => { cb.checked = false; cb.indeterminate = mixed && value === ''; });
                    syncPreview();
                    return;
                }
                const bits = value.slice(-3).split('').map(Number);
                checkboxes.forEach((cb) => {
                    const idx = roleKeys.indexOf(cb.dataset.permRole);
                    const digit = bits[idx] || 0;
                    const bit = cb.dataset.permAction === 'read' ? 4 : cb.dataset.permAction === 'write' ? 2 : 1;
                    cb.checked = Boolean(digit & bit);
                    cb.indeterminate = false;
                });
                syncPreview();
            };
            const syncFromCheckboxes = () => {
                if (!input) return;
                if (checkboxes.some((cb) => cb.indeterminate)) { input.value = ''; syncPreview(); return; }
                const leading = input.value.trim().length === 4 && /^[0-7]$/.test(input.value.trim()[0]) ? input.value.trim()[0] : '';
                const digits = roleKeys.map((role) => {
                    let digit = 0;
                    checkboxes.filter((cb) => cb.dataset.permRole === role).forEach((cb) => {
                        if (!cb.checked) return;
                        digit += cb.dataset.permAction === 'read' ? 4 : cb.dataset.permAction === 'write' ? 2 : 1;
                    });
                    return digit;
                }).join('');
                input.value = leading + digits;
                syncPreview();
            };
            if (input) {
                input.addEventListener('input', syncFromInput);
                input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); Swal.clickConfirm(); } });
                input.value = mixed ? '' : modes[0];
                if (mixed) input.placeholder = i18nText('permissions_mixed_placeholder', 'different');
                checkboxes[0].focus();
            }
            checkboxes.forEach((cb) => cb.addEventListener('change', syncFromCheckboxes));
            document.querySelectorAll('[data-perm-preset]').forEach((btn) => btn.addEventListener('click', () => {
                if (!input) return;
                input.value = btn.dataset.permPreset;
                syncFromInput();
            }));
            syncFromInput();
            if (mixed) checkboxes.forEach((cb) => {
                const shift = 6 - 3 * roleKeys.indexOf(cb.dataset.permRole);
                const bit = { read: 4, write: 2, execute: 1 }[cb.dataset.permAction] << shift;
                const set = modes.filter((mode) => parseInt(mode, 8) & bit).length;
                cb.checked = set === modes.length;
                cb.indeterminate = set > 0 && set < modes.length;
            });
        },
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: i18n.t('save'),
        cancelButtonText: i18n.t('cancel'),
        preConfirm: () => {
            const mode = String(document.getElementById('swal-perms-mode')?.value || '').trim();
            const recursive = Boolean(document.getElementById('swal-perms-recursive')?.checked);
            const boxes = [...document.querySelectorAll('[data-perm-role]')];
            const undecided = mode === '' && boxes.some((cb) => cb.indeterminate);
            if (!undecided && !/^[0-7]{3,4}$/.test(mode)) {
                document.getElementById('swal-perms-advanced').open = true;
                Swal.showValidationMessage(i18n.t('invalid_octal_mode'));
                return false;
            }
            if (!undecided) return [() => mode, recursive];
            const bits = boxes.map((cb) => ({
                bit: { read: 4, write: 2, execute: 1 }[cb.dataset.permAction] << (6 - 3 * ['owner', 'group', 'others'].indexOf(cb.dataset.permRole)),
                keep: cb.indeterminate, set: cb.checked
            }));
            return [(old) => bits.reduce((value, { bit, keep, set }) => keep ? value : (set ? value | bit : value & ~bit), parseInt(old, 8))
                .toString(8).padStart(old.length, '0'), recursive];
        }
    });
    return result.value;
}
