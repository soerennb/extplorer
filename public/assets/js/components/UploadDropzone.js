/** Area for dropping or choosing files. Emits `add` with { files, emptyFolders, unreadable }. */
const UploadDropzone = {
    props: {
        /** Start of the ids of the two file inputs */
        inputId: { type: String, required: true },
        disabled: Boolean
    },
    emits: ['add'],
    template: `
    <div class="upload-dropzone p-4 border border-2 border-dashed rounded text-center mb-3 bg-body-tertiary"
         @dragover.prevent="dragOver = !disabled"
         @dragleave.prevent="dragOver = false"
         @drop.prevent="handleDrop"
         @click="browseFromArea"
         :class="{'border-primary bg-primary-subtle': dragOver}">
        <input :id="inputId + 'FileInput'" name="files" type="file" ref="fileInput" multiple hidden @change="handleFileSelect" :aria-label="t('upload_browse_files')">
        <input :id="inputId + 'FolderInput'" name="folder_files" type="file" ref="folderInput" multiple webkitdirectory hidden @change="handleFileSelect" :aria-label="t('upload_browse_folder')">

        <i class="ri-upload-2-line fs-1 text-muted upload-drop-hint" aria-hidden="true"></i>
        <div class="fw-semibold upload-drop-hint">{{ dragOver ? t('upload_drop_active') : t('drag_drop_desc') }}</div>
        <div class="text-muted small mt-1 upload-drop-hint">{{ t('upload_folder_hint') }}</div>
        <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <button type="button" class="btn btn-sm btn-outline-primary" @click="$refs.fileInput.click()" :disabled="disabled">
                <i class="ri-file-add-line me-1" aria-hidden="true"></i>{{ t('upload_browse_files') }}
            </button>
            <button type="button" class="btn btn-sm btn-outline-secondary" @click="$refs.folderInput.click()" :disabled="disabled">
                <i class="ri-folder-upload-line me-1" aria-hidden="true"></i>{{ t('upload_browse_folder') }}
            </button>
        </div>
    </div>
    `,
    data: () => ({ dragOver: false }),
    methods: {
        t: (key) => i18n.t(key),
        async handleDrop(event) {
            this.dragOver = false;
            if (!this.disabled) this.$emit('add', await DroppedFiles.collect(event.dataTransfer));
        },
        handleFileSelect(event) {
            const files = Array.from(event.target.files, (file) => ({ file, relativePath: file.webkitRelativePath || '' }));
            event.target.value = '';
            this.$emit('add', { files, emptyFolders: [], unreadable: [] });
        },
        browseFromArea(event) {
            if (!this.disabled && !event.target.closest('button, input')) this.$refs.fileInput.click();
        }
    }
};
