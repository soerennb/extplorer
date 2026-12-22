function useContextMenu() {
    const { nextTick, reactive } = Vue;
    const contextMenu = reactive({ visible: false, x: 0, y: 0, file: null });
    let touchTimer = null;
    const showContextMenu = (e, f) => {
        contextMenu.visible = true;
        contextMenu.x = e.clientX;
        contextMenu.y = e.clientY;
        contextMenu.file = f;
        store.selectedItems = [f];

        // Positioning: open at the pointer, then keep the whole menu inside the viewport.
        let styleEl = document.getElementById('context-menu-style');
        if (styleEl) {
            styleEl.textContent = `.context-menu{top:${contextMenu.y}px;left:${contextMenu.x}px;}`;
        }
        nextTick(() => {
            const menu = document.querySelector('.context-menu');
            if (!menu || !styleEl || !contextMenu.visible) return;
            const margin = 8;
            const rect = menu.getBoundingClientRect();
            const x = Math.max(margin, Math.min(contextMenu.x, window.innerWidth - rect.width - margin));
            const y = Math.max(margin, Math.min(contextMenu.y, window.innerHeight - rect.height - margin));
            if (x === contextMenu.x && y === contextMenu.y) return;
            contextMenu.x = x;
            contextMenu.y = y;
            styleEl.textContent = `.context-menu{top:${y}px;left:${x}px;}`;
        });
    };
    const hideContextMenu = () => contextMenu.visible = false;

    // A long press opens the menu on touch screens.
    const handleTouchStart = (e, file) => {
        touchTimer = setTimeout(() => {
            const touch = e.touches[0];
            showContextMenu({ clientX: touch.clientX, clientY: touch.clientY }, file);
            touchTimer = null;
        }, 600);
    };
    const handleTouchEnd = () => {
        clearTimeout(touchTimer);
        touchTimer = null;
    };
    return { contextMenu, showContextMenu, hideContextMenu, handleTouchStart, handleTouchEnd };
}
