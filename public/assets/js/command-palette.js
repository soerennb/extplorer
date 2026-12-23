/**
 * @param settle Gives the focus back to the page when a command leaves it nowhere
 * @param commands Computed list of { id, label, icon, shortcut, enabled, reason, action, words }, `words` are other names to search for
 */
function useCommandPalette(commands, settle = () => {}) {
    const { computed, nextTick, ref, watch } = Vue;
    const commandPaletteOpen = ref(false);
    const commandPaletteQuery = ref('');
    const commandPaletteInput = ref(null);
    const commandPaletteSelectedIndex = ref(0);
    let commandPaletteReturnFocus = null;

    const filteredCommandActions = computed(() => {
        const q = commandPaletteQuery.value.trim().toLowerCase();
        if (q) {
            const matches = commands.value.filter((command) => {
                const text = [command.label, command.id, command.words].join(' ').toLowerCase();
                return q.split(/\s+/).every((word) => text.includes(word));
            });
            return [...matches].sort((a, b) => Number(b.enabled) - Number(a.enabled));
        }
        return commands.value.filter((command) => command.enabled);
    });
    const commandPaletteHiddenUnavailable = computed(() => {
        if (commandPaletteQuery.value.trim()) return 0;
        return commands.value.filter((command) => !command.enabled).length;
    });
    const commandPaletteActiveId = computed(() => {
        const command = filteredCommandActions.value[commandPaletteSelectedIndex.value];
        return command ? 'command-option-' + command.id : null;
    });
    watch(commandPaletteQuery, () => { commandPaletteSelectedIndex.value = 0; });

    const openCommandPalette = () => {
        if (commandPaletteOpen.value) return;
        const active = document.activeElement;
        commandPaletteReturnFocus = active && typeof active.focus === 'function' ? active : null;
        commandPaletteOpen.value = true;
        commandPaletteQuery.value = '';
        commandPaletteSelectedIndex.value = 0;
        nextTick(() => commandPaletteInput.value && commandPaletteInput.value.focus());
    };
    const closeCommandPalette = (restoreFocus = true) => {
        if (!commandPaletteOpen.value) return;
        commandPaletteOpen.value = false;
        const target = commandPaletteReturnFocus;
        commandPaletteReturnFocus = null;
        if (restoreFocus && target && typeof target.focus === 'function' && document.contains(target)) {
            nextTick(() => target.focus());
        }
    };
    const moveCommandSelection = (delta) => {
        const total = filteredCommandActions.value.length;
        if (!total) return;
        commandPaletteSelectedIndex.value = (commandPaletteSelectedIndex.value + delta + total) % total;
        nextTick(() => {
            const option = document.getElementById(commandPaletteActiveId.value || '');
            if (option && typeof option.scrollIntoView === 'function') option.scrollIntoView({ block: 'nearest' });
        });
    };
    const runCommand = (command) => {
        if (!command || !command.enabled) return;
        closeCommandPalette(false);
        command.action();
        settle();
    };
    const runSelectedCommand = () => {
        const commands = filteredCommandActions.value;
        if (!commands.length) return;
        const preferred = commands[commandPaletteSelectedIndex.value];
        const command = preferred && preferred.enabled ? preferred : commands.find((item) => item.enabled);
        runCommand(command);
    };

    /** Keep the focus inside the open palette. True when the key was handled. */
    const handlePaletteKey = (e) => {
        if (commandPaletteOpen.value && e.key === 'Tab') {
            const root = document.querySelector('.command-palette');
            if (root) {
                const focusables = [...root.querySelectorAll('input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
                    .filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
                if (!focusables.length) {
                    e.preventDefault();
                    return true;
                }
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                const active = document.activeElement;
                if (e.shiftKey) {
                    if (active === first || !root.contains(active)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (active === last || !root.contains(active)) {
                    e.preventDefault();
                    first.focus();
                }
            }
            return true;
        }
        if (commandPaletteOpen.value && e.key === 'Escape') {
            e.preventDefault();
            closeCommandPalette();
            return true;
        }
        return false;
    };
    return {
        commandPaletteOpen, commandPaletteQuery, commandPaletteInput, commandPaletteSelectedIndex, commandPaletteActiveId,
        filteredCommandActions, commandPaletteHiddenUnavailable, openCommandPalette, closeCommandPalette,
        moveCommandSelection, runCommand, runSelectedCommand, handlePaletteKey
    };
}
