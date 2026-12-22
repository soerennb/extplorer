const defaultLocaleOptions = [
    { code: 'en', labelKey: 'language_english', labelFallback: 'English' },
    { code: 'de', labelKey: 'language_german', labelFallback: 'Deutsch' },
    { code: 'fr', labelKey: 'language_french', labelFallback: 'Français' },
    { code: 'sk', labelKey: 'language_slovak', labelFallback: 'Slovenčina' }
];

const i18n = Vue.reactive({
    locale: 'en',
    fallbackLocale: 'en',
    messages: {},
    fallbackMessages: {},
    availableLocales: ['en', 'de', 'fr', 'sk'],
    availableLocaleOptions: defaultLocaleOptions.map((locale) => ({ ...locale })),
    storageKey: 'extplorer_locale',

    async loadManifest() {
        try {
            const v = window.appVersion || Date.now();
            const res = await fetch(`${baseUrl}assets/i18n/locales.json?v=${v}`);
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const locales = await res.json();
            if (!Array.isArray(locales)) {
                throw new Error('Invalid locale manifest');
            }

            const normalized = locales
                .filter((locale) => locale && typeof locale.code === 'string' && locale.code)
                .map((locale) => ({
                    code: locale.code,
                    labelKey: locale.labelKey || `language_${locale.code}`,
                    labelFallback: locale.labelFallback || locale.code
                }))
                .filter((locale, index, entries) =>
                    entries.findIndex((entry) => entry.code === locale.code) === index
                );

            if (normalized.length > 0 && normalized.some((locale) => locale.code === this.fallbackLocale)) {
                this.availableLocaleOptions = normalized;
                this.availableLocales = normalized.map((locale) => locale.code);
            } else {
                this.availableLocaleOptions = defaultLocaleOptions.map((locale) => ({ ...locale }));
                this.availableLocales = defaultLocaleOptions.map((locale) => locale.code);
            }
        } catch (e) {
            console.error('Failed to load locale manifest', e);
            this.availableLocaleOptions = defaultLocaleOptions.map((locale) => ({ ...locale }));
            this.availableLocales = defaultLocaleOptions.map((locale) => locale.code);
        }
    },

    async fetchMessages(locale) {
        const v = window.appVersion || Date.now();
        const res = await fetch(`${baseUrl}assets/i18n/${locale}.json?v=${v}`);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        return await res.json();
    },

    async load(locale) {
        try {
            const nextLocale = this.availableLocales.includes(locale) ? locale : 'en';
            this.fallbackMessages = await this.fetchMessages(this.fallbackLocale);
            this.messages = nextLocale === this.fallbackLocale
                ? this.fallbackMessages
                : { ...this.fallbackMessages, ...await this.fetchMessages(nextLocale) };
            this.locale = nextLocale;
            try {
                localStorage.setItem(this.storageKey, nextLocale);
            } catch (e) {
                // Ignore storage failures (e.g., private mode)
            }
            if (typeof document !== 'undefined') {
                document.documentElement.setAttribute('lang', nextLocale);
            }
        } catch(e) {
            console.error('Failed to load locale', e);
        }
    },
    preferredLocale() {
        // The choice for the account applies on every device.
        if (this.availableLocales.includes(window.accountLocale)) return window.accountLocale;
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored && this.availableLocales.includes(stored)) {
                return stored;
            }
        } catch (e) {
            // Ignore storage failures
        }
        // Without a choice of the user, take the first language of the browser that is available.
        const languages = typeof navigator === 'undefined' ? [] : (navigator.languages || [navigator.language]);
        for (const language of languages) {
            const code = String(language || '').toLowerCase().split('-')[0];
            if (this.availableLocales.includes(code)) return code;
        }
        return this.fallbackLocale;
    },
    async init() {
        await this.loadManifest();
        const locale = this.preferredLocale();
        await this.load(locale);
        return this.locale;
    },
    async setLocale(locale) {
        await this.load(locale);
        // A direct remote sign-in has no account, so the choice stays in this browser.
        if (window.remoteSession) return this.locale;
        await Api.put('profile/locale', { locale: this.locale });
        window.accountLocale = this.locale;
        return this.locale;
    },

    t(key, params = {}) {
        let str = this.messages[key] || this.fallbackMessages[key] || key;
        if (str === key && typeof window !== 'undefined' && window.appEnvironment === 'development') {
            console.warn(`Missing translation: ${key}`);
        }
        return formatMessage(str, params, this.locale);
    },
    formatDate(timestamp, options = {}) {
        const value = Number(timestamp);
        if (!Number.isFinite(value)) return '-';
        const date = new Date(value * 1000);
        try {
            return new Intl.DateTimeFormat(this.locale || 'en', {
                dateStyle: 'medium',
                timeStyle: 'short',
                ...options
            }).format(date);
        } catch (e) {
            return date.toLocaleString();
        }
    }
});

// Make i18n accessible via window for pages that guard on window.i18n.
if (typeof window !== 'undefined') {
    window.i18n = i18n;
}
