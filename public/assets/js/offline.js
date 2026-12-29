/** Page of the installed app without a connection: shows the language of the browser and tries again. */
const sections = [...document.querySelectorAll('section')];
const wanted = (navigator.languages || [navigator.language]).map((language) => language.slice(0, 2)).find((language) => sections.some((section) => section.lang === language)) || 'en';
for (const section of sections) {
    section.hidden = section.lang !== wanted;
    section.querySelector('button').addEventListener('click', () => location.reload());
}
document.documentElement.lang = wanted;
window.addEventListener('online', () => location.reload());
