/** Sizes in the number format of the interface language. */
function formatBytes(bytes, locale = 'en') {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value < 0) return '-';
    const units = String(locale).startsWith('fr') ? ['o', 'Ko', 'Mo', 'Go', 'To', 'Po'] : ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    let unit = value < 1 ? 0 : Math.min(units.length - 1, Math.floor(Math.log(value) / Math.log(1024)));
    // Rounding must not lead to 1,024 KB instead of 1 MB.
    if (unit > 0 && unit < units.length - 1 && Math.round(value / 1024 ** unit) >= 1024) unit += 1;
    return new Intl.NumberFormat(locale, { maximumFractionDigits: unit < 2 ? 0 : 1 }).format(value / 1024 ** unit) + ' ' + units[unit];
}

/**
 * Fills `{name}` with a value and `{name|one|other}` with the word form for that number.
 * Languages with a form for small numbers, such as Slovak, use `{name|one|few|other}`.
 */
function formatMessage(text, params = {}, locale = 'en') {
    return Object.entries(params || {}).reduce((result, [name, value]) => result
        .replace(new RegExp(`\\{${name}((?:\\|[^{}|]*)+)\\}`, 'g'), (match, list) => {
            const forms = list.slice(1).split('|');
            const category = new Intl.PluralRules(locale).select(Number(value));
            if (category === 'one') return forms[0];
            return category === 'few' && forms.length > 2 ? forms[1] : forms[forms.length - 1];
        })
        .split(`{${name}}`).join(value), text);
}
