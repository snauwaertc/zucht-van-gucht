const TEASER_SELECTOR = '.ankeiler';
const TILE_SELECTOR = 'li.tile';
const DEBOUNCE_MS = 200;
const DEFAULT_BLOCKED_NAMES = ['Van Gucht'];

let blockedRegexes = [];

// HLN headlines contain soft hyphens (U+00AD) inside words, strip them before matching.
const normalizeText = (text) => text.replace(/\u00AD/g, '').replace(/\s+/g, ' ');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildRegexes = (names) =>
  names
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name) => new RegExp(escapeRegex(name).replace(/\s+/g, '\\s*'), 'i'));

const isBlocked = (text) => blockedRegexes.some((pattern) => pattern.test(text));

const hideBlockedTeasers = () => {
  document.querySelectorAll(TEASER_SELECTOR).forEach((teaser) => {
    if (teaser.dataset.personaBlockerChecked === 'true') return;
    teaser.dataset.personaBlockerChecked = 'true';
    if (!isBlocked(normalizeText(teaser.textContent))) return;
    const tile = teaser.closest(TILE_SELECTOR) || teaser;
    tile.style.setProperty('display', 'none', 'important');
    tile.dataset.personaBlockerHidden = 'true';
  });
};

const resetAndRescan = () => {
  document.querySelectorAll('[data-persona-blocker-hidden="true"]').forEach((tile) => {
    tile.style.removeProperty('display');
    delete tile.dataset.personaBlockerHidden;
  });
  document.querySelectorAll('[data-persona-blocker-checked="true"]').forEach((teaser) => {
    delete teaser.dataset.personaBlockerChecked;
  });
  hideBlockedTeasers();
};

let debounceTimer = null;
const scheduleScan = () => {
  if (debounceTimer !== null) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(hideBlockedTeasers, DEBOUNCE_MS);
};

chrome.storage.sync.get({ blockedNames: DEFAULT_BLOCKED_NAMES }, (items) => {
  blockedRegexes = buildRegexes(items.blockedNames);
  hideBlockedTeasers();

  // HLN loads more teasers while scrolling, so keep watching for new ones.
  const observer = new MutationObserver(scheduleScan);
  observer.observe(document.body, { childList: true, subtree: true });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'sync' || !changes.blockedNames) return;
  blockedRegexes = buildRegexes(changes.blockedNames.newValue || DEFAULT_BLOCKED_NAMES);
  resetAndRescan();
});
