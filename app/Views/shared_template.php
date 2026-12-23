    <div id="app" class="shared-container" role="main">
        <div class="shared-header">
            <div>
                <div class="shared-brand">
                    <img :src="baseUrl + 'logo-compact.svg'" width="140" height="35" alt="eXtplorer 3" class="shared-logo shared-logo-light">
                    <img :src="baseUrl + 'logo-compact-dark.svg'" width="140" height="35" alt="eXtplorer 3" class="shared-logo shared-logo-dark">
                    <div>
                        <h1 class="h5 shared-title">{{ shareTitle }}</h1>
                        <p class="shared-subtitle text-muted small">{{ t('shared_via', 'Shared via eXtplorer') }}</p>
                    </div>
                </div>
                <div class="shared-meta">
                    <span class="badge shared-meta-pill">
                        <i class="ri-shield-check-line me-1"></i>{{ shareModeLabel }}
                    </span>
                    <span v-if="shareExpiresAt" class="badge shared-meta-pill">
                        <i class="ri-timer-line me-1"></i>{{ t('shared_expires', 'Expires') }} {{ formatDate(shareExpiresDate) }}
                    </span>
                    <span v-else class="badge shared-meta-pill">
                        <i class="ri-infinity-line me-1"></i>{{ t('shared_no_expiry', 'No expiry') }}
                    </span>
                    <span v-if="typeof share.downloads_left === 'number'" class="badge shared-meta-pill" data-testid="share-downloads-left">
                        <i class="ri-download-line me-1" aria-hidden="true"></i>{{ share.downloads_left === 1 ? t('shared_downloads_left_one', '1 download left') : t('shared_downloads_left', '{count} downloads left', { count: share.downloads_left }) }}
                    </span>
                    <span v-if="shareSender" class="badge shared-meta-pill" data-testid="share-sender">
                        <i class="ri-user-3-line me-1" aria-hidden="true"></i>{{ t('shared_from', 'From {name}', { name: shareSender }) }}
                    </span>
                    <span v-if="summaryText && !loading" class="badge shared-meta-pill">
                        <i class="ri-folders-line me-1"></i>{{ summaryText }}
                    </span>
                </div>
                <p v-if="shareMessage" class="shared-message" data-testid="share-message">{{ shareMessage }}</p>
            </div>
            <div class="shared-actions" v-if="!isFile">
                <a v-if="!uploadMode && (loading || files.length > 0 || breadcrumbs.length > 1)" :href="baseUrl + 's/' + hash + '/download'" class="btn btn-primary btn-sm">
                        <i class="ri-download-2-line me-1"></i>{{ t('shared_download_all', 'Download All') }}
                    </a>
            </div>
        </div>

        <div class="file-list">
            <div v-if="isFile" class="preview-box file-preview-box">
                    <template v-if="filePreviewKind === 'image'">
                        <img :src="filePreviewUrl" :alt="filename" class="file-preview-media">
                    </template>
                    <template v-else-if="filePreviewKind === 'video'">
                        <video :src="filePreviewUrl" controls class="file-preview-media"></video>
                    </template>
                    <template v-else-if="filePreviewKind === 'audio'">
                        <div class="file-preview-audio p-4 w-100">
                            <i class="ri-music-2-line fs-1 text-primary d-block mb-3" aria-hidden="true"></i>
                            <audio :src="filePreviewUrl" controls class="w-100"></audio>
                        </div>
                    </template>
                    <template v-else-if="filePreviewKind === 'pdf'">
                        <iframe :src="filePreviewUrl" class="file-preview-pdf" :title="filename"></iframe>
                    </template>
                    <template v-else-if="filePreviewKind === 'text'">
                        <div v-if="textPreviewLoading" class="text-center py-4 w-100">
                            <div class="spinner-border text-primary" role="status" :aria-label="t('loading', 'Loading')"></div>
                        </div>
                        <pre v-else-if="textPreviewLoaded" class="file-preview-text">{{ textPreview }}</pre>
                        <i v-else class="ri-file-text-line preview-icon" aria-hidden="true"></i>
                    </template>
                    <i v-else class="ri-file-text-line preview-icon" aria-hidden="true"></i>
                    <div class="file-preview-facts text-center">
                    <p class="fw-semibold fs-5 mt-3 mb-1 text-break">{{ filename }}</p>
                    <p class="text-muted mb-0">{{ formatSize(size) }} · {{ fileExtLabel(filename) }}</p>
                    <a v-if="filePreviewKind === 'pdf'" :href="filePreviewUrl" target="_blank" rel="noopener" class="btn btn-outline-primary mt-3 me-2 touch-only">{{ t('open_pdf', 'Open PDF') }}</a>
                    <a :href="baseUrl + 's/' + hash + '/download'" class="btn btn-primary mt-3">
                        <i class="ri-download-2-line me-1" aria-hidden="true"></i>{{ t('shared_download_file', 'Download File') }}
                    </a>
                    </div>
                </div>
            <template v-else>
                <div v-if="loading" class="text-center mt-5"><div class="spinner-border text-primary" role="status" :aria-label="t('loading', 'Loading')"></div></div>
                <div v-else-if="loadError" class="shared-empty" role="alert">
                    <i class="ri-error-warning-line" aria-hidden="true"></i>
                    <p class="fw-semibold text-body mb-1">{{ t('shared_load_failed', 'The files could not be loaded.') }}</p>
                    <p class="small mb-3">{{ loadError }}</p>
                    <button type="button" class="btn btn-primary btn-sm" data-testid="shared-retry" @click="retryLoad">{{ t('try_again', 'Try again') }}</button>
                </div>
                <div v-else>
                        <div v-if="uploadMode" class="shared-upload-panel">
                            <div class="visually-hidden" role="status">{{ uploadAnnouncement }}</div>
                            <div class="shared-upload-panel-icon">
                                <i class="ri-upload-cloud-2-line"></i>
                            </div>
                            <div>
                            <div class="small">{{ t('shared_upload_panel_desc', 'You can upload files to this share. Files already stored here are not shown; only your uploads from this page are listed.') }}</div>
                            <div v-if="acceptsUploads && !uploadFull" class="shared-upload-panel-note">{{ t('shared_upload_panel_note', 'You can drag and drop files here.') }}</div>
                                <p v-if="!acceptsUploads" class="fw-semibold mt-2 mb-0">{{ t('shared_not_accepting', 'This share is not accepting files at the moment.') }} {{ t('shared_not_accepting_help', 'Contact the person who sent you the link.') }}</p>
                                <div
                                    v-else
                                    class="shared-dropzone"
                                    :class="{ active: dropzoneActive }"
                                    @dragenter.prevent="onDragEnter"
                                    @dragover.prevent="onDragOver"
                                    @dragleave.prevent="onDragLeave"
                                    @drop.prevent="onDrop"
                                >
                                    <div class="shared-dropzone-title">{{ t('shared_dropzone_title', 'Drop files to upload') }}</div>
                                    <div class="shared-dropzone-subtitle">{{ t('shared_dropzone_subtitle', 'or choose files from your device') }}</div>
                                    <div class="shared-upload-actions">
                                        <button type="button" class="btn btn-primary btn-sm" :disabled="uploadFull" @click="openFilePicker">
                                            <i class="ri-upload-2-line me-1"></i>{{ uploading ? t('shared_uploading', 'Uploading...') : t('shared_upload_button', 'Upload Files') }}
                                        </button>
                                        <button v-if="uploading" type="button" class="btn btn-outline-secondary btn-sm" disabled>
                                            {{ overallProgress }}%
                                        </button>
                                    </div>
                                    <div class="shared-upload-limits">
                                        <span class="badge shared-upload-limit-pill">
                                            <template v-if="policyMaxFileBytes > 0">
                                                {{ t('shared_upload_limit', 'Max file size: {size}', { size: formatSize(policyMaxFileBytes) }) }}
                                            </template>
                                            <template v-else>
                                                {{ t('shared_upload_limit_unlimited', 'No file size limit configured') }}
                                            </template>
                                        </span>
                                        <span v-if="hasAllowedExtensions" class="badge shared-upload-limit-pill">
                                            {{ t('shared_allowed_types', 'Allowed types: {types}', { types: allowedExtensionsLabel }) }}
                                        </span>
                                        <span v-if="hasQuotaLimit" class="badge shared-upload-limit-pill">
                                            {{ t('shared_quota_remaining', 'Remaining quota: {remaining}', { remaining: formatBytes(quotaRemainingBytes, locale) }) }}
                                        </span>
                                        <span v-if="hasFileCountLimit" class="badge shared-upload-limit-pill">
                                            {{ t('shared_files_remaining', 'Remaining files: {count}', { count: filesRemaining }) }}
                                        </span>
                                    </div>
                                    <p v-if="uploadFull" class="small fw-semibold mt-2 mb-0">{{ t('error_share_full', 'This share cannot take any more files. Contact the person who sent you the link.') }}</p>
                                    <input ref="fileInput" type="file" class="d-none" multiple @change="onFileInputChange">
                                </div>
                                <div v-if="uploadMessage" class="alert alert-success small mt-2 mb-0 py-2">
                                    {{ uploadMessage }}
                                </div>
                                <div v-if="uploadError" class="alert alert-danger small mt-2 mb-0 py-2" role="alert">
                                    {{ uploadError }}
                                </div>
                                <div v-if="uploadQueue.length > 0" class="shared-upload-queue">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <div class="small text-muted">{{ queueSummaryText }}</div>
                                        <button
                                            v-if="hasCompletedUploads"
                                            type="button"
                                            class="btn btn-link btn-sm text-decoration-none p-0"
                                            @click="clearCompleted"
                                        >
                                            {{ t('shared_clear_completed', 'Clear completed') }}
                                        </button>
                                    </div>
                                    <div v-for="item in uploadQueue" :key="item.id" class="shared-upload-queue-item">
                                        <div class="d-flex justify-content-between gap-3">
                                            <div class="flex-grow-1">
                                                <div class="shared-upload-queue-name">{{ item.name }}</div>
                                                <div class="shared-upload-queue-meta">{{ formatSize(item.size) }}</div>
                                            </div>
                                            <div class="shared-upload-queue-status">
                                                <span class="badge" :class="queueStatusBadgeClass(item)">{{ queueStatusLabel(item) }}</span>
                                            </div>
                                        </div>
                                        <div class="shared-upload-queue-progress">
                                            <div class="progress progress-compact" role="progressbar" :aria-label="item.name" :aria-valuenow="Math.round(item.progress || 0)" :aria-valuetext="queueStatusLabel(item)" aria-valuemin="0" aria-valuemax="100">
                                                <div class="progress-bar" :class="queueProgressBarClass(item)"></div>
                                            </div>
                                        </div>
                                        <div v-if="item.error" class="small text-danger mt-1">{{ item.error }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    <!-- Upload-mode shares are blind drop boxes: no existing content is listed. -->
                    <template v-if="!uploadMode">
                    <div class="shared-breadcrumbs">
                        <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.path || 'root'">
                            <button type="button" class="btn btn-link btn-sm text-decoration-none" @click="navigateTo(crumb.path)">
                                <i v-if="idx === 0" class="ri-home-5-line me-1"></i>{{ crumb.label }}
                            </button>
                            <span v-if="idx < breadcrumbs.length - 1" class="text-muted small">/</span>
                        </template>
                    </div>

                    <div class="shared-toolbar">
                        <div class="shared-toolbar-left">
                            <div class="input-group input-group-sm">
                                <span class="input-group-text"><i class="ri-search-line" aria-hidden="true"></i></span>
                                <input
                                    v-model.trim="searchQuery"
                                    type="search"
                                    class="form-control"
                                    :placeholder="t('shared_search_placeholder', 'Search files')"
                                    :aria-label="t('shared_search_placeholder', 'Search files')"
                                >
                            </div>
                        </div>
                        <div class="shared-toolbar-right">
                            <label class="small text-muted">{{ t('shared_sort_label', 'Sort') }}</label>
                            <select v-model="sortKey" class="form-select form-select-sm select-auto-width" :aria-label="t('shared_sort_aria', 'Sort files')">
                                <option value="type_name">{{ t('shared_sort_type_name', 'Type + Name') }}</option>
                                <option value="name">{{ t('shared_sort_name', 'Name') }}</option>
                                <option value="mtime_desc">{{ t('shared_sort_newest', 'Newest') }}</option>
                                <option value="mtime_asc">{{ t('shared_sort_oldest', 'Oldest') }}</option>
                                <option value="size_desc">{{ t('shared_sort_largest', 'Largest') }}</option>
                                <option value="size_asc">{{ t('shared_sort_smallest', 'Smallest') }}</option>
                            </select>
                            <span class="small text-muted" role="status">{{ filteredFiles.length === 1 ? t('shared_items_count_one', '1 item') : t('shared_items_count', '{count} items', { count: filteredFiles.length }) }}</span>
                        </div>
                    </div>

                    <div v-for="file in filteredFiles" :key="file.name" class="file-item">
                        <button
                            type="button"
                            class="shared-file-open"
                            @click="open(file)"
                            :title="file.name"
                            :aria-label="(file.type === 'dir' ? t('shared_folder', 'Folder') + ': ' : '') + file.name"
                        >
                            <i :class="getIcon(file)" class="file-icon" aria-hidden="true"></i>
                            <div class="file-item-name">
                                <div class="file-name">{{ file.name }}</div>
                                <div class="file-submeta">{{ file.type === 'dir' ? t('shared_folder', 'Folder') : fileExtLabel(file.name) }}</div>
                            </div>
                            <div v-if="file.type !== 'dir'" class="file-meta me-3">{{ formatSize(file.size) }}</div>
                            <div class="file-meta" :title="formatDate(file.mtime)">{{ formatRelativeDate(file.mtime) }}</div>
                        </button>
                        <div class="file-actions">
                            <button
                                v-if="!uploadMode && file.type !== 'dir' && isPreviewable(file)"
                                type="button"
                                class="btn btn-link btn-sm p-0 text-decoration-none"
                                @click.stop="previewItem(file)"
                                :title="t('shared_preview', 'Preview')"
                                :aria-label="t('shared_preview_named', 'Preview {name}', { name: file.name })"
                            >
                                <i class="ri-eye-line" aria-hidden="true"></i>
                            </button>
                            <button
                                v-if="!uploadMode && file.type !== 'dir'"
                                type="button"
                                class="btn btn-link btn-sm p-0 text-decoration-none"
                                @click.stop="downloadItem(file)"
                                :title="t('shared_download', 'Download')"
                                :aria-label="t('shared_download_named', 'Download {name}', { name: file.name })"
                            >
                                <i class="ri-download-line" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>

                    <div v-if="filteredFiles.length === 0" class="shared-empty">
                        <i class="ri-folder-open-line"></i>
                        <p v-if="files.length > 0" class="mb-0">{{ t('shared_empty_search', 'No files match your search.') }}</p>
                        <p v-else class="mb-0">{{ t('shared_empty_folder_empty', 'This folder is empty.') }}</p>
                    </div>
                    </template>
                </div>
            </template>
        </div>

        <!-- Preview Modal -->
        <div class="modal fade" id="previewModal" tabindex="-1" aria-labelledby="sharedPreviewModalTitle">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content bg-dark border-0 shadow-lg">
                    <div class="modal-header border-0 py-2">
                        <h2 class="h6 modal-title text-white" id="sharedPreviewModalTitle">{{ previewState.filename }}</h2>
                        <span v-if="previewState.position" class="small text-white-50 ms-3 text-nowrap">{{ previewState.position }}</span>
                        <a v-if="previewState.download" :href="previewState.download" download class="btn btn-sm btn-outline-light btn-icon-label ms-auto" data-testid="preview-download" :aria-label="t('download', 'Download')" :title="t('download', 'Download')"><i class="ri-download-line" aria-hidden="true"></i></a>
                        <a v-if="previewState.type === 'pdf'" :href="previewState.src" target="_blank" rel="noopener" class="btn btn-sm btn-outline-light touch-only ms-2">{{ t('open_pdf', 'Open PDF') }}</a>
                        <button type="button" class="btn-close btn-close-white ms-2" data-bs-dismiss="modal" :aria-label="t('close', 'Close')"></button>
                    </div>
                    <div class="modal-body p-0 text-center position-relative d-flex align-items-center justify-content-center preview-modal-body" :class="{ 'preview-stage': previewState.list.length > 1 }">
                        <div v-if="previewState.failed" class="preview-failed text-white p-5" role="alert">
                            <i class="ri-image-line fs-1 d-block mb-3" aria-hidden="true"></i>
                            <p class="mb-3">{{ t('preview_failed') }}</p>
                            <a v-if="previewState.download" :href="previewState.download" download class="btn btn-outline-light">{{ t('download', 'Download') }}</a>
                        </div>
                        <img v-else-if="previewState.type === 'image'" :src="previewState.src" class="img-fluid rounded max-h-80vh" :alt="previewState.filename" @error="previewError">
                        <video v-if="previewState.type === 'video' && !previewState.failed" :src="previewState.src" controls autoplay class="w-100 max-h-80vh" @error="previewError"></video>
                        <div v-if="previewState.type === 'audio' && !previewState.failed" class="preview-audio py-5 w-100">
                            <i class="ri-music-2-line fs-1 text-white-50 d-block mb-3"></i>
                            <audio :src="previewState.src" controls autoplay class="w-100" @error="previewError"></audio>
                        </div>
                        <pre v-if="previewState.type === 'text' && !previewState.failed" class="preview-text" tabindex="0">{{ previewState.text }}</pre>
                        <iframe v-if="previewState.type === 'pdf'" :src="previewState.src" :title="previewState.filename" class="w-100 preview-pdf-frame"></iframe>
                        <button v-if="previewState.list.length > 1" type="button" class="btn btn-dark bg-opacity-50 position-absolute start-0 m-3 rounded-circle" @click="prevPreview" :aria-disabled="previewState.index <= 0" :aria-label="t('prev', 'Previous')">
                            <i class="ri-arrow-left-s-line fs-4" aria-hidden="true"></i>
                        </button>
                        <button v-if="previewState.list.length > 1" type="button" class="btn btn-dark bg-opacity-50 position-absolute end-0 m-3 rounded-circle" @click="nextPreview" :aria-disabled="previewState.index >= previewState.list.length - 1" :aria-label="t('next', 'Next')">
                            <i class="ri-arrow-right-s-line fs-4" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
