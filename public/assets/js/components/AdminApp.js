const AdminApp = {
    mixins: [AdminShared],
    template: `
    <div class="admin-page">
        <aside class="admin-sidebar border-end offcanvas-lg offcanvas-start" id="adminSidebarOffcanvas" tabindex="-1" :aria-label="t('admin_console', 'Admin Console')">
            <div class="offcanvas-header d-lg-none">
                <div class="fw-semibold">{{ t('admin_console', 'Admin Console') }}</div>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-bs-target="#adminSidebarOffcanvas" :aria-label="t('close', 'Close')"></button>
            </div>
            <div class="admin-sidebar-header d-none d-lg-block">
                <a class="admin-sidebar-brand" :href="baseUrl" :aria-label="t('admin_back_to_file_manager', 'Back to File Manager')">
                    <img :src="baseUrl + 'logo-compact-dark.svg'" class="admin-sidebar-brand-logo" width="136" height="34" alt="eXtplorer 3">
                </a>
                <div class="admin-sidebar-kicker mt-1">{{ t('admin_console', 'Admin Console') }}</div>
            </div>
            <div class="offcanvas-body admin-sidebar-body">
                <nav class="nav flex-column admin-sidebar-nav" :aria-label="t('admin_navigation', 'Admin sections')">
                    <a v-for="item in navItems"
                       :key="item.section"
                       :href="'#' + item.section"
                       class="nav-link d-flex align-items-center gap-2"
                       :class="{ active: activeSection === item.section }"
                       :aria-current="activeSection === item.section ? 'page' : null"
                       @click.prevent="navigate(item.section, item.section === 'settings' ? activeSettingsTab : null)">
                        <i :class="item.icon" aria-hidden="true"></i>
                        <span>{{ t(item.labelKey, item.labelFallback) }}</span>
                    </a>
                </nav>
                <div class="admin-sidebar-footer small">
                    <div>{{ t('admin_signed_in_as', 'Signed in as') }}</div>
                    <div class="fw-semibold">{{ currentUsername }}</div>
                </div>
            </div>
        </aside>

        <main class="admin-main">
            <div class="admin-mobile-bar d-flex d-lg-none align-items-center gap-2 px-3 py-2 border-bottom bg-body">
                <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-toggle="offcanvas" data-bs-target="#adminSidebarOffcanvas" :aria-label="t('menu', 'Menu')">
                    <i class="ri-menu-line" aria-hidden="true"></i>
                </button>
                <img :src="baseUrl + 'logo-compact.svg'" class="admin-mobile-logo brand-logo-light" width="112" height="28" alt="eXtplorer 3">
                <img :src="baseUrl + 'logo-compact-dark.svg'" class="admin-mobile-logo brand-logo-dark" width="112" height="28" alt="eXtplorer 3">
                <span class="fw-semibold text-truncate ms-1 d-none d-sm-inline">{{ t('admin_console', 'Admin Console') }}</span>
            </div>
            <div class="admin-main-header border-bottom">
                <div class="min-w-0">
                    <h1 class="h5 mb-1" id="adminSectionTitle">{{ activeLabel }}</h1>
                    <div class="small text-muted">{{ activeDescription }}</div>
                </div>
                <div class="d-flex gap-2 align-items-center">
                    <a class="btn btn-outline-secondary btn-sm btn-icon-label text-nowrap" :href="baseUrl">
                        <i class="ri-arrow-left-line" aria-hidden="true"></i><span>{{ t('admin_back_to_file_manager', 'Back to File Manager') }}</span>
                    </a>
                    <div class="dropdown">
                        <button class="btn btn-outline-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown" :aria-label="t('user_menu', 'User menu') + ': ' + currentUsername" data-testid="admin-user-menu">
                            <i class="ri-user-line" aria-hidden="true"></i><span class="d-none d-sm-inline ms-1">{{ currentUsername }}</span>
                        </button>
                        <ul class="dropdown-menu dropdown-menu-end shadow">
                            <li><a class="dropdown-item" :href="baseUrl + '?open=profile'"><i class="ri-user-settings-line me-2" aria-hidden="true"></i>{{ t('profile_settings', 'Profile & Settings') }}</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><div class="dropdown-header">{{ t('appearance', 'Appearance') }}</div></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'light'}" :aria-pressed="theme === 'light' ? 'true' : 'false'" @click="setTheme('light')"><i class="ri-sun-line me-2" aria-hidden="true"></i>{{ t('theme_light', 'Light') }}<i v-if="theme === 'light'" class="ri-check-line ms-auto" aria-hidden="true"></i></button></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'dark'}" :aria-pressed="theme === 'dark' ? 'true' : 'false'" @click="setTheme('dark')"><i class="ri-moon-line me-2" aria-hidden="true"></i>{{ t('theme_dark', 'Dark') }}<i v-if="theme === 'dark'" class="ri-check-line ms-auto" aria-hidden="true"></i></button></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'auto'}" :aria-pressed="theme === 'auto' ? 'true' : 'false'" @click="setTheme('auto')"><i class="ri-computer-line me-2" aria-hidden="true"></i>{{ t('theme_auto', 'System Default') }}<i v-if="theme === 'auto'" class="ri-check-line ms-auto" aria-hidden="true"></i></button></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><button type="button" class="dropdown-item text-danger" @click="logout" data-testid="admin-logout"><i class="ri-logout-box-r-line me-2" aria-hidden="true"></i>{{ t('logout', 'Logout') }}</button></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="admin-main-body">
                <admin-users v-if="activeSection === 'users'" ref="users"></admin-users>
                <admin-groups v-else-if="activeSection === 'groups'" ref="groups"></admin-groups>
                <admin-roles v-else-if="activeSection === 'roles'" ref="roles"></admin-roles>
                <admin-shares v-else-if="activeSection === 'shares'" ref="shares"></admin-shares>
                <admin-logs v-else-if="activeSection === 'logs'" ref="logs"></admin-logs>
                <admin-settings v-else-if="activeSection === 'settings'"
                                ref="settings"
                                :initial-tab="activeSettingsTab"
                                :on-tab-change="handleSettingsTabChange">
                </admin-settings>
                <admin-system v-else-if="activeSection === 'system'" ref="system"></admin-system>
            </div>
        </main>
    </div>
    `,
    data() {
        const permissions = window.userPermissions || [];
        const usersAllowed = permissions.includes('*') || permissions.includes('admin_users');
        const settingsAllowed = permissions.includes('*') || permissions.includes('admin_settings');
        const [hashSection, hashTab] = window.location.hash.replace(/^#\/?/, '').split('/');
        const allowedSection = (section) => (section === 'settings' ? settingsAllowed : usersAllowed && ['users', 'groups', 'roles', 'shares', 'logs', 'system'].includes(section));
        return {
            baseUrl: Api.route(''),
            currentUsername: window.username || '',
            theme: (() => { try { return localStorage.getItem('extplorer_theme') || 'auto'; } catch (e) { return 'auto'; } })(),
            // The address may name the section; loading another one first would be wasted.
            activeSection: allowedSection(hashSection) ? hashSection : (usersAllowed ? 'users' : 'settings'),
            activeSettingsTab: hashSection === 'settings' && hashTab ? hashTab : 'email',
            navItems: [
                { section: 'users', labelKey: 'admin_nav_users', labelFallback: 'Users', icon: 'ri-user-line' },
                { section: 'groups', labelKey: 'admin_nav_groups', labelFallback: 'Groups', icon: 'ri-team-line' },
                { section: 'roles', labelKey: 'admin_nav_roles', labelFallback: 'Roles', icon: 'ri-shield-user-line' },
                { section: 'shares', labelKey: 'shared_links', labelFallback: 'Shared links', icon: 'ri-links-line' },
                { section: 'logs', labelKey: 'admin_nav_logs', labelFallback: 'Logs', icon: 'ri-file-list-3-line' },
                { section: 'settings', labelKey: 'admin_nav_settings', labelFallback: 'Settings', icon: 'ri-settings-3-line' },
                { section: 'system', labelKey: 'admin_nav_system', labelFallback: 'System', icon: 'ri-information-line' }
            ].filter((item) => item.section === 'settings' ? settingsAllowed : usersAllowed),
            sectionMeta: {
                users: {
                    labelKey: 'admin_nav_users',
                    labelFallback: 'Users',
                    descriptionKey: 'admin_desc_users',
                    descriptionFallback: 'Create users, assign groups, and inspect effective permissions.'
                },
                groups: {
                    labelKey: 'admin_nav_groups',
                    labelFallback: 'Groups',
                    descriptionKey: 'admin_desc_groups',
                    descriptionFallback: 'Bundle roles into reusable groups.'
                },
                roles: {
                    labelKey: 'admin_nav_roles',
                    labelFallback: 'Roles',
                    descriptionKey: 'admin_desc_roles',
                    descriptionFallback: 'Define role permission sets used across the system.'
                },
                shares: {
                    labelKey: 'shared_links',
                    labelFallback: 'Shared links',
                    descriptionKey: 'admin_desc_shares',
                    descriptionFallback: 'See what accounts have made public, and stop links.'
                },
                logs: {
                    labelKey: 'admin_nav_logs',
                    labelFallback: 'Audit Logs',
                    descriptionKey: 'admin_desc_logs',
                    descriptionFallback: 'Filter, paginate, and export activity logs.'
                },
                settings: {
                    labelKey: 'admin_nav_settings',
                    labelFallback: 'Settings',
                    descriptionKey: 'admin_desc_settings',
                    descriptionFallback: 'Configure email, sharing, governance, and security controls.'
                },
                system: {
                    labelKey: 'admin_nav_system',
                    labelFallback: 'System Info',
                    descriptionKey: 'admin_desc_system',
                    descriptionFallback: 'Inspect runtime and environment details.'
                }
            }
        };
    },
    computed: {
        activeLabel() {
            const meta = this.sectionMeta[this.activeSection];
            if (!meta) return this.t('admin_console', 'Admin');
            return this.t(meta.labelKey, meta.labelFallback);
        },
        activeDescription() {
            const meta = this.sectionMeta[this.activeSection];
            if (!meta) return '';
            return this.t(meta.descriptionKey, meta.descriptionFallback);
        }
    },
    watch: {
        activeLabel: { immediate: true, handler(label) { document.title = `${label} - eXtplorer`; } }
    },
    mounted() {
        this.applyHash();
        window.addEventListener('hashchange', this.applyHash);
        window.addEventListener('beforeunload', this.warnBeforeUnload);
        // Back closes the open menu on phones instead of changing the section behind it.
        const drawer = document.getElementById('adminSidebarOffcanvas');
        drawer.addEventListener('show.bs.offcanvas', () => window.history.pushState({ drawer: true }, ''));
        drawer.addEventListener('hidden.bs.offcanvas', () => { if (window.history.state?.drawer) window.history.back(); });
        window.addEventListener('popstate', this.closeMobileNav);
    },
    beforeUnmount() {
        window.removeEventListener('hashchange', this.applyHash);
        window.removeEventListener('popstate', this.closeMobileNav);
        window.removeEventListener('beforeunload', this.warnBeforeUnload);
    },
    methods: {
        async applyHash() {
            const raw = (window.location.hash || '').replace(/^#/, '');
            if (!raw) {
                // Without an own entry in the history, Back leaves the console.
                this.navigate(this.navItems[0].section, null, true);
                return;
            }

            const parts = raw.split('/').filter(Boolean);
            const section = parts[0];
            const tab = parts[1] || null;

            const validSections = this.navItems.map((i) => i.section);
            const nextSection = validSections.includes(section) ? section : this.navItems[0].section;

            if (nextSection !== this.activeSection && !(await this.confirmDiscard())) {
                this.updateHash();
                return;
            }

            if (nextSection === 'settings' && tab) {
                this.activeSettingsTab = tab;
            }

            this.activeSection = nextSection;
        },
        hasUnsavedChanges() {
            const section = this.$refs[this.activeSection];
            return Boolean(section && (section.settingsDirty || section.hasUnsavedChanges?.()));
        },
        warnBeforeUnload(event) {
            if (this.hasUnsavedChanges()) event.preventDefault();
        },
        closeMobileNav() {
            if (typeof window === 'undefined' || window.innerWidth >= 992) return;
            const el = document.getElementById('adminSidebarOffcanvas');
            const instance = el && window.bootstrap ? window.bootstrap.Offcanvas.getInstance(el) : null;
            if (instance) instance.hide();
        },
        async navigate(section, tab = null, replace = false) {
            if (!this.navItems.some((item) => item.section === section)) return;
            if (section !== this.activeSection && !(await this.confirmDiscard())) return;
            this.activeSection = section;
            if (section === 'settings' && tab) {
                this.activeSettingsTab = tab;
            }
            this.updateHash(replace);
            this.closeMobileNav();
        },
        handleSettingsTabChange(tab) {
            this.activeSettingsTab = tab || 'email';
            this.updateHash();
        },
        updateHash(replace = false) {
            let nextHash = `#${this.activeSection}`;
            if (this.activeSection === 'settings' && this.activeSettingsTab) {
                nextHash += `/${this.activeSettingsTab}`;
            }
            if (window.location.hash !== nextHash) {
                // The entry of the open menu becomes the one of the chosen section.
                if (replace || window.history.state?.drawer) window.history.replaceState(null, '', nextHash);
                else window.location.hash = nextHash;
            }
        },
        setTheme(mode) {
            this.theme = mode;
            try { localStorage.setItem('extplorer_theme', mode); } catch (e) { /* ignore */ }
            const resolved = mode === 'auto'
                ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                : mode;
            document.documentElement.setAttribute('data-bs-theme', resolved);
        },
        logout() {
            const form = document.createElement('form');
            form.method = 'post';
            form.action = Api.route('logout');
            const token = document.createElement('input');
            token.type = 'hidden';
            token.name = window.csrfTokenName;
            token.value = window.csrfHash;
            form.appendChild(token);
            document.body.appendChild(form);
            form.submit();
        }
    }
};
