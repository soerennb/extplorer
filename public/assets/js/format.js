/** Sizes in the number format of the interface language. */
function formatBytes(bytes, locale = 'en') {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value < 0) return '-';
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const unit = value < 1 ? 0 : Math.min(units.length - 1, Math.floor(Math.log(value) / Math.log(1024)));
    return new Intl.NumberFormat(locale, { maximumFractionDigits: unit < 2 ? 0 : 1 }).format(value / 1024 ** unit) + ' ' + units[unit];
}
