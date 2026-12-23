/** Accounts and groups that may use a folder. Every change is saved at once. */
const FolderRecipients = {
    template: `
    <section class="border-bottom mb-3 pb-3" aria-labelledby="folderRecipientsTitle" data-testid="folder-recipients">
        <h3 class="h6 mb-1" id="folderRecipientsTitle">{{ t('folder_share_title') }}</h3>
        <p class="small text-muted mb-2">{{ t('folder_share_desc') }}</p>
        <div v-if="error" class="alert alert-danger small py-2" role="alert">{{ error }}</div>
        <ul v-if="recipients.length" class="list-unstyled mb-2">
            <li v-for="entry in recipients" :key="entry.type + '/' + entry.name" class="d-flex align-items-center gap-2 py-1" data-testid="folder-recipient">
                <i :class="icon(entry)" aria-hidden="true"></i>
                <span class="flex-grow-1 min-w-0 text-break">{{ entry.name }}<span v-if="entry.type === 'group'" class="text-muted small"> · {{ t('folder_share_group') }}</span></span>
                <select class="form-select form-select-sm w-auto" :value="entry.level" :disabled="busy" :aria-label="t('folder_share_level_for', { name: entry.name })" @change="setLevel(entry, $event.target.value)">
                    <option value="read">{{ t('folder_share_read') }}</option>
                    <option v-if="mayWrite || entry.level === 'write'" value="write">{{ t('folder_share_write') }}</option>
                </select>
                <button type="button" class="btn btn-outline-secondary btn-sm" :disabled="busy" :aria-label="t('folder_share_remove', { name: entry.name })" :title="t('folder_share_remove', { name: entry.name })" @click="remove(entry)">
                    <i class="ri-close-line" aria-hidden="true"></i>
                </button>
            </li>
        </ul>
        <label class="form-label small fw-bold" for="folderRecipientName">{{ t('folder_share_add') }}</label>
        <div class="d-flex gap-2">
            <input id="folderRecipientName" ref="field" type="text" class="form-control form-control-sm" v-model="query" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="100"
                   role="combobox" aria-autocomplete="list" aria-controls="folderRecipientOptions" :aria-expanded="found.length ? 'true' : 'false'" :aria-activedescendant="found.length ? 'folderRecipientOption' + active : null"
                   aria-describedby="folderRecipientHint" :disabled="!loaded" @input="search" @keydown="onKey">
            <select class="form-select form-select-sm w-auto" v-model="level" :aria-label="t('folder_share_level')">
                <option value="read">{{ t('folder_share_read') }}</option>
                <option v-if="mayWrite" value="write">{{ t('folder_share_write') }}</option>
            </select>
        </div>
        <ul v-show="found.length" id="folderRecipientOptions" class="list-group mt-1" role="listbox" :aria-label="t('folder_share_add')">
            <li v-for="(entry, index) in found" :key="entry.type + '/' + entry.name" :id="'folderRecipientOption' + index" role="option" :aria-selected="index === active ? 'true' : 'false'"
                class="list-group-item list-group-item-action small py-2 folder-recipient-option" :class="{ active: index === active }" @mousedown.prevent @click="add(entry)">
                <i :class="icon(entry)" class="me-2" aria-hidden="true"></i>{{ entry.name }}<span v-if="entry.type === 'group'"> · {{ t('folder_share_group') }}</span>
            </li>
        </ul>
        <div id="folderRecipientHint" class="form-text">{{ t(exact ? 'folder_share_hint_exact' : 'folder_share_hint') }}</div>
        <div class="small text-muted" role="status">{{ status }}</div>
    </section>
    `,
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
