const DEFAULT_BLOCKED_NAMES = ['Van Gucht'];

const namesField = document.getElementById('names');
const saveButton = document.getElementById('save');
const statusLabel = document.getElementById('status');

chrome.storage.sync.get({ blockedNames: DEFAULT_BLOCKED_NAMES }, (items) => {
  namesField.value = items.blockedNames.join('\n');
});

saveButton.addEventListener('click', () => {
  const blockedNames = namesField.value
    .split('\n')
    .map((name) => name.trim())
    .filter((name) => name.length > 0);

  chrome.storage.sync.set({ blockedNames }, () => {
    if (chrome.runtime.lastError) {
      statusLabel.textContent = 'Save failed: ' + chrome.runtime.lastError.message;
      statusLabel.style.color = '#b00020';
      return;
    }
    statusLabel.textContent = 'Saved';
    statusLabel.style.color = '#2a7a2a';
    setTimeout(() => { statusLabel.textContent = ''; }, 1500);
  });
});
