/**
 * The preview dialog of the file manager and of public pages.
 * @param files Function that returns the entries to page through
 * @param source Function that returns the address of a file
 * @param download Function that returns the address for saving a file
 * @param texts Extensions of files to show as text
 * @param onOpen Called with the file a visitor opened
 * @param onError Called with a file that cannot be shown
 */
function useFilePreview(files, { source, download = () => '', onOpen = () => {}, onError = () => {}, texts = [] }) {
    const { reactive, onMounted } = Vue;
    const types = { image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'], video: ['mp4', 'webm', 'ogv'],
        audio: ['mp3', 'wav', 'ogg'], pdf: ['pdf'], text: texts };
    const mediaType = (file) => {
        const extension = file.type === 'dir' ? '' : String(file.name || '').split('.').pop().toLowerCase();
        return Object.keys(types).find((type) => types[type].includes(extension));
    };
    const previewState = reactive({ src: '', index: 0, list: [], type: '', filename: '', position: '', download: '', failed: false, text: '' });
    let modal;
    let element;
    let opener;
    /** A player that leaves the page keeps playing unless it is stopped first. */
    const stopMedia = () => element?.querySelectorAll('audio, video').forEach((media) => media.pause());
    const loadText = async (address) => {
        try {
            const response = await fetch(address, { credentials: 'same-origin' });
            if (!response.ok) throw new Error('Preview unavailable');
            const text = await response.text();
            if (previewState.src === address) previewState.text = text.length > 200000 ? text.slice(0, 200000) + '\n…' : text;
        } catch (error) {
            if (previewState.src === address) previewError();
        }
    };
    const update = () => {
        const file = previewState.list[previewState.index];
        if (!file) return;
        stopMedia();
        previewState.filename = file.name;
        previewState.position = previewState.list.length > 1
            ? i18n.t('preview_position', { current: previewState.index + 1, total: previewState.list.length }) : '';
        previewState.failed = false;
        previewState.src = source(file);
        previewState.download = download(file);
        previewState.type = mediaType(file);
        previewState.text = '';
        if (previewState.type === 'text') loadText(previewState.src);
    };
    const openPreview = (file) => {
        previewState.list = files().filter(mediaType);
        previewState.index = previewState.list.findIndex((item) => item.path === file.path && item.name === file.name);
        if (previewState.index < 0) {
            previewState.list = [file];
            previewState.index = 0;
        }
        onOpen(file);
        opener = document.activeElement;
        update();
        modal.show();
    };
    const step = (distance) => {
        const next = previewState.index + distance;
        if (next < 0 || next >= previewState.list.length) return;
        previewState.index = next;
        update();
    };
    const previewError = () => {
        if (!previewState.src) return;
        previewState.failed = true;
        onError(previewState.list[previewState.index]);
    };
    const nextPreview = () => step(1);
    const prevPreview = () => step(-1);

    onMounted(() => {
        element = document.getElementById('previewModal');
        if (!element) return;
        modal = new bootstrap.Modal(element);
        element.addEventListener('hide.bs.modal', stopMedia);
        element.addEventListener('hidden.bs.modal', () => {
            stopMedia();
            Object.assign(previewState, { src: '', type: '', list: [] });
            if (opener && document.contains(opener)) opener.focus();
        });
        element.addEventListener('keydown', (event) => {
            // The player uses the arrow keys itself.
            if (event.target.closest('audio, video') || event.ctrlKey || event.metaKey || event.altKey) return;
            const distance = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
            if (!distance) return;
            event.preventDefault();
            step(distance);
        });
        let start = null;
        element.addEventListener('touchstart', (event) => {
            start = event.touches.length === 1 && !event.target.closest('audio, video') ? event.touches[0] : null;
        }, { passive: true });
        element.addEventListener('touchend', (event) => {
            const end = event.changedTouches[0];
            const [x, y] = start ? [end.clientX - start.clientX, end.clientY - start.clientY] : [0, 0];
            start = null;
            if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) step(x < 0 ? 1 : -1);
        });
    });
    return { previewState, openPreview, nextPreview, prevPreview, previewError, isPreviewable: (file) => Boolean(mediaType(file)) };
}
