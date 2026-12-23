/** As much of a DOM element as the dialogs need. Text and markup stay apart, as in a browser. */
class FakeElement {
    constructor(tagName) { Object.assign(this, { tagName, className: '', dataset: {}, children: [], listeners: {} }); }
    append(...children) { this.children.push(...children); }
    addEventListener(name, listener) { this.listeners[name] = listener; }
    click() { this.listeners.click?.(); }
    get textContent() { return this.children.map((child) => typeof child === 'string' ? child : child.textContent).join(''); }
    set textContent(text) { this.children = [String(text)]; }
    find(matches) {
        if (matches(this)) return this;
        for (const child of this.children) {
            const found = typeof child === 'string' ? null : child.find(matches);
            if (found) return found;
        }
        return null;
    }
}
module.exports = { createElement: (tagName) => new FakeElement(tagName) };
