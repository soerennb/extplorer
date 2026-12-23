/** The menu for file entries. It takes the focus while it is open and gives it back when it closes. */
function useContextMenu(focusItem) {
    const { nextTick, reactive } = Vue;
    const LONG_PRESS = 600; // ms
    const MOVE_TOLERANCE = 10; // px
    const contextMenu = reactive({ visible: false, x: 0, y: 0, file: null, touch: false });
    const menuElement = () => document.querySelector('.context-menu');
    const menuItems = () => [...(menuElement()?.querySelectorAll('[role^="menuitem"]:not([disabled])') || [])];

    /** Move the menu so that all of it is on the screen. */
    const keepInside = () => {
        const menu = menuElement();
        const styleEl = document.getElementById('context-menu-style');
        if (!menu || !styleEl) return;
        const margin = 8;
        // The offset size does not include the scale of the opening animation.
        contextMenu.x = Math.max(margin, Math.min(contextMenu.x, window.innerWidth - menu.offsetWidth - margin));
        contextMenu.y = Math.max(margin, Math.min(contextMenu.y, window.innerHeight - menu.offsetHeight - margin));
        styleEl.textContent = `.context-menu{top:${contextMenu.y}px;left:${contextMenu.x}px;}`;
    };
    window.addEventListener('resize', () => { if (contextMenu.visible) keepInside(); });

    const showContextMenu = (e, f) => {
        contextMenu.visible = true;
        contextMenu.x = e.clientX;
        contextMenu.y = e.clientY;
        contextMenu.file = f;
        contextMenu.touch = isTap();
        // Without an entry the menu belongs to the open folder.
        if (!f) store.selectedItems = [];
        // Actions apply to the whole selection when the menu was opened on a part of it.
        else if (!store.isSelected(f)) store.selectedItems = [f];

        // Positioning: open at the pointer, then keep the whole menu inside the viewport.
        let styleEl = document.getElementById('context-menu-style');
        if (styleEl) {
            styleEl.textContent = `.context-menu{top:${contextMenu.y}px;left:${contextMenu.x}px;}`;
        }
        nextTick(() => {
            if (!menuElement() || !contextMenu.visible) return;
            keepInside();
            menuItems()[0]?.focus({ preventScroll: true });
        });
    };
    const hideContextMenu = (restoreFocus = false) => {
        if (!contextMenu.visible) return;
        contextMenu.visible = false;
        if (restoreFocus === true) focusItem(contextMenu.file);
    };

    /** Keys while the menu is open. True when the key belongs to the menu. */
    const handleMenuKey = (e) => {
        if (!contextMenu.visible) return false;
        if (e.key === 'Escape' || e.key === 'Tab') {
            e.preventDefault();
            hideContextMenu(true);
            return true;
        }
        const items = menuItems();
        const index = items.indexOf(document.activeElement);
        const targets = {
            ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index < 0 ? -1 : index - 1, ArrowLeft: index < 0 ? -1 : index - 1,
            Home: 0, End: -1
        };
        if (e.key in targets && items.length) {
            e.preventDefault();
            e.stopPropagation();
            items[(targets[e.key] + items.length) % items.length].focus();
        }
        return true;
    };

    // A long press opens the menu on touch screens. Scrolling or a second finger cancels it.
    let press = null;
    let lastTouch = 0;
    /** True for the click that a finger causes. */
    const isTap = () => Date.now() - lastTouch < 1000;
    const cancelPress = () => {
        if (press) clearTimeout(press.timer);
        press = null;
    };
    const handleTouchStart = (e, file) => {
        cancelPress();
        lastTouch = Date.now();
        if (e.touches.length !== 1) return;
        const { clientX, clientY } = e.touches[0];
        press = { x: clientX, y: clientY, opened: false };
        press.timer = setTimeout(() => {
            if (!press) return;
            press.opened = true;
            showContextMenu({ clientX, clientY }, file);
        }, LONG_PRESS);
    };
    const handleTouchMove = (e) => {
        if (!press || press.opened) return;
        const touch = e.touches[0];
        if (e.touches.length !== 1 || Math.hypot(touch.clientX - press.x, touch.clientY - press.y) > MOVE_TOLERANCE) cancelPress();
    };
    const handleTouchEnd = (e) => {
        // Lifting the finger must not click what now lies below it.
        if (press?.opened && e.cancelable) e.preventDefault();
        cancelPress();
    };
    return { contextMenu, showContextMenu, hideContextMenu, handleMenuKey, handleTouchStart, handleTouchMove, handleTouchEnd, cancelPress, isTap };
}
