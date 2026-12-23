/** Where the account is signed in, with the actions to end those sessions. */
function useProfileSessions(t, notices) {
    const { ref } = Vue;
    const deviceSessions = ref([]);
    const deviceSessionsLoading = ref(false);
    const deviceSessionsMessage = notices.create();

    const loadDeviceSessions = async () => {
        deviceSessionsLoading.value = true;
        try {
            deviceSessions.value = (await Api.get('profile/sessions')).items || [];
        } catch (e) {
            Object.assign(deviceSessionsMessage, { type: 'error', text: e.message });
        } finally {
            deviceSessionsLoading.value = false;
        }
    };

    /** "Firefox on Windows", as far as the browser says so. */
    const deviceSessionName = (item) => {
        const agent = item.user_agent || '';
        const match = (names) => names.find(([pattern]) => pattern.test(agent))?.[1];
        const browser = match([[/Edg(?:e|A|iOS)?\//, 'Edge'], [/OPR\//, 'Opera'], [/SamsungBrowser\//, 'Samsung Internet'],
            [/Firefox\/|FxiOS\//, 'Firefox'], [/Chrome\/|CriOS\//, 'Chrome'], [/Safari\//, 'Safari']]);
        const system = match([[/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Android/, 'Android'], [/Windows/, 'Windows'],
            [/Mac OS X|Macintosh/, 'macOS'], [/CrOS/, 'ChromeOS'], [/Linux/, 'Linux']]);
        return browser && system ? i18n.t('session_device', { browser, system }) : browser || system || t('session_device_unknown');
    };

    const endSessions = async (path, question, done) => {
        const { isConfirmed } = await Swal.fire({
            icon: 'warning', ...question, showCancelButton: true, focusCancel: true,
            confirmButtonText: t('session_end'), cancelButtonText: t('cancel'), confirmButtonColor: '#b02a37'
        });
        if (!isConfirmed) return;
        notices.clear();
        deviceSessionsLoading.value = true;
        try {
            await Api.delete(path);
            await loadDeviceSessions();
            Object.assign(deviceSessionsMessage, { type: 'success', text: done });
        } catch (e) {
            Object.assign(deviceSessionsMessage, { type: 'error', text: e.message });
        } finally {
            deviceSessionsLoading.value = false;
            document.getElementById('profile-sessions-title')?.focus();
        }
    };

    const endDeviceSession = (item) => {
        const name = deviceSessionName(item);
        return endSessions('profile/sessions/' + encodeURIComponent(item.id),
            { title: i18n.t('session_end_title', { name }), text: i18n.t('session_end_text', { name }) }, i18n.t('session_ended', { name }));
    };

    const endOtherSessions = () => endSessions('profile/sessions',
        { title: t('session_end_others_title'), text: t('session_end_others_text') }, t('session_others_ended'));

    return { deviceSessions, deviceSessionsLoading, deviceSessionsMessage, loadDeviceSessions, deviceSessionName, endDeviceSession, endOtherSessions };
}
