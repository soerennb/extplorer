    <div id="app" v-cloak data-testid="app-shell">
        <a href="#contentArea" class="skip-link" @click.prevent="focusList">{{ t('skip_to_files') }}</a>
        <div class="visually-hidden" role="status" data-testid="announcement">{{ announcement }}</div>
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg navbar-dark app-navbar" :aria-label="t('primary_navigation') || 'File navigation'">
            <div class="container-fluid">
                <!-- Mobile Sidebar Toggle -->
                <button class="btn btn-outline-light btn-sm d-lg-none me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarOffcanvas" :aria-label="t('menu') + (newSharedFolders ? ', ' + t('folder_share_new_available') : '')" :class="{ 'has-news': newSharedFolders }">
                    <i class="ri-menu-line" aria-hidden="true"></i>
                </button>

                <a class="navbar-brand d-flex align-items-center" :href="routeBaseUrl" :aria-label="t('app_name') || 'eXtplorer 3'">
                    <img :src="baseUrl + 'logo-animated-dark.svg'" alt="eXtplorer 3" class="navbar-logo" width="136" height="34">
                </a>

                <button type="button" class="btn btn-link text-white text-decoration-none d-lg-none mobile-current-path me-auto"
                        @click="toggleMobileBreadcrumb"
                        :aria-expanded="mobileBreadcrumbOpen ? 'true' : 'false'"
                        aria-controls="mobileBreadcrumbPanel"
                        :title="store.isTrashMode ? (t('trash') || 'Recycle Bin') : (store.cwd || '/')"
                        :aria-label="(t('path') || 'Path') + ' ' + (store.isTrashMode ? (t('trash') || 'Recycle Bin') : (store.cwd || '/'))">
                    <span class="mobile-current-path-text">{{ breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder') }}</span>
                    <i v-if="!store.isTrashMode" class="ri-arrow-down-s-line ms-1" aria-hidden="true"></i>
                </button>

                <div class="d-flex align-items-center text-white me-3 desktop-path" data-testid="current-path">
                    <span class="me-2 text-white-50">{{ t('path') }}</span>
                    <nav :aria-label="t('path')" class="path-breadcrumb">
                        <ol class="breadcrumb mb-0">
                            <li class="breadcrumb-item">
                                <button type="button" class="link-light text-decoration-none breadcrumb-btn" @click="goToPath('')" :aria-label="t('root_folder')" :title="t('root_folder')"><i class="ri-hard-drive-2-line" aria-hidden="true"></i></button>
                            </li>
                            <li v-for="(crumb, idx) in pathCrumbs" :key="crumb.path" class="breadcrumb-item" :class="{active: idx === pathCrumbs.length - 1}">
                                <button type="button" class="link-light text-decoration-none breadcrumb-btn" :aria-current="idx === pathCrumbs.length - 1 ? 'location' : null" :aria-label="crumb.hidden ? displayPath(crumb.path) : null" :title="crumb.hidden ? displayPath(crumb.path) : crumb.name" @click="goToPath(crumb.path)">{{ crumb.name }}</button>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div v-if="!store.isTrashMode" class="me-3 navbar-search">
                    <div class="input-group input-group-sm">
                        <input id="navbarSearchInput" type="text" class="form-control bg-body-tertiary text-body border-secondary-subtle"
                               :placeholder="t('search_placeholder') || 'Search files...'"
                               :aria-label="t('search_files') || 'Search files'"
                               v-model="store.searchQuery"
                               @input="onSearchInput"
                               @keyup.enter="runSearch"
                               @keydown.esc.prevent="clearSearch">
                        <button v-if="store.searchQuery" class="btn btn-outline-secondary" type="button" @click="clearSearch" :aria-label="t('clear_search') || 'Clear search'" :title="t('clear_search') || 'Clear search'">
                            <i class="ri-close-line" aria-hidden="true"></i>
                        </button>
                        <button class="btn btn-outline-secondary" type="button" @click="runSearch" :aria-label="t('search_files') || 'Search files'">
                            <i class="ri-search-line" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-2 navbar-nav-tools">
                    <button class="btn btn-outline-light btn-sm btn-icon-label d-none d-sm-inline-flex" @click="goUp" :disabled="store.isLoading || (!store.cwd && !store.isTrashMode)" :aria-label="store.isTrashMode ? trashReturnLabel : t('up')" :title="store.isTrashMode ? trashReturnLabel : t('up')" data-testid="go-up">
                        <i :class="store.isTrashMode ? 'ri-arrow-left-s-line' : 'ri-arrow-up-line'" aria-hidden="true"></i><span class="d-none d-xl-inline">{{ store.isTrashMode ? trashReturnLabel : t('up') }}</span>
                    </button>
                    <button v-if="!store.isTrashMode" class="btn btn-outline-light btn-sm d-inline-flex d-lg-none align-items-center" type="button" @click="openMobileSearch" :aria-label="t('search_files') || 'Search files'" :title="t('search_files') || 'Search files'">
                        <i class="ri-search-line" aria-hidden="true"></i>
                    </button>
                    <button class="btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center" @click="reload" :aria-label="t('refresh') || 'Refresh'" :title="t('refresh') || 'Refresh'">
                        <i class="ri-refresh-line" aria-hidden="true"></i>
                    </button>
                    <button class="btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center" @click="openCommandPalette" :aria-label="t('command_palette')" :title="commandPaletteTooltip">
                        <i class="ri-command-line d-xl-none" aria-hidden="true"></i><span class="d-none d-xl-inline text-nowrap">{{ shortcutModifier }}+K</span>
                    </button>
                    <div class="btn-group btn-group-sm d-none d-sm-flex" role="group" :aria-label="t('view_mode') || 'View mode'">
                        <button class="btn btn-outline-light" :class="{active: store.viewMode === 'grid'}" @click="setViewMode('grid')" :aria-label="t('grid_view') || 'Grid view'" :aria-pressed="store.viewMode === 'grid'">
                            <i class="ri-grid-fill" aria-hidden="true"></i>
                        </button>
                        <button class="btn btn-outline-light" :class="{active: store.viewMode === 'list'}" @click="setViewMode('list')" :aria-label="t('list_view') || 'List view'" :aria-pressed="store.viewMode === 'list'">
                            <i class="ri-list-check" aria-hidden="true"></i>
                        </button>
                    </div>

	                    <div class="dropdown">
                        <button class="btn btn-outline-light btn-sm ms-2 dropdown-toggle" type="button" data-bs-toggle="dropdown" :aria-label="t('user_menu') || 'User menu'" data-testid="user-menu">
                            <i class="ri-user-line" aria-hidden="true"></i>
                        </button>
                        <ul class="dropdown-menu dropdown-menu-end shadow">
	                            <li><a class="dropdown-item" :href="routeBaseUrl + '?open=profile'" @click.prevent="openProfile"><i class="ri-user-settings-line me-2"></i>{{ t('profile_settings') || 'Profile & Settings' }}</a></li>
                            <li v-if="isAdmin"><a class="dropdown-item" :href="routeBaseUrl + 'admin'"><i class="ri-settings-3-line me-2"></i>{{ t('admin_console') || 'Admin Console' }}</a></li>
                            <li><button type="button" class="dropdown-item" @click="openSharedLinks" data-testid="open-shared-links"><i class="ri-links-line me-2" aria-hidden="true"></i>{{ t('shared_links') || 'Shared links' }}</button></li>
                            <li v-if="webdavEnabled"><button type="button" class="dropdown-item" @click="showWebDav" data-testid="open-webdav"><i class="ri-link me-2" aria-hidden="true"></i>{{ t('webdav_connect') }}</button></li>
                            <li v-if="installable"><button type="button" class="dropdown-item" @click="installApp" data-testid="install-app"><i class="ri-download-line me-2" aria-hidden="true"></i>{{ t('app_install') }}</button></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" @click="openHelp"><i class="ri-question-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('help') || 'Help' }} &amp; {{ t('keyboard_shortcuts') || 'Keyboard shortcuts' }}</span><kbd class="ms-3">?</kbd></button></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><div class="dropdown-header">{{ t('appearance') || 'Appearance' }}</div></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'light'}" :aria-pressed="theme === 'light' ? 'true' : 'false'" @click="setTheme('light')">
                                <i class="ri-sun-line me-2" aria-hidden="true"></i>{{ t('theme_light') }}<i v-if="theme === 'light'" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'dark'}" :aria-pressed="theme === 'dark' ? 'true' : 'false'" @click="setTheme('dark')">
                                <i class="ri-moon-line me-2" aria-hidden="true"></i>{{ t('theme_dark') }}<i v-if="theme === 'dark'" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button></li>
                            <li><button type="button" class="dropdown-item d-flex align-items-center" :class="{active: theme === 'auto'}" :aria-pressed="theme === 'auto' ? 'true' : 'false'" @click="setTheme('auto')">
                                <i class="ri-computer-line me-2" aria-hidden="true"></i>{{ t('theme_auto') }}<i v-if="theme === 'auto'" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button></li>
                            <li><hr class="dropdown-divider"></li>
                            <li v-if="externalLogoutEnabled"><button type="button" class="dropdown-item" @click="logout(true)" data-testid="provider-logout"><i class="ri-logout-box-r-line me-2" aria-hidden="true"></i>{{ t('external_logout_title') }}</button></li>
                            <li><button type="button" class="dropdown-item text-danger" @click="logout" data-testid="logout"><i class="ri-logout-box-r-line me-2" aria-hidden="true"></i>{{ t('logout') || 'Logout' }}</button></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>

        <div v-show="mobileBreadcrumbOpen && !store.isTrashMode" id="mobileBreadcrumbPanel" class="mobile-breadcrumb-panel d-lg-none border-bottom bg-body px-3 py-2">
            <nav :aria-label="t('path') || 'Path'">
                <ol class="breadcrumb mb-0 flex-wrap">
                    <li class="breadcrumb-item">
                        <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none" @click="goToPath(''); mobileBreadcrumbOpen = false">
                            <i class="ri-hard-drive-2-line me-1" aria-hidden="true"></i>{{ t('root_folder') || 'Root folder' }}
                        </button>
                    </li>
                    <li v-for="(crumb, idx) in breadcrumbs" :key="crumb.path" class="breadcrumb-item" :class="{active: idx === breadcrumbs.length - 1}">
                        <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none" :aria-current="idx === breadcrumbs.length - 1 ? 'location' : null" @click="goToPath(crumb.path); mobileBreadcrumbOpen = false">{{ crumb.name }}</button>
                    </li>
                </ol>
            </nav>
        </div>

        <div v-if="commandPaletteOpen" class="command-palette-backdrop" @mousedown.self="closeCommandPalette()">
            <section class="command-palette" role="dialog" aria-modal="true" :aria-label="t('command_palette')">
                <div class="command-palette-search input-group input-group-lg">
                    <span class="input-group-text bg-transparent border-0">
                        <i class="ri-search-line" aria-hidden="true"></i>
                    </span>
                    <input
                        ref="commandPaletteInput"
                        id="commandPaletteSearch"
                        name="command_palette_search"
                        type="text"
                        class="form-control border-0 shadow-none"
                        v-model="commandPaletteQuery"
                        autocomplete="off"
                        :placeholder="t('command_palette_placeholder')"
                        :aria-label="t('command_palette')"
                        role="combobox"
                        aria-autocomplete="list"
                        aria-controls="commandPaletteList"
                        :aria-expanded="filteredCommandActions.length ? 'true' : 'false'"
                        :aria-activedescendant="commandPaletteActiveId"
                        @keydown.down.prevent="moveCommandSelection(1)"
                        @keydown.up.prevent="moveCommandSelection(-1)"
                        @keydown.enter.prevent="runSelectedCommand"
                        @keydown.esc.prevent="closeCommandPalette()"
                    >
                    <button type="button" class="btn btn-link text-secondary text-decoration-none" @click="closeCommandPalette()" :aria-label="t('close') || 'Close'">
                        <i class="ri-close-line" aria-hidden="true"></i>
                    </button>
                </div>
                <div id="commandPaletteList" class="command-palette-list py-1" role="listbox">
                    <button
                        v-for="(command, index) in filteredCommandActions"
                        :key="command.id"
                        :id="'command-option-' + command.id"
                        type="button"
                        role="option"
                        class="command-palette-item"
                        :class="{ active: index === commandPaletteSelectedIndex }"
                        :aria-selected="index === commandPaletteSelectedIndex ? 'true' : 'false'"
                        :disabled="!command.enabled"
                        @mouseenter="commandPaletteSelectedIndex = index"
                        @click="runCommand(command)"
                    >
                        <span class="command-palette-icon"><i :class="command.icon" aria-hidden="true"></i></span>
                        <span class="flex-grow-1">
                            <span class="d-block fw-semibold">{{ command.label }}</span>
                            <span v-if="!command.enabled && command.reason" class="d-block small text-muted">{{ command.reason }}</span>
                        </span>
                        <kbd v-if="command.shortcut" class="command-palette-shortcut">{{ command.shortcut }}</kbd>
                    </button>
                    <div v-if="filteredCommandActions.length === 0" class="text-center text-muted small py-4">
                        {{ t('command_no_results') }}
                    </div>
                </div>
                <div v-if="commandPaletteHiddenUnavailable > 0" class="command-palette-footnote small text-muted border-top px-3 py-2">
                    {{ t('command_unavailable_hidden', { count: commandPaletteHiddenUnavailable }) || (commandPaletteHiddenUnavailable + ' unavailable commands hidden — type to search all') }}
                </div>
            </section>
        </div>

        <!-- Toolbar -->
        <div class="bg-body-tertiary border-bottom p-2 d-flex gap-1 gap-md-2 align-items-center flex-wrap app-toolbar" :class="{ 'is-selecting': store.selectionMode }">
            <template v-if="!store.isTrashMode">
                <div v-if="permitted('new-folder')" class="btn-group d-none d-sm-inline-flex app-toolbar-new">
                    <button class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('new-folder')" :disabled="!can('new-folder')" :title="store.cwd ? t('new_folder') : t('new_folder_select_target')" data-testid="create-folder">
                        <i class="ri-folder-add-line" aria-hidden="true"></i><span class="d-none d-md-inline">{{ t('new_folder') }}</span>
                    </button>
                    <button v-if="permitted('new-file')" type="button" class="btn btn-outline-secondary btn-sm dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" :disabled="!can('new-file')" :aria-label="t('new_menu')" :title="t('new_menu')" data-testid="toolbar-new"></button>
                    <ul v-if="permitted('new-file')" class="dropdown-menu shadow">
                        <li><button type="button" class="dropdown-item" @click="run('new-folder')"><i class="ri-folder-add-line me-2" aria-hidden="true"></i>{{ t('new_folder') }}</button></li>
                        <li><button type="button" class="dropdown-item" @click="run('new-file')" data-testid="toolbar-new-file"><i class="ri-file-add-line me-2" aria-hidden="true"></i>{{ t('new_text_file') }}</button></li>
                    </ul>
                </div>
                <button v-if="permitted('upload')" class="btn btn-primary btn-sm btn-icon-label app-toolbar-primary" @click="run('upload')" :disabled="!can('upload')" :title="canUploadHere ? t('upload') : t('upload_select_target_folder')" data-testid="upload">
                    <i class="ri-upload-cloud-2-line" aria-hidden="true"></i><span>{{ t('upload') }}</span>
                </button>
                <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label selection-mode-toggle" :class="{ active: store.selectionMode }" @click="store.toggleSelectionMode()" :aria-pressed="store.selectionMode ? 'true' : 'false'" :title="store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')" data-testid="selection-mode-toggle">
                    <i :class="store.selectionMode ? 'ri-checkbox-multiple-fill' : 'ri-checkbox-multiple-line'" aria-hidden="true"></i><span class="d-none d-md-inline">{{ store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select') }}</span>
                </button>
                <button v-if="store.selectionMode" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="selectPage" :aria-label="t('select_all')" :title="t('select_all')" data-testid="select-page">
                    <i class="ri-check-double-line" aria-hidden="true"></i><span class="d-none d-md-inline">{{ t('select_all') }}</span>
                </button>

                <div class="vr mx-1 d-none d-sm-block"></div>

                <button v-if="permitted('paste')" class="btn btn-outline-success btn-sm btn-icon-label d-none d-sm-inline-flex" @click="run('paste')" :disabled="!can('paste')" :title="t('paste')">
                    <i class="ri-clipboard-line" aria-hidden="true"></i>
                    <span class="d-none d-md-inline">{{ t('paste') }}</span>
                    <span v-if="store.clipboard.items.length > 0" class="badge bg-success">{{ store.clipboard.items.length }}</span>
                </button>

                <div class="vr mx-1 d-none d-sm-block"></div>

                <div class="dropdown">
                    <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle" data-bs-toggle="dropdown" :aria-label="t('sort_by')" :title="t('sort_by')" data-testid="toolbar-sort">
                        <i :class="store.sortDesc ? 'ri-sort-desc' : 'ri-sort-asc'" aria-hidden="true"></i><span class="d-none d-xl-inline">{{ t('sort_by') }}</span>
                    </button>
                    <ul class="dropdown-menu shadow">
                        <li v-for="option in sortOptions" :key="option.key">
                            <button type="button" class="dropdown-item d-flex align-items-center" :aria-current="store.sortBy === option.key ? 'true' : null" @click="setSort(option.key)">
                                <span class="flex-grow-1">{{ t(option.label) }}</span>
                                <i v-if="store.sortBy === option.key" class="ms-3" :class="store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'" aria-hidden="true"></i>
                                <span v-if="store.sortBy === option.key" class="visually-hidden">{{ t(store.sortDesc ? 'sort_descending' : 'sort_ascending') }}</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <button data-testid="toolbar-details" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="toggleDetailsPane" :class="{active: detailsPaneOpen}" :aria-pressed="detailsPaneOpen" :title="t('details_pane')">
                    <i class="ri-layout-right-line" aria-hidden="true"></i> <span class="d-none d-xl-inline">{{ t('details') }}</span>
                </button>

                <!-- Overflow Menu -->
                <div class="dropdown app-toolbar-overflow d-none d-sm-inline-flex">
                    <button class="btn btn-outline-secondary btn-sm btn-icon-label dropdown-toggle" type="button" data-bs-toggle="dropdown" data-testid="toolbar-more-actions" :aria-label="t('more_actions') || 'More actions'">
                        <i class="ri-more-2-fill" aria-hidden="true"></i>
                        <span class="d-none">{{ t('more_actions') }}</span>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end shadow">
                        <li v-if="permitted('new-folder')" class="d-sm-none"><button type="button" class="dropdown-item" @click="run('new-folder')" :disabled="!can('new-folder')">
                            <i class="ri-folder-add-line me-2" aria-hidden="true"></i> {{ t('new_folder') }}
                        </button></li>
                        <li v-if="permitted('paste')" class="d-sm-none"><button type="button" class="dropdown-item" @click="run('paste')" :disabled="!can('paste')">
                            <i class="ri-clipboard-line me-2" aria-hidden="true"></i> {{ t('paste') }}
                        </button></li>
                        <template v-if="store.selectedItems.length > 0">
                        <li><div class="dropdown-header">{{ t('section_file') || 'File' }}</div></li>
                        <li><button type="button" class="dropdown-item" :disabled="!can('download')" @click="run('download')">
                            <i class="ri-download-line me-2" aria-hidden="true"></i> {{ t('download') }}
                        </button></li>
                        <li v-if="permitted('rename')"><button type="button" class="dropdown-item d-flex align-items-center" :disabled="!can('rename')" @click="run('rename')" data-testid="toolbar-rename">
                            <i class="ri-edit-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('rename') }}</span><kbd class="d-none d-sm-inline">F2</kbd>
                        </button></li>
                        <li v-if="permitted('share')"><button type="button" class="dropdown-item" :disabled="!can('share')" @click="run('share')">
                            <i class="ri-share-line me-2" aria-hidden="true"></i> {{ t('share') }}
                        </button></li>
                        <li v-if="permitted('perms')"><button type="button" class="dropdown-item" :disabled="!can('perms')" @click="run('perms')">
                            <i class="ri-lock-2-line me-2" aria-hidden="true"></i> {{ t('perms') }}
                        </button></li>
                        <li><button type="button" class="dropdown-item" :disabled="!can('properties')" @click="run('properties')">
                            <i class="ri-information-line me-2" aria-hidden="true"></i> {{ t('properties') }}
                        </button></li>
                        <li><hr class="dropdown-divider"></li>
                        <li v-if="permitted('archive') || permitted('extract')"><div class="dropdown-header">{{ t('section_archive') || 'Archive' }}</div></li>
                        <li v-if="permitted('archive')"><button type="button" class="dropdown-item" :disabled="!can('archive')" @click="run('archive')">
                            <i class="ri-file-zip-line me-2" aria-hidden="true"></i> {{ t('archive') }}
                        </button></li>
                        <li v-if="permitted('extract')"><button type="button" class="dropdown-item" :disabled="!can('extract')" @click="run('extract')">
                            <i class="ri-folder-zip-line me-2" aria-hidden="true"></i> {{ t('extract') }}
                        </button></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><div class="dropdown-header">{{ t('section_versions') }}</div></li>
                        <li><button type="button" class="dropdown-item" :disabled="!can('diff')" @click="run('diff')">
                            <i class="ri-git-merge-line me-2" aria-hidden="true"></i> {{ t('compare') || 'Compare' }}
                        </button></li>
                        <li><button type="button" class="dropdown-item" :disabled="!can('history')" @click="run('history')">
                            <i class="ri-history-line me-2" aria-hidden="true"></i> {{ t('version_history') }}
                        </button></li>
                        <li><hr class="dropdown-divider"></li>
                        </template>
                        <li v-else><p class="dropdown-item-text small text-muted mb-0">{{ t('select_first_hint') }}</p></li>
                        <li v-if="store.selectedItems.length === 0"><hr class="dropdown-divider"></li>
                        <li><div class="dropdown-header">{{ t('section_view') || 'View' }}</div></li>
                        <li><button type="button" class="dropdown-item d-flex align-items-center" :aria-pressed="store.showHidden ? 'true' : 'false'" @click="store.toggleHidden()">
                            <i class="me-2" :class="store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line'" aria-hidden="true"></i>
                            <span class="flex-grow-1">{{ t('show_hidden') }}</span>
                            <i v-if="store.showHidden" class="ri-check-line ms-2" aria-hidden="true"></i>
                        </button></li>
                    </ul>
                </div>
                <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label d-sm-none" @click="openMobileActions" data-testid="toolbar-more-actions-mobile" :aria-label="t('more_actions') || 'More actions'">
                    <i class="ri-more-2-fill" aria-hidden="true"></i><span>{{ t('more_short') }}</span>
                </button>
            </template>
            <template v-else>
                <div class="d-flex align-items-center text-danger-emphasis fw-bold me-auto">
                    <i class="ri-delete-bin-line me-2" aria-hidden="true"></i> {{ t('trash') || 'Recycle Bin' }}
                </div>
                <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label selection-mode-toggle" :class="{ active: store.selectionMode }" @click="store.toggleSelectionMode()" :aria-pressed="store.selectionMode ? 'true' : 'false'" :title="store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select')" data-testid="trash-selection-mode" v-if="permitted('restore')">
                    <i :class="store.selectionMode ? 'ri-checkbox-multiple-fill' : 'ri-checkbox-multiple-line'" aria-hidden="true"></i><span class="d-none d-md-inline">{{ store.selectionMode ? (t('done_selecting') || 'Done') : (t('select_multiple') || 'Select') }}</span>
                </button>
                <button v-if="store.selectionMode" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="selectPage" :aria-label="t('select_all')" :title="t('select_all')" data-testid="trash-select-page">
                    <i class="ri-check-double-line" aria-hidden="true"></i><span class="d-none d-md-inline">{{ t('select_all') }}</span>
                </button>
                <button v-if="permitted('delete')" class="btn btn-outline-danger btn-sm btn-icon-label" @click="emptyTrash" :disabled="store.trashItems.length === 0" data-testid="empty-trash">
                    <i class="ri-delete-bin-2-line" aria-hidden="true"></i><span>{{ t('empty_trash') || 'Empty Trash' }}</span>
                </button>
            </template>
        </div>

        <!-- Upload queue while its dialog is closed -->
        <div v-if="(store.uploadQueue.active || store.uploadQueue.failed > 0) && !store.uploadQueue.dialogOpen" class="upload-tray" role="region" :aria-label="t('upload_files')" data-testid="upload-tray">
            <template v-if="store.uploadQueue.active">
                <span class="upload-tray-text">{{ t('upload_tray_progress', { current: Math.min(store.uploadQueue.done + store.uploadQueue.failed + 1, store.uploadQueue.total), total: store.uploadQueue.total }) }} <strong>{{ store.uploadQueue.name }}</strong></span>
                <div class="progress progress-compact flex-grow-1" role="progressbar" :aria-label="t('upload_total_progress')" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="store.uploadQueue.progress">
                    <div class="progress-bar" :class="'progress-w-' + Math.round(store.uploadQueue.progress / 5) * 5"></div>
                </div>
            </template>
            <span v-else class="upload-tray-text text-danger-emphasis me-auto" role="alert"><i class="ri-error-warning-line me-1" aria-hidden="true"></i>{{ store.uploadQueue.summary }}</span>
            <button type="button" class="btn btn-outline-secondary btn-sm" @click="uploadFile">{{ t('details') }}</button>
            <button type="button" class="btn btn-outline-secondary btn-sm" @click="cancelUpload">{{ store.uploadQueue.active ? t('cancel') : t('close') }}</button>
        </div>

        <!-- Main -->
        <div class="main-container"
             :class="{'drag-over': store.isDraggingOver}"
             @click="clickEmpty"
             @contextmenu.prevent="hideContextMenu()"
             @dragover.prevent="onDragOver($event, null)"
             @dragleave="onDragLeave(null)"
             @drop.prevent="onDrop($event, null)">
            <div v-if="dropTarget"
                 class="drag-operation-indicator" :class="{ 'drag-operation-indicator-copy': dragIndicatorMode === 'copy' }">
                <span class="drag-operation-indicator-icon">
                    <i :class="dragIndicatorMode === 'copy' ? 'ri-file-copy-line' : dragIndicatorMode ? 'ri-folder-transfer-line' : 'ri-upload-cloud-2-line'" aria-hidden="true"></i>
                </span>
                <span>{{ t(dragIndicatorMode === 'copy' ? 'drop_copy_to' : dragIndicatorMode ? 'drop_move_to' : 'drop_upload_to', { name: dropTarget }) }}</span>
            </div>

            <!-- Sidebar -->
            <nav class="sidebar offcanvas-lg offcanvas-start p-2" id="sidebarOffcanvas" tabindex="-1" :aria-label="t('menu') || 'Menu'">
                 <div class="offcanvas-header d-lg-none">
                     <h2 class="h5 offcanvas-title">{{ t('menu') || 'Menu' }}</h2>
                     <button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-bs-target="#sidebarOffcanvas" :aria-label="t('close') || 'Close'"></button>
                 </div>
                 <div class="offcanvas-body d-flex flex-column p-0">
                     <div v-if="transferAvailable" class="mb-4 px-2 d-grid">
                         <button class="btn btn-primary btn-sm" type="button" @click="openTransfer">
                             <i class="ri-send-plane-fill me-1" aria-hidden="true"></i> {{ t('send_files') }}
                         </button>
                     </div>
                     <div v-else-if="transferHistoryOnly" class="mb-4 px-2 d-grid gap-1">
                         <button class="btn btn-outline-secondary btn-sm" type="button" @click="openTransferHistory" data-testid="transfer-history-only" aria-describedby="transferOffHint">
                             <i class="ri-history-line me-1" aria-hidden="true"></i> {{ t('transfer_sent_files') }}
                         </button>
                         <p id="transferOffHint" class="small text-muted mb-0">{{ t('transfer_off_hint') }}</p>
                     </div>
                     <div v-if="transferSetupUrl" class="mb-4 px-2 d-grid gap-1">
                         <a :href="transferSetupUrl" class="btn btn-outline-secondary btn-sm" data-testid="transfer-setup" aria-describedby="transferSetupHint">
                             <i class="ri-send-plane-line me-1" aria-hidden="true"></i> {{ t('transfer_setup') }}
                         </a>
                         <p id="transferSetupHint" class="small text-muted mb-0">{{ t('transfer_setup_hint') }}</p>
                     </div>

                     <!-- Bookmarks -->
                     <div class="mb-4">
                         <div class="d-flex justify-content-between align-items-center mb-2 px-2">
                             <h2 class="h6 small fw-bold text-uppercase text-muted mb-0">{{ t('bookmarks') }}</h2>
                             <button class="btn btn-link btn-sm p-0 text-decoration-none" @click="toggleBookmark(currentFolderBookmark)" :aria-label="t('bookmark_current_folder')" :title="t('bookmark_current_folder')">
                                 <i :class="store.isBookmarked(currentFolderBookmark) ? 'ri-star-fill' : 'ri-star-line'" aria-hidden="true"></i>
                             </button>
                         </div>
                         <div v-if="store.bookmarks.length === 0" class="small text-muted px-2">{{ t('bookmarks_empty') }}
                             <button v-if="store.cwd && !store.isTrashMode" type="button" class="btn btn-link btn-sm p-0 text-start" @click="toggleBookmark(currentFolderBookmark)" data-testid="bookmark-first">{{ t('bookmark_this_folder') }}</button>
                         </div>
                         <div v-for="bookmark in store.bookmarks" :key="bookmark.path"
                              class="d-flex align-items-center py-1 px-2 rounded small file-item">
                             <button type="button" class="btn btn-link btn-sm p-0 text-start flex-grow-1 d-flex align-items-center text-decoration-none text-body min-w-0" @click="open(bookmark)">
                                 <i :class="getIcon(bookmark)" class="me-2"></i>
                                 <span class="text-truncate">{{ displayName(bookmark) }}</span>
                             </button>
                             <button class="btn btn-link btn-sm p-0 text-muted bookmark-item-action" @click.stop="removeBookmark(bookmark.path)" :aria-label="t('remove_bookmark') + ': ' + displayName(bookmark)" :title="t('remove_bookmark')">
                                 <i class="ri-close-line" aria-hidden="true"></i>
                             </button>
                         </div>
                     </div>

                     <!-- Recent Files -->
                     <div v-if="store.recentFiles.length > 0" class="mb-4">
                         <div class="d-flex justify-content-between align-items-center mb-2 px-2">
                             <h2 class="h6 small fw-bold text-uppercase text-muted mb-0">
                                 <button type="button" class="sidebar-section-toggle" :aria-expanded="recentOpen ? 'true' : 'false'" aria-controls="recentFilesList" @click="toggleRecent" data-testid="recent-toggle"><i class="ri-arrow-right-s-line tree-toggle" :class="{'rotate-90': recentOpen}" aria-hidden="true"></i>{{ t('recent_files') }}</button>
                             </h2>
                             <button v-if="recentOpen" class="btn btn-link btn-sm p-0 text-decoration-none" @click="store.clearRecent()" :aria-label="t('clear_recent') || 'Clear recent files'" :title="t('clear_recent') || 'Clear recent files'">
                                 <i class="ri-delete-bin-7-line" aria-hidden="true"></i>
                             </button>
                         </div>
                         <div v-show="recentOpen" id="recentFilesList">
                         <div v-for="file in store.recentFiles" :key="file.path"
                              class="d-flex align-items-center py-1 px-2 rounded small file-item">
                             <button type="button" class="btn btn-link btn-sm p-0 text-start flex-grow-1 d-flex align-items-center text-decoration-none text-body min-w-0" @click="open(file)">
                                 <i :class="getIcon(file)" class="me-2"></i>
                                 <span class="text-truncate">{{ displayName(file) }}</span>
                             </button>
                             <button type="button" class="btn btn-link btn-sm p-0 text-muted bookmark-item-action" @click.stop="store.removeRecent(file.path)" :aria-label="t('remove_recent') + ': ' + displayName(file)" :title="t('remove_recent')">
                                 <i class="ri-close-line" aria-hidden="true"></i>
                             </button>
                         </div>
                         </div>
                     </div>

                     <h2 class="h6 small fw-bold text-uppercase text-muted mb-2 px-2">{{ t('explorer') || 'Explorer' }}</h2>
                     <div role="tree" class="pb-3" :aria-label="t('folders')"><file-tree path="" :name="t('root_folder_short')" :root="true" @click="store.isMobile ? closeOffcanvas() : null"></file-tree></div>

                     <div class="sidebar-places px-2 d-grid gap-1">
                         <button type="button" class="file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent"
                              @click="openSharedLinks"
                              data-testid="shared-links-toggle">
                             <i class="ri-links-line me-2 nav-chip nav-chip--teal" aria-hidden="true"></i>
                             <span>{{ t('shared_links') || 'Shared links' }}</span>
                         </button>
                         <button type="button" class="file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent"
                              :aria-current="store.isTrashMode ? 'true' : null"
                              @click="toggleTrash"
                              data-testid="trash-toggle"
                              data-bs-dismiss="offcanvas" data-bs-target="#sidebarOffcanvas">
                             <i class="ri-delete-bin-line me-2 nav-chip nav-chip--red" aria-hidden="true"></i>
                             <span>{{ t('trash') || 'Recycle Bin' }}</span>
                         </button>
                         <button type="button" class="file-item-btn d-flex align-items-center w-100 py-1 px-2 rounded small file-item border-0 bg-transparent"
                              @click="openHelp">
                             <i class="ri-question-line me-2 nav-chip nav-chip--purple" aria-hidden="true"></i>
                             <span>{{ t('help') || 'Help' }} &amp; {{ t('keyboard_shortcuts') || 'Keyboard shortcuts' }}</span>
                         </button>
                     </div>
                 </div>
            </nav>

            <!-- Content -->
            <main id="contentArea" class="content-area position-relative" :class="{'has-selection-dock': store.selectedItems.length > 0, 'has-paste-dock': pasteDockVisible}" @click.stop="clickEmpty" @mousedown="startMarquee" @contextmenu.prevent.stop="showFolderMenu">
                <h1 class="visually-hidden" tabindex="-1">{{ breadcrumbs.length ? breadcrumbs[breadcrumbs.length - 1].name : t('root_folder') }}</h1>
                <div v-if="mobileSearchOpen && !store.isTrashMode" class="mobile-search-panel d-lg-none border-bottom bg-body p-2" role="search">
                    <div class="d-flex align-items-center gap-2">
                        <div class="input-group input-group-sm flex-grow-1">
                            <input id="mobileSearchInput" type="text" class="form-control"
                                   :placeholder="t('search_placeholder') || 'Search files...'"
                                   :aria-label="t('search_files') || 'Search files'"
                                   v-model="store.searchQuery"
                                   @input="onSearchInput"
                                   @keyup.enter="runSearch">
                            <button v-if="store.searchQuery" class="btn btn-outline-secondary" type="button" @click="clearSearch" :aria-label="t('clear_search') || 'Clear search'" :title="t('clear_search') || 'Clear search'">
                                <i class="ri-close-circle-line" aria-hidden="true"></i>
                            </button>
                            <button class="btn btn-outline-secondary" type="button" @click="runSearch" :aria-label="t('search_files') || 'Search files'">
                                <i class="ri-search-line" aria-hidden="true"></i>
                            </button>
                        </div>
                        <button type="button" class="btn btn-outline-secondary btn-sm" @click="closeMobileSearch" :aria-label="t('close') || 'Close'" :title="t('close') || 'Close'">
                            <i class="ri-close-line" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div v-if="store.activeQuery && !store.isTrashMode" class="d-flex flex-wrap align-items-center gap-2 px-3 pt-2 small text-muted">
                    <i class="ri-search-line" aria-hidden="true"></i>
                    <span role="status">{{ t('search_results_count', { query: store.activeQuery, count: store.isLoading ? '…' : store.pagination.total }) }}</span>
                    <div v-if="store.cwd" class="btn-group btn-group-sm search-scope" role="group" :aria-label="t('search_scope')">
                        <button type="button" class="btn btn-outline-secondary" :class="{ active: store.searchScope === 'all' }" :aria-pressed="store.searchScope === 'all' ? 'true' : 'false'" @click="store.setSearchScope('all')">{{ t('search_scope_all') }}</button>
                        <button type="button" class="btn btn-outline-secondary" :class="{ active: store.searchScope === 'folder' }" :aria-pressed="store.searchScope === 'folder' ? 'true' : 'false'" @click="store.setSearchScope('folder')">{{ t('search_scope_folder', { name: breadcrumbs[breadcrumbs.length - 1]?.name }) }}</button>
                    </div>
                    <button v-if="filteredFiles.length" type="button" class="btn btn-link btn-sm p-0" @click="clearSearch">{{ t('clear_search') || 'Clear search' }}</button>
                </div>
                <p v-if="store.activeQuery && !store.isLoading && store.searchSkipped.length" class="alert alert-warning small py-2 mx-3 mt-2 mb-0" role="status" data-testid="search-skipped">
                    <i class="ri-error-warning-line me-1" aria-hidden="true"></i>{{ t('search_skipped', { places: store.searchSkipped.map(displayPath).join(', ') }) }}
                </p>
                <div v-if="store.isLoading || (searchPending && filteredFiles.length === 0)" class="position-absolute top-50 start-50 translate-middle">
                    <div class="spinner-border text-primary" role="status" :aria-label="t('loading')"></div>
                </div>

                <div v-else-if="store.error" class="alert alert-danger m-3 d-flex flex-wrap align-items-center gap-2" role="alert">
                    <i class="ri-error-warning-line" aria-hidden="true"></i>
                    <span class="me-auto">{{ mayRead ? store.error : t('no_file_access') }}</span>
                    <button v-if="mayRead" type="button" class="btn btn-danger btn-sm btn-icon-label" @click="reload">
                        <i class="ri-refresh-line" aria-hidden="true"></i><span>{{ t('try_again') }}</span>
                    </button>
                    <a v-if="!mayRead && isAdmin" :href="routeBaseUrl + 'admin'" class="btn btn-outline-danger btn-sm btn-icon-label" data-testid="open-admin-instead">
                        <i class="ri-settings-3-line" aria-hidden="true"></i><span>{{ t('admin_console') }}</span>
                    </a>
                    <button v-if="store.cwd && mayRead" type="button" class="btn btn-outline-danger btn-sm btn-icon-label" @click="goToPath('')">
                        <i class="ri-home-4-line" aria-hidden="true"></i><span>{{ t('open_root_folder') }}</span>
                    </button>
                </div>

                <div v-else>
                    <div v-if="store.staleReason" class="alert alert-warning mx-3 mt-3 mb-0 d-flex flex-wrap align-items-center gap-2" role="alert" data-testid="stale-list">
                        <i class="ri-error-warning-line" aria-hidden="true"></i>
                        <span class="me-auto">{{ store.staleReason }} {{ t('list_may_be_outdated') }}</span>
                        <button type="button" class="btn btn-outline-secondary btn-sm" @click="reload">{{ t('try_again') }}</button>
                    </div>
                    <div v-if="store.isTrashMode || (store.cwd && !store.activeQuery)" class="mobile-up-row" :class="store.isTrashMode ? 'd-flex' : 'd-flex d-sm-none'">
                        <button type="button" class="btn btn-sm btn-icon-label mobile-up-btn" @click.stop="goUp" data-testid="mobile-up">
                            <i class="ri-arrow-left-s-line" aria-hidden="true"></i><span>{{ store.isTrashMode ? trashReturnLabel : t('up') }}</span>
                        </button>
                    </div>
                    <p v-if="!store.cwd && !store.isTrashMode && !store.activeQuery && (permitted('upload') || permitted('new-folder'))" class="small text-muted px-3 pt-3 mb-0" data-testid="root-hint">
                        <i class="ri-information-line me-1" aria-hidden="true"></i>{{ t('root_actions_hint') }}
                    </p>
                    <div v-if="filteredFiles.length === 0" class="d-flex flex-column align-items-center justify-content-center w-100 text-muted py-5 my-5 empty-state">
                        <!-- Icon with background circle -->
                        <div class="bg-body-secondary rounded-circle d-flex align-items-center justify-content-center mb-4 empty-state-icon">
                            <i :class="emptyStateIcon" class="empty-state-icon-glyph"></i>
                        </div>

                        <!-- Title -->
                        <h2 class="h4 fw-normal mb-3">{{ emptyStateTitle }}</h2>

                        <!-- Subtitle/Description -->
                        <p class="mb-5 text-center px-4 empty-state-text">
                            {{ emptyStateDescription }}
                        </p>

                        <p v-if="store.activeQuery" class="small text-center px-4 empty-state-text" data-testid="search-wildcards">{{ t('search_wildcard_hint') }}</p>

                        <!-- CTA for Search (Clear) or first-run / empty folder actions -->
                        <button v-if="store.searchQuery" class="btn btn-outline-primary btn-sm px-3" @click="clearSearch">
                            <i class="ri-close-circle-line me-1"></i> {{ t('clear_search') || 'Clear search' }}
                        </button>
                        <div v-else-if="!store.isTrashMode" class="d-flex flex-wrap justify-content-center gap-2">
                            <button v-if="can('upload')" type="button" class="btn btn-primary btn-sm btn-icon-label" @click="run('upload')" data-testid="empty-upload">
                                <i class="ri-upload-cloud-2-line" aria-hidden="true"></i><span>{{ t('upload_files') || 'Upload files' }}</span>
                            </button>
                            <button v-if="can('new-folder')" type="button" class="btn btn-outline-primary btn-sm btn-icon-label" @click="run('new-folder')" data-testid="empty-create-folder">
                                <i class="ri-folder-add-line" aria-hidden="true"></i><span>{{ t('new_folder') || 'New folder' }}</span>
                            </button>
                        </div>
                        <p v-if="!store.searchQuery && can('upload')" class="small text-muted mt-3 mb-0 needs-mouse">{{ t('empty_dir_hint', 'You can also drag files here to upload them.') }}</p>
                    </div>

                    <div v-else>
                        <div :class="[containerClass, { 'is-selecting': store.selectionMode }]" class="position-relative" role="grid" aria-multiselectable="true" :aria-label="t('files_list_label')">
                        <!-- Header for List View -->
                        <div v-if="store.viewMode === 'list'" class="list-view-header-table" role="rowgroup">
                        <div class="list-view-header text-muted border-bottom px-3 py-2 small fw-bold user-select-none w-100" role="row">
                            <div class="list-view-header-spacer" aria-hidden="true"></div>
                            <div class="list-view-name-col" role="columnheader" :aria-sort="store.sortBy === 'name' ? (store.sortDesc ? 'descending' : 'ascending') : null">
                                <button type="button" class="list-sort-btn" @click="setSort('name')">
                                    {{ t('name') }}
                                    <i v-if="store.sortBy === 'name'" :class="store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'" aria-hidden="true"></i>
                                </button>
                            </div>
                            <div class="file-meta-col type-col" role="columnheader" :aria-sort="store.sortBy === 'type' ? (store.sortDesc ? 'descending' : 'ascending') : null">
                                <button type="button" class="list-sort-btn" @click="setSort('type')">
                                    {{ t('type') }}
                                    <i v-if="store.sortBy === 'type'" :class="store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'" aria-hidden="true"></i>
                                </button>
                            </div>
                            <div class="file-meta-col size-col" role="columnheader" :aria-sort="store.sortBy === 'size' ? (store.sortDesc ? 'descending' : 'ascending') : null">
                                <button type="button" class="list-sort-btn" @click="setSort('size')">
                                    {{ t('size') }}
                                    <i v-if="store.sortBy === 'size'" :class="store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'" aria-hidden="true"></i>
                                </button>
                            </div>
                            <div class="file-meta-col date-col" role="columnheader" :aria-sort="store.sortBy === 'mtime' ? (store.sortDesc ? 'descending' : 'ascending') : null">
                                <button type="button" class="list-sort-btn" @click="setSort('mtime')">
                                    {{ t('date') }}
                                    <i v-if="store.sortBy === 'mtime'" :class="store.sortDesc ? 'ri-arrow-down-s-fill' : 'ri-arrow-up-s-fill'" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        </div>

                        <!-- File Loop -->
                        <div class="file-items" role="rowgroup">
                        <div v-for="(file, index) in filteredFiles" :key="file.path || file.originalPath || file.name" class="file-item"
                             v-memo="rowState(file, index)"
                             role="row"
                             data-testid="file-item"
                             :tabindex="isTabStop(file, index) ? 0 : -1"
                             :aria-selected="isSelected(file) ? 'true' : 'false'"
                             :data-file-name="file.name"
                             :data-file-path="file.path || file.originalPath"
                             :class="{'selected': isSelected(file), 'is-cut': isCut(file), 'drag-over': file.isDragOver}"
                             draggable="true"
                             @dragstart="onDragStart($event, file)"
                             @dragend="onDragEnd"
                             @dragover.prevent="file.type === 'dir' ? onDragOver($event, file) : null"
                             @dragleave="file.type === 'dir' ? onDragLeave(file) : null"
                             @drop.prevent="file.type === 'dir' ? onDrop($event, file) : null"
                             @click.stop="handleItemClick($event, file)"
                             @touchstart.passive="handleTouchStart($event, file)"
                             @touchmove.passive="handleTouchMove"
                             @touchend="handleTouchEnd"
                             @touchcancel="cancelPress"
                             @dblclick.stop="handleItemDoubleClick(file)"
                             @contextmenu.prevent.stop="showContextMenu($event, file)"
                             @focus="keepFocused(file)"
                             @keydown="handleItemKey($event, file)">

                            <div class="file-icon position-relative" aria-hidden="true">
                                <img v-if="store.viewMode === 'grid' && isImage(file)"
                                     :src="getThumbUrl(file)"
                                     alt=""
                                     class="rounded shadow-sm thumb-grid"
                                     width="96"
                                     height="96"
                                     loading="lazy"
                                     decoding="async"
                                     draggable="false"
                                     @error="file.thumbFailed = true">
                                <i v-else :class="getIcon(file)" aria-hidden="true"></i>
                                <span v-if="store.selectionMode" class="file-select-mark" aria-hidden="true">
                                    <i :class="isSelected(file) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-blank-circle-line'"></i>
                                </span>
                            </div>

                            <div class="file-name" role="gridcell" :title="displayName(file)">
                                <span v-if="file.type === 'dir'" class="visually-hidden">{{ t('folder_type') }}: </span>
                                <span v-if="!nameParts(file)" class="file-name-text">{{ displayName(file) }}</span>
                                <template v-else>
                                    <span class="visually-hidden">{{ displayName(file) }}</span>
                                    <span class="file-name-text file-name-split" aria-hidden="true"><span class="file-name-start">{{ nameParts(file)[0] }}</span><span class="file-name-end">{{ nameParts(file)[1] }}</span></span>
                                </template>
                                <span v-if="isCut(file)" class="visually-hidden">, {{ t('entry_is_cut') }}</span>
                                <span v-if="file.is_shared" class="shared-pill" :title="t('share_status_shared') || 'Shared'">
                                    <i class="ri-share-forward-line" aria-hidden="true"></i><span class="shared-pill-label">{{ t('shared_badge_label') || 'Shared' }}</span>
                                </span>
                                <span v-else-if="file.is_shared_by_others" class="shared-pill" :title="t('share_status_others')">
                                    <i class="ri-share-forward-line" aria-hidden="true"></i><span class="shared-pill-label">{{ t('share_status_others') }}</span>
                                </span>
                                <span v-if="file.shared_by" class="shared-pill" :title="t('shared_from', { name: file.shared_by })">
                                    <i class="ri-user-line" aria-hidden="true"></i><span class="shared-owner-label">{{ t('shared_from', { name: file.shared_by }) }}</span>
                                </span>
                                <span v-if="file.share_id && store.sharedFolders[file.path]?.isNew" class="badge text-bg-primary ms-1">{{ t('folder_share_new') }}</span>
                                <span v-if="file.is_mount && file.is_external" class="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle ms-1 mount-badge">{{ t('mount') || 'Mount' }}</span>
                                <button v-if="file.type === 'dir' && !store.isTrashMode" type="button" tabindex="-1" class="folder-open-btn d-md-none" @click.stop="open(file)" :aria-label="(t('open') || 'Open') + ': ' + displayName(file)" :title="t('open') || 'Open'">
                                    <i class="ri-arrow-right-line" aria-hidden="true"></i>
                                </button>
                                <div v-if="store.viewMode === 'list' && !store.isTrashMode" class="file-meta-line d-md-none tabular-nums">{{ mobileMetaLine(file) }}</div>
                                <button v-if="store.activeQuery && file.path" type="button" tabindex="-1" class="file-result-path text-muted text-truncate" :title="t('show_in_folder') + ': ' + displayPath(file.path)" @click.stop="showInFolder(file)" @dblclick.stop data-testid="show-in-folder">{{ resultFolder(file) }}</button>
                                <div v-if="store.isTrashMode" class="trash-item-meta small text-muted">
                                    <div class="fw-semibold">{{ trashExpiryLabel(file) }}</div>
                                    <div class="text-truncate" :title="displayPath(file.originalPath || file.name)">{{ displayPath(file.originalPath || file.name) }}</div>
                                    <div v-if="file.deletedAt && store.viewMode === 'grid'" :title="formatDateExact(file.deletedAt)">{{ formatDate(file.deletedAt) }}</div>
                                </div>
                                <button v-if="store.isTrashMode && !store.selectionMode && permitted('restore')" type="button" class="btn btn-link btn-sm p-0 text-success trash-restore-btn" @click.stop="restoreTrashItem(file)" :aria-label="(t('restore') || 'Restore') + ': ' + displayName(file)" :title="t('restore') || 'Restore'">
                                    <i class="ri-restart-line me-1" aria-hidden="true"></i><span class="trash-restore-label">{{ t('restore') || 'Restore' }}</span>
                                </button>
                            </div>

                            <!-- List View Meta -->
                            <template v-if="store.viewMode === 'list'">
                                <div class="file-meta-col type-col text-truncate" role="gridcell" :title="friendlyTypeLabel(file)">{{ friendlyTypeLabel(file) }}</div>
                                <div class="file-meta-col size-col tabular-nums" role="gridcell">{{ file.type === 'dir' ? '' : formatSize(file.size) }}</div>
                                <div class="file-meta-col date-col tabular-nums" role="gridcell" :title="formatDateExact(file.mtime)">{{ formatDate(file.mtime) }}</div>
                            </template>
                            <div v-if="store.viewMode === 'grid' && !store.isTrashMode && file.type !== 'dir' && file.size != null" class="grid-file-meta small text-muted tabular-nums" role="gridcell">{{ formatSize(file.size) }}</div>
                        </div>
                        </div>
                        </div>
                    </div>
                </div>
            </main>
            <div v-if="detailsPaneOpen && store.isMobile" class="details-backdrop d-lg-none" @click="closeDetailsPane"></div>
            <aside v-if="detailsPaneOpen" ref="detailsPane" class="details-pane p-3" aria-labelledby="detailsPaneTitle" :role="store.isMobile ? 'dialog' : null" :aria-modal="store.isMobile ? 'true' : null" @keydown.tab="trapSheetFocus" @click.stop>
                <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
                    <h2 id="detailsPaneTitle" class="h6 mb-0">{{ t('details') }}</h2>
                    <button type="button" class="btn-close" @click="closeDetailsPane" :aria-label="t('close') || 'Close'"></button>
                </div>
                <div v-if="!detailsItem" class="text-center text-muted small py-4">
                    <i class="ri-information-line d-block fs-2 mb-2" aria-hidden="true"></i>
                    {{ t(touchOnly ? 'touch_select_hint' : 'details_empty') }}
                </div>
                <div v-else>
                    <div class="details-preview rounded d-flex align-items-center justify-content-center mb-3 overflow-hidden">
                        <img v-if="!detailsItem.isBulk && isImage(detailsItem)" :src="getThumbUrl(detailsItem)" class="w-100 h-100 object-fit-cover" :alt="detailsItem.name">
                        <i v-else :class="getIcon(detailsItem)" class="details-preview-icon" aria-hidden="true"></i>
                    </div>
                    <div class="d-flex align-items-start justify-content-between gap-2 mb-3">
                        <div class="min-w-0">
                            <div class="fw-semibold text-break">{{ displayName(detailsItem) }}</div>
                            <div class="small text-muted text-break">{{ displayPath(detailsItem.path) }}</div>
                        </div>
                        <button v-if="!detailsItem.isBulk" class="btn btn-outline-secondary btn-sm" @click="toggleBookmark(detailsItem)" :aria-label="store.isBookmarked(detailsItem) ? t('remove_bookmark') : t('add_bookmark')" :title="store.isBookmarked(detailsItem) ? t('remove_bookmark') : t('add_bookmark')">
                            <i :class="store.isBookmarked(detailsItem) ? 'ri-star-fill' : 'ri-star-line'" aria-hidden="true"></i>
                        </button>
                    </div>
                    <dl class="row small mb-3">
                        <dt class="col-5">{{ t('type') }}</dt>
                        <dd class="col-7 text-truncate" :title="detailsItem.mime || ''">{{ detailsTypeLabel }}</dd>
                        <template v-if="detailsItem.type !== 'dir' && detailsItem.type !== 'multiple'">
                            <dt class="col-5">{{ t('size') }}</dt>
                            <dd class="col-7">{{ detailsItem.type === 'dir' ? '—' : formatSize(detailsItem.size) }}</dd>
                        </template>
                        <dt class="col-5">{{ t('date') }}</dt>
                        <dd class="col-7">{{ formatDateExact(detailsItem.mtime) }}</dd>
                        <dt class="col-5">{{ t('perms') }}</dt>
                        <dd class="col-7" :title="detailsItem.perms || ''">{{ detailsPermissionsLabel }}</dd>
                        <template v-if="!detailsItem.isBulk">
                            <dt class="col-5">{{ t('share_state') }}</dt>
                            <dd class="col-7">
                                <span class="badge" :class="detailsItem.is_shared ? 'text-bg-primary' : 'text-bg-secondary'">{{ detailsShareLabel }}</span>
                            </dd>
                        </template>
                    </dl>
                    <template v-if="!detailsItem.isBulk && detailsItem.type === 'dir' && detailsItem.path && !store.isTrashMode">
                        <div class="details-section-label">{{ t('folder_color') || 'Folder colour' }}</div>
                        <div class="folder-color-picker mb-3" role="group" :aria-label="t('folder_color') || 'Folder colour'">
                    <button v-for="c in folderColorOptions" :key="c.key || 'default'" type="button"
                            class="folder-swatch" :class="c.key ? 'folder-c-' + c.key : 'folder-c-default'"
                            :aria-pressed="folderColorOf(detailsItem) === c.key ? 'true' : 'false'"
                            :aria-label="c.label" :title="c.label"
                            @click.stop="setFolderColor(detailsItem, c.key)">
                        <i v-if="folderColorOf(detailsItem) === c.key" class="ri-check-line" aria-hidden="true"></i>
                    </button>
                </div>
                    </template>
                    <div class="d-grid gap-2">
                        <button v-if="can('edit')" class="btn btn-primary btn-sm" @click="run('edit')" data-testid="details-edit">
                            <i class="ri-file-edit-line me-1" aria-hidden="true"></i>{{ t('edit') }}
                        </button>
                        <button class="btn btn-outline-primary btn-sm" @click="run('properties')" :disabled="!can('properties')">
                            <i class="ri-information-line me-1" aria-hidden="true"></i>{{ t('properties') }}
                        </button>
                        <button v-if="can('share')" class="btn btn-outline-primary btn-sm" @click="run('share')">
                            <i class="ri-share-line me-1" aria-hidden="true"></i>{{ t('share') }}
                        </button>
                    </div>
                </div>
            </aside>
        </div>

        <!-- Footer: selection dock floats above the status bar, so selecting never shifts the file list -->
        <div class="app-footer">
        <!-- The open details cover a small screen and offer their own actions. -->
        <div v-if="store.selectedItems.length > 0 && !(detailsPaneOpen && store.isMobile)"
             class="selection-dock"
             role="region"
             :aria-label="t('selection_bar_label')"
             data-testid="selection-dock">
            <div class="selection-dock-count" aria-live="polite">
                <i class="ri-checkbox-multiple-line" aria-hidden="true"></i>
                <span>{{ t('selected_count', {count: store.selectedItems.length}) }}</span>
            </div>
            <button v-if="pageSelected" type="button" class="btn btn-link btn-sm p-0 text-nowrap" @click="selectAllPages" data-testid="select-all-pages">{{ t('select_all_pages', { count: store.pagination.total }) }}</button>
            <button type="button"
                    class="btn btn-link btn-sm selection-dock-clear"
                    @click="clearSelection"
                    :aria-label="t('clear_selection')"
                    :title="t('clear_selection')">
                <i class="ri-close-line" aria-hidden="true"></i>
                <span class="selection-dock-clear-label">{{ t('clear_selection_short') || 'Clear' }}</span>
            </button>

            <div class="selection-dock-divider" aria-hidden="true"></div>

            <div class="selection-dock-actions">
                <template v-if="store.isTrashMode">
                    <button v-if="can('restore')" type="button" class="btn btn-success btn-sm btn-icon-label" @click="run('restore')" data-testid="selection-restore" :aria-label="t('restore')">
                        <i class="ri-restart-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('restore') }}</span>
                    </button>
                    <button v-if="can('delete-permanent')" type="button" class="btn btn-outline-danger btn-sm btn-icon-label" @click="run('delete-permanent')" :aria-label="t('delete_perm')" data-testid="selection-delete-permanent">
                        <i class="ri-delete-bin-2-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('delete_perm') }}</span>
                    </button>
                </template>

                <template v-else>
                    <button v-if="can('download')"
                            type="button"
                            class="btn btn-primary btn-sm btn-icon-label"
                            @click="run('download')"
                            :aria-label="t('download')"
                            data-testid="selection-download">
                        <i class="ri-download-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('download') }}</span>
                    </button>
                    <button v-if="can('edit')"
                            type="button"
                            class="btn btn-outline-secondary btn-sm btn-icon-label selection-dock-edit"
                            @click="run('edit')"
                            :aria-label="t('edit')"
                            data-testid="selection-edit">
                        <i class="ri-file-edit-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('edit') }}</span>
                    </button>
                    <button v-if="can('share')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('share')" :aria-label="t('share')" :title="t('share')" data-testid="selection-share">
                        <i class="ri-share-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('share') }}</span>
                    </button>
                    <button v-if="can('rename')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label selection-dock-rename" @click="run('rename')" :aria-label="t('rename')" :title="t('rename')" data-testid="selection-rename">
                        <i class="ri-edit-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('rename') }}</span>
                    </button>
                    <button v-if="can('copy')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('copy')" :aria-label="t('copy')" :title="t('copy')" data-testid="selection-copy">
                        <i class="ri-file-copy-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('copy') }}</span>
                    </button>
                    <button v-if="can('cut')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('cut')" :aria-label="t('cut')" :title="t('cut')">
                        <i class="ri-scissors-cut-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('cut') }}</span>
                    </button>
                    <button v-if="permitted('delete')" type="button" class="btn btn-outline-danger btn-sm btn-icon-label" @click="run('delete')" :disabled="!can('delete')" :aria-label="t('delete')" :title="t('delete')" data-testid="selection-delete">
                        <i class="ri-delete-bin-line" aria-hidden="true"></i>
                        <span class="selection-dock-label">{{ t('delete') }}</span>
                    </button>

                </template>
            </div>
        </div>

        <div v-else-if="pasteDockVisible"
             class="selection-dock paste-dock" role="region" :aria-label="t('clipboard')" data-testid="paste-dock">
            <div class="selection-dock-count">
                <span>{{ store.clipboard.items.length === 1 ? t('clipboard_count_one') : t('clipboard_count', { count: store.clipboard.items.length }) }}</span>
            </div>
            <button type="button" class="btn btn-link btn-sm selection-dock-clear" @click="clearClipboard" :aria-label="t('clipboard_clear')" :title="t('clipboard_clear')">
                <i class="ri-close-line" aria-hidden="true"></i>
            </button>
            <button type="button" class="btn btn-primary btn-sm btn-icon-label" :disabled="!can('paste')" @click="run('paste')" data-testid="paste-here">
                <i class="ri-clipboard-line" aria-hidden="true"></i><span>{{ t('paste_here') }}</span>
            </button>
        </div>

        <div v-if="store.progress" class="undo-bar" role="status" data-testid="progress-bar">
            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <span class="undo-bar-text">{{ store.progress }}</span>
        </div>

        <!-- Offer to take the last change back. Screen readers hear the message through the announcement. -->
        <div v-if="store.undoOffer?.visible && !store.progress" class="undo-bar" role="region" :aria-label="t('undo')" data-testid="undo-bar"
             @mouseenter="holdUndo(true)" @mouseleave="holdUndo(false)" @focusin="holdUndo(true)" @focusout="holdUndo(false)">
            <i class="ri-checkbox-circle-line text-success-emphasis" aria-hidden="true"></i>
            <span class="undo-bar-text">{{ store.undoOffer.message }}</span>
            <button type="button" class="btn btn-primary btn-sm" @click="undoLast" :title="shortcutModifier + '+Z'" data-testid="undo">{{ t('undo') }}</button>
            <button type="button" class="btn-close" @click="dismissUndo" :aria-label="t('close')"></button>
        </div>

        <!-- Status Bar -->
        <div class="bg-body-tertiary border-top px-3 py-2 small text-muted d-flex flex-wrap align-items-center gap-2 app-statusbar">
            <div class="d-flex align-items-center me-auto app-statusbar-summary">
                <span>{{ itemsCountLabel }}</span>
                <span v-if="connectionMode !== 'local'" class="ms-2 connection-label">({{ connectionMode.toUpperCase() }})</span>
            </div>

            <div v-if="!store.isTrashMode && !store.activeQuery && store.pagination.total > store.pagination.pageSize" class="d-flex align-items-center gap-2 mx-auto order-2 order-md-1 app-statusbar-pagination">
                <nav :aria-label="t('file_list_pagination') || 'File list pagination'">
                    <ul class="pagination mb-0 flex-wrap gap-1">
                        <li class="page-item" :class="{disabled: store.pagination.page <= 1}">
                            <button type="button" class="page-link d-flex align-items-center" :disabled="store.pagination.page <= 1" @click="changePage(-1)" :aria-label="t('previous_page') || 'Previous page'">
                                <i class="ri-arrow-left-s-line"></i>
                                <span class="d-none d-sm-inline ms-1">{{ t('prev') }}</span>
                            </button>
                        </li>
                        <li v-for="p in paginationPages" :key="p.key" class="page-item" :class="{active: p.type === 'page' && p.number === store.pagination.page, disabled: p.type === 'ellipsis'}">
                            <span v-if="p.type === 'ellipsis'" class="page-link">…</span>
                            <button v-else type="button" class="page-link" :aria-current="p.number === store.pagination.page ? 'page' : null" @click="goToPage(p.number)">{{ p.number }}</button>
                        </li>
                        <li class="page-item" :class="{disabled: store.pagination.page >= totalPages}">
                            <button type="button" class="page-link d-flex align-items-center" :disabled="store.pagination.page >= totalPages" @click="changePage(1)" :aria-label="t('next_page') || 'Next page'">
                                <span class="d-none d-sm-inline me-1">{{ t('next') }}</span>
                                <i class="ri-arrow-right-s-line"></i>
                            </button>
                        </li>
                    </ul>
                </nav>
                <span class="text-muted small d-none d-md-inline">{{ t('page_info', {current: store.pagination.page, total: totalPages}) }}</span>
            </div>

            <div class="d-flex align-items-center gap-2 ms-auto order-1 order-md-2 app-statusbar-pagesize">
                <label for="pageSizeSelect" class="small text-muted mb-0">{{ t('rows_per_page') || 'Rows per page' }}</label>
                <select id="pageSizeSelect" class="form-select form-select-sm w-auto" :aria-label="t('rows_per_page') || 'Rows per page'" :value="store.pagination.pageSize" @change="setPageSize($event)">
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                    <option value="200">200</option>
                </select>
            </div>
        </div>

        </div>

        <!-- Modals -->

        <!-- Editor Modal -->
        <div class="modal fade" id="editorModal" tabindex="-1" data-bs-backdrop="static" aria-labelledby="editorModalTitle">
            <div class="modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh">
                <div class="modal-content h-100">
                    <div class="modal-header editor-header">
                        <h2 class="visually-hidden" id="editorModalTitle">{{ t(editorTab.readOnly ? 'viewing' : 'editing', {name: editorTab.file?.name}) }}</h2>
                        <ul class="editor-tabs" :aria-label="t('editor_tabs')" data-testid="editor-tabs" @wheel.passive="$event.currentTarget.scrollLeft += $event.deltaY">
                            <li v-for="tab in editorTabs" :key="tab.file.path" class="editor-tab-item" :class="{active: tab === editorTab, dirty: tab.dirty}" data-testid="editor-tab" @auxclick.middle.prevent="closeTab(tab)" @mousedown.middle.prevent>
                                <button type="button" class="editor-tab" :aria-current="tab === editorTab ? 'true' : null" :title="tab.file.path" @click="showTab(tab)"><i :class="getIcon(tab.file)" aria-hidden="true"></i><span class="editor-tab-name">{{ tab.file.name }}</span><span v-if="tabFolder(tab)" class="editor-tab-folder">{{ tabFolder(tab) }}</span><span v-if="tab.dirty" class="visually-hidden" data-testid="editor-dirty">({{ t('unsaved_changes') }})</span></button>
                                <button type="button" class="editor-tab-close" :aria-label="t('editor_tab_close', {name: tab.file.name})" :title="t(tab.dirty ? 'unsaved_changes' : 'close')" @click="closeTab(tab)" data-testid="editor-tab-close"><i class="ri-close-line" aria-hidden="true"></i></button>
                            </li>
                        </ul>
                        <button type="button" class="editor-tab-add" @click="editorFiles.toggle()" :class="{active: editorFiles.state.open}" :aria-expanded="editorFiles.state.open" aria-controls="editorFiles" :aria-label="t('editor_tab_add')" :title="t('editor_tab_add')" data-testid="editor-tab-add"><i class="ri-add-line" aria-hidden="true"></i></button>
                        <button type="button" class="btn-close ms-auto" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                    </div>
                    <div class="editor-toolbar" role="toolbar" :aria-label="t('editor_tools')" data-testid="editor-toolbar">
                        <div v-if="!editorTab.readOnly" class="btn-group">
                            <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" @click="editorTools.undo()" :disabled="editorTab.loading || !editorTools.canUndo" :aria-label="t('editor_undo')" :title="t('editor_undo') + ' (' + shortcutModifier + '+Z)'" data-testid="editor-undo"><i class="ri-arrow-go-back-line" aria-hidden="true"></i></button>
                            <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" @click="editorTools.redo()" :disabled="editorTab.loading || !editorTools.canRedo" :aria-label="t('editor_redo')" :title="t('editor_redo') + ' (' + shortcutModifier + '+Shift+Z)'" data-testid="editor-redo"><i class="ri-arrow-go-forward-line" aria-hidden="true"></i></button>
                        </div>
                        <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" @click="findInEditor" :disabled="editorTab.loading" :aria-label="t('editor_search')" :title="t('editor_search') + ' (' + shortcutModifier + '+F)'" data-testid="editor-find"><i class="ri-search-line" aria-hidden="true"></i></button>
                        <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label d-none d-sm-inline-flex" @click="editorTools.askLine()" :disabled="editorTab.loading" :title="t('editor_goto') + ' (' + shortcutModifier + '+L)'" data-testid="editor-goto"><i class="ri-hashtag" aria-hidden="true"></i><span>{{ t('editor_goto') }}</span></button>
                        <div class="btn-group" role="group" :aria-label="t('editor_font_size')">
                            <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" @click="editorTools.zoom(-1)" :disabled="editorTab.loading || editorTools.view.size <= editorTools.sizes.min" :aria-label="t('editor_font_smaller')" :title="t('editor_font_smaller')" data-testid="editor-smaller"><i class="ri-subtract-line" aria-hidden="true"></i></button>
                            <button type="button" class="btn btn-sm btn-outline-secondary tabular-nums d-none d-sm-block" @click="editorTools.zoom(0)" :disabled="editorTab.loading" :title="t('editor_font_reset')" :aria-label="t('editor_font_size') + ': ' + editorTools.view.size + '. ' + t('editor_font_reset')" data-testid="editor-size">{{ editorTools.view.size }}</button>
                            <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" @click="editorTools.zoom(1)" :disabled="editorTab.loading || editorTools.view.size >= editorTools.sizes.max" :aria-label="t('editor_font_larger')" :title="t('editor_font_larger')" data-testid="editor-larger"><i class="ri-add-line" aria-hidden="true"></i></button>
                        </div>
                        <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label" :class="{active: editorWrap}" :aria-pressed="editorWrap" @click="toggleEditorWrap" :disabled="editorTab.loading" :aria-label="t('editor_wrap')" :title="t('editor_wrap')" data-testid="editor-wrap"><i class="ri-text-wrap" aria-hidden="true"></i></button>
                        <div class="dropdown ms-auto">
                            <button type="button" class="btn btn-sm btn-outline-secondary btn-icon-label dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" :disabled="editorTab.loading" :aria-label="t('editor_view')" data-testid="editor-view"><i class="ri-settings-3-line" aria-hidden="true"></i><span class="d-none d-sm-inline">{{ t('editor_view') }}</span></button>
                            <div class="dropdown-menu dropdown-menu-end shadow p-3 editor-view-menu">
                                <label class="form-label small" for="editorLanguage">{{ t('editor_language') }}</label>
                                <select id="editorLanguage" class="form-select form-select-sm mb-3" :value="editorTab.language" @change="editorTools.setLanguage($event.target.value)">
                                    <option value="text">{{ t('editor_language_text') }}</option>
                                    <option v-for="(name, mode) in editorTools.languages" :key="mode" :value="mode">{{ name }}</option>
                                </select>
                                <template v-if="!editorTab.readOnly">
                                    <label class="form-label small" for="editorIndent">{{ t('editor_indent') }}</label>
                                    <select id="editorIndent" class="form-select form-select-sm mb-3" :value="editorTab.indent" @change="editorTools.setIndent($event.target.value)">
                                        <option v-for="count in ['2', '4', '8']" :key="count" :value="count">{{ t('editor_indent_spaces', { count }) }}</option>
                                        <option value="tab">{{ t('editor_indent_tab') }}</option>
                                    </select>
                                </template>
                                <div class="form-check form-switch mb-2">
                                    <input class="form-check-input" type="checkbox" role="switch" id="editorNumbers" :checked="editorTools.view.numbers" @change="editorTools.changeView('numbers', $event.target.checked)">
                                    <label class="form-check-label small" for="editorNumbers">{{ t('editor_line_numbers') }}</label>
                                </div>
                                <div class="form-check form-switch mb-2">
                                    <input class="form-check-input" type="checkbox" role="switch" id="editorInvisibles" :checked="editorTools.view.invisibles" @change="editorTools.changeView('invisibles', $event.target.checked)">
                                    <label class="form-check-label small" for="editorInvisibles">{{ t('editor_invisibles') }}</label>
                                </div>
                                <div class="form-check form-switch mb-0">
                                    <input class="form-check-input" type="checkbox" role="switch" id="editorGuide" :checked="editorTools.view.guide" @change="editorTools.changeView('guide', $event.target.checked)">
                                    <label class="form-check-label small" for="editorGuide">{{ t('editor_guide') }}</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="editorTab.encoding === 'binary'" class="alert alert-info rounded-0 border-0 small py-2 px-3 mb-0" role="status" data-testid="editor-binary">{{ t('editor_binary') }}</div>
                    <div class="modal-body p-0 overflow-hidden position-relative d-flex">
                        <section v-if="editorFiles.state.open" id="editorFiles" class="editor-files" :aria-label="t('editor_tab_add')" @keydown.esc.stop.prevent="editorFiles.close()" data-testid="editor-files">
                            <div class="editor-files-head">
                                <input type="search" class="form-control form-control-sm" :ref="(element) => { editorFiles.input = element }" v-model="editorFiles.state.query" @input="editorFiles.search()" @keydown.enter.prevent="editorFiles.load()" :placeholder="t('editor_files_search')" :aria-label="t('editor_files_search')" autocomplete="off" data-testid="editor-files-search">
                                <button type="button" class="editor-tab-close" @click="editorFiles.close()" :aria-label="t('editor_files_close')" :title="t('editor_files_close')" data-testid="editor-files-close"><i class="ri-close-line" aria-hidden="true"></i></button>
                            </div>
                            <nav v-if="!editorFiles.state.query.trim()" class="editor-files-path" :aria-label="t('path')">
                                <button type="button" @click="editorFiles.goTo('')" :aria-label="t('root_folder')" :title="t('root_folder')" data-testid="editor-files-root"><i class="ri-hard-drive-2-line" aria-hidden="true"></i></button>
                                <template v-for="crumb in editorFiles.crumbs" :key="crumb.path"><span aria-hidden="true">/</span><button type="button" :aria-current="crumb.path === editorFiles.state.path ? 'true' : null" @click="editorFiles.goTo(crumb.path)">{{ crumb.name }}</button></template>
                            </nav>
                            <ul class="editor-files-list" :aria-busy="editorFiles.state.loading">
                                <li v-for="item in editorFiles.state.items" :key="item.path">
                                    <button type="button" :class="{active: item.path === editorTab.file?.path}" :title="item.path" @click="editorFiles.choose(item)" data-testid="editor-files-item"><i :class="getIcon(item)" aria-hidden="true"></i><span class="editor-files-name"><span>{{ displayName(item) }}</span><small v-if="editorFiles.state.query.trim()">{{ editorFiles.place(item) }}</small></span><i v-if="item.type === 'dir'" class="ri-arrow-right-s-line" aria-hidden="true"></i></button>
                                </li>
                            </ul>
                            <p class="editor-files-note" role="status">{{ editorFiles.state.error || (editorFiles.state.loading ? t('loading') : editorFiles.state.items.length === 0 ? t(editorFiles.state.query.trim() ? 'no_results' : 'editor_files_empty') : editorFiles.state.skipped.length > 0 ? t('search_skipped', {places: editorFiles.state.skipped.join(', ')}) : '') }}</p>
                        </section>
                        <div class="flex-grow-1 min-w-0 h-100 position-relative">
                        <div v-if="editorTab.loading" class="d-flex position-absolute top-50 start-50 translate-middle align-items-center gap-2 bg-body px-3 py-2 rounded shadow-sm z-3" role="status">
                            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                            <span class="small text-muted">{{ t('editor_loading') || 'Loading editor…' }}</span>
                        </div>
                        <div id="aceEditor" class="h-100 w-100"></div>
                        <div class="visually-hidden" role="status" aria-live="polite">{{ editorTab.status }}</div>
                        </div>
                    </div>
                    <div class="modal-footer py-2">
                        <span v-if="editorTab.status && !editorTab.dirty" class="badge text-bg-success" data-testid="editor-saved">{{ editorTab.status }}</span>
                        <span v-if="editorTab.readOnly" class="small text-muted me-auto text-truncate">{{ t('viewing', {name: editorTab.file?.name}) }}</span>
                        <span v-if="!editorTab.readOnly" id="editorKeyboardHint" class="small text-muted me-auto editor-hint">{{ t('editor_keyboard_hint', { modifier: shortcutModifier }) }}</span>
                        <span v-if="!['UTF-8', 'binary'].includes(editorTab.encoding)" class="small text-muted" :title="t('editor_encoding')" data-testid="editor-encoding">{{ editorTab.encoding }}</span>
                        <span v-if="editorTools.selected" class="small text-muted tabular-nums">{{ t('editor_selected', { count: editorTools.selected }) }}</span>
                        <button type="button" class="btn btn-sm btn-link text-reset text-decoration-none tabular-nums" @click="editorTools.askLine()" :disabled="editorTab.loading" :title="t('editor_goto') + ' (' + shortcutModifier + '+L)'" data-testid="editor-position">{{ t('editor_position', { line: editorTools.line, column: editorTools.column }) }}</button>
                        <button v-if="!editorTab.readOnly" type="button" class="btn btn-primary btn-sm" :disabled="editorTab.loading || !editorTab.dirty" @click="saveFile">{{ t('save') }}</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Diff Modal -->
        <div class="modal fade" id="diffModal" tabindex="-1" aria-labelledby="diffModalTitle">
            <div class="modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered h-90vh">
                <div class="modal-content h-100">
                    <div class="modal-header py-2">
                        <h2 class="h5 modal-title fs-6" id="diffModalTitle">{{ diffNames.title }}</h2>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                    </div>
                    <div class="modal-body overflow-auto">
                        <div class="row small fw-semibold text-break mb-2" data-testid="diff-names">
                            <div class="col-6"><i class="ri-file-text-line me-1" aria-hidden="true"></i>{{ diffNames.left }}</div>
                            <div class="col-6"><i class="ri-file-text-line me-1" aria-hidden="true"></i>{{ diffNames.right }}</div>
                        </div>
                        <p v-if="diffNames.identical" class="text-muted text-center py-4 mb-0">{{ t('diff_identical') }}</p>
                        <p v-else-if="diffNames.newlineOnly" class="text-muted text-center py-4 mb-0">{{ t('diff_newline_only') }}</p>
                        <div id="diffViewer"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Preview Modal -->
        <div class="modal fade" id="previewModal" tabindex="-1" aria-labelledby="previewModalTitle">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content bg-dark border-0 shadow-lg">
                    <div class="modal-header border-0 py-2">
                        <h2 class="h6 modal-title text-white" id="previewModalTitle">{{ previewState.filename }}</h2>
                        <span v-if="previewState.position" class="small text-white-50 ms-3 text-nowrap" aria-hidden="true">{{ previewState.position }}</span>
                        <span class="visually-hidden" role="status">{{ previewState.filename ? [previewState.filename, previewState.position].filter(Boolean).join(', ') : '' }}</span>
                        <a v-if="previewState.download" :href="previewState.download" download class="btn btn-sm btn-outline-light btn-icon-label ms-auto" data-testid="preview-download" :aria-label="t('download')" :title="t('download')"><i class="ri-download-line" aria-hidden="true"></i></a>
                        <a v-if="previewState.type === 'pdf'" :href="previewState.src" target="_blank" rel="noopener" class="btn btn-sm btn-outline-light touch-only ms-2">{{ t('open_pdf') }}</a>
                        <button type="button" class="btn-close btn-close-white ms-2" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                    </div>
                    <div class="modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body" :class="{ 'preview-stage': previewState.list.length > 1 }">

                        <!-- Image -->
                        <div v-if="previewState.failed" class="preview-failed text-white p-5" role="alert" data-testid="preview-failed">
                            <i class="ri-image-line fs-1 d-block mb-3" aria-hidden="true"></i>
                            <p class="mb-3">{{ t('preview_failed') }}</p>
                            <a v-if="previewState.download" :href="previewState.download" download class="btn btn-outline-light">{{ t('download') }}</a>
                        </div>
                        <img v-else-if="previewState.type === 'image'" :src="previewState.src" class="img-fluid rounded max-h-90vh" :alt="previewState.filename" @error="previewError">

                        <!-- Video -->
                        <video v-if="previewState.type === 'video' && !previewState.failed" :src="previewState.src" controls autoplay class="w-100 max-h-90vh" @error="previewError"></video>

                        <!-- Audio -->
                        <div v-if="previewState.type === 'audio' && !previewState.failed" class="preview-audio py-5 w-100">
                            <i class="ri-music-2-line fs-1 text-white-50 d-block mb-3"></i>
                            <audio :src="previewState.src" controls autoplay class="w-100" @error="previewError"></audio>
                        </div>

                        <!-- PDF -->
                        <iframe v-if="previewState.type === 'pdf'" :src="previewState.src" :title="previewState.filename" class="w-100 preview-pdf-frame"></iframe>

                        <!-- Controls -->
                        <button v-if="previewState.list.length > 1" class="btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle" @click.stop="prevPreview" :aria-disabled="previewState.index <= 0" :aria-label="t('prev') || 'Previous'">
                            <i class="ri-arrow-left-s-line fs-4" aria-hidden="true"></i>
                        </button>
                        <button v-if="previewState.list.length > 1" class="btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle" @click.stop="nextPreview" :aria-disabled="previewState.index >= previewState.list.length - 1" :aria-label="t('next') || 'Next'">
                            <i class="ri-arrow-right-s-line fs-4" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Properties Modal -->
        <div class="modal fade" id="propModal" tabindex="-1" aria-labelledby="propModalTitle">
            <div class="modal-dialog modal-dialog-scrollable">
                <div class="modal-content">
                    <div class="modal-header py-2">
                        <h2 class="h5 modal-title fs-6" id="propModalTitle">{{ t('properties') }}</h2>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                    </div>
                    <div v-if="propFile" class="modal-body">
                        <div class="text-center mb-3">
                            <i :class="getIcon(propFile)" class="icon-large"></i>
                            <h3 class="h6 mt-2">{{ displayName(propFile) }}</h3>
                        </div>
                        <section aria-labelledby="propertiesMetadataHeading">
                            <h3 id="propertiesMetadataHeading" class="text-uppercase text-muted small fw-bold mb-2">{{ t('properties_metadata') }}</h3>
                            <table class="table table-sm small mb-0">
                                <tbody>
                                    <tr><th>{{ t('name') }}</th><td>{{ displayName(propFile) }}</td></tr>
                                    <tr><th>{{ t('location') }}</th><td>{{ displayPath(propFile.path || propFile.originalPath) }}</td></tr>
                                    <tr><th>{{ t('size') }}</th><td>
                                        {{ formatSize(propFile.size) }}<span v-if="propFile.withoutFolders" class="text-muted"> ({{ t('size_without_folders') }})</span>
                                        <button v-if="propFile.type === 'dir'" class="btn btn-link btn-sm p-0 ms-2 text-decoration-none" @click="calcDirSize">
                                            <i class="ri-calculator-line" aria-hidden="true"></i> {{ t('calculate') }}
                                        </button>
                                    </td></tr>
                                    <tr><th>{{ t('type') }}</th><td :title="propFile.mime || ''">{{ friendlyTypeLabel(propFile) }}</td></tr>
                                    <tr><th>{{ t('date') }}</th><td>{{ formatDateExact(propFile.mtime) }}</td></tr>
                                    <tr><th>{{ t('perms') }}</th><td :title="propFile.perms || ''">{{ friendlyPermissions(propFile.perms) }}</td></tr>
                                    <tr><th>{{ t('owner') }}</th><td>{{ propFile.owner || '-' }}</td></tr>
                                    <tr><th>{{ t('group') }}</th><td>{{ propFile.group || '-' }}</td></tr>
                                </tbody>
                            </table>
                        </section>

                        <details v-if="isAdmin" class="border border-warning-subtle rounded bg-warning-subtle p-3 mt-3">
                            <summary class="d-flex align-items-center gap-2 fw-semibold">
                                <i class="ri-shield-keyhole-line text-warning-emphasis fs-5" aria-hidden="true"></i>
                                <span>{{ t('properties_ownership_actions') }}</span>
                            </summary>
                            <div id="propertiesOwnershipHelp" class="small text-warning-emphasis mt-2 mb-3">{{ t('properties_ownership_desc') }}</div>
                            <div class="row g-2">
                                <div class="col-sm-6">
                                    <label class="form-label small" for="propOwner">{{ t('owner') }}</label>
                                    <input id="propOwner" name="owner" type="text" class="form-control form-control-sm" v-model="propFile.owner" autocomplete="off" aria-describedby="propertiesOwnershipHelp">
                                </div>
                                <div class="col-sm-6">
                                    <label class="form-label small" for="propGroup">{{ t('group') }}</label>
                                    <input id="propGroup" name="group" type="text" class="form-control form-control-sm" v-model="propFile.group" autocomplete="off" aria-describedby="propertiesOwnershipHelp">
                                </div>
                            </div>
                            <div class="form-check small mt-3">
                                <input class="form-check-input" type="checkbox" id="propRecursive" v-model="propFile.recursive">
                                <label class="form-check-label" for="propRecursive">{{ t('apply_recursively') }}</label>
                            </div>
                            <div v-if="propFile.recursive" class="alert alert-warning small py-2 mt-2 mb-0">
                                {{ t('recursive_owner_warning') }}
                            </div>
                            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
                                <div class="small text-muted">{{ propertiesTargetSummary }}</div>
                                <button class="btn btn-warning btn-sm" type="button" @click="saveChown">
                                    <i class="ri-shield-check-line me-1" aria-hidden="true"></i>{{ t('apply_owner_group') }}
                                </button>
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </div>

        <!-- WebDAV Modal -->
        <div class="modal fade" id="webdavModal" tabindex="-1" aria-labelledby="webdavModalTitle">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header py-2">
                        <h2 class="h5 modal-title fs-6" id="webdavModalTitle">{{ t('webdav_connect') }}</h2>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" :aria-label="t('close') || 'Close'"></button>
                    </div>
                    <div class="modal-body">
                        <p class="small text-muted">{{ t('webdav_help') }}</p>
                        <div class="mb-3">
                            <label class="form-label small fw-bold" for="webdav_url_input">{{ t('webdav_url') }}</label>
                            <div class="input-group input-group-sm">
                                <input type="text" class="form-control" :value="webDavUrl" readonly id="webdav_url_input">
                                <button class="btn btn-outline-secondary" @click="copyWebDavUrl">
                                    <i class="ri-file-copy-line" aria-hidden="true"></i>
                                    <span>{{ t('webdav_copy_url') }}</span>
                                </button>
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-md-4">
                                <div class="border rounded p-3 h-100">
                                    <div class="fw-bold small mb-2"><i class="ri-windows-line me-1" aria-hidden="true"></i>{{ t('webdav_windows_title') }}</div>
                                    <div class="small text-muted">{{ t('webdav_windows_hint') }}</div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="border rounded p-3 h-100">
                                    <div class="fw-bold small mb-2"><i class="ri-apple-line me-1" aria-hidden="true"></i>{{ t('webdav_macos_title') }}</div>
                                    <div class="small text-muted">{{ t('webdav_macos_hint') }}</div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="border rounded p-3 h-100">
                                    <div class="fw-bold small mb-2"><i class="ri-terminal-box-line me-1" aria-hidden="true"></i>{{ t('webdav_linux_title') }}</div>
                                    <div class="small text-muted">{{ t('webdav_linux_hint') }}</div>
                                </div>
                            </div>
                        </div>

                        <div class="alert alert-info py-2 small mb-2">
                            <i class="ri-key-2-line me-1" aria-hidden="true"></i>
                            {{ t('webdav_credentials_note', {username: username}) }}
                        </div>
                        <div class="alert alert-warning py-2 small mb-2">
                            <i class="ri-shield-check-line me-1" aria-hidden="true"></i>
                            {{ t('webdav_https_note') }}
                        </div>
                        <div class="alert alert-light border py-2 small mb-0">
                            <i class="ri-admin-line me-1" aria-hidden="true"></i>
                            {{ t('webdav_policy_note') }}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Components -->
        <component :is="dialogComponents.userProfile" v-if="dialogComponents.userProfile" ref="userProfile" @logout="logout()"></component>
        <component :is="dialogComponents.shareModal" v-if="dialogComponents.shareModal" ref="shareModal" :transfer-available="transferAvailable" @transfer="openTransferWithFile" @change="markShared"></component>
        <component :is="dialogComponents.sharedLinksModal" v-if="dialogComponents.sharedLinksModal" ref="sharedLinksModal" @edit-share="openShareFromRecord" @change="markShared"></component>
        <component :is="dialogComponents.uploadModal" v-if="dialogComponents.uploadModal" ref="uploadModal"></component>
        <component :is="dialogComponents.fileHistoryModal" v-if="dialogComponents.fileHistoryModal" ref="fileHistoryModal" :compare="compareVersion"></component>
        <component :is="dialogComponents.receiveModal" v-if="dialogComponents.receiveModal" ref="receiveModal" @upload="uploadReceived"></component>
        <component :is="dialogComponents.transferModal" v-if="dialogComponents.transferModal" ref="transferModal"></component>

        <!-- Mobile action sheet -->
        <div v-if="mobileActionsOpen" class="mobile-actions-backdrop d-sm-none" @click.self="closeMobileActions">
            <section ref="mobileActionsSheet" class="mobile-actions-sheet" @keydown.tab="trapSheetFocus" role="dialog" aria-modal="true" aria-labelledby="mobileActionsTitle">
                <div class="mobile-actions-header">
                    <h2 class="h6 mb-0 text-break" id="mobileActionsTitle">{{ t('more_actions') }}<span v-if="store.selectedItems.length" class="d-block small fw-normal text-muted">{{ targetSummary() }}</span></h2>
                    <button type="button" class="btn-close" @click="closeMobileActions" :aria-label="t('close') || 'Close'"></button>
                </div>
                <div class="mobile-actions-body">
                    <button v-if="store.undoOffer" type="button" class="btn btn-outline-secondary btn-icon-label w-100 mb-3" @click="closeMobileActions(); undoLast()" data-testid="mobile-undo">
                        <i class="ri-arrow-go-back-line" aria-hidden="true"></i><span class="text-truncate">{{ t('undo') }}: {{ store.undoOffer.message }}</span>
                    </button>
                    <template v-if="!store.isTrashMode">
                        <div class="mobile-actions-grid mobile-actions-quick">
                            <button v-if="can('download')" type="button" class="btn btn-outline-primary btn-sm btn-icon-label" @click="run('download')">
                                <i class="ri-download-line act-ic act-ic--blue" aria-hidden="true"></i>{{ t('download') }}
                            </button>
                            <button v-if="can('edit')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('edit')" data-testid="mobile-edit">
                                <i class="ri-file-edit-line act-ic act-ic--purple" aria-hidden="true"></i>{{ t('edit') }}
                            </button>
                            <button v-if="can('share')" type="button" class="btn btn-outline-primary btn-sm btn-icon-label" @click="run('share')">
                                <i class="ri-share-line act-ic act-ic--teal" aria-hidden="true"></i>{{ t('share') }}
                            </button>
                            <button v-if="can('rename')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('rename')">
                                <i class="ri-edit-line act-ic act-ic--orange" aria-hidden="true"></i>{{ t('rename') }}
                            </button>
                            <button v-if="can('delete')" type="button" class="btn btn-outline-danger btn-sm btn-icon-label" @click="run('delete')">
                                <i class="ri-delete-bin-line" aria-hidden="true"></i>{{ t('delete') }}
                            </button>
                            <button v-if="can('new-folder')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('new-folder')">
                                <i class="ri-folder-add-line act-ic act-ic--blue" aria-hidden="true"></i>{{ t('new_folder') }}
                            </button>
                            <button v-if="can('new-file')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('new-file')">
                                <i class="ri-file-add-line act-ic act-ic--purple" aria-hidden="true"></i>{{ t('new_text_file') }}
                            </button>
                            <button v-if="can('paste')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('paste')">
                                <i class="ri-clipboard-line act-ic act-ic--green" aria-hidden="true"></i>{{ t('paste') }}
                            </button>
                        </div>
                        <div v-if="store.selectedItems.length === 1 && store.selectedItems[0].type === 'dir' && store.selectedItems[0].path" class="mobile-actions-color">
                            <div class="details-section-label">{{ t('folder_color') || 'Folder colour' }}</div>
                            <div class="folder-color-picker" role="group" :aria-label="t('folder_color') || 'Folder colour'">
                                <button v-for="c in folderColorOptions" :key="c.key || 'default'" type="button"
                                        class="folder-swatch" :class="c.key ? 'folder-c-' + c.key : 'folder-c-default'"
                                        :aria-pressed="folderColorOf(store.selectedItems[0]) === c.key ? 'true' : 'false'"
                                        :aria-label="c.label" :title="c.label"
                                        @click="setFolderColor(store.selectedItems[0], c.key)">
                                    <i v-if="folderColorOf(store.selectedItems[0]) === c.key" class="ri-check-line" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        <p v-if="store.selectedItems.length === 0" class="small text-muted mt-2 mb-0">{{ t(touchOnly ? 'touch_select_hint' : 'mobile_actions_select_hint') }}</p>
                        <details v-if="['properties', 'perms', 'leave-share', 'diff', 'history'].some(can)" class="mobile-actions-group">
                            <summary>{{ t('section_file') || 'File' }}</summary>
                            <div class="mobile-actions-grid">
                                <button v-if="can('properties')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('properties')">
                                    <i class="ri-information-line" aria-hidden="true"></i>{{ t('properties') }}
                                </button>
                                <button v-if="can('leave-share')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('leave-share')">
                                    <i class="ri-link-unlink" aria-hidden="true"></i>{{ t('folder_share_leave') }}
                                </button>
                                <button v-if="can('perms')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('perms')">
                                    <i class="ri-lock-2-line" aria-hidden="true"></i>{{ t('perms') }}
                                </button>
                                <button v-if="can('diff')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('diff')">
                                    <i class="ri-git-merge-line" aria-hidden="true"></i>{{ t('compare') || 'Compare' }}
                                </button>
                                <button v-if="can('history')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('history')">
                                    <i class="ri-history-line" aria-hidden="true"></i>{{ t('version_history') }}
                                </button>
                            </div>
                        </details>
                        <details v-if="can('archive') || can('extract')" class="mobile-actions-group">
                            <summary>{{ t('section_archive') || 'Archive' }}</summary>
                            <div class="mobile-actions-grid">
                                <button v-if="can('archive')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('archive')">
                                    <i class="ri-file-zip-line" aria-hidden="true"></i>{{ t('archive') }}
                                </button>
                                <button v-if="can('extract')" type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" @click="run('extract')">
                                    <i class="ri-folder-zip-line" aria-hidden="true"></i>{{ t('extract') }}
                                </button>
                            </div>
                        </details>
                    </template>
                    <details class="mobile-actions-group" :open="store.isTrashMode">
                        <summary>{{ t('section_view') || 'View' }}</summary>
                        <div class="mobile-actions-grid">
                            <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-pressed="store.showHidden ? 'true' : 'false'" @click="store.toggleHidden()">
                                <i :class="store.showHidden ? 'ri-eye-line' : 'ri-eye-off-line'" aria-hidden="true"></i>{{ t('show_hidden') }}<i v-if="store.showHidden" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button>
                            <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-pressed="store.viewMode === 'grid' ? 'true' : 'false'" @click="store.toggleViewMode('grid')">
                                <i class="ri-grid-fill" aria-hidden="true"></i>{{ t('grid_view') || 'Grid view' }}<i v-if="store.viewMode === 'grid'" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button>
                            <button type="button" class="btn btn-outline-secondary btn-sm btn-icon-label" :aria-pressed="store.viewMode === 'list' ? 'true' : 'false'" @click="store.toggleViewMode('list')">
                                <i class="ri-list-check" aria-hidden="true"></i>{{ t('list_view') || 'List view' }}<i v-if="store.viewMode === 'list'" class="ri-check-line ms-auto" aria-hidden="true"></i>
                            </button>
                        </div>
                    </details>
                </div>
            </section>
        </div>

        <!-- Context Menu -->
        <div v-if="contextMenu.visible"
             class="dropdown-menu show context-menu"
             role="menu" tabindex="-1" :aria-label="t('more_actions') + ': ' + (contextMenu.file ? targetSummary() : displayPath(store.cwd))" @contextmenu.prevent>
            <template v-if="!contextMenu.file">
                <div class="dropdown-header text-truncate" aria-hidden="true">{{ breadcrumbs[breadcrumbs.length - 1]?.name || t('root_folder') }}</div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('new-folder')" class="dropdown-item d-flex align-items-center" @click="run('new-folder')">
                    <i class="ri-folder-add-line me-2" aria-hidden="true"></i>{{ t('new_folder') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('new-file')" class="dropdown-item d-flex align-items-center" @click="run('new-file')">
                    <i class="ri-file-add-line me-2" aria-hidden="true"></i>{{ t('new_text_file') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('upload')" class="dropdown-item d-flex align-items-center" @click="run('upload')">
                    <i class="ri-upload-cloud-2-line me-2" aria-hidden="true"></i>{{ t('upload') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('paste')" class="dropdown-item d-flex align-items-center" @click="run('paste')">
                    <i class="ri-clipboard-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('paste') }}</span><kbd class="ms-3">{{ shortcutModifier }}+V</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="filteredFiles.length > 0" class="dropdown-item d-flex align-items-center" @click="selectPage">
                    <i class="ri-check-double-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('select_all') }}</span><kbd class="ms-3">{{ shortcutModifier }}+A</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" class="dropdown-item d-flex align-items-center" @click="hideContextMenu(); reload()">
                    <i class="ri-refresh-line me-2" aria-hidden="true"></i>{{ t('refresh') }}
                </button>
            </template>
            <template v-else-if="!store.isTrashMode">
                <div class="dropdown-header text-truncate" aria-hidden="true">{{ store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary() }}</div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('open')" class="dropdown-item d-flex align-items-center" @click="run('open')">
                    <i class="ri-folder-open-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('open') || 'Open' }}</span><kbd class="ms-3">{{ t('key_enter') }}</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="contextMenu.touch && !store.selectionMode" class="dropdown-item d-flex align-items-center" @click="startSelecting" data-testid="context-select">
                    <i class="ri-checkbox-multiple-line me-2" aria-hidden="true"></i>{{ t('select_multiple') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('show-in-folder')" class="dropdown-item d-flex align-items-center" @click="run('show-in-folder')">
                    <i class="ri-folder-open-line me-2" aria-hidden="true"></i>{{ t('show_in_folder') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('edit')" class="dropdown-item d-flex align-items-center" @click="run('edit')" data-testid="context-edit">
                    <i class="ri-file-edit-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('edit') || 'Edit' }}</span><kbd class="ms-3">E</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('download')" class="dropdown-item d-flex align-items-center" @click="run('download')">
                    <i class="ri-download-line me-2" aria-hidden="true"></i>{{ t('download') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('share')" class="dropdown-item d-flex align-items-center" @click="run('share')">
                    <i class="ri-share-line me-2" aria-hidden="true"></i>{{ t('share_title') || 'Share' }}
                </button>
                <div class="dropdown-divider" role="separator"></div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('copy')" class="dropdown-item d-flex align-items-center" @click="run('copy')">
                    <i class="ri-file-copy-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('copy') }}</span><kbd class="ms-3">{{ shortcutModifier }}+C</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('cut')" class="dropdown-item d-flex align-items-center" @click="run('cut')">
                    <i class="ri-scissors-cut-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('cut') }}</span><kbd class="ms-3">{{ shortcutModifier }}+X</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('paste')" class="dropdown-item d-flex align-items-center" @click="run('paste')">
                    <i class="ri-clipboard-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('paste') }}</span><kbd class="ms-3">{{ shortcutModifier }}+V</kbd>
                </button>
                <div class="dropdown-divider" role="separator"></div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('rename')" class="dropdown-item d-flex align-items-center" @click="run('rename')">
                    <i class="ri-edit-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('rename') }}</span><kbd class="ms-3">F2</kbd>
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('archive')" class="dropdown-item d-flex align-items-center" @click="run('archive')">
                    <i class="ri-file-zip-line me-2" aria-hidden="true"></i>{{ t('archive') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('extract')" class="dropdown-item d-flex align-items-center" @click="run('extract')">
                    <i class="ri-folder-zip-line me-2" aria-hidden="true"></i>{{ t('extract') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('diff')" class="dropdown-item d-flex align-items-center" @click="run('diff')">
                    <i class="ri-git-merge-line me-2" aria-hidden="true"></i>{{ t('compare') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('leave-share')" class="dropdown-item d-flex align-items-center" @click="run('leave-share')" data-testid="context-leave-share">
                    <i class="ri-link-unlink me-2" aria-hidden="true"></i>{{ t('folder_share_leave') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('perms')" class="dropdown-item d-flex align-items-center" @click="run('perms')">
                    <i class="ri-lock-2-line me-2" aria-hidden="true"></i>{{ t('perms') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('properties')" class="dropdown-item d-flex align-items-center" @click="run('properties')">
                    <i class="ri-information-line me-2" aria-hidden="true"></i>{{ t('properties') }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('history')" class="dropdown-item d-flex align-items-center" @click="run('history')">
                    <i class="ri-history-line me-2" aria-hidden="true"></i>{{ t('version_history') || 'Version History' }}
                </button>
                <template v-if="contextMenu.file && contextMenu.file.type === 'dir' && contextMenu.file.path">
                    <div class="dropdown-divider" role="separator"></div>
                    <div class="dropdown-header">{{ t('folder_color') || 'Folder colour' }}</div>
                    <div class="folder-color-picker px-2 pb-1" role="group" :aria-label="t('folder_color') || 'Folder colour'">
                    <button v-for="c in folderColorOptions" :key="c.key || 'default'" type="button" role="menuitemradio" tabindex="-1"
                            class="folder-swatch" :class="c.key ? 'folder-c-' + c.key : 'folder-c-default'"
                            :aria-checked="folderColorOf(contextMenu.file) === c.key ? 'true' : 'false'"
                            :aria-label="c.label" :title="c.label"
                            @click.stop="setFolderColor(contextMenu.file, c.key)">
                        <i v-if="folderColorOf(contextMenu.file) === c.key" class="ri-check-line" aria-hidden="true"></i>
                    </button>
                </div>
                </template>
                <div class="dropdown-divider" role="separator"></div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('delete')" class="dropdown-item d-flex align-items-center text-danger" @click="run('delete')">
                    <i class="ri-delete-bin-line me-2" aria-hidden="true"></i><span class="flex-grow-1">{{ t('delete') }}</span><kbd class="ms-3">{{ t('key_delete') }}</kbd>
                </button>
            </template>
            <template v-else>
                <div class="dropdown-header text-truncate" aria-hidden="true">{{ store.selectedItems.length === 1 ? displayName(contextMenu.file) : targetSummary() }}</div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('restore')" class="dropdown-item d-flex align-items-center text-success" @click="run('restore')">
                    <i class="ri-restart-line me-2" aria-hidden="true"></i>{{ t('restore') || 'Restore' }}
                </button>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('properties')" class="dropdown-item d-flex align-items-center" @click="run('properties')">
                    <i class="ri-information-line me-2" aria-hidden="true"></i>{{ t('properties') }}
                </button>
                <div class="dropdown-divider" role="separator"></div>
                <button type="button" role="menuitem" tabindex="-1" v-if="can('delete-permanent')" class="dropdown-item d-flex align-items-center text-danger" @click="run('delete-permanent')">
                    <i class="ri-delete-bin-2-line me-2" aria-hidden="true"></i>{{ t('delete_perm') || 'Delete Permanently' }}
                </button>
            </template>
        </div>

    </div> <!-- End #app -->
