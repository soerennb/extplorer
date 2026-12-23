const AdminShares = {
    mixins: [AdminShared],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  key: 0,
  class: "alert alert-danger small",
  role: "alert"
}
const _hoisted_2 = { class: "mb-2" }
const _hoisted_3 = ["onClick"]
const _hoisted_4 = {
  key: 1,
  class: "text-center py-5"
}
const _hoisted_5 = ["aria-label"]
const _hoisted_6 = {
  key: 2,
  class: "text-center text-muted py-5 border rounded bg-body-tertiary"
}
const _hoisted_7 = { class: "mb-0" }
const _hoisted_8 = { class: "d-flex flex-wrap align-items-end gap-2 mb-3" }
const _hoisted_9 = { class: "flex-grow-1" }
const _hoisted_10 = {
  class: "form-label small fw-bold mb-1",
  for: "adminSharesSearch"
}
const _hoisted_11 = ["onUpdate:modelValue", "placeholder"]
const _hoisted_12 = { class: "form-check mb-1" }
const _hoisted_13 = ["onUpdate:modelValue"]
const _hoisted_14 = {
  class: "form-check-label small",
  for: "adminSharesReachable"
}
const _hoisted_15 = { class: "table-responsive admin-table-scroll" }
const _hoisted_16 = {
  class: "table table-striped table-hover small align-middle admin-stack-table",
  "aria-labelledby": "adminSectionTitle"
}
const _hoisted_17 = { class: "sticky-top bg-body" }
const _hoisted_18 = { class: "text-end" }
const _hoisted_19 = ["data-label"]
const _hoisted_20 = ["data-label"]
const _hoisted_21 = ["data-label"]
const _hoisted_22 = { class: "text-muted" }
const _hoisted_23 = ["data-label"]
const _hoisted_24 = {
  key: 0,
  class: "badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle"
}
const _hoisted_25 = ["data-label"]
const _hoisted_26 = ["onClick", "aria-label"]
const _hoisted_27 = {
  key: 0,
  class: "admin-stack-empty"
}
const _hoisted_28 = {
  colspan: "5",
  class: "text-center text-muted py-4"
}
const _hoisted_29 = {
  key: 4,
  class: "mt-4",
  "aria-labelledby": "adminFolderSharesTitle"
}
const _hoisted_30 = {
  class: "h6",
  id: "adminFolderSharesTitle"
}
const _hoisted_31 = { class: "table-responsive admin-table-scroll" }
const _hoisted_32 = {
  class: "table table-striped table-hover small align-middle admin-stack-table",
  "aria-labelledby": "adminFolderSharesTitle"
}
const _hoisted_33 = { class: "sticky-top bg-body" }
const _hoisted_34 = { class: "text-end" }
const _hoisted_35 = ["data-label"]
const _hoisted_36 = ["data-label"]
const _hoisted_37 = ["data-label"]
const _hoisted_38 = ["data-label"]
const _hoisted_39 = ["onClick", "aria-label"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, vModelText: _vModelText, withDirectives: _withDirectives, vModelCheckbox: _vModelCheckbox, renderList: _renderList, Fragment: _Fragment, createTextVNode: _createTextVNode } = _Vue

    return (_openBlock(), _createElementBlock("div", null, [
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
            _createElementVNode("p", _hoisted_2, _toDisplayString(error), 1 /* TEXT */),
            _createElementVNode("button", {
              type: "button",
              class: "btn btn-sm btn-outline-danger",
              onClick: load
            }, _toDisplayString(t('try_again', 'Try again')), 9 /* TEXT, PROPS */, _hoisted_3)
          ]))
        : _createCommentVNode("v-if", true),
      (loading && !shares.length)
        ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
            _createElementVNode("div", {
              class: "spinner-border text-primary",
              role: "status",
              "aria-label": t('loading', 'Loading')
            }, null, 8 /* PROPS */, _hoisted_5)
          ]))
        : (!shares.length && !error)
          ? (_openBlock(), _createElementBlock("div", _hoisted_6, [
              _cache[0] || (_cache[0] = _createElementVNode("i", {
                class: "ri-links-line fs-1 d-block mb-2",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("p", _hoisted_7, _toDisplayString(t('admin_shares_empty', 'There are no links.')), 1 /* TEXT */)
            ]))
          : (shares.length)
            ? (_openBlock(), _createElementBlock(_Fragment, { key: 3 }, [
                _createElementVNode("div", _hoisted_8, [
                  _createElementVNode("div", _hoisted_9, [
                    _createElementVNode("label", _hoisted_10, _toDisplayString(t('admin_shares_search', 'Search links')), 1 /* TEXT */),
                    _withDirectives(_createElementVNode("input", {
                      type: "search",
                      id: "adminSharesSearch",
                      class: "form-control form-control-sm",
                      "onUpdate:modelValue": $event => ((searchQuery) = $event),
                      placeholder: t('admin_shares_search_placeholder', 'Account, file or folder')
                    }, null, 8 /* PROPS */, _hoisted_11), [
                      [
                        _vModelText,
                        searchQuery,
                        void 0,
                        { trim: true }
                      ]
                    ])
                  ]),
                  _createElementVNode("div", _hoisted_12, [
                    _withDirectives(_createElementVNode("input", {
                      class: "form-check-input",
                      type: "checkbox",
                      id: "adminSharesReachable",
                      "onUpdate:modelValue": $event => ((onlyReachable) = $event)
                    }, null, 8 /* PROPS */, _hoisted_13), [
                      [_vModelCheckbox, onlyReachable]
                    ]),
                    _createElementVNode("label", _hoisted_14, _toDisplayString(t('admin_shares_only_reachable', 'Only links that work')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("div", _hoisted_15, [
                  _createElementVNode("table", _hoisted_16, [
                    _createElementVNode("thead", _hoisted_17, [
                      _createElementVNode("tr", null, [
                        _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_owner', 'Account')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_target', 'Shared')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_access', 'Access')), 1 /* TEXT */),
                        _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_expiry', 'Expires')), 1 /* TEXT */),
                        _createElementVNode("th", _hoisted_18, _toDisplayString(t('admin_actions', 'Actions')), 1 /* TEXT */)
                      ])
                    ]),
                    _createElementVNode("tbody", null, [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(filteredShares, (share) => {
                        return (_openBlock(), _createElementBlock("tr", {
                          key: share.hash,
                          "data-testid": "admin-share"
                        }, [
                          _createElementVNode("td", {
                            class: "fw-semibold",
                            "data-label": t('admin_shares_col_owner', 'Account')
                          }, _toDisplayString(share.owner || '—'), 9 /* TEXT, PROPS */, _hoisted_19),
                          _createElementVNode("td", {
                            class: "text-break",
                            "data-label": t('admin_shares_col_target', 'Shared')
                          }, _toDisplayString(targetName(share)), 9 /* TEXT, PROPS */, _hoisted_20),
                          _createElementVNode("td", { "data-label": t('admin_shares_col_access', 'Access') }, [
                            _createElementVNode("div", null, [
                              _createTextVNode(_toDisplayString(modeName(share.mode)) + " ", 1 /* TEXT */),
                              _createElementVNode("div", _hoisted_22, _toDisplayString(share.password_protected ? t('password_protected', 'Password protected') : t('share_no_password', 'No password')), 1 /* TEXT */)
                            ])
                          ], 8 /* PROPS */, _hoisted_21),
                          _createElementVNode("td", { "data-label": t('admin_shares_col_expiry', 'Expires') }, [
                            _createElementVNode("div", null, [
                              _createTextVNode(_toDisplayString(share.expires_at ? formatDate(share.expires_at) : t('share_no_expiry', 'No expiry')) + " ", 1 /* TEXT */),
                              (!share.reachable)
                                ? (_openBlock(), _createElementBlock("span", _hoisted_24, _toDisplayString(t('admin_shares_unreachable', 'Does not work')), 1 /* TEXT */))
                                : _createCommentVNode("v-if", true)
                            ])
                          ], 8 /* PROPS */, _hoisted_23),
                          _createElementVNode("td", {
                            class: "text-end text-nowrap",
                            "data-label": t('admin_actions', 'Actions')
                          }, [
                            _createElementVNode("button", {
                              type: "button",
                              class: "btn btn-sm btn-outline-danger",
                              onClick: $event => (stop(share)),
                              "aria-label": t('stop_sharing', 'Stop sharing') + ': ' + targetName(share)
                            }, _toDisplayString(t('stop_sharing', 'Stop sharing')), 9 /* TEXT, PROPS */, _hoisted_26)
                          ], 8 /* PROPS */, _hoisted_25)
                        ]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      (!filteredShares.length)
                        ? (_openBlock(), _createElementBlock("tr", _hoisted_27, [
                            _createElementVNode("td", _hoisted_28, _toDisplayString(t('admin_shares_no_match', 'No link matches your filter.')), 1 /* TEXT */)
                          ]))
                        : _createCommentVNode("v-if", true)
                    ])
                  ])
                ])
              ], 64 /* STABLE_FRAGMENT */))
            : _createCommentVNode("v-if", true),
      (folders.length)
        ? (_openBlock(), _createElementBlock("section", _hoisted_29, [
            _createElementVNode("h3", _hoisted_30, _toDisplayString(t('folder_share_owned')), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_31, [
              _createElementVNode("table", _hoisted_32, [
                _createElementVNode("thead", _hoisted_33, [
                  _createElementVNode("tr", null, [
                    _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_owner', 'Account')), 1 /* TEXT */),
                    _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_target', 'Shared')), 1 /* TEXT */),
                    _createElementVNode("th", null, _toDisplayString(t('admin_shares_col_access', 'Access')), 1 /* TEXT */),
                    _createElementVNode("th", _hoisted_34, _toDisplayString(t('admin_actions', 'Actions')), 1 /* TEXT */)
                  ])
                ]),
                _createElementVNode("tbody", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(folders, (folder) => {
                    return (_openBlock(), _createElementBlock("tr", {
                      key: folder.id,
                      "data-testid": "admin-folder-share"
                    }, [
                      _createElementVNode("td", {
                        class: "fw-semibold",
                        "data-label": t('admin_shares_col_owner', 'Account')
                      }, _toDisplayString(folder.owner), 9 /* TEXT, PROPS */, _hoisted_35),
                      _createElementVNode("td", {
                        class: "text-break",
                        "data-label": t('admin_shares_col_target', 'Shared')
                      }, _toDisplayString(targetName(folder)), 9 /* TEXT, PROPS */, _hoisted_36),
                      _createElementVNode("td", {
                        class: "text-break",
                        "data-label": t('admin_shares_col_access', 'Access')
                      }, _toDisplayString(recipientList(folder)), 9 /* TEXT, PROPS */, _hoisted_37),
                      _createElementVNode("td", {
                        class: "text-end text-nowrap",
                        "data-label": t('admin_actions', 'Actions')
                      }, [
                        _createElementVNode("button", {
                          type: "button",
                          class: "btn btn-sm btn-outline-danger",
                          onClick: $event => (endFolder(folder)),
                          "aria-label": t('stop_sharing', 'Stop sharing') + ': ' + targetName(folder)
                        }, _toDisplayString(t('stop_sharing', 'Stop sharing')), 9 /* TEXT, PROPS */, _hoisted_39)
                      ], 8 /* PROPS */, _hoisted_38)
                    ]))
                  }), 128 /* KEYED_FRAGMENT */))
                ])
              ])
            ])
          ]))
        : _createCommentVNode("v-if", true)
    ]))
  }
}
})(Vue),
    data() {
        return { shares: [], folders: [], loading: false, error: null, searchQuery: '', onlyReachable: false };
    },
    computed: {
        filteredShares() {
            const query = this.searchQuery.toLowerCase();
            return this.shares.filter((share) => (!this.onlyReachable || share.reachable)
                && (!query || share.owner.toLowerCase().includes(query) || this.targetName(share).toLowerCase().includes(query)));
        }
    },
    mounted() {
        this.load();
    },
    methods: {
        async load() {
            this.loading = true;
            this.error = null;
            try {
                const [links, folders] = await Promise.all([Api.get('share/all'), Api.get('folder-shares/all')]);
                this.shares = links.items;
                this.folders = folders.items;
            }
            catch (e) { this.error = e.message; }
            finally { this.loading = false; }
        },
        formatDate(timestamp) {
            return i18n.formatDate(timestamp);
        },
        targetName(share) {
            if (!share.is_transfer) return StorageNames.path(share.path);
            const count = share.file_count || 0;
            return this.t('shared_links_transfer', 'File transfer') + ' · ' + (count === 1 ? this.t('shared_links_transfer_file', '1 file') : this.t('shared_links_transfer_files', '{count} files', { count }));
        },
        modeName(mode) {
            return mode === 'upload' ? this.t('share_mode_upload_short', 'Upload only') : mode === 'write' ? this.t('share_mode_write', 'Write') : this.t('share_mode_read_short', 'View and download');
        },
        recipientList(folder) {
            return folder.recipients.map(({ name, level }) => name + ' (' + this.t(level === 'write' ? 'folder_share_write' : 'folder_share_read') + ')').join(', ');
        },
        async endFolder(folder) {
            const confirmed = await this.confirmDanger(this.t('share_stop_confirm_title', 'Stop sharing?'),
                this.t('folder_share_end_text', '', { target: folder.owner + ': ' + this.targetName(folder) }), this.t('stop_sharing', 'Stop sharing'));
            if (!confirmed) return;
            this.error = null;
            try {
                await Api.post('folder-shares/end', { id: folder.id });
                this.folders = this.folders.filter((other) => other !== folder);
                this.toastSuccess(this.t('share_stopped', 'Sharing stopped.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('error', 'Error'));
            }
        },
        async stop(share) {
            const confirmed = await this.confirmDanger(
                this.t('share_stop_confirm_title', 'Stop sharing this link?'),
                this.t('share_stop_confirm_text', 'Everyone with the link to {target} will lose access immediately.', { target: this.targetName(share) })
                    + ' ' + this.t(share.is_transfer ? 'admin_shares_stop_transfer' : 'admin_shares_stop_final', '', { name: share.owner }),
                this.t('stop_sharing', 'Stop sharing')
            );
            if (!confirmed) return;
            this.error = null;
            try {
                await Api.post('share/delete', { hash: share.hash });
                this.shares = this.shares.filter((other) => other.hash !== share.hash);
                this.toastSuccess(this.t('share_stopped', 'Sharing stopped.'));
                this.restoreFocus();
            } catch (e) {
                this.reportFailure(e, this.t('error', 'Error'));
            }
        }
    }
};
