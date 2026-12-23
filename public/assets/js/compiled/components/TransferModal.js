/** Finds email addresses in text as people type or paste it, such as "Erika Muster <erika@example.org>; max@example.org". */
const MailAddresses = {
    isValid: (text) => /^[^\s@<>()[\]",;:\\]+@[^\s@<>()[\]",;:\\.]+(?:\.[^\s@<>()[\]",;:\\.]+)+$/.test(text),
    /** @returns {{ valid: string[], invalid: string[] }} */
    parse(text) {
        const found = [];
        // Mail programs write the name before the address: "Muster, Erika" <erika@example.org>
        const rest = text.replace(/("[^"]*"|[^<>"])*<([^<>]*)>/g, (match, _, address) => {
            const before = match.slice(0, match.lastIndexOf('<')).replace(/"[^"]*"/g, ' ');
            found.push(...before.split(/[,;\s]+/).filter((part) => part.includes('@')), address.trim());
            return ' ';
        });
        found.push(...rest.split(/[,;\s]+/).filter(Boolean));
        const unique = [...new Set(found.map((address) => address.toLowerCase()))].filter(Boolean);
        return { valid: unique.filter(this.isValid), invalid: unique.filter((address) => !this.isValid(address)) };
    }
};

/** Brings the files of a transfer to the server. An interrupted file continues where it stopped. */
const TransferUploads = {
    chunkSize: 1024 * 1024,
    async status(sessionId, name) {
        return Api.get(`transfer/status?sessionId=${encodeURIComponent(sessionId)}&fileName=${encodeURIComponent(name)}`);
    },
    /** Position from which the file still has to be sent, or null if all of it has arrived */
    async position(sessionId, item) {
        const { status, uploaded } = await this.status(sessionId, item.name);
        if (status === 'complete') return uploaded === item.file.size ? null : 0;
        return status === 'partial' && uploaded < item.file.size ? uploaded : 0;
    },
    async upload(sessionId, item, { signal, onProgress }) {
        let offset = item.resume ? await this.position(sessionId, item) : 0;
        item.resume = true;
        if (offset === null) return { status: 'success' };
        if (item.source) {
            await Api.post('transfer/stage', { sessionId, files: [{ path: item.source, name: item.name }] }, { signal });
            return { status: 'success' };
        }
        const size = item.file.size;
        const totalChunks = Math.max(1, Math.ceil(size / this.chunkSize));
        // An empty file is sent as one empty part.
        for (let failures = 0, complete = false; !complete;) {
            const index = Math.floor(offset / this.chunkSize);
            const end = Math.min((index + 1) * this.chunkSize, size);
            const form = new FormData();
            form.append('file', item.file.slice(offset, end), 'part');
            for (const [key, value] of Object.entries({ sessionId, fileName: item.name, chunkIndex: index, totalChunks, fileOffset: offset, fileSize: size })) form.append(key, value);
            try {
                await Api.upload('api/transfer/upload', form, { signal });
                offset = end;
                failures = 0;
                complete = offset >= size;
            } catch (error) {
                if (['AbortError', 'SessionExpiredError'].includes(error.name) || ++failures === 3) throw error;
                await new Promise((resolve) => setTimeout(resolve, 1000));
                // The part may have arrived although the answer was lost.
                offset = await this.position(sessionId, item);
                complete = offset === null;
            }
            onProgress(complete || !size ? 1 : offset / size);
        }
        return { status: 'success' };
    }
};

const TransferModal = {
    components: { UploadDropzone, UploadFileList },
    render: ((Vue) => {
const _Vue = Vue
const { createVNode: _createVNode, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "modal fade",
  id: "transferModal",
  tabindex: "-1",
  "data-bs-backdrop": "static",
  "aria-labelledby": "transferModalTitle"
}
const _hoisted_2 = { class: "modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable" }
const _hoisted_3 = { class: "modal-content" }
const _hoisted_4 = { class: "modal-header" }
const _hoisted_5 = {
  class: "h5 modal-title",
  id: "transferModalTitle"
}
const _hoisted_6 = ["aria-label"]
const _hoisted_7 = {
  class: "modal-body",
  ref: "body"
}
const _hoisted_8 = { class: "nav nav-tabs mb-3" }
const _hoisted_9 = { class: "nav-item" }
const _hoisted_10 = ["aria-current", "onClick"]
const _hoisted_11 = { class: "nav-item" }
const _hoisted_12 = ["aria-current", "onClick"]
const _hoisted_13 = {
  key: 0,
  class: "text-center py-4",
  "data-testid": "transfer-result"
}
const _hoisted_14 = { class: "text-muted" }
const _hoisted_15 = {
  key: 0,
  class: "alert alert-warning text-start small",
  role: "alert"
}
const _hoisted_16 = { class: "transfer-summary border rounded p-3 mb-3 small text-start" }
const _hoisted_17 = { class: "text-break" }
const _hoisted_18 = ["value", "aria-label", "onFocus"]
const _hoisted_19 = { class: "d-flex flex-wrap justify-content-center gap-2" }
const _hoisted_20 = ["onClick"]
const _hoisted_21 = ["href"]
const _hoisted_22 = ["onClick"]
const _hoisted_23 = {
  key: 1,
  class: "alert alert-info mb-0",
  "data-testid": "transfer-off"
}
const _hoisted_24 = { class: "mb-0" }
const _hoisted_25 = ["href"]
const _hoisted_26 = { key: 2 }
const _hoisted_27 = {
  key: 0,
  class: "alert alert-info d-flex flex-wrap align-items-center justify-content-between gap-2"
}
const _hoisted_28 = { class: "d-flex gap-2" }
const _hoisted_29 = ["onClick"]
const _hoisted_30 = ["onClick"]
const _hoisted_31 = {
  key: 1,
  class: "alert alert-danger small",
  role: "alert",
  "data-testid": "transfer-problem"
}
const _hoisted_32 = {
  key: 2,
  class: "alert alert-info small"
}
const _hoisted_33 = {
  key: 3,
  class: "alert alert-warning small"
}
const _hoisted_34 = { class: "row g-4" }
const _hoisted_35 = { class: "col-md-6" }
const _hoisted_36 = { class: "d-flex justify-content-between align-items-center" }
const _hoisted_37 = { class: "small" }
const _hoisted_38 = ["onClick"]
const _hoisted_39 = {
  key: 1,
  class: "small text-muted mb-0"
}
const _hoisted_40 = ["onSubmit"]
const _hoisted_41 = ["disabled"]
const _hoisted_42 = { class: "mb-3" }
const _hoisted_43 = {
  class: "form-label small fw-bold",
  for: "transferRecipientInput"
}
const _hoisted_44 = {
  key: 0,
  class: "list-unstyled d-flex flex-wrap gap-1 mb-2"
}
const _hoisted_45 = ["title"]
const _hoisted_46 = ["onClick", "aria-label"]
const _hoisted_47 = { class: "input-group input-group-sm" }
const _hoisted_48 = ["onUpdate:modelValue", "placeholder", "aria-invalid", "onKeydown", "onBlur"]
const _hoisted_49 = ["onClick"]
const _hoisted_50 = ["role"]
const _hoisted_51 = { class: "mb-3" }
const _hoisted_52 = {
  class: "form-label small fw-bold",
  for: "transferSenderInput"
}
const _hoisted_53 = ["onUpdate:modelValue"]
const _hoisted_54 = {
  class: "form-text",
  id: "transferSenderHint"
}
const _hoisted_55 = { class: "mb-3" }
const _hoisted_56 = {
  class: "form-label small fw-bold",
  for: "transferSubjectInput"
}
const _hoisted_57 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_58 = { class: "mb-3" }
const _hoisted_59 = {
  class: "form-label small fw-bold",
  for: "transferMessageInput"
}
const _hoisted_60 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_61 = { class: "mb-3" }
const _hoisted_62 = {
  class: "form-label small fw-bold",
  for: "transferExpiresSelect"
}
const _hoisted_63 = ["onUpdate:modelValue"]
const _hoisted_64 = ["value"]
const _hoisted_65 = {
  key: 0,
  class: "form-check mb-3"
}
const _hoisted_66 = ["onUpdate:modelValue"]
const _hoisted_67 = {
  class: "form-check-label small",
  for: "transferNotifyDownload"
}
const _hoisted_68 = {
  class: "form-text",
  id: "transferNotifyDownloadHint"
}
const _hoisted_69 = {
  key: 1,
  class: "small text-muted mb-0"
}
const _hoisted_70 = { key: 3 }
const _hoisted_71 = ["aria-label"]
const _hoisted_72 = ["aria-pressed", "onClick"]
const _hoisted_73 = {
  key: 0,
  class: "text-center p-3"
}
const _hoisted_74 = ["aria-label"]
const _hoisted_75 = {
  key: 1,
  class: "alert alert-danger",
  role: "alert"
}
const _hoisted_76 = { class: "mb-2" }
const _hoisted_77 = ["onClick"]
const _hoisted_78 = {
  key: 2,
  class: "text-center text-muted p-5"
}
const _hoisted_79 = { class: "mt-2 mb-0" }
const _hoisted_80 = {
  key: 3,
  class: "list-group list-group-flush"
}
const _hoisted_81 = { class: "transfer-entry-text small" }
const _hoisted_82 = { class: "d-flex flex-wrap align-items-center gap-2 fs-6" }
const _hoisted_83 = { class: "text-break" }
const _hoisted_84 = { class: "text-break" }
const _hoisted_85 = { class: "text-muted" }
const _hoisted_86 = { class: "d-flex flex-wrap gap-2" }
const _hoisted_87 = ["onClick"]
const _hoisted_88 = ["aria-label", "onClick"]
const _hoisted_89 = ["onClick"]
const _hoisted_90 = {
  key: 0,
  class: "modal-footer"
}
const _hoisted_91 = {
  class: "small text-muted me-auto",
  role: "status"
}
const _hoisted_92 = ["onClick"]
const _hoisted_93 = ["disabled"]
const _hoisted_94 = {
  key: 0,
  class: "spinner-border spinner-border-sm me-1",
  "aria-hidden": "true"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, normalizeClass: _normalizeClass, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, Fragment: _Fragment, renderList: _renderList, vModelText: _vModelText, withModifiers: _withModifiers, withKeys: _withKeys, withDirectives: _withDirectives, vModelSelect: _vModelSelect, vModelCheckbox: _vModelCheckbox } = _Vue

    const _component_upload_dropzone = _resolveComponent("upload-dropzone")
    const _component_upload_file_list = _resolveComponent("upload-file-list")

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("div", _hoisted_2, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, [
            _createElementVNode("h2", _hoisted_5, [
              _cache[0] || (_cache[0] = _createElementVNode("i", {
                class: "ri-send-plane-fill me-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createTextVNode(_toDisplayString(t('transfer_title')), 1 /* TEXT */)
            ]),
            _createElementVNode("button", {
              type: "button",
              class: "btn-close",
              "data-bs-dismiss": "modal",
              "aria-label": t('close')
            }, null, 8 /* PROPS */, _hoisted_6)
          ]),
          _createElementVNode("div", _hoisted_7, [
            _createElementVNode("ul", _hoisted_8, [
              _createElementVNode("li", _hoisted_9, [
                _createElementVNode("button", {
                  type: "button",
                  class: _normalizeClass(["nav-link", {active: tab === 'new'}]),
                  "aria-current": tab === 'new',
                  onClick: $event => (tab = 'new')
                }, _toDisplayString(t('transfer_new')), 11 /* TEXT, CLASS, PROPS */, _hoisted_10)
              ]),
              _createElementVNode("li", _hoisted_11, [
                _createElementVNode("button", {
                  type: "button",
                  class: _normalizeClass(["nav-link", {active: tab === 'history'}]),
                  "aria-current": tab === 'history',
                  onClick: showHistory,
                  "data-testid": "transfer-history"
                }, _toDisplayString(t('transfer_history')), 11 /* TEXT, CLASS, PROPS */, _hoisted_12)
              ])
            ]),
            (tab === 'new' && result)
              ? (_openBlock(), _createElementBlock("div", _hoisted_13, [
                  _cache[3] || (_cache[3] = _createElementVNode("div", { class: "mb-3 text-success display-3" }, [
                    _createElementVNode("i", {
                      class: "ri-checkbox-circle-line",
                      "aria-hidden": "true"
                    })
                  ], -1 /* CACHED */)),
                  _createElementVNode("h3", {
                    class: "h4",
                    tabindex: "-1",
                    ref: "resultTitle"
                  }, _toDisplayString(t('transfer_sent')), 513 /* TEXT, NEED_PATCH */),
                  _createElementVNode("p", _hoisted_14, _toDisplayString(t('transfer_sent_desc')), 1 /* TEXT */),
                  (result.email_failures.length)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_15, _toDisplayString(t('transfer_email_failures', { addresses: result.email_failures.join(', ') })), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true),
                  _createElementVNode("dl", _hoisted_16, [
                    _createElementVNode("div", null, [
                      _createElementVNode("dt", null, _toDisplayString(t('transfer_files')), 1 /* TEXT */),
                      _createElementVNode("dd", null, _toDisplayString(t('shared_links_transfer_files', { count: result.file_count })) + ", " + _toDisplayString(formatSize(result.total_size)), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", null, [
                      _createElementVNode("dt", null, _toDisplayString(t('transfer_recipients')), 1 /* TEXT */),
                      _createElementVNode("dd", _hoisted_17, _toDisplayString(delivered.join(', ')), 1 /* TEXT */)
                    ]),
                    _createElementVNode("div", null, [
                      _createElementVNode("dt", null, _toDisplayString(t('transfer_expires')), 1 /* TEXT */),
                      _createElementVNode("dd", null, _toDisplayString(formatDate(result.expires_at)), 1 /* TEXT */)
                    ])
                  ]),
                  _createElementVNode("input", {
                    type: "text",
                    class: "form-control mb-3",
                    value: result.link,
                    readonly: "",
                    id: "transferLink",
                    "aria-label": t('transfer_link'),
                    onFocus: $event => ($event.target.select())
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_18),
                  _createElementVNode("div", _hoisted_19, [
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-primary",
                      onClick: $event => (copyLink(result.link))
                    }, [
                      _cache[1] || (_cache[1] = _createElementVNode("i", {
                        class: "ri-file-copy-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('transfer_copy_link')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_20),
                    _createElementVNode("a", {
                      class: "btn btn-outline-primary",
                      href: result.link,
                      target: "_blank",
                      rel: "noopener"
                    }, [
                      _cache[2] || (_cache[2] = _createElementVNode("i", {
                        class: "ri-external-link-line me-1",
                        "aria-hidden": "true"
                      }, null, -1 /* CACHED */)),
                      _createTextVNode(_toDisplayString(t('transfer_open_link')), 1 /* TEXT */)
                    ], 8 /* PROPS */, _hoisted_21),
                    _createElementVNode("button", {
                      type: "button",
                      class: "btn btn-outline-secondary",
                      onClick: reset
                    }, _toDisplayString(t('transfer_send_another')), 9 /* TEXT, PROPS */, _hoisted_22)
                  ])
                ]))
              : (tab === 'new' && capability.available === false)
                ? (_openBlock(), _createElementBlock("div", _hoisted_23, [
                    _createElementVNode("p", _hoisted_24, _toDisplayString(t(mayConfigure ? 'transfer_email_unavailable' : 'transfer_email_admin_required')), 1 /* TEXT */),
                    mayConfigure
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          class: "btn btn-primary btn-sm mt-2",
                          href: settingsUrl
                        }, _toDisplayString(t('transfer_open_settings')), 9 /* TEXT, PROPS */, _hoisted_25))
                      : _createCommentVNode("v-if", true)
                  ]))
                : (tab === 'new')
                  ? (_openBlock(), _createElementBlock("div", _hoisted_26, [
                      draft
                        ? (_openBlock(), _createElementBlock("div", _hoisted_27, [
                            _createElementVNode("div", null, [
                              _cache[4] || (_cache[4] = _createElementVNode("i", {
                                class: "ri-history-line me-2",
                                "aria-hidden": "true"
                              }, null, -1 /* CACHED */)),
                              _createTextVNode(_toDisplayString(t('transfer_draft_found', { count: draft.items.length })), 1 /* TEXT */)
                            ]),
                            _createElementVNode("div", _hoisted_28, [
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-sm btn-outline-secondary",
                                onClick: reset
                              }, _toDisplayString(t('transfer_discard')), 9 /* TEXT, PROPS */, _hoisted_29),
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-sm btn-primary",
                                onClick: resumeDraft
                              }, _toDisplayString(t('transfer_resume')), 9 /* TEXT, PROPS */, _hoisted_30)
                            ])
                          ]))
                        : _createCommentVNode("v-if", true),
                      problem
                        ? (_openBlock(), _createElementBlock("div", _hoisted_31, _toDisplayString(problem), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (expected.length)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_32, _toDisplayString(t('transfer_choose_again', { names: expected.map((item) => item.name).join(', ') })), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      (skippedFolders.length)
                        ? (_openBlock(), _createElementBlock("div", _hoisted_33, _toDisplayString(t('transfer_empty_folders', { names: skippedFolders.join(', ') })), 1 /* TEXT */))
                        : _createCommentVNode("v-if", true),
                      _createElementVNode("div", _hoisted_34, [
                        _createElementVNode("div", _hoisted_35, [
                          _createVNode(_component_upload_dropzone, {
                            "input-id": "transfer",
                            disabled: busy || capability.upload === false,
                            onAdd: addDropped
                          }, null, 8 /* PROPS */, ["disabled", "onAdd"]),
                          (files.length)
                            ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                _createElementVNode("div", _hoisted_36, [
                                  _createElementVNode("span", _hoisted_37, [
                                    _createElementVNode("strong", null, _toDisplayString(t('shared_links_transfer_files', { count: files.length })), 1 /* TEXT */),
                                    _createTextVNode(", " + _toDisplayString(formatSize(totalSize)), 1 /* TEXT */)
                                  ]),
                                  (!busy)
                                    ? (_openBlock(), _createElementBlock("button", {
                                        key: 0,
                                        type: "button",
                                        class: "btn btn-link btn-sm",
                                        onClick: $event => (files = [])
                                      }, _toDisplayString(t('transfer_clear_all')), 9 /* TEXT, PROPS */, _hoisted_38))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                _createVNode(_component_upload_file_list, {
                                  files: files,
                                  uploading: busy,
                                  detail: fileDetail,
                                  onCancel: cancel,
                                  onRetry: retry,
                                  onRemove: remove
                                }, null, 8 /* PROPS */, ["files", "uploading", "detail", "onCancel", "onRetry", "onRemove"])
                              ], 64 /* STABLE_FRAGMENT */))
                            : _createCommentVNode("v-if", true),
                          limitText
                            ? (_openBlock(), _createElementBlock("p", _hoisted_39, _toDisplayString(limitText), 1 /* TEXT */))
                            : _createCommentVNode("v-if", true)
                        ]),
                        _createElementVNode("form", {
                          class: "col-md-6",
                          id: "transferForm",
                          novalidate: "",
                          onSubmit: _withModifiers(send, ["prevent"])
                        }, [
                          _createElementVNode("fieldset", { disabled: busy }, [
                            _createElementVNode("div", _hoisted_42, [
                              _createElementVNode("label", _hoisted_43, _toDisplayString(t('transfer_send_to')), 1 /* TEXT */),
                              (recipients.length)
                                ? (_openBlock(), _createElementBlock("ul", _hoisted_44, [
                                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(recipients, (email) => {
                                      return (_openBlock(), _createElementBlock("li", {
                                        key: email,
                                        class: "transfer-recipient"
                                      }, [
                                        _createElementVNode("span", {
                                          class: "text-truncate",
                                          title: email
                                        }, _toDisplayString(email), 9 /* TEXT, PROPS */, _hoisted_45),
                                        _createElementVNode("button", {
                                          type: "button",
                                          class: "btn btn-link",
                                          onClick: $event => (removeRecipient(email)),
                                          "aria-label": t('transfer_remove_recipient') + ': ' + email
                                        }, [...(_cache[5] || (_cache[5] = [
                                          _createElementVNode("i", {
                                            class: "ri-close-line",
                                            "aria-hidden": "true"
                                          }, null, -1 /* CACHED */)
                                        ]))], 8 /* PROPS */, _hoisted_46)
                                      ]))
                                    }), 128 /* KEYED_FRAGMENT */))
                                  ]))
                                : _createCommentVNode("v-if", true),
                              _createElementVNode("div", _hoisted_47, [
                                _withDirectives(_createElementVNode("input", {
                                  type: "text",
                                  inputmode: "email",
                                  autocomplete: "off",
                                  autocapitalize: "off",
                                  spellcheck: "false",
                                  id: "transferRecipientInput",
                                  ref: "recipientField",
                                  class: _normalizeClass(["form-control", {'is-invalid': recipientError}]),
                                  "onUpdate:modelValue": $event => ((recipientInput) = $event),
                                  placeholder: t('transfer_recipient_placeholder'),
                                  "aria-invalid": Boolean(recipientError),
                                  "aria-describedby": "transferRecipientHint",
                                  onKeydown: [
                                    _withKeys(_withModifiers(addRecipients, ["prevent"]), ["enter"]),
                                    handleRecipientKey
                                  ],
                                  onBlur: addRecipients
                                }, null, 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_48), [
                                  [_vModelText, recipientInput]
                                ]),
                                _createElementVNode("button", {
                                  class: "btn btn-outline-primary",
                                  type: "button",
                                  onClick: addRecipients
                                }, _toDisplayString(t('transfer_add_recipient')), 9 /* TEXT, PROPS */, _hoisted_49)
                              ]),
                              _createElementVNode("div", {
                                id: "transferRecipientHint",
                                class: _normalizeClass(["small mt-1", recipientError ? 'text-danger' : 'text-muted']),
                                role: recipientError ? 'alert' : null
                              }, _toDisplayString(recipientError || t('transfer_recipient_hint')), 11 /* TEXT, CLASS, PROPS */, _hoisted_50)
                            ]),
                            _createElementVNode("div", _hoisted_51, [
                              _createElementVNode("label", _hoisted_52, _toDisplayString(t('transfer_sender_name')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("input", {
                                id: "transferSenderInput",
                                type: "text",
                                class: "form-control form-control-sm",
                                maxlength: "100",
                                autocomplete: "name",
                                "onUpdate:modelValue": $event => ((form.senderName) = $event),
                                "aria-describedby": "transferSenderHint"
                              }, null, 8 /* PROPS */, _hoisted_53), [
                                [_vModelText, form.senderName]
                              ]),
                              _createElementVNode("div", _hoisted_54, _toDisplayString(t('transfer_sender_name_hint')), 1 /* TEXT */)
                            ]),
                            _createElementVNode("div", _hoisted_55, [
                              _createElementVNode("label", _hoisted_56, _toDisplayString(t('transfer_subject')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("input", {
                                id: "transferSubjectInput",
                                type: "text",
                                class: "form-control form-control-sm",
                                maxlength: "200",
                                "onUpdate:modelValue": $event => ((form.subject) = $event),
                                placeholder: t('transfer_subject_placeholder')
                              }, null, 8 /* PROPS */, _hoisted_57), [
                                [_vModelText, form.subject]
                              ])
                            ]),
                            _createElementVNode("div", _hoisted_58, [
                              _createElementVNode("label", _hoisted_59, _toDisplayString(t('transfer_message')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("textarea", {
                                id: "transferMessageInput",
                                class: "form-control form-control-sm",
                                rows: "3",
                                maxlength: "20000",
                                "onUpdate:modelValue": $event => ((form.message) = $event),
                                placeholder: t('transfer_message_placeholder')
                              }, null, 8 /* PROPS */, _hoisted_60), [
                                [_vModelText, form.message]
                              ])
                            ]),
                            _createElementVNode("div", _hoisted_61, [
                              _createElementVNode("label", _hoisted_62, _toDisplayString(t('transfer_expires_in')), 1 /* TEXT */),
                              _withDirectives(_createElementVNode("select", {
                                id: "transferExpiresSelect",
                                class: "form-select form-select-sm",
                                "onUpdate:modelValue": $event => ((form.expiresIn) = $event)
                              }, [
                                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(expiryChoices, (days) => {
                                  return (_openBlock(), _createElementBlock("option", {
                                    key: days,
                                    value: days
                                  }, _toDisplayString(t('transfer_days', { days })), 9 /* TEXT, PROPS */, _hoisted_64))
                                }), 128 /* KEYED_FRAGMENT */))
                              ], 8 /* PROPS */, _hoisted_63), [
                                [
                                  _vModelSelect,
                                  form.expiresIn,
                                  void 0,
                                  { number: true }
                                ]
                              ])
                            ]),
                            (capability.sender_email)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_65, [
                                  _withDirectives(_createElementVNode("input", {
                                    class: "form-check-input",
                                    type: "checkbox",
                                    id: "transferNotifyDownload",
                                    "onUpdate:modelValue": $event => ((form.notifyDownload) = $event),
                                    "aria-describedby": "transferNotifyDownloadHint"
                                  }, null, 8 /* PROPS */, _hoisted_66), [
                                    [_vModelCheckbox, form.notifyDownload]
                                  ]),
                                  _createElementVNode("label", _hoisted_67, _toDisplayString(t('transfer_notify_download')), 1 /* TEXT */),
                                  _createElementVNode("div", _hoisted_68, _toDisplayString(t('transfer_sender_hint', { email: capability.sender_email })), 1 /* TEXT */)
                                ]))
                              : (_openBlock(), _createElementBlock("p", _hoisted_69, _toDisplayString(t('transfer_no_sender_email')), 1 /* TEXT */))
                          ], 8 /* PROPS */, _hoisted_41)
                        ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_40)
                      ])
                    ]))
                  : (_openBlock(), _createElementBlock("div", _hoisted_70, [
                      _createElementVNode("div", {
                        class: "d-flex flex-wrap gap-2 mb-3",
                        role: "group",
                        "aria-label": t('transfer_history')
                      }, [
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filters, (filter) => {
                          return (_openBlock(), _createElementBlock("button", {
                            key: filter,
                            type: "button",
                            class: _normalizeClass(["btn btn-sm", historyFilter === filter ? 'btn-primary' : 'btn-outline-primary']),
                            "aria-pressed": historyFilter === filter,
                            onClick: $event => (historyFilter = filter)
                          }, _toDisplayString(t('transfer_filter_' + filter)), 11 /* TEXT, CLASS, PROPS */, _hoisted_72))
                        }), 128 /* KEYED_FRAGMENT */))
                      ], 8 /* PROPS */, _hoisted_71),
                      historyLoading
                        ? (_openBlock(), _createElementBlock("div", _hoisted_73, [
                            _createElementVNode("div", {
                              class: "spinner-border text-primary",
                              role: "status",
                              "aria-label": t('loading')
                            }, null, 8 /* PROPS */, _hoisted_74)
                          ]))
                        : historyError
                          ? (_openBlock(), _createElementBlock("div", _hoisted_75, [
                              _createElementVNode("p", _hoisted_76, _toDisplayString(historyError), 1 /* TEXT */),
                              _createElementVNode("button", {
                                type: "button",
                                class: "btn btn-sm btn-outline-danger",
                                onClick: showHistory
                              }, _toDisplayString(t('try_again')), 9 /* TEXT, PROPS */, _hoisted_77)
                            ]))
                          : (!shownHistory.length)
                            ? (_openBlock(), _createElementBlock("div", _hoisted_78, [
                                _cache[6] || (_cache[6] = _createElementVNode("i", {
                                  class: "ri-history-line display-4 opacity-50",
                                  "aria-hidden": "true"
                                }, null, -1 /* CACHED */)),
                                _createElementVNode("p", _hoisted_79, _toDisplayString(t(history.length ? 'transfer_no_match' : 'transfer_no_history')), 1 /* TEXT */)
                              ]))
                            : (_openBlock(), _createElementBlock("ul", _hoisted_80, [
                                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(shownHistory, (item) => {
                                  return (_openBlock(), _createElementBlock("li", {
                                    key: item.hash,
                                    class: "list-group-item px-0 py-3 d-flex flex-wrap gap-3 align-items-start",
                                    "data-testid": "transfer-entry"
                                  }, [
                                    _createElementVNode("div", _hoisted_81, [
                                      _createElementVNode("div", _hoisted_82, [
                                        _createElementVNode("strong", _hoisted_83, _toDisplayString(item.subject || t('transfer_no_subject')), 1 /* TEXT */),
                                        _createElementVNode("span", {
                                          class: _normalizeClass(["badge", statusClasses[item.status]])
                                        }, _toDisplayString(t('transfer_filter_' + item.status)), 3 /* TEXT, CLASS */)
                                      ]),
                                      _createElementVNode("div", _hoisted_84, _toDisplayString(t('transfer_to', { addresses: item.recipients.join(', ') })), 1 /* TEXT */),
                                      _createElementVNode("div", _hoisted_85, [
                                        _createTextVNode(_toDisplayString(formatDate(item.created_at)) + " · " + _toDisplayString(t('shared_links_transfer_files', { count: item.file_count })) + ", " + _toDisplayString(formatSize(item.total_size)) + " · " + _toDisplayString(t('transfer_downloads', { count: item.downloads })), 1 /* TEXT */),
                                        (!item.is_expired)
                                          ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                                              _createTextVNode(" · " + _toDisplayString(countdown(item.expires_in)), 1 /* TEXT */)
                                            ], 64 /* STABLE_FRAGMENT */))
                                          : _createCommentVNode("v-if", true)
                                      ])
                                    ]),
                                    _createElementVNode("div", _hoisted_86, [
                                      (!item.is_expired)
                                        ? (_openBlock(), _createElementBlock("button", {
                                            key: 0,
                                            type: "button",
                                            class: "btn btn-sm btn-outline-primary",
                                            onClick: $event => (copyLink(linkOf(item)))
                                          }, _toDisplayString(t('transfer_copy_link')), 9 /* TEXT, PROPS */, _hoisted_87))
                                        : _createCommentVNode("v-if", true),
                                      (!item.is_expired && mayExtend(item))
                                        ? (_openBlock(), _createElementBlock("button", {
                                            key: 1,
                                            type: "button",
                                            class: "btn btn-sm btn-outline-secondary",
                                            "aria-label": t('transfer_extend') + ': ' + (item.subject || t('transfer_no_subject')),
                                            onClick: $event => (extendTransfer(item)),
                                            "data-testid": "transfer-extend"
                                          }, _toDisplayString(t('transfer_extend')), 9 /* TEXT, PROPS */, _hoisted_88))
                                        : _createCommentVNode("v-if", true),
                                      _createElementVNode("button", {
                                        type: "button",
                                        class: "btn btn-sm btn-outline-danger",
                                        onClick: $event => (endTransfer(item))
                                      }, _toDisplayString(t(item.is_expired ? 'transfer_delete' : 'transfer_end')), 9 /* TEXT, PROPS */, _hoisted_89)
                                    ])
                                  ]))
                                }), 128 /* KEYED_FRAGMENT */))
                              ]))
                    ]))
          ], 512 /* NEED_PATCH */),
          (tab === 'new' && !result && capability.available !== false)
            ? (_openBlock(), _createElementBlock("div", _hoisted_90, [
                _createElementVNode("span", _hoisted_91, _toDisplayString(busy ? (uploading ? t('transfer_uploading', { progress: totalProgress }) : t('transfer_sending')) : ''), 1 /* TEXT */),
                uploading
                  ? (_openBlock(), _createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "btn btn-outline-secondary",
                      onClick: stop
                    }, _toDisplayString(t('cancel')), 9 /* TEXT, PROPS */, _hoisted_92))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("button", {
                  type: "submit",
                  form: "transferForm",
                  class: "btn btn-primary",
                  disabled: busy || !files.length,
                  "data-testid": "transfer-submit"
                }, [
                  busy
                    ? (_openBlock(), _createElementBlock("span", _hoisted_94))
                    : _createCommentVNode("v-if", true),
                  _createTextVNode(_toDisplayString(t('transfer_button')), 1 /* TEXT */)
                ], 8 /* PROPS */, _hoisted_93)
              ]))
            : _createCommentVNode("v-if", true)
        ])
      ])
    ]))
  }
}
})(Vue),
    setup() {
        const { ref, reactive, computed, nextTick, onMounted } = Vue;
        const t = (key, params) => i18n.t(key, params);
        const { files, uploading, totalProgress, isFailed, add, remove, cancel, retry, stop, run } = useUploadQueue();
        const formatSize = (bytes) => formatBytes(bytes || 0, i18n.locale);
        const formatDate = (timestamp) => timestamp ? i18n.formatDate(timestamp, { dateStyle: 'medium', timeStyle: 'short' }) : t('never');

        const capability = ref({});
        const tab = ref('new');
        const recipients = ref([]);
        const recipientInput = ref('');
        const recipientError = ref('');
        const recipientField = ref(null);
        const body = ref(null);
        const resultTitle = ref(null);
        const finishing = ref(false);
        const problem = ref('');
        const result = ref(null);
        const skippedFolders = ref([]);
        const form = reactive({ subject: '', message: '', senderName: '', expiresIn: 0, notifyDownload: null });
        let sessionId = '';
        let modal = null;
        let isOpen = false;

        const busy = computed(() => uploading.value || finishing.value);
        const totalSize = computed(() => files.value.reduce((sum, item) => sum + item.file.size, 0));
        const limitText = computed(() => capability.value.max_file_bytes ? t('upload_max_size', { size: formatSize(capability.value.max_file_bytes) }) : '');
        const fileDetail = (item) => item.source ? t('transfer_from_server') : '';
        const expiryChoices = computed(() => {
            const longest = capability.value.max_expiry_days || 30;
            const choices = [1, 3, 7, 14, 30, 60, 90, 180, 365].filter((days) => days < longest);
            return [...new Set([...choices, longest, form.expiresIn])].filter((days) => days > 0 && days <= longest).sort((a, b) => a - b);
        });

        // --- Files ---
        /** Names must differ inside of a transfer, also where upper and lower case are the same. */
        const freeName = (path) => {
            const names = new Set();
            const folders = new Set();
            for (const { name } of files.value) {
                const parts = name.toLowerCase().split('/');
                names.add(parts.join('/'));
                for (let depth = 1; depth < parts.length; depth++) folders.add(parts.slice(0, depth).join('/'));
            }
            const isTaken = (name) => {
                const parts = name.toLowerCase().split('/');
                return names.has(parts.join('/')) || folders.has(parts.join('/'))
                    || parts.some((_, depth) => depth > 0 && names.has(parts.slice(0, depth).join('/')));
            };
            if (!isTaken(path)) return path;
            const [, folder, base, extension] = path.match(/^(.*\/)?(.+?)(\.[^./]+)?$/);
            for (let number = 1; ; number++) {
                const name = `${folder || ''}${base} (${number})${extension || ''}`;
                if (!isTaken(name)) return name;
                // A file has the name of a folder on the way.
                if (number > files.value.length) return freeName(path.replace(/^[^/]+/, (first) => first + ' (1)'));
            }
        };
        const addFile = (file, path, { source = '', unreadable = false } = {}) => {
            const name = freeName(path);
            const limit = capability.value.max_file_bytes;
            const problem = unreadable ? t('upload_unreadable') : limit && file.size > limit ? t('upload_exceeds_limit', { size: formatSize(limit) }) : '';
            const known = expected.value.findIndex((item) => item.name === name && item.size === file.size && item.modified === file.lastModified);
            if (known >= 0) expected.value.splice(known, 1);
            add({ file, name, source, relativePath: name === file.name ? '' : name, resume: known >= 0 }, problem);
        };
        const addDropped = (dropped) => {
            problem.value = '';
            skippedFolders.value = dropped.emptyFolders;
            for (const { file, relativePath } of dropped.files) addFile(file, relativePath || file.name);
            for (const path of dropped.unreadable) addFile({ name: path.split('/').pop(), size: 0 }, path, { unreadable: true });
        };

        // --- Recipients ---
        const addRecipients = () => {
            const { valid, invalid } = MailAddresses.parse(recipientInput.value);
            recipients.value = [...new Set([...recipients.value, ...valid])];
            // What was not understood stays in the field.
            recipientInput.value = invalid.join(', ');
            const limit = capability.value.max_recipients;
            if (invalid.length) recipientError.value = t('transfer_invalid_recipients', { addresses: invalid.join(', ') });
            else if (limit && recipients.value.length > limit) recipientError.value = t('error_recipient_count', { count: limit });
            else recipientError.value = '';
            return !recipientError.value;
        };
        const handleRecipientKey = (event) => {
            // A comma may also belong to a name: "Muster, Erika <erika@example.org>".
            if (event.key === ';' || (event.key === ',' && recipientInput.value.includes('@'))) {
                event.preventDefault();
                addRecipients();
            }
        };
        const removeRecipient = (email) => {
            recipients.value = recipients.value.filter((other) => other !== email);
            addRecipients();
            recipientField.value?.focus();
        };

        // --- Interrupted transfers ---
        const draft = ref(null);
        const expected = ref([]);
        const saveDraft = () => accountStorage.set('transfer_resume', JSON.stringify({
            sessionId, recipients: recipients.value, form: { ...form }, timestamp: Date.now(),
            items: files.value.map(({ name, source, file }) => ({ name, source, size: file.size, modified: file.lastModified }))
        }));
        const forgetDraft = () => {
            draft.value = null;
            accountStorage.set('transfer_resume', '');
        };
        const findDraft = () => {
            draft.value = null;
            if (files.value.length || result.value) return;
            try {
                const saved = JSON.parse(accountStorage.get('transfer_resume') || 'null');
                if (saved?.sessionId && Array.isArray(saved.items) && Date.now() - saved.timestamp < 86400000) draft.value = saved;
                else forgetDraft();
            } catch (error) { forgetDraft(); }
        };
        /** Files on this computer have to be chosen again; the browser does not remember them. */
        const resumeDraft = () => {
            const saved = draft.value;
            sessionId = saved.sessionId;
            recipients.value = saved.recipients || [];
            Object.assign(form, saved.form);
            draft.value = null;
            for (const item of saved.items) {
                if (item.source) add({ file: { name: item.name.split('/').pop(), size: item.size }, name: item.name, source: item.source, resume: true });
            }
            expected.value = saved.items.filter((item) => !item.source);
        };

        const reset = () => {
            files.value = [];
            recipients.value = [];
            expected.value = [];
            skippedFolders.value = [];
            recipientInput.value = recipientError.value = problem.value = '';
            Object.assign(form, {
                subject: '', message: '', senderName: accountStorage.get('sender_name') || '',
                expiresIn: capability.value.default_expiry_days || 7, notifyDownload: capability.value.notify_default === true
            });
            result.value = null;
            sessionId = '';
            forgetDraft();
        };

        // --- Sending ---
        const fail = (message) => {
            problem.value = message;
            body.value?.scrollTo({ top: 0 });
            if (!isOpen) AppDialogs.showError(new Error(message));
        };
        const send = async () => {
            if (busy.value || !files.value.length) return;
            problem.value = '';
            if (!addRecipients() || !recipients.value.length) {
                recipientError.value ||= t('transfer_require_recipient');
                recipientField.value?.focus();
                return;
            }
            if (files.value.some((item) => !item.valid)) return fail(t('transfer_blocked_files'));
            sessionId ||= Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');
            saveDraft();
            files.value.filter(isFailed).forEach(retry);
            await run((item, options) => TransferUploads.upload(sessionId, item, options));
            // Files that were canceled or failed must be sent again or removed first.
            if (files.value.some(isFailed)) return fail(t('transfer_upload_incomplete'));
            if (files.value.some((item) => item.status === 'pending') || !files.value.length) return;
            finishing.value = true;
            try {
                result.value = await Api.post('transfer/send', {
                    ...form, sessionId, recipients: recipients.value, files: files.value.map((item) => item.name),
                    locale: i18n.locale, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                });
                accountStorage.set('sender_name', form.senderName);
                files.value = [];
                expected.value = [];
                forgetDraft();
                if (isOpen) nextTick(() => resultTitle.value?.focus());
                else AppDialogs.showToast(t('transfer_sent'));
            } catch (error) {
                // The next attempt checks what the server still has.
                files.value.forEach(retry);
                fail(error.message);
            } finally { finishing.value = false; }
        };
        const delivered = computed(() => (result.value?.recipients || []).filter((email) => !result.value.email_failures.includes(email)));

        // --- History ---
        const filters = ['all', 'active', 'downloaded', 'expired'];
        const statusClasses = { active: 'bg-primary', downloaded: 'bg-success', expired: 'bg-secondary' };
        const history = ref([]);
        const historyFilter = ref('all');
        const historyLoading = ref(false);
        const historyError = ref('');
        const shownHistory = computed(() => history.value.filter((item) => historyFilter.value === 'all' || item.status === historyFilter.value));
        const showHistory = async () => {
            tab.value = 'history';
            historyLoading.value = true;
            historyError.value = '';
            try { history.value = await Api.get('transfer/history'); }
            catch (error) { historyError.value = error.message; }
            finally { historyLoading.value = false; }
        };
        // A transfer that already runs as long as allowed has nothing to gain.
        const mayExtend = (item) => hasPermission('share') && Number(item.expires_in) < (capability.value.max_expiry_days - 1) * 86400;
        const extendTransfer = async (item) => {
            const choices = expiryChoices.value.filter((days) => days * 86400 > item.expires_in);
            const { value } = await Swal.fire({
                title: t('transfer_extend'),
                input: 'select',
                inputLabel: t('transfer_extend_from_today'),
                inputOptions: Object.fromEntries(choices.map((days) => [days, t('transfer_days', { days })])),
                showCancelButton: true,
                confirmButtonText: t('transfer_extend'),
                cancelButtonText: t('cancel')
            });
            if (!value) return;
            try {
                await Api.post(`transfer/${item.hash}/extend`, { days: Number(value) });
                AppDialogs.showToast(t('transfer_extended'));
                await showHistory();
            } catch (error) { AppDialogs.showError(error); }
        };
        const linkOf = (item) => Api.route('s/' + item.hash);
        const countdown = (seconds) => {
            const days = Math.ceil(seconds / 86400);
            return days <= 1 ? t('transfer_expires_within_day') : t('transfer_expires_in_days', { days });
        };
        const endTransfer = async (item) => {
            if (!item.is_expired && !await AppDialogs.confirmDialog(t('transfer_end_title'), t('transfer_end_text', { count: item.recipient_count }), t('transfer_end'), true)) return;
            try {
                await Api.delete('transfer/' + item.hash);
                history.value = history.value.filter((other) => other.hash !== item.hash);
                AppDialogs.showToast(t(item.is_expired ? 'transfer_deleted' : 'transfer_ended'));
            } catch (error) { AppDialogs.showError(error); }
        };

        const show = () => {
            tab.value = 'new';
            modal.show();
        };
        const open = () => {
            if (result.value && !busy.value) reset();
            show();
        };
        const openHistory = () => {
            show();
            showHistory();
        };
        const openWithFiles = (entries) => {
            if (!busy.value) {
                reset();
                for (const entry of entries.filter((item) => item.type !== 'dir')) addFile({ name: entry.name, size: entry.size }, entry.name, { source: entry.path });
            }
            show();
        };

        onMounted(() => {
            const element = document.getElementById('transferModal');
            modal = new bootstrap.Modal(element);
            window.addEventListener('beforeunload', (event) => { if (busy.value) event.preventDefault(); });
            element.addEventListener('hidden.bs.modal', () => { isOpen = false; });
            element.addEventListener('show.bs.modal', async () => {
                isOpen = true;
                findDraft();
                form.senderName ||= accountStorage.get('sender_name') || '';
                // Settings and the address of the account may have changed since the last time.
                try { capability.value = await Api.get('transfer/capability'); }
                catch (error) { console.warn('Transfer details unavailable', error); }
                form.expiresIn = Math.min(form.expiresIn || capability.value.default_expiry_days || 7, capability.value.max_expiry_days || 30);
                form.notifyDownload ??= capability.value.notify_default === true;
            });
        });

        return {
            t, body, resultTitle, recipientField, formatSize, formatDate, tab, capability, form, problem, result, delivered, busy, uploading, finishing,
            files, totalSize, totalProgress, limitText, fileDetail, addDropped, remove, cancel, retry, stop, skippedFolders,
            recipients, recipientInput, recipientError, addRecipients, handleRecipientKey, removeRecipient, expiryChoices,
            draft, expected, resumeDraft, reset, send, copyLink: AppDialogs.copyText,
            filters, statusClasses, history, historyFilter, historyLoading, historyError, shownHistory, showHistory, linkOf, countdown, endTransfer, mayExtend, extendTransfer, open, openHistory, openWithFiles,
            mayConfigure: hasPermission('admin_settings'), settingsUrl: Api.route('admin') + '#settings/email'
        };
    }
};
