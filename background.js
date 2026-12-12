/* Toolbar button opens INVICTUS; right-click "Save to INVICTUS" saves any page or link as a bookmark. */
/* INVICTUS opens once each time Chrome starts, and any time you click its toolbar icon. New tabs stay normal. */
const openInvictus = () => chrome.tabs.create({ url: chrome.runtime.getURL('newtab.html') });
chrome.runtime.onStartup.addListener(openInvictus);
chrome.action.onClicked.addListener(openInvictus);
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'inv-save', title: 'Save to INVICTUS', contexts: ['page', 'link'] });
});
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const url = info.linkUrl || info.pageUrl;
  if (!/^https?:\/\//i.test(url || '')) return;
  const title = info.linkUrl ? (info.selectionText || info.linkUrl) : ((tab && tab.title) || url);
  const r = await chrome.storage.local.get('invictus_bm');
  const list = r.invictus_bm || [];
  if (!list.some(b => b.id === url)) list.unshift({ id: url, title, url, added: Date.now(), deadline: null });
  await chrome.storage.local.set({ invictus_bm: list });
});
