const UploadModal = {
    components: { UploadDropzone, UploadFileList },
    render: ((Vue) => {
const _Vue = Vue
const { createVNode: _createVNode, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "uploadModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "uploadModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "uploadModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = {
  class: "modal-body",
  ref: "body"
}
const _hoisted_8 = {
  key: 1,
  class: "alert alert-info small d-flex align-items-center"
}
const _hoisted_9 = { class: "d-flex flex-wrap gap-2 small text-muted mb-3" }
const _hoisted_10 = { class: "ms-md-auto" }
const _hoisted_11 = {
  key: 2,
  class: "row g-3 mb-3"
}
const _hoisted_12 = { class: "col-md-7" }
const _hoisted_13 = {
  class: "form-label small fw-bold",
  for: "uploadConflictSelect"
}
const _hoisted_14 = ["onUpdate:modelValue", "disabled"]
const _hoisted_15 = { value: "ask" }
const _hoisted_16 = { value: "replace" }
const _hoisted_17 = { value: "skip" }
const _hoisted_18 = { value: "keep_both" }
const _hoisted_19 = {
  key: 0,
  class: "col-md-5"
}
const _hoisted_20 = { class: "small fw-bold mb-2" }
const _hoisted_21 = ["aria-valuenow", "aria-label"]
const _hoisted_22 = { class: "small text-muted mt-1" }
const _hoisted_23 = {
  key: 3,
  class: "text-center small text-muted my-2"
}
const _hoisted_24 = {
  key: 4,
  class: "alert alert-warning small d-flex align-items-center"
}
const _hoisted_25 = {
  key: 5,
  class: "text-center text-muted py-4 border rounded bg-light-subtle"
}
const _hoisted_26 = { class: "modal-footer" }
const _hoisted_27 = ["onClick", "disabled"]
const _hoisted_28 = {
  type: "button",
  class: "btn btn-secondary",
  "data-bs-dismiss": "modal",
  "data-testid": "upload-close"
}
const _hoisted_29 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, normalizeClass: _normalizeClass, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, vModelSelect: _vModelSelect, withDirectives: _withDirectives, createBlock: _createBlock } = _Vue

    const _component_upload_dropzone = _resolveComponent("upload-dropzone")
    const _component_upload_file_list = _resolveComponent("upload-file-list")

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", { class: "ri-upload-cloud-2-line me-2" }, null, -1 /* CACHED */)),
              _createTextVNode(" " + _toDisplayString(t('upload_files', 'Upload Files')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close', 'Close')
            }, null, 8 /* PROPS */, _hoisted_6)
          ]),
          _createElementVNode("div", _hoisted_7, [
            (hasRun && !uploading && failedCount > 0)
              ? (_openBlock(), _createElementBlock("div", {
                  key: 0,
                  class: _normalizeClass(["alert small", failedCount > canceledCount ? 'alert-danger' : 'alert-info']),
                  role: "alert",
                  "data-testid": "upload-summary"
                }, _toDisplayString(summary), 3 /* TEXT, CLASS */))
              : _createCommentVNode("v-if", true),
            _createVNode(_component_upload_dropzone, {
              "input-id": "upload",
              disabled: !canUploadHere,
              onAdd: addAndStart
            }, null, 8 /* PROPS */, ["disabled", "onAdd"]),
            (!canUploadHere)
              ? (_openBlock(), _createElementBlock("div", _hoisted_8, [
                  _cache[1] || (_cache[1] = _createElementVNode("i", {
                    class: "ri-folder-open-line fs-5 me-2",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("div", null, _toDisplayString(t('upload_select_target_folder', 'Open a writable folder before uploading files.')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_9, [
              _createElementVNode("span", null, [
                _cache[2] || (_cache[2] = _createElementVNode("i", {
                  class: "ri-folder-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(t('upload_target_folder', 'Uploading to: {path}', { path: displayPath(store.cwd) })), 1 /* TEXT */)
              ]),
              _createElementVNode("span", _hoisted_10, [
                _cache[3] || (_cache[3] = _createElementVNode("i", {
                  class: "ri-database-2-line me-1",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createTextVNode(_toDisplayString(maxSizeLabel), 1 /* TEXT */)
              ])
            ]),
            canUploadHere
              ? (_openBlock(), _createElementBlock("div", _hoisted_11, [
                  _createElementVNode("div", _hoisted_12, [
                    _createElementVNode("label", _hoisted_13, _toDisplayString(t('upload_conflict_label', 'If a file already exists')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("select", {
                      id: "uploadConflictSelect",
                      class: "form-select form-select-sm",
                      "onUpdate:modelValue": $event => ((conflictMode) = $event),
                      disabled: uploading
                    }, [
                      _createElementVNode("option", _hoisted_15, _toDisplayString(t('upload_conflict_ask', 'Ask each time')), 1 /* TEXT */),
                      _createElementVNode("option", _hoisted_16, _toDisplayString(t('upload_conflict_replace', 'Replace existing file')), 1 /* TEXT */),
                      _createElementVNode("option", _hoisted_17, _toDisplayString(t('upload_conflict_skip', 'Skip the new file')), 1 /* TEXT */),
                      _createElementVNode("option", _hoisted_18, _toDisplayString(t('upload_conflict_keep_both', 'Keep both files')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_14), [
                      [_vModelSelect, conflictMode]
                    ])
                  ]),
                  (files.length)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_19, [
                        _createElementVNode("div", _hoisted_20, _toDisplayString(t('upload_total_progress', 'Total progress')), 1 /* TEXT */),
                        _createElementVNode("div", {
                          class: "progress progress-compact",
                          role: "progressbar",
                          "aria-valuemin": "0",
                          "aria-valuemax": "100",
                          "aria-valuenow": totalProgress,
                          "aria-label": t('upload_total_progress', 'Total progress')
                        }, [
                          _createElementVNode("div", {
                            class: _normalizeClass(["progress-bar", progressClass(totalProgress)])
                          }, null, 2 /* CLASS */)
                        ], 8 /* PROPS */, _hoisted_21),
                        _createElementVNode("div", _hoisted_22, _toDisplayString(completedCount) + " / " + _toDisplayString(files.length - failedCount) + " " + _toDisplayString(t('upload_files_queued', 'files')) + " · " + _toDisplayString(totalProgress) + "%", 1 /* TEXT */)
                      ]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true),
            configLoading
              ? (_openBlock(), _createElementBlock("div", _hoisted_23, [
                  _cache[4] || (_cache[4] = _createElementVNode("div", { class: "spinner-border spinner-border-sm me-1" }, null, -1 /* CACHED */)),
                  _createTextVNode(" " + _toDisplayString(t('upload_checking_permissions', 'Checking permissions...')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            (canUploadHere && hasBlockedFiles && !hasRun)
              ? (_openBlock(), _createElementBlock("div", _hoisted_24, [
                  _cache[5] || (_cache[5] = _createElementVNode("i", {
                    class: "ri-alert-line fs-5 me-2",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createElementVNode("div", null, _toDisplayString(t('upload_blocked_notice', 'Files marked as blocked are not uploaded.')), 1 /* TEXT */)
                ]))
              : _createCommentVNode("v-if", true),
            (files.length === 0 && canUploadHere)
              ? (_openBlock(), _createElementBlock("div", _hoisted_25, [
                  _cache[6] || (_cache[6] = _createElementVNode("i", {
                    class: "ri-inbox-line fs-2 d-block mb-2",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(" " + _toDisplayString(t('upload_empty_queue', 'No files queued yet.')), 1 /* TEXT */)
                ]))
              : (files.length)
                ? (_openBlock(), _createBlock(_component_upload_file_list, {
                    key: 6,
                    files: files,
                    uploading: uploading,
                    detail: targetLabel,
                    onCancel: cancelFile,
                    onRetry: retryFile,
                    onRemove: removeFile
                  }, null, 8 /* PROPS */, ["files", "uploading", "detail", "onCancel", "onRetry", "onRemove"]))
                : _createCommentVNode("v-if", true)
          ], 512 /* NEED_PATCH */),
          _createElementVNode("div", _hoisted_26, [
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-outline-secondary",
              onClick: clearFinished,
              disabled: uploading || completedCount === 0
            }, _toDisplayString(t('upload_clear_finished', 'Clear finished')), 9 /* TEXT, PROPS */, _hoisted_27),
            _createElementVNode("button", _hoisted_28, _toDisplayString(t('close', 'Close')), 1 /* TEXT */),
            (uploadableCount > 0 && !uploading)
              ? (_openBlock(), _createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "btn btn-primary",
                  onClick: startUpload,
                  "data-testid": "upload-submit"
                }, [
                  _cache[7] || (_cache[7] = _createElementVNode("i", {
                    class: "ri-restart-line me-1",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)),
                  _createTextVNode(_toDisplayString(t('upload_retry', 'Retry')) + " (" + _toDisplayString(uploadableCount) + ")", 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_29))
              : _createCommentVNode("v-if", true)
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    setup() {
        const { ref, reactive, computed, onMounted, watchEffect } = Vue;
        const displayPath = (path) => StorageNames.path(path);
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            return value === key ? (fallback || key) : value;
        };
        const { files, uploading, isFinished, isFailed, totalProgress, completedCount, failedCount, canceledCount, summary, run, add, remove: removeFile, cancel: cancelFile, retry: retryFile } = useUploadQueue();
        const hasRun = ref(false);
        const body = ref(null);
        const configLoading = ref(false);
        const conflictMode = ref('ask');
        const config = reactive({ allowed: [], blocked: [], system: [], uploadMaxFileMb: 0 });
        let modalInstance = null;
        let modalEl = null;
        let lastFocus = null;
        let canceledAll = false;

        let configReady = Promise.resolve();
        const loadConfig = () => (configReady = readConfig());
        const readConfig = async () => {
            configLoading.value = true;
            try {
                const res = await Api.get('profile/details');
                config.allowed = res.allowed_extensions ? res.allowed_extensions.split(',').map(s => s.trim().toLowerCase()) : [];
                config.blocked = res.blocked_extensions ? res.blocked_extensions.split(',').map(s => s.trim().toLowerCase()) : [];
                config.system = res.system_blocklist || [];
                config.uploadMaxFileMb = Number(res.upload_max_file_mb) || 0;
            } catch(e) { console.error(e); }
            finally { configLoading.value = false; }
        };

        const isAllowed = (name) => {
            const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : '';
            if (config.allowed.length > 0) {
                return config.allowed.includes(ext) ? true : t('upload_not_allowed', 'Not in allowed list');
            }
            if (config.blocked.includes(ext)) return t('upload_blocked_user', 'In blocked list');
            if (config.system.includes(ext)) return t('upload_blocked_system', 'System blocked extension');
            return true;
        };

        const tooLarge = (file) => effectiveMaxBytes.value > 0 && file.size > effectiveMaxBytes.value
            && t('upload_exceeds_limit', 'File exceeds the maximum upload size of {size}.', { size: formatSize(effectiveMaxBytes.value) });

        const addFiles = (entries, target = store.cwd) => {
            hasRun.value = false;
            for (const { file, relativePath, unreadable } of entries) {
                const check = unreadable ? t('upload_unreadable', 'This file could not be read.') : tooLarge(file) || isAllowed(file.name);
                add({ file, relativePath, target }, check === true ? '' : check);
            }
        };

        const addDropped = async ({ files: found, emptyFolders, unreadable }, target) => {
            addFiles(found, target);
            addFiles(unreadable.map((path) => ({ file: { name: path.split('/').pop(), size: 0 }, relativePath: path, unreadable: true })), target);
            // Uploads create the folders of their files; only folders without files need a request.
            for (const folder of emptyFolders) {
                let path = target;
                for (const name of folder.split('/')) {
                    path += '/' + name;
                    try { await Api.post('mkdir', { path }); }
                    catch (error) { if (error.code !== 'target_exists') { AppDialogs.showError(error); return; } }
                }
            }
        };

        /** Upload files that were dropped on the file list, without opening the dialog. */
        const enqueue = async (dropped, target) => {
            if (!uploading.value) files.value = files.value.filter(isFailed);
            await loadConfig();
            await addDropped(dropped, target);
            await runQueue();
            if (dropped.emptyFolders.length && !dropped.files.length) await store.reload();
        };

        /** Files chosen in the dialog start at once, like files dropped on the list. */
        const addAndStart = async (dropped) => {
            const target = store.cwd;
            await configReady;
            await addDropped(dropped, target);
            await runQueue();
            if (dropped.emptyFolders.length && !dropped.files.length) await store.reload();
        };

        /** Stop everything that is not finished, or put away the result of the last run. */
        const cancelAll = () => {
            if (!uploading.value) { files.value = []; return; }
            files.value = files.value.filter((item) => item.status !== 'pending');
            files.value.filter((item) => item.status === 'uploading').forEach(cancelFile);
            AppDialogs.showToast(t('upload_canceled', 'Canceled'), 'info');
            canceledAll = true;
        };
        const clearFinished = () => {
            files.value = files.value.filter((item) => !isFinished(item));
        };

        const progressClass = (value) => {
            const clamped = Math.max(0, Math.min(100, Math.round(value / 5) * 5));
            return `progress-w-${clamped}`;
        };

        const uploadableCount = computed(() => files.value.filter(f => f.valid && ['pending', 'error', 'canceled'].includes(f.status)).length);
        const hasBlockedFiles = computed(() => files.value.some(f => f.status === 'blocked'));
        const canUploadHere = computed(() => Boolean(store.cwd && store.cwd !== '/' && store.capabilities?.upload !== false));
        // Larger files are sent in parts, so the limits of PHP for one request do not apply.
        const effectiveMaxBytes = computed(() => config.uploadMaxFileMb * 1024 * 1024);
        const maxSizeLabel = computed(() => {
            if (!effectiveMaxBytes.value) return t('upload_max_size_unlimited', 'No size limit configured');
            return t('upload_max_size', 'Max file size: {size}', { size: formatSize(effectiveMaxBytes.value) });
        });
        const startUpload = () => {
            files.value.filter((f) => f.valid && ['error', 'canceled'].includes(f.status)).forEach(retryFile);
            // The button is disabled during the run. Without focus in the dialog, Escape would not close it.
            modalEl?.querySelector('[data-testid="upload-close"]')?.focus();
            return runQueue();
        };

        const runQueue = async () => {
            if (uploading.value) return;
            canceledAll = false;
            const resolveConflict = AppDialogs.conflictHandler();
            const ran = await run(async (item, options) => {
                const path = item.target;
                if (tooLarge(item.file)) throw new Error(tooLarge(item.file));
                const send = (conflict) => FileUploadClient.upload(item.file, { path, relativePath: item.relativePath, conflict, ...options });
                const payload = conflictMode.value === 'ask'
                    ? await resolveConflict({ name: item.relativePath || item.file.name, path, permanent: store.capabilities?.trash === false,
                        // Nothing is left that the answer could apply to.
                        single: !files.value.some((other) => other !== item && other.valid && other.status === 'pending'),
                        position: files.value.length > 1 ? t('progress_position', '', { index: files.value.indexOf(item) + 1, total: files.value.length }) : '',
                        incoming: { type: 'file', size: item.file.size, mtime: Math.floor(item.file.lastModified / 1000) } }, send)
                    : await send(conflictMode.value);
                item.replacedId = payload.replaced_trash_id || null;
                return { status: payload.status, path: payload.path || item.relativePath || item.file.name };
            });
            if (!ran) return;
            hasRun.value = true;
            if (canceledAll) files.value = [];
            if (failedCount.value > 0) {
                files.value = [...files.value.filter(isFailed), ...files.value.filter((item) => !isFailed(item))];
                body.value?.scrollTo({ top: 0 });
            }
            await store.reload();
            store.refreshTree();
            if (files.value.length > 0 && completedCount.value === files.value.length) {
                const renamed = files.value.filter((item) => item.status === 'done' && item.resultPath)
                    .map((item) => [item.resultPath.split('/').pop(), item.file.name]).filter(([name, original]) => name !== original).map(([name]) => name);
                reportUploaded(files.value.filter((item) => item.status === 'done'), renamed);
            }
        };

        /** Say how many files went where, and offer to take them back where that is possible. */
        const reportUploaded = (done, renamed) => {
            if (!done.length) return;
            const target = done[0].target;
            const sameTarget = done.every((item) => item.target === target);
            const message = AppDialogs.withNewNames(sameTarget
                ? t('uploaded_to', '', { count: done.length, folder: displayPath(target).split('/').pop() })
                : i18n.t('uploaded'), renamed);
            // Folders may have existed before, so only single files can be taken back safely.
            const reversible = hasPermission('delete') && store.capabilities?.trash !== false
                && done.every((item) => item.resultPath && !item.resultPath.includes('/'));
            if (!reversible) return AppDialogs.showToast(message, 'success', renamed.length ? 6000 : 4000);
            AppDialogs.showUndoToast(message, async () => {
                for (const item of [...done].reverse()) {
                    await Api.post('rm', { path: item.target + '/' + item.resultPath });
                    if (item.replacedId) await Api.post('trash/restore', { id: item.replacedId });
                }
                await store.reload();
                store.refreshTree();
            }, done.map((item) => item.replacedId));
        };

        const open = () => {
            if (!uploading.value && !failedCount.value) {
                files.value = [];
                hasRun.value = false;
                conflictMode.value = 'ask';
            }
            loadConfig();
            if (!modalEl) modalEl = document.getElementById('uploadModal');
            if (!modalInstance && modalEl) modalInstance = new bootstrap.Modal(modalEl);
            lastFocus = document.activeElement;
            if (modalInstance) modalInstance.show();
        };

        const formatSize = (bytes) => formatBytes(bytes || 0, i18n.locale);
        const targetLabel = (item) => item.target === store.cwd ? '' : t('upload_target_folder', 'Uploading to: {path}', { path: displayPath(item.target) });

        onMounted(() => {
            modalEl = document.getElementById('uploadModal');
            if (!modalEl) return;
            window.addEventListener('beforeunload', (event) => { if (uploading.value) event.preventDefault(); });
            watchEffect(() => Object.assign(store.uploadQueue, {
                active: uploading.value,
                name: files.value.find((item) => item.status === 'uploading')?.file.name || '',
                done: completedCount.value,
                failed: failedCount.value,
                summary: summary.value,
                total: files.value.length,
                progress: totalProgress.value
            }));
            modalEl.addEventListener('show.bs.modal', () => { store.uploadQueue.dialogOpen = true; });
            modalEl.addEventListener('hidden.bs.modal', () => {
                store.uploadQueue.dialogOpen = false;
                if (!uploading.value) files.value = [];
                const fallback = document.querySelector('[data-testid="upload"], [data-testid="toolbar-more-actions"], [data-testid="user-menu"]');
                if (lastFocus && document.contains(lastFocus) && lastFocus.getClientRects().length > 0) {
                    lastFocus.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            store,
            files, uploading, configLoading, hasBlockedFiles, canUploadHere, uploadableCount,
            completedCount, failedCount, canceledCount, summary, hasRun, body, totalProgress, conflictMode, addAndStart,
            displayPath, removeFile, cancelFile, retryFile, clearFinished, startUpload, open, enqueue, cancelAll,
            targetLabel, progressClass, t,
            maxSizeLabel
        };
    }
};
