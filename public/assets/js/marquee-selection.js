/**
 * Selects entries by dragging a frame over them with the mouse. It starts on the empty area of the list, because
 * dragging an entry moves it.
 * @param files Ref with the entries on screen, in the order of the list
 */
function useMarqueeSelection(files) {
    const START_DISTANCE = 6; // px
    let frame = null;
    let justSelected = false;

    const stop = () => {
        if (!frame) return;
        frame.element?.remove();
        document.body.classList.remove('is-framing');
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', finish);
        frame = null;
    };
    const update = () => {
        const { area, startX, startY, x, y, before } = frame;
        const bounds = area.getBoundingClientRect();
        // The start stays with the content while the list scrolls.
        const fromX = startX - area.scrollLeft;
        const fromY = startY - area.scrollTop;
        const toX = Math.max(bounds.left, Math.min(x, bounds.right));
        const toY = Math.max(bounds.top, Math.min(y, bounds.bottom));
        const box = { left: Math.min(fromX, toX), top: Math.min(fromY, toY), right: Math.max(fromX, toX), bottom: Math.max(fromY, toY) };
        Object.assign(frame.element.style, {
            left: `${box.left}px`, top: `${Math.max(bounds.top, box.top)}px`, width: `${box.right - box.left}px`,
            height: `${Math.max(0, Math.min(bounds.bottom, box.bottom) - Math.max(bounds.top, box.top))}px`
        });
        const rows = area.querySelectorAll('[data-testid="file-item"]');
        const inside = files.value.filter((file, index) => {
            const row = rows[index]?.getBoundingClientRect();
            return row && row.left < box.right && row.right > box.left && row.top < box.bottom && row.bottom > box.top;
        });
        store.selectedItems = [...before.filter((file) => !inside.includes(file)), ...inside];
    };
    const move = (event) => {
        if (!(event.buttons & 1)) { stop(); return; }
        Object.assign(frame, { x: event.clientX, y: event.clientY });
        if (!frame.element) {
            const distance = Math.hypot(event.clientX + frame.area.scrollLeft - frame.startX, event.clientY + frame.area.scrollTop - frame.startY);
            if (distance < START_DISTANCE) return;
            frame.element = document.createElement('div');
            frame.element.className = 'selection-frame';
            document.body.append(frame.element);
            // The browser would mark the text below the frame as well.
            document.body.classList.add('is-framing');
            document.getSelection()?.removeAllRanges();
        }
        event.preventDefault();
        const { top, bottom } = frame.area.getBoundingClientRect();
        if (event.clientY > bottom - 24) frame.area.scrollTop += 16;
        else if (event.clientY < top + 24) frame.area.scrollTop -= 16;
        update();
    };
    const finish = () => {
        justSelected = Boolean(frame?.element);
        stop();
        // A click follows only when the mouse is released where it was pressed.
        setTimeout(() => { justSelected = false; }, 0);
    };
    const startMarquee = (event) => {
        if (event.button !== 0 || !window.matchMedia('(pointer: fine)').matches) return;
        if (event.target.closest('[data-testid="file-item"], button, a, input, select, [role="alert"], .list-view-header')) return;
        const area = event.currentTarget;
        // The scroll bar belongs to the area as well.
        if (event.clientX > area.getBoundingClientRect().left + area.clientWidth) return;
        stop();
        frame = {
            area, startX: event.clientX + area.scrollLeft, startY: event.clientY + area.scrollTop,
            before: event.ctrlKey || event.metaKey || store.selectionMode ? [...store.selectedItems] : []
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', finish);
    };
    /** The click at the end of a selection must not clear it. */
    const endsMarquee = () => justSelected;
    return { startMarquee, endsMarquee };
}
