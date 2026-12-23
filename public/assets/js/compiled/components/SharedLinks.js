const SharedLinksModal = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "sharedLinksModal",
  tabindex: "-1",
  "aria-labelledby": "sharedLinksModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "sharedLinksModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = { class: "modal-body" }
const _hoisted_8 = { class: "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3" }
const _hoisted_9 = { class: "small text-muted mb-0" }
const _hoisted_10 = ["onClick", "disabled"]
const _hoisted_11 = {
  key: 0,
  class: "alert alert-danger small",
  role: "alert"
}
const _hoisted_12 = {
  key: 1,
  class: "mb-4",
  "aria-labelledby": "sharedFoldersTitle",
  "data-testid": "shared-folders"
}
const _hoisted_13 = {
  class: "h6 mb-2",
  id: "sharedFoldersTitle"
}
const _hoisted_14 = { class: "fw-semibold text-break" }
const _hoisted_15 = { class: "small text-muted text-break" }
const _hoisted_16 = { class: "small mt-1 text-break" }
const _hoisted_17 = {
  key: 0,
  class: "small text-danger mt-2 mb-0"
}
const _hoisted_18 = { class: "d-flex flex-wrap gap-2 mt-3" }
const _hoisted_19 = ["aria-label", "onClick"]
const _hoisted_20 = ["aria-label", "onClick"]
const _hoisted_21 = {
  key: 2,
  class: "h6 mb-2"
}
const _hoisted_22 = {
  key: 3,
  class: "text-center py-5"
}
const _hoisted_23 = ["aria-label"]
const _hoisted_24 = {
  key: 4,
  class: "shared-links-empty text-center border rounded p-5 text-muted"
}
const _hoisted_25 = { class: "fw-semibold text-body mb-1" }
const _hoisted_26 = { class: "small mb-0" }
const _hoisted_27 = {
  key: 5,
  class: "shared-links-list"
}
const _hoisted_28 = ["onUpdate:modelValue", "placeholder", "aria-label"]
const _hoisted_29 = {
  key: 1,
  class: "text-center text-muted py-4 mb-0",
  role: "status"
}
const _hoisted_30 = {
  key: 0,
  class: "mt-3 mb-2"
}
const _hoisted_31 = { class: "h6 mb-1" }
const _hoisted_32 = { class: "small text-muted mb-0" }
const _hoisted_33 = ["aria-labelledby"]
const _hoisted_34 = { class: "d-flex flex-wrap justify-content-between align-items-start gap-2" }
const _hoisted_35 = { class: "min-w-0" }
const _hoisted_36 = ["id"]
const _hoisted_37 = {
  key: 0,
  class: "small text-muted"
}
const _hoisted_38 = {
  key: 1,
  class: "small text-muted text-break"
}
const _hoisted_39 = { class: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle" }
const _hoisted_40 = { class: "d-flex flex-wrap gap-3 mt-2 small text-muted" }
const _hoisted_41 = { key: 0 }
const _hoisted_42 = { key: 1 }
const _hoisted_43 = {
  key: 0,
  class: "small text-danger mt-2 mb-0"
}
const _hoisted_44 = {
  key: 1,
  class: "small text-danger mt-2 mb-0"
}
const _hoisted_45 = {
  key: 2,
  class: "small text-danger mt-2 mb-0"
}
const _hoisted_46 = { class: "d-flex flex-wrap gap-2 mt-3" }
const _hoisted_47 = ["aria-label", "onClick"]
const _hoisted_48 = ["aria-label", "onClick"]
const _hoisted_49 = ["aria-label", "onClick"]
const _hoisted_50 = ["aria-label", "onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, vModelText: _vModelText, withDirectives: _withDirectives } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", {
                class: "ri-links-line me-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createTextVNode(_toDisplayString(t('shared_links', 'Shared links')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close', 'Close')
            }, null, 8 /* PROPS */, _hoisted_6)
          ]),
          _createElementVNode("div", _hoisted_7, [
            _createElementVNode("div", _hoisted_8, [
              _createElementVNode("p", _hoisted_9, _toDisplayString(t('shared_links_desc', 'Manage every active link you created. Edit settings without changing the link.')), 1 /* TEXT */),
              _createElementVNode("button", {
                type: "button",
                class: "btn btn-outline-secondary btn-sm btn-icon-label",
                onClick: load,
                disabled: loading
              }, [
                _cache[1] || (_cache[1] = _createElementVNode("i", {
                  class: "ri-refresh-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", null, _toDisplayString(loading ? t('loading', 'Loading') : t('refresh', 'Refresh')), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_10)
            ]),
            error
              ? (_openBlock(), _createElementBlock("div", _hoisted_11, _toDisplayString(error), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            (folders.length)
              ? (_openBlock(), _createElementBlock("section", _hoisted_12, [
                  _createElementVNode("h3", _hoisted_13, _toDisplayString(t('folder_share_owned')), 1 /* TEXT */),
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folders, (folder) => {
                    return (_openBlock(), _createElementBlock("article", {
                      key: folder.id,
                      class: "border rounded p-3 mb-2"
                    }, [
                      _createElementVNode("div", _hoisted_14, _toDisplayString(shareName(folder)), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_15, _toDisplayString(displayPath(folder.path)), 1 /* TEXT */),
                      _createElementVNode("div", _hoisted_16, _toDisplayString(recipientList(folder)), 1 /* TEXT */),
                      (folder.missing)
                        ? (_openBlock(), _createElementBlock("p", _hoisted_17, _toDisplayString(t('folder_share_missing')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("div", _hoisted_18, [
                        (canShare && !folder.missing)
                          ? (_openBlock(), _createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "btn btn-outline-secondary btn-sm btn-icon-label",
                              "aria-label": t('edit') + ': ' + shareName(folder),
                              onClick: $event => (editShare({ path: folder.path, type: 'dir' }))
                            }, [
                              _cache[2] || (_cache[2] = _createElementVNode("i", {
                                class: "ri-edit-line",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createElementVNode("span", null, _toDisplayString(t('edit')), 1 /* TEXT */)
                            ], 8 /* PROPS */, _hoisted_19))
                          : _createCommentVNode("v-if", true),
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-outline-danger btn-sm btn-icon-label ms-sm-auto",
                          "aria-label": t('stop_sharing') + ': ' + shareName(folder),
                          onClick: $event => (endFolder(folder))
                        }, [
                          _cache[3] || (_cache[3] = _createElementVNode("i", {
                            class: "ri-link-unlink",
                            "aria-hidden": "true"
                          }, null, -1 /* CACHED */)),
                          _createElementVNode("span", null, _toDisplayString(t('stop_sharing')), 1 /* TEXT */)
                        ], 8 /* PROPS */, _hoisted_20)
                      ])
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]))
              : _createCommentVNode("v-if", true),
            (folders.length && shares.length)
              ? (_openBlock(), _createElementBlock("h3", _hoisted_21, _toDisplayString(t('folder_share_links')), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            (loading && shares.length === 0)
              ? (_openBlock(), _createElementBlock("div", _hoisted_22, [
                  _createElementVNode("div", {
                    class: "spinner-border text-primary",
                    role: "status",
                    "aria-label": t('loading', 'Loading')
                  }, null, 8 /* PROPS */, _hoisted_23)
                ]))
              : (!loading && shares.length === 0 && folders.length === 0)
                ? (_openBlock(), _createElementBlock("div", _hoisted_24, [
                    _cache[4] || (_cache[4] = _createElementVNode("i", {
                      class: "ri-links-line fs-1 d-block mb-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createElementVNode("p", _hoisted_25, _toDisplayString(t('shared_links_empty', 'No active share links')), 1 /* TEXT */),
                    _createElementVNode("p", _hoisted_26, _toDisplayString(t(canShare ? 'shared_links_empty_desc' : 'shared_links_no_permission')), 1 /* TEXT */)
                  ]))
                : (shares.length)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_27, [
                      (shares.length > 9)
                        ? _withDirectives((_openBlock(), _createElementBlock("input", {
                            key: 0,
                            type: "search",
                            class: "form-control form-control-sm mb-3",
                            "onUpdate:modelValue": $event => ((query) = $event),
                            placeholder: t('shared_links_search'),
                            "aria-label": t('shared_links_search'),
                            "data-testid": "shared-links-search"
                          }, null, 8 /* PROPS */, _hoisted_28)), [
                            [
                              _vModelText,
                              query,
                              void 0,
                              { trim: true }
                            ]
                          ])
                        : _createCommentVNode("v-if", true),
                      (orderedShares.length === 0)
                        ? (_openBlock(), _createElementBlock("p", _hoisted_29, _toDisplayString(t('shared_links_no_match')), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(orderedShares, (share, index) => {
                        return (_openBlock(), _createElementBlock(_Fragment, { key: share.hash }, [
                          (isExpired(share) && (index === 0 || !isExpired(orderedShares[index - 1])))
                            ? (_openBlock(), _createElementBlock("div", _hoisted_30, [
                                _createElementVNode("h3", _hoisted_31, _toDisplayString(t('shared_links_expired', 'Expired links')), 1 /* TEXT */),
                                _createElementVNode("p", _hoisted_32, _toDisplayString(t('shared_links_expired_desc', 'Nobody can open these links. Edit one to give it a new expiry date.')), 1 /* TEXT */)
                              ]))
                            : _createCommentVNode("v-if", true),
                          _createElementVNode("article", {
                            class: "shared-link-card border rounded p-3 mb-2",
                            "aria-labelledby": 'shared-link-' + share.hash
                          }, [
                            _createElementVNode("div", _hoisted_34, [
                              _createElementVNode("div", _hoisted_35, [
                                _createElementVNode("h3", {
                                  class: "fs-6 fw-semibold text-break mb-0",
                                  id: 'shared-link-' + share.hash
                                }, _toDisplayString(shareName(share)), 9 /* TEXT, PROPS */, _hoisted_36),
                                (share.is_transfer)
                                  ? (_openBlock(), _createElementBlock("div", _hoisted_37, _toDisplayString(t('shared_links_transfer', 'File transfer')) + " · " + _toDisplayString(share.file_count === 1 ? t('shared_links_transfer_file', '1 file') : t('shared_links_transfer_files', '{count} files', { count: share.file_count })), 1 /* TEXT */))
                                  : (_openBlock(), _createElementBlock("div", _hoisted_38, _toDisplayString(displayPath(share.path)), 1 /* TEXT */))
                              ]),
                              _createElementVNode("span", _hoisted_39, _toDisplayString(modeLabel(share.mode)), 1 /* TEXT */)
                            ]),
                            _createElementVNode("div", _hoisted_40, [
                              _createElementVNode("span", null, [
                                _cache[5] || (_cache[5] = _createElementVNode("i", {
                                  class: "ri-calendar-line me-1",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(expiryLabel(share)), 1 /* TEXT */)
                              ]),
                              _createElementVNode("span", null, [
                                _cache[6] || (_cache[6] = _createElementVNode("i", {
                                  class: "ri-lock-line me-1",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createTextVNode(_toDisplayString(share.password_protected ? t('password_protected', 'Password protected') : t('share_no_password', 'No password')), 1 /* TEXT */)
                              ]),
                              (share.mode === 'upload')
                                ? (_openBlock(), _createElementBlock("span", _hoisted_41, [
                                    _cache[7] || (_cache[7] = _createElementVNode("i", {
                                      class: "ri-upload-2-line me-1",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('share_uploads')) + ": " + _toDisplayString(share.uploads || 0), 1 /* TEXT */)
                                  ]))
                                : (_openBlock(), _createElementBlock("span", _hoisted_42, [
                                    _cache[8] || (_cache[8] = _createElementVNode("i", {
                                      class: "ri-download-line me-1",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createTextVNode(_toDisplayString(t('downloads', 'Downloads')) + ": " + _toDisplayString(share.max_downloads ? t('share_downloads_of', '', { count: share.downloads || 0, max: share.max_downloads }) : share.downloads || 0), 1 /* TEXT */)
                                  ]))
                            ]),
                            (usedUp(share))
                              ? (_openBlock(), _createElementBlock("p", _hoisted_43, _toDisplayString(t('share_used_up')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (share.missing)
                              ? (_openBlock(), _createElementBlock("p", _hoisted_44, _toDisplayString(t('shared_links_missing', 'Nobody can open this link because the file or folder no longer exists here.')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            (share.mode === 'upload' && !acceptsUploads)
                              ? (_openBlock(), _createElementBlock("p", _hoisted_45, _toDisplayString(t('shared_links_uploads_off', 'Uploads through links are turned off on this server. This link does not accept files.')), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            _createElementVNode("div", _hoisted_46, [
                              (!isExpired(share) && !share.missing)
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "btn btn-outline-primary btn-sm btn-icon-label",
                                    "aria-label": t('copy', 'Copy') + ': ' + shareName(share),
                                    onClick: $event => (copyLink(share))
                                  }, [
                                    _cache[9] || (_cache[9] = _createElementVNode("i", {
                                      class: "ri-file-copy-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createElementVNode("span", null, _toDisplayString(t('copy', 'Copy')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_47))
                                : _createCommentVNode("v-if", true),
                              (!isExpired(share) && !share.missing)
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    "aria-label": t('share_open_link', 'Open link') + ': ' + shareName(share),
                                    onClick: $event => (openLink(share))
                                  }, [
                                    _cache[10] || (_cache[10] = _createElementVNode("i", {
                                      class: "ri-external-link-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createElementVNode("span", null, _toDisplayString(t('share_open_link', 'Open link')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_48))
                                : _createCommentVNode("v-if", true),
                              (canShare && !share.is_transfer && !share.missing)
                                ? (_openBlock(), _createElementBlock("button", {
                                    key: 2,
                                    type: "button",
                                    class: "btn btn-outline-secondary btn-sm btn-icon-label",
                                    "aria-label": t('edit', 'Edit') + ': ' + shareName(share),
                                    onClick: $event => (editShare(share))
                                  }, [
                                    _cache[11] || (_cache[11] = _createElementVNode("i", {
                                      class: "ri-edit-line",
                                      "aria-hidden": "true"
                                    }, null, -1 /* CACHED */)),
                                    _createElementVNode("span", null, _toDisplayString(t('edit', 'Edit')), 1 /* TEXT */)
                                  ], 8 /* PROPS */, _hoisted_49))
                                : _createCommentVNode("v-if", true),
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-outline-danger btn-sm btn-icon-label ms-sm-auto",
                                "aria-label": t('stop_sharing', 'Stop Sharing') + ': ' + shareName(share),
                                onClick: $event => (stopShare(share))
                              }, [
                                _cache[12] || (_cache[12] = _createElementVNode("i", {
                                  class: "ri-link-unlink",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createElementVNode("span", null, _toDisplayString(t('stop_sharing', 'Stop Sharing')), 1 /* TEXT */)
                              ], 8 /* PROPS */, _hoisted_50)
                            ])
                          ], 8 /* PROPS */, _hoisted_33)
                        ], 64 /* STABLE_FRAGMENT */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]))
                  : _createCommentVNode("v-if", true)
          ])
        ])
      ])
    ]))
  }
}
})(Vue),
    setup(props, context) {
        const { ref, computed, onMounted } = Vue;
        const t = (key, fallback = '', params = {}) => {
            const value = i18n.t(key, params);
            if (value === key) return fallback || key;
            return value;
        };
        const shares = ref([]);
        /** Own folders that accounts and groups may use */
        const folders = ref([]);
        const canShare = hasPermission('share');
        const loading = ref(false);
        const acceptsUploads = ref(true);
        const isExpired = (share) => Boolean(share.expires_at) && Number(share.expires_at) * 1000 <= Date.now();
        const usedUp = (share) => Number(share.max_downloads) > 0 && share.downloads >= share.max_downloads;
        const query = ref('');
        const orderedShares = computed(() => {
            const text = query.value.toLowerCase();
            const found = shares.value
                .filter((share) => !text || (shareName(share) + ' ' + (share.is_transfer ? '' : displayPath(share.path))).toLowerCase().includes(text))
                .sort((a, b) => b.created_at - a.created_at);
            return [...found.filter((share) => !isExpired(share)), ...found.filter(isExpired)];
        });
        const error = ref('');
        let modalInstance = null;
        let modalEl = null;
        let lastActiveElement = null;

        const load = async () => {
            loading.value = true;
            error.value = '';
            try {
                const [res, { owned }] = await Promise.all([Api.get('share/list'), Api.get('folder-shares')]);
                folders.value = [...owned].sort((a, b) => shareName(a).localeCompare(shareName(b)));
                shares.value = Array.isArray(res.items) ? res.items : [];
                acceptsUploads.value = res.accepts_uploads !== false;
            } catch (e) {
                error.value = e.message || t('error', 'Error');
            } finally {
                loading.value = false;
            }
        };

        const open = async () => {
            lastActiveElement = document.activeElement;
            if (!modalEl) modalEl = document.getElementById('sharedLinksModal');
            if (!modalInstance && modalEl) {
                modalInstance = new bootstrap.Modal(modalEl);
            }
            query.value = '';
            if (modalInstance) modalInstance.show();
            await load();
        };

        const close = () => {
            if (modalInstance) modalInstance.hide();
        };

        const displayPath = (path) => StorageNames.path(path);
        const shareName = (share) => {
            if (share.is_transfer) return share.subject || t('shared_links_transfer', 'File transfer');
            return displayPath(share.path).split('/').filter(Boolean).pop() || t('shared_item', 'Shared Item');
        };

        const recipientList = (folder) => folder.recipients.map(({ name, level }) => name + ' (' + t(level === 'write' ? 'folder_share_write' : 'folder_share_read') + ')').join(', ');
        const endFolder = async (folder) => {
            const { isConfirmed } = await Swal.fire({
                icon: 'warning',
                title: t('share_stop_confirm_title'),
                text: t('folder_share_end_text', '', { target: displayPath(folder.path) }),
                showCancelButton: true,
                showCloseButton: true,
                focusCancel: true,
                confirmButtonText: t('stop_sharing'),
                cancelButtonText: t('cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!isConfirmed) return;
            try {
                await Api.post('folder-shares/end', { id: folder.id });
                folders.value = folders.value.filter((other) => other !== folder);
                context.emit('change', { path: folder.path, shared: shares.value.some((share) => share.path === folder.path) });
                AppDialogs.showToast(t('share_stopped'));
            } catch (e) { Swal.fire(t('error'), e.message, 'error'); }
        };

        const shareUrl = (share) => Api.route('s/' + share.hash);

        const modeLabel = (mode) => {
            if (mode === 'upload') return t('share_mode_upload_short', 'Upload-only');
            if (mode === 'write') return t('share_mode_write', 'Write');
            return t('share_mode_read_short', 'Read-only');
        };

        const formatDate = (ts) => i18n.formatDate(ts);

        const expiryLabel = (share) => {
            if (!share.expires_at) return t('share_no_expiry', 'No expiry');
            const remaining = Math.ceil((Number(share.expires_at) - Math.floor(Date.now() / 1000)) / 86400);
            const date = formatDate(share.expires_at);
            if (isExpired(share)) return t('expired', 'Expired');
            if (remaining === 1) return t('share_expiry_in_day', 'in 1 day') + ' · ' + date;
            return t('share_expiry_in_days', 'in {days} days', { days: remaining }) + ' · ' + date;
        };

        const copyLink = (share) => AppDialogs.copyText(shareUrl(share));

        const openLink = (share) => {
            window.open(shareUrl(share), '_blank', 'noopener');
        };

        const editShare = (share) => {
            close();
            context.emit('edit-share', { ...share });
        };

        const stopShare = async (share) => {
            const target = share.is_transfer ? shareName(share) : displayPath(share.path);
            const confirmed = await Swal.fire({
                icon: 'warning',
                title: t('share_stop_confirm_title', 'Stop sharing this link?'),
                text: t('share_stop_confirm_text', 'Everyone with the link to {target} will lose access immediately.', { target }),
                showCancelButton: true,
                showCloseButton: true,
                focusCancel: true,
                confirmButtonText: t('stop_sharing', 'Stop Sharing'),
                cancelButtonText: t('cancel', 'Cancel'),
                confirmButtonColor: '#b02a37'
            });
            if (!confirmed.isConfirmed) return;
            try {
                await Api.post('share/delete', { hash: share.hash });
                context.emit('change', { path: share.path, shared: folders.value.some((folder) => folder.path === share.path) });
                shares.value = shares.value.filter((item) => item.hash !== share.hash);
            } catch (e) {
                Swal.fire(t('error', 'Error'), e.message, 'error');
                return;
            }
            if (!canShare || isExpired(share) || share.missing || share.is_transfer) {
                AppDialogs.showToast(t('share_stopped', 'Sharing stopped.'));
                return;
            }
            const result = await Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: t('share_stopped', 'Sharing stopped.'),
                showConfirmButton: true,
                confirmButtonText: t('undo', 'Undo'),
                timer: 10000,
                timerProgressBar: true
            });
            if (!result.isConfirmed) return;
            try {
                await Api.post('share/restore', { hash: share.hash });
                context.emit('change', { path: share.path, shared: true });
                await load();
            } catch (e) {
                Swal.fire(t('error', 'Error'), e.message, 'error');
            }
        };

        onMounted(() => {
            modalEl = document.getElementById('sharedLinksModal');
            if (!modalEl) return;
            modalEl.addEventListener('hidden.bs.modal', () => {
                const target = lastActiveElement;
                const fallback = document.querySelector('[data-testid="shared-links-toggle"], [data-testid="open-shared-links"], [data-testid="toolbar-more-actions"]');
                if (target && document.contains(target) && target.getClientRects().length > 0) {
                    target.focus();
                } else if (fallback && typeof fallback.focus === 'function') {
                    fallback.focus();
                }
            });
        });

        return {
            canShare, usedUp, folders, recipientList, endFolder, shares, query, orderedShares, isExpired, acceptsUploads, loading, error, open, close, load, displayPath, shareName, shareUrl, modeLabel, expiryLabel,
            copyLink, openLink, editShare, stopShare, t
        };
    }
};
