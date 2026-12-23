const AdminApp = {
    mixins: [AdminShared],
    render: ((Vue) => {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = { class: "admin-page" }
const _hoisted_2 = ["aria-label"]
const _hoisted_3 = { class: "offcanvas-header d-lg-none" }
const _hoisted_4 = { class: "fw-semibold" }
const _hoisted_5 = ["aria-label"]
const _hoisted_6 = { class: "admin-sidebar-header d-none d-lg-block" }
const _hoisted_7 = ["href", "aria-label"]
const _hoisted_8 = ["src"]
const _hoisted_9 = { class: "admin-sidebar-kicker mt-1" }
const _hoisted_10 = { class: "offcanvas-body admin-sidebar-body" }
const _hoisted_11 = ["aria-label"]
const _hoisted_12 = ["href", "aria-current", "onClick"]
const _hoisted_13 = { class: "admin-sidebar-footer small" }
const _hoisted_14 = { class: "fw-semibold" }
const _hoisted_15 = { class: "admin-main" }
const _hoisted_16 = { class: "admin-mobile-bar d-flex d-lg-none align-items-center gap-2 px-3 py-2 border-bottom bg-body" }
const _hoisted_17 = ["aria-label"]
const _hoisted_18 = ["src"]
const _hoisted_19 = ["src"]
const _hoisted_20 = { class: "fw-semibold text-truncate ms-1 d-none d-sm-inline" }
const _hoisted_21 = { class: "admin-main-header border-bottom" }
const _hoisted_22 = { class: "min-w-0" }
const _hoisted_23 = {
  class: "h5 mb-1",
  id: "adminSectionTitle"
}
const _hoisted_24 = { class: "small text-muted" }
const _hoisted_25 = { class: "d-flex gap-2 align-items-center" }
const _hoisted_26 = ["href"]
const _hoisted_27 = { class: "dropdown" }
const _hoisted_28 = ["aria-label"]
const _hoisted_29 = { class: "d-none d-sm-inline ms-1" }
const _hoisted_30 = { class: "dropdown-menu dropdown-menu-end shadow" }
const _hoisted_31 = ["href"]
const _hoisted_32 = { class: "dropdown-header" }
const _hoisted_33 = ["aria-pressed", "onClick"]
const _hoisted_34 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_35 = ["aria-pressed", "onClick"]
const _hoisted_36 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_37 = ["aria-pressed", "onClick"]
const _hoisted_38 = {
  key: 0,
  class: "ri-check-line ms-auto",
  "aria-hidden": "true"
}
const _hoisted_39 = ["onClick"]
const _hoisted_40 = { class: "admin-main-body" }

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, normalizeClass: _normalizeClass, withModifiers: _withModifiers, createTextVNode: _createTextVNode, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createBlock: _createBlock } = _Vue

    const _component_admin_users = _resolveComponent("admin-users")
    const _component_admin_groups = _resolveComponent("admin-groups")
    const _component_admin_roles = _resolveComponent("admin-roles")
    const _component_admin_shares = _resolveComponent("admin-shares")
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
          _createElementVNode("a", {
            class: "admin-sidebar-brand",
            href: baseUrl,
            "aria-label": t('admin_back_to_file_manager', 'Back to File Manager')
          }, [
            _createElementVNode("img", {
              src: baseUrl + 'logo-compact-dark.svg',
              class: "admin-sidebar-brand-logo",
              width: "136",
              height: "34",
              alt: "eXtplorer 3"
            }, null, 8 /* PROPS */, _hoisted_8)
          ], 8 /* PROPS */, _hoisted_7),
          _createElementVNode("div", _hoisted_9, _toDisplayString(t('admin_console', 'Admin Console')), 1 /* TEXT */)
        ]),
        _createElementVNode("div", _hoisted_10, [
          _createElementVNode("nav", {
            class: "nav flex-column admin-sidebar-nav",
            "aria-label": t('admin_navigation', 'Admin sections')
          }, [
            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(navItems, (item) => {
              return (_openBlock(), _createElementBlock("a", {
                key: item.section,
                href: '#' + item.section,
                class: _normalizeClass(["nav-link d-flex align-items-center gap-2", { active: activeSection === item.section }]),
                "aria-current": activeSection === item.section ? 'page' : null,
                onClick: _withModifiers($event => (navigate(item.section, item.section === 'settings' ? activeSettingsTab : null)), ["prevent"])
              }, [
                _createElementVNode("i", {
                  class: _normalizeClass(item.icon),
                  "aria-hidden": "true"
                }, null, 2 /* CLASS */),
                _createElementVNode("span", null, _toDisplayString(t(item.labelKey, item.labelFallback)), 1 /* TEXT */)
              ], 10 /* CLASS, PROPS */, _hoisted_12))
            }), 128 /* KEYED_FRAGMENT */))
          ], 8 /* PROPS */, _hoisted_11),
          _createElementVNode("div", _hoisted_13, [
            _createElementVNode("div", null, _toDisplayString(t('admin_signed_in_as', 'Signed in as')), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_14, _toDisplayString(currentUsername), 1 /* TEXT */)
          ])
        ])
      ], 8 /* PROPS */, _hoisted_2),
      _createElementVNode("main", _hoisted_15, [
        _createElementVNode("div", _hoisted_16, [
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
          ]))], 8 /* PROPS */, _hoisted_17),
          _createElementVNode("img", {
            src: baseUrl + 'logo-compact.svg',
            class: "admin-mobile-logo brand-logo-light",
            width: "112",
            height: "28",
            alt: "eXtplorer 3"
          }, null, 8 /* PROPS */, _hoisted_18),
          _createElementVNode("img", {
            src: baseUrl + 'logo-compact-dark.svg',
            class: "admin-mobile-logo brand-logo-dark",
            width: "112",
            height: "28",
            alt: "eXtplorer 3"
          }, null, 8 /* PROPS */, _hoisted_19),
          _createElementVNode("span", _hoisted_20, _toDisplayString(t('admin_console', 'Admin Console')), 1 /* TEXT */)
        ]),
        _createElementVNode("div", _hoisted_21, [
          _createElementVNode("div", _hoisted_22, [
            _createElementVNode("h1", _hoisted_23, _toDisplayString(activeLabel), 1 /* TEXT */),
            _createElementVNode("div", _hoisted_24, _toDisplayString(activeDescription), 1 /* TEXT */)
          ]),
          _createElementVNode("div", _hoisted_25, [
            _createElementVNode("a", {
              class: "btn btn-outline-secondary btn-sm btn-icon-label text-nowrap",
              href: baseUrl
            }, [
              _cache[1] || (_cache[1] = _createElementVNode("i", {
                class: "ri-arrow-left-line",
                "aria-hidden": "true"
              }, null, -1 /* CACHED */)),
              _createElementVNode("span", null, _toDisplayString(t('admin_back_to_file_manager', 'Back to File Manager')), 1 /* TEXT */)
            ], 8 /* PROPS */, _hoisted_26),
            _createElementVNode("div", _hoisted_27, [
              _createElementVNode("button", {
                class: "btn btn-outline-secondary btn-sm dropdown-toggle",
                type: "button",
                "data-bs-toggle": "dropdown",
                "aria-label": t('user_menu', 'User menu') + ': ' + currentUsername,
                "data-testid": "admin-user-menu"
              }, [
                _cache[2] || (_cache[2] = _createElementVNode("i", {
                  class: "ri-user-line",
                  "aria-hidden": "true"
                }, null, -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_29, _toDisplayString(currentUsername), 1 /* TEXT */)
              ], 8 /* PROPS */, _hoisted_28),
              _createElementVNode("ul", _hoisted_30, [
                _createElementVNode("li", null, [
                  _createElementVNode("a", {
                    class: "dropdown-item",
                    href: baseUrl + '?open=profile'
                  }, [
                    _cache[3] || (_cache[3] = _createElementVNode("i", {
                      class: "ri-user-settings-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('profile_settings', 'Profile & Settings')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_31)
                ]),
                _cache[8] || (_cache[8] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("div", _hoisted_32, _toDisplayString(t('appearance', 'Appearance')), 1 /* TEXT */)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'light'}]),
                    "aria-pressed": theme === 'light' ? 'true' : 'false',
                    onClick: $event => (setTheme('light'))
                  }, [
                    _cache[4] || (_cache[4] = _createElementVNode("i", {
                      class: "ri-sun-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_light', 'Light')), 1 /* TEXT */),
                    (theme === 'light')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_34))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_33)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'dark'}]),
                    "aria-pressed": theme === 'dark' ? 'true' : 'false',
                    onClick: $event => (setTheme('dark'))
                  }, [
                    _cache[5] || (_cache[5] = _createElementVNode("i", {
                      class: "ri-moon-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_dark', 'Dark')), 1 /* TEXT */),
                    (theme === 'dark')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_36))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_35)
                ]),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: _normalizeClass(["dropdown-item d-flex align-items-center", {active: theme === 'auto'}]),
                    "aria-pressed": theme === 'auto' ? 'true' : 'false',
                    onClick: $event => (setTheme('auto'))
                  }, [
                    _cache[6] || (_cache[6] = _createElementVNode("i", {
                      class: "ri-computer-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('theme_auto', 'System Default')), 1 /* TEXT */),
                    (theme === 'auto')
                      ? (_openBlock(), _createElementBlock("i", _hoisted_38))
                      : _createCommentVNode("v-if", true)
                  ], 10 /* CLASS, PROPS */, _hoisted_37)
                ]),
                _cache[9] || (_cache[9] = _createElementVNode("li", null, [
                  _createElementVNode("hr", { class: "dropdown-divider" })
                ], -1 /* CACHED */)),
                _createElementVNode("li", null, [
                  _createElementVNode("button", {
                    type: "button",
                    class: "dropdown-item text-danger",
                    onClick: logout,
                    "data-testid": "admin-logout"
                  }, [
                    _cache[7] || (_cache[7] = _createElementVNode("i", {
                      class: "ri-logout-box-r-line me-2",
                      "aria-hidden": "true"
                    }, null, -1 /* CACHED */)),
                    _createTextVNode(_toDisplayString(t('logout', 'Logout')), 1 /* TEXT */)
                  ], 8 /* PROPS */, _hoisted_39)
                ])
              ])
            ])
          ])
        ]),
        _createElementVNode("div", _hoisted_40, [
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
                : (activeSection === 'shares')
                  ? (_openBlock(), _createBlock(_component_admin_shares, {
                      key: 3,
                      ref: "shares"
                    }, null, 512 /* NEED_PATCH */))
                  : (activeSection === 'logs')
                    ? (_openBlock(), _createBlock(_component_admin_logs, {
                        key: 4,
                        ref: "logs"
                      }, null, 512 /* NEED_PATCH */))
                    : (activeSection === 'settings')
                      ? (_openBlock(), _createBlock(_component_admin_settings, {
                          key: 5,
                          ref: "settings",
                          "initial-tab": activeSettingsTab,
                          "on-tab-change": handleSettingsTabChange
                        }, null, 8 /* PROPS */, ["initial-tab", "on-tab-change"]))
                      : (activeSection === 'system')
                        ? (_openBlock(), _createBlock(_component_admin_system, {
                            key: 6,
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
