/** Accounts and groups that may use a folder. Every change is saved at once. */
const FolderRecipients = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  class: "border-bottom mb-3 pb-3",
  "aria-labelledby": "folderRecipientsTitle",
  "data-testid": "folder-recipients"
}
const _hoisted_2 = {
  class: "h6 mb-1",
  id: "folderRecipientsTitle"
}
const _hoisted_3 = { class: "small text-muted mb-2" }
const _hoisted_4 = {
  key: 0,
  class: "alert alert-danger small py-2",
  role: "alert"
}
const _hoisted_5 = {
  key: 1,
  class: "list-unstyled mb-2"
}
const _hoisted_6 = { class: "flex-grow-1 min-w-0 text-break" }
const _hoisted_7 = {
  key: 0,
  class: "text-muted small"
}
const _hoisted_8 = ["value", "disabled", "aria-label", "onChange"]
const _hoisted_9 = { value: "read" }
const _hoisted_10 = {
  key: 0,
  value: "write"
}
const _hoisted_11 = ["disabled", "aria-label", "title", "onClick"]
const _hoisted_12 = {
  class: "form-label small fw-bold",
  for: "folderRecipientName"
}
const _hoisted_13 = { class: "d-flex gap-2" }
const _hoisted_14 = ["onUpdate:modelValue", "aria-expanded", "aria-activedescendant", "disabled", "onInput", "onKeydown"]
const _hoisted_15 = ["onUpdate:modelValue", "aria-label"]
const _hoisted_16 = { value: "read" }
const _hoisted_17 = {
  key: 0,
  value: "write"
}
const _hoisted_18 = ["aria-label"]
const _hoisted_19 = ["id", "aria-selected", "onMousedown", "onClick"]
const _hoisted_20 = { key: 0 }
const _hoisted_21 = {
  id: "folderRecipientHint",
  class: "form-text"
}
const _hoisted_22 = {
  class: "small text-muted",
  role: "status"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, renderList: _renderList, Fragment: _Fragment, normalizeClass: _normalizeClass, createTextVNode: _createTextVNode, vModelText: _vModelText, withDirectives: _withDirectives, vModelSelect: _vModelSelect, withModifiers: _withModifiers, vShow: _vShow } = _Vue

    return (_openBlock(), _createElementBlock("section", _hoisted_1, [
      _createElementVNode("h3", _hoisted_2, _toDisplayString(t('folder_share_title')), 1 /* TEXT */),
      _createElementVNode("p", _hoisted_3, _toDisplayString(t('folder_share_desc')), 1 /* TEXT */),
      error
        ? (_openBlock(), _createElementBlock("div", _hoisted_4, _toDisplayString(error), 1 /* TEXT */))
        : _createCommentVNode("v-if", true),
      (recipients.length)
        ? (_openBlock(), _createElementBlock("ul", _hoisted_5, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(recipients, (entry) => {
              return (_openBlock(), _createElementBlock("li", {
                key: entry.type + '/' + entry.name,
                class: "d-flex align-items-center gap-2 py-1",
                "data-testid": "folder-recipient"
              }, [
                _createElementVNode("i", {
                  class: _normalizeClass(icon(entry)),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */),
                _createElementVNode("span", _hoisted_6, [
                  _createTextVNode(_toDisplayString(entry.name), 1 /* TEXT */),
                  (entry.type === 'group')
                    ? (_openBlock(), _createElementBlock("span", _hoisted_7, " · " + _toDisplayString(t('folder_share_group')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ]),
                _createElementVNode("select", {
                  class: "form-select form-select-sm w-auto",
                  value: entry.level,
                  disabled: busy,
                  "aria-label": t('folder_share_level_for', { name: entry.name }),
                  onChange: $event => (setLevel(entry, $event.target.value))
                }, [
                  _createElementVNode("option", _hoisted_9, _toDisplayString(t('folder_share_read')), 1 /* TEXT */),
                  (mayWrite || entry.level === 'write')
                    ? (_openBlock(), _createElementBlock("option", _hoisted_10, _toDisplayString(t('folder_share_write')), 1 /* TEXT */))
                    : _createCommentVNode("v-if", true)
                ], 40 /* PROPS, NEED_HYDRATION */, _hoisted_8),
                _createElementVNode("button", {
                  type: "button",
                  class: "btn btn-outline-secondary btn-sm",
                  disabled: busy,
                  "aria-label": t('folder_share_remove', { name: entry.name }),
                  title: t('folder_share_remove', { name: entry.name }),
                  onClick: $event => (remove(entry))
                }, [...(_cache[0] || (_cache[0] = [
                  _createElementVNode("i", {
                    class: "ri-close-line",
                    "aria-hidden": "true"
                  }, null, -1 /* CACHED */)
                ]))], 8 /* PROPS */, _hoisted_11)
              ]))
            }), 128 /* KEYED_FRAGMENT */))
          ]))
        : _createCommentVNode("v-if", true),
      _createElementVNode("label", _hoisted_12, _toDisplayString(t('folder_share_add')), 1 /* TEXT */),
      _createElementVNode("div", _hoisted_13, [
        _withDirectives(_createElementVNode("input", {
          id: "folderRecipientName",
          ref: "field",
          type: "text",
          class: "form-control form-control-sm",
          "onUpdate:modelValue": $event => ((query) = $event),
          autocomplete: "off",
          spellcheck: "false",
          autocapitalize: "off",
          maxlength: "100",
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-controls": "folderRecipientOptions",
          "aria-expanded": found.length ? 'true' : 'false',
          "aria-activedescendant": found.length ? 'folderRecipientOption' + active : null,
          "aria-describedby": "folderRecipientHint",
          disabled: !loaded,
          onInput: search,
          onKeydown: onKey
        }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_14), [
          [_vModelText, query]
        ]),
        _withDirectives(_createElementVNode("select", {
          class: "form-select form-select-sm w-auto",
          "onUpdate:modelValue": $event => ((level) = $event),
          "aria-label": t('folder_share_level')
        }, [
          _createElementVNode("option", _hoisted_16, _toDisplayString(t('folder_share_read')), 1 /* TEXT */),
          mayWrite
            ? (_openBlock(), _createElementBlock("option", _hoisted_17, _toDisplayString(t('folder_share_write')), 1 /* TEXT */))
            : _createCommentVNode("v-if", true)
        ], 8 /* PROPS */, _hoisted_15), [
          [_vModelSelect, level]
        ])
      ]),
      _withDirectives(_createElementVNode("ul", {
        id: "folderRecipientOptions",
        class: "list-group mt-1",
        role: "listbox",
        "aria-label": t('folder_share_add')
      }, [
        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(found, (entry, index) => {
          return (_openBlock(), _createElementBlock("li", {
            key: entry.type + '/' + entry.name,
            id: 'folderRecipientOption' + index,
            role: "option",
            "aria-selected": index === active ? 'true' : 'false',
            class: _normalizeClass(["list-group-item list-group-item-action small py-2 folder-recipient-option", { active: index === active }]),
            onMousedown: _withModifiers(() => {}, ["prevent"]),
            onClick: $event => (add(entry))
          }, [
            _createElementVNode("i", {
              class: _normalizeClass([icon(entry), "me-2"]),
              "aria-hidden": "true"
            }, null, 2 /* CLASS */),
            _createTextVNode(_toDisplayString(entry.name), 1 /* TEXT */),
            (entry.type === 'group')
              ? (_openBlock(), _createElementBlock("span", _hoisted_20, " · " + _toDisplayString(t('folder_share_group')), 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ], 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_19))
        }), 128 /* KEYED_FRAGMENT */))
      ], 8 /* PROPS */, _hoisted_18), [
        [_vShow, found.length]
      ]),
      _createElementVNode("div", _hoisted_21, _toDisplayString(t(exact ? 'folder_share_hint_exact' : 'folder_share_hint')), 1 /* TEXT */),
      _createElementVNode("div", _hoisted_22, _toDisplayString(status), 1 /* TEXT */)
    ]))
  }
}
})(Vue),
    props: { path: { type: String, required: true } },
    emits: ['change'],
    setup(props, context) {
        const { ref, onMounted, onUnmounted, nextTick } = Vue;
        const t = (key, params = {}) => i18n.t(key, params);
        const recipients = ref([]);
        const found = ref([]);
        const active = ref(0);
        const query = ref('');
        const level = ref('read');
        const status = ref('');
        const error = ref('');
        const loaded = ref(false);
        const busy = ref(false);
        const exact = ref(false);
        const field = ref(null);
        let timer = null;
        let request = 0;

        const load = async () => {
            try {
                const { owned } = await Api.get('folder-shares');
                recipients.value = owned.find((share) => share.path === props.path)?.recipients || [];
                loaded.value = true;
                context.emit('change', recipients.value.length > 0);
            } catch (e) { error.value = e.message; }
        };

        const closeList = () => {
            clearTimeout(timer);
            request++;
            found.value = [];
            active.value = 0;
        };
        const search = () => {
            closeList();
            status.value = '';
            const text = query.value.trim();
            if (!text) return;
            const current = request;
            timer = setTimeout(async () => {
                try {
                    const { items, exact: exactOnly } = await Api.get('folder-shares/candidates', { q: text });
                    if (current !== request) return;
                    exact.value = Boolean(exactOnly);
                    const known = (entry) => recipients.value.some((other) => other.type === entry.type && other.name === entry.name);
                    found.value = items.filter((entry) => !known(entry));
                    if (!found.value.length) status.value = t(items.length ? 'folder_share_known' : 'folder_share_nobody');
                } catch (e) { if (current === request) error.value = e.message; }
            }, 200);
        };

        /** Keep what is shown in step with the server: without success nothing changes. */
        const save = async (next, message) => {
            if (busy.value) return false;
            busy.value = true;
            error.value = '';
            status.value = '';
            try {
                const { share } = await Api.post('folder-shares/save', { path: props.path, recipients: next.map(({ type, name, level: access }) => ({ type, name, level: access })) });
                recipients.value = share?.recipients || [];
                status.value = message;
                context.emit('change', recipients.value.length > 0);
                return true;
            } catch (e) {
                error.value = e.message;
                // The select shows the refused choice otherwise.
                recipients.value = recipients.value.map((entry) => ({ ...entry }));
                return false;
            } finally { busy.value = false; }
        };
        const add = async (entry) => {
            const saved = await save([...recipients.value, { ...entry, level: level.value }], t('folder_share_added', { name: entry.name }));
            closeList();
            if (saved) query.value = '';
            nextTick(() => field.value?.focus());
        };
        const setLevel = (entry, access) => save(recipients.value.map((other) => (other === entry ? { ...other, level: access } : other)), t('folder_share_changed', { name: entry.name }));
        const remove = async (entry) => {
            await save(recipients.value.filter((other) => other !== entry), t('folder_share_removed', { name: entry.name }));
            nextTick(() => field.value?.focus());
        };

        const onKey = (event) => {
            if (!found.value.length) return;
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
            if (step) active.value = (active.value + step + found.value.length) % found.value.length;
            else if (event.key === 'Enter') add(found.value[active.value]);
            else if (event.key === 'Escape') closeList();
            else return;
            event.preventDefault();
            event.stopPropagation();
        };
        const icon = (entry) => (entry.type === 'group' ? 'ri-group-line' : 'ri-user-line');

        onMounted(load);
        onUnmounted(closeList);
        return { t, recipients, found, active, query, level, status, error, loaded, busy, exact, field, mayWrite: hasPermission('write'), search, add, setLevel, remove, onKey, icon };
    }
};
