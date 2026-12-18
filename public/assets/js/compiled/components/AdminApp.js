const AdminApp = {
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode } = _Vue

const _hoisted_1 = { class: "admin-page" }
const _hoisted_2 = ["aria-label"]
const _hoisted_3 = { class: "offcanvas-header d-lg-none" }
const _hoisted_4 = { class: "fw-semibold" }
const _hoisted_5 = ["aria-label"]
const _hoisted_6 = { class: "admin-sidebar-header d-none d-lg-block" }
const _hoisted_7 = { class: "fw-semibold" }
const _hoisted_8 = { class: "small text-muted" }
const _hoisted_9 = { class: "offcanvas-body admin-sidebar-body" }
const _hoisted_10 = { class: "nav flex-column admin-sidebar-nav" }
const _hoisted_11 = ["onClick"]
const _hoisted_12 = { class: "admin-sidebar-footer small text-muted" }
const _hoisted_13 = { class: "fw-semibold text-body" }
const _hoisted_14 = { class: "admin-main" }
const _hoisted_15 = { class: "admin-mobile-bar d-flex d-lg-none align-items-center gap-2 px-3 py-2 border-bottom bg-body" }
const _hoisted_16 = ["aria-label"]
const _hoisted_17 = { class: "fw-semibold text-truncate" }
const _hoisted_18 = { class: "admin-main-header border-bottom" }
const _hoisted_19 = { class: "min-w-0" }
const _hoisted_20 = { class: "h5 mb-1" }
const _hoisted_21 = { class: "small text-muted" }
const _hoisted_22 = { class: "d-flex gap-2" }
const _hoisted_23 = ["href"]
const _hoisted_24 = { class: "admin-main-body" }

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, normalizeClass: _normalizeClass, withModifiers: _withModifiers, resolveComponent: _resolveComponent, createBlock: _createBlock, createCommentVNode: _createCommentVNode } = _Vue

    const _component_admin_users = _resolveComponent("admin-users")
    const _component_admin_groups = _resolveComponent("admin-groups")
    const _component_admin_roles = _resolveComponent("admin-roles")
    const _component_admin_logs = _resolveComponent("admin-logs")
    const _component_admin_settings = _resolveComponent("admin-settings")
    const _component_admin_system = _resolveComponent("admin-system")

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _createElementVNode("aside", {
        class: "admin-sidebar border-end offcanvas-lg offcanvas-start",
        id: "adminSidebarOffcanvas",
        tabindex: "-1",
        "aria-label": t('admin_console', 'Admin Console')
      }, [
        _createElementVNode("div", _hoisted_3, [
          _createElementVNode("div", _hoisted_4, _toDisplayString(t('admin_console', 'Admin Console')), 1 /* TEXT */),
          _createElementVNode("button", {
            type: "button",
            class: "btn-close",
            "data-bs-dismiss": "offcanvas",
            "data-bs-target": "#adminSidebarOffcanvas",
            "aria-label": t('close', 'Close')
          }, null, 8 /* PROPS */, _hoisted_5)
        ]),
        _createElementVNode("div", _hoisted_6, [
          _createElementVNode("div", _hoisted_7, _toDisplayString(t('admin_console', 'Admin Console')), 1 /* TEXT */),
          _createElementVNode("div", _hoisted_8, _toDisplayString(t('app_name', 'eXtplorer 3')), 1 /* TEXT */)
        ]),
        _createElementVNode("div", _hoisted_9, [
          _createElementVNode("nav", _hoisted_10, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(navItems, (item) => {
              return (_openBlock(), _createElementBlock("a", {
                key: item.section,
                href: "#",
                class: _normalizeClass(["nav-link d-flex align-items-center gap-2", { active: activeSection === item.section }]),
                onClick: _withModifiers($event => (navigate(item.section, item.section === 'settings' ? activeSettingsTab : null)), ["prevent"])
              }, [
                _createElementVNode("i", {
                  class: _normalizeClass(item.icon),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */),
                _createElementVNode("span", null, _toDisplayString(t(item.labelKey, item.labelFallback)), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_11))
            }), 128 /* KEYED_FRAGMENT */))
          ]),
          _createElementVNode("div", _hoisted_12, [
            _createElementVNode("div", null, _toDisplayString(t('admin_signed_in_as', 'Signed in as')), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_13, _toDisplayString(currentUsername), 1 /* TEXT */)
          ])
        ])
      ], 8 /* PROPS */, _hoisted_2),
      _createElementVNode("main", _hoisted_14, [
        _createElementVNode("div", _hoisted_15, [
          _createElementVNode("button", {
            type: "button",
            class: "btn btn-outline-secondary btn-sm",
            "data-bs-toggle": "offcanvas",
            "data-bs-target": "#adminSidebarOffcanvas",
            "aria-label": t('menu', 'Menu')
          }, [...(_cache[0] || (_cache[0] = [
            _createElementVNode("i", {
              class: "ri-menu-line",
              "aria-hidden": "true"
            }, null, -1 /* CACHED */)
          ]))], 8 /* PROPS */, _hoisted_16),
          _createElementVNode("span", _hoisted_17, _toDisplayString(t('admin_console', 'Admin Console')), 1 /* TEXT */)
        ]),
        _createElementVNode("div", _hoisted_18, [
          _createElementVNode("div", _hoisted_19, [
            _createElementVNode("h1", _hoisted_20, _toDisplayString(activeLabel), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_21, _toDisplayString(activeDescription), 1 /* TEXT */)
          ]),
          _createElementVNode("div", _hoisted_22, [
            _createElementVNode("a", {
              class: "btn btn-outline-secondary btn-sm btn-icon-label text-nowrap",
              href: baseUrl
            }, [
              _cache[1] || (_cache[1] = _createElementVNode("i", {
                class: "ri-arrow-left-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", null, _toDisplayString(t('admin_back_to_file_manager', 'Back to File Manager')), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_23)
          ])
        ]),
        _createElementVNode("div", _hoisted_24, [
          (activeSection === 'users')
            ? (_openBlock(), _createBlock(_component_admin_users, {
                key: 0,
                ref: "users"
              }, null, 512 /* NEED_PATCH */))
            : (activeSection === 'groups')
              ? (_openBlock(), _createBlock(_component_admin_groups, {
                  key: 1,
                  ref: "groups"
                }, null, 512 /* NEED_PATCH */))
              : (activeSection === 'roles')
                ? (_openBlock(), _createBlock(_component_admin_roles, {
                    key: 2,
                    ref: "roles"
                  }, null, 512 /* NEED_PATCH */))
                : (activeSection === 'logs')
                  ? (_openBlock(), _createBlock(_component_admin_logs, {
                      key: 3,
                      ref: "logs"
                    }, null, 512 /* NEED_PATCH */))
                  : (activeSection === 'settings')
                    ? (_openBlock(), _createBlock(_component_admin_settings, {
                        key: 4,
                        ref: "settings",
                        "initial-tab": activeSettingsTab,
                        "on-tab-change": handleSettingsTabChange
                      }, null, 8 /* PROPS */, ["initial-tab", "on-tab-change"]))
                    : (activeSection === 'system')
                      ? (_openBlock(), _createBlock(_component_admin_system, {
                          key: 5,
                          ref: "system"
                        }, null, 512 /* NEED_PATCH */))
                      : _createCommentVNode("v-if", true)
        ])
      ])
    ]))
  }
}
})(Vue),
    data() {
        const permissions = window.userPermissions || [];
        const usersAllowed = permissions.includes('*') || permissions.includes('admin_users');
        const settingsAllowed = permissions.includes('*') || permissions.includes('admin_settings');
        return {
            baseUrl: Api.route(''),
            currentUsername: window.username || '',
            activeSection: usersAllowed ? 'users' : 'settings',
            activeSettingsTab: 'email',
            navItems: [
                { section: 'users', labelKey: 'admin_nav_users', labelFallback: 'Users', icon: 'ri-user-line' },
                { section: 'groups', labelKey: 'admin_nav_groups', labelFallback: 'Groups', icon: 'ri-team-line' },
                { section: 'roles', labelKey: 'admin_nav_roles', labelFallback: 'Roles', icon: 'ri-shield-user-line' },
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
    mounted() {
        this.applyHash();
        window.addEventListener('hashchange', this.applyHash);
    },
    beforeUnmount() {
        window.removeEventListener('hashchange', this.applyHash);
    },
    methods: {
        t(key, fallback = '') {
            const value = i18n.t(key);
            if (value === key) {
                return fallback || key;
            }
            return value;
        },
        applyHash() {
            const raw = (window.location.hash || '').replace(/^#/, '');
            if (!raw) {
                this.navigate(this.navItems[0].section);
                return;
            }

            const parts = raw.split('/').filter(Boolean);
            const section = parts[0];
            const tab = parts[1] || null;

            const validSections = this.navItems.map((i) => i.section);
            const nextSection = validSections.includes(section) ? section : this.navItems[0].section;

            if (nextSection === 'settings' && tab) {
                this.activeSettingsTab = tab;
            }

            this.activeSection = nextSection;
        },
        closeMobileNav() {
            if (typeof window === 'undefined' || window.innerWidth >= 992) return;
            const el = document.getElementById('adminSidebarOffcanvas');
            const instance = el && window.bootstrap ? window.bootstrap.Offcanvas.getInstance(el) : null;
            if (instance) instance.hide();
        },
        navigate(section, tab = null) {
            if (!this.navItems.some((item) => item.section === section)) return;
            this.activeSection = section;
            if (section === 'settings' && tab) {
                this.activeSettingsTab = tab;
            }
            this.updateHash();
            this.closeMobileNav();
        },
        handleSettingsTabChange(tab) {
            this.activeSettingsTab = tab || 'email';
            this.updateHash();
        },
        updateHash() {
            let nextHash = `#${this.activeSection}`;
            if (this.activeSection === 'settings' && this.activeSettingsTab) {
                nextHash += `/${this.activeSettingsTab}`;
            }
            if (window.location.hash !== nextHash) {
                window.location.hash = nextHash;
            }
        }
    }
};
