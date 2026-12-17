// Opens Business Buddy in a tab, or focuses the existing one.
const APP_URL = chrome.runtime.getURL('app.html');

async function openApp() {
  try {
    const [existing] = await chrome.tabs.query({ url: APP_URL });
    if (existing) {
      await chrome.tabs.update(existing.id, { active: true });
      await chrome.windows.update(existing.windowId, { focused: true });
      return;
    }
  } catch (e) { /* fall through and open a new tab */ }
  await chrome.tabs.create({ url: APP_URL });
}

chrome.action.onClicked.addListener(openApp);
