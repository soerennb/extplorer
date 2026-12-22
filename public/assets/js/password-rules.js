/** The rules every account password must meet, as in App\Services\PasswordPolicy, and an estimate of its strength. */
const PasswordRules = {
    MIN_LENGTH: 12,
    MAX_BYTES: 72,
    check(value) {
        const password = String(value || '');
        const bytes = new TextEncoder().encode(password).length;
        return { length: bytes >= this.MIN_LENGTH, maxBytes: bytes <= this.MAX_BYTES, nonWhitespace: password.trim() !== '' };
    },
    isValid(value) {
        return Object.values(this.check(value)).every(Boolean);
    },
    /** 0 (too weak) to 4 (strong). Repeated characters and a missing rule keep it low. */
    strength(value) {
        const password = String(value || '');
        if (!this.isValid(password)) return 0;
        const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((kind) => kind.test(password)).length;
        const distinct = new Set(password).size;
        if (distinct < 6) return 1;
        return Math.min(4, 1 + (kinds > 1) + (kinds > 2 || password.length >= 20) + (password.length >= 16 && distinct >= 10));
    }
};
