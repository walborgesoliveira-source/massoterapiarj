// Localize display text only. Form values, service identifiers and API payloads stay canonical.
(() => {
  const storageKey = 'mrj-language';
  let language = 'pt';
  try { if (localStorage.getItem(storageKey) === 'en') language = 'en'; } catch {}
  const originals = new WeakMap();
  const attributes = ['alt', 'aria-label', 'placeholder', 'label', 'title'];
  const excluded = 'script,style,textarea,input,mrj-language,[contenteditable=true]';

  function english(text) {
    const dictionary = window.MRJ_EN;
    const key = text.trim().replace(/\s+/g, ' ');
    let translated = dictionary[key];
    if (!translated) {
      const service = key.match(/^(.*?) ([·-] \d+ min)$/);
      if (service && dictionary[service[1]]) translated = dictionary[service[1]] + ' ' + service[2];
    }
    if (!translated) translated = key
      .replace(/^(.+) selecionada automaticamente\.$/, '$1 selected automatically.')
      .replace(/^(\S+) e (\S+)$/, '$1 and $2')
      .replace(/^(\d\d:\d\d) às (\d\d:\d\d) · (\d+) profissional\(is\) livre\(s\)$/, '$1 to $2 · available therapists: $3')
      .replace(/^Selecionar (.+)$/, 'Select $1')
      .replace(/^(.+) em atendimento$/, '$1 is in a session')
      .replace(/^Agenda consultada: horários liberados a partir de (.*?) no horário de Brasília\.$/, 'Schedule checked. Available from $1 (Brasília time).')
      .replace(/Horários liberados a partir de (.*?) no horário de Brasília/, 'Available from $1 (Brasília time)')
      .replace(/(\d+) horário\(s\) já bloqueado\(s\)/, 'Blocked slots: $1')
      .replace(/(\d+) ajuste\(s\) de colaboradores/, 'Staff schedule adjustments: $1')
      .replace(/^Este horário requer (\d+) minutos de antecedência. Escolha um horário disponível\.$/, 'Please book at least $1 minutes ahead. Choose an available time.')
      .replace('Horário indisponível.', 'Time unavailable.')
      .replace('Escolha outro horário e envie novamente.', 'Choose another time and try again.')
      .replace(/^Não foi possível enviar: /, 'Unable to submit: ');
    return translated === key ? text : text.replace(text.trim(), () => translated);
  }

  function update(node, field) {
    const value = field ? node.getAttribute(field) : node.data;
    if (!value) return;
    const saved = originals.get(node)?.get(field);
    const source = saved && value === saved.display ? saved.source : value;
    const display = language === 'en' ? english(source) : source;
    if (value === display) return;
    if (!originals.has(node)) originals.set(node, new Map());
    originals.get(node).set(field, {source, display});
    if (field) node.setAttribute(field, display);
    else node.data = display;
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement?.closest(excluded)) update(node, '');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,mrj-language')) return;
    for (const field of attributes) if (node.hasAttribute(field)) update(node, field);
    if (!node.matches(excluded)) node.childNodes.forEach(visit);
  }

  function apply() {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    visit(document.querySelector('title'));
    visit(document.body);
    document.querySelectorAll('mrj-language').forEach(control => control.refresh());
  }

  class LanguageSwitch extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({mode:'open'});
      root.innerHTML = `<style>
        :host{display:inline-flex;flex:none;vertical-align:middle}
        .switch{display:inline-flex;align-items:center;padding:0 5px 0 9px;border:1px solid #e7deca;border-radius:99px;background:#fcfaf3;color:#355649;font:600 12px/1.15 system-ui,sans-serif;white-space:nowrap}
        svg{width:13px;height:13px;stroke:#9e6e23;margin-right:3px}
        button{appearance:none;border:0;border-radius:99px;background:transparent;color:#666b65;font:inherit;cursor:pointer;min-height:28px;padding:0 5px}
        button[aria-pressed=true]{color:#355649;font-weight:750}
        button:hover,button:focus-visible{background:#efe9d9}
        button:focus-visible{outline:2px solid #85651e}
        i{height:12px;width:1px;background:#ded0b3;margin:0 2px}
        @media(pointer:coarse){button{min-height:34px;min-width:33px}}
      </style><div class="switch" role="group"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/></svg><button type="button" lang="pt-BR" aria-label="Português">PT</button><i aria-hidden="true"></i><button type="button" lang="en" aria-label="English">EN</button></div>`;
      root.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        language = button.lang === 'en' ? 'en' : 'pt';
        try { localStorage.setItem(storageKey, language); } catch {}
        apply();
      });
    }
    connectedCallback() { this.refresh(); }
    refresh() {
      this.shadowRoot.querySelector('[role=group]').setAttribute('aria-label', language === 'en' ? 'Language' : 'Idioma');
      this.shadowRoot.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(button.lang === document.documentElement.lang));
      });
    }
  }

  customElements.define('mrj-language', LanguageSwitch);
  apply();
  new MutationObserver(records => {
    if (language !== 'en') return;
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(visit);
      else if (record.type === 'attributes') update(record.target, record.attributeName);
      else visit(record.target);
    }
  }).observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attributes});
})();
