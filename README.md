# INVICTUS (v1.9.0)

A personal newspaper that opens when you start Chrome. Free, no account, no API keys.
<img width="1896" height="870" alt="image" src="https://github.com/user-attachments/assets/de8e450c-6927-480d-9bf8-6a3f0cb98a01" />


## What you get
- **Front page and sections:** live headlines on silicon, hardware and 5G, startups and tech, world and business, jobs, and fun, ranked by your interests. New stories are marked since your last visit.
- **Opportunities:** new internships, hackathons and live search links for your focus field.
- **Learn:** skills in demand (counted from today's headlines and listings) and a research desk of new preprints.
- **Word of the day:** from Dictionary.com, with meaning, pronunciation and an example.
- **On this day:** four events from Wikipedia, science and technology first.
- **Random quotes:** a new attributed quote every time it opens (ZenQuotes), plus a "New quote" button. Your own quotes can be mixed in.
- **Reminders and saved links:** star any story, or right-click any page or link and choose "Save to INVICTUS".
- **Look and layout:** five paper tones, light or dark mode, text size, tab order, stories per section, custom RSS feeds, backup and restore.

## Install
1. Unzip the INVICTUS folder somewhere you will keep it (do not delete it afterwards).
2. In Chrome, open the address `chrome://extensions`.
3. Turn on **Developer mode** (switch at the top right).
4. Click **Load unpacked** and choose the INVICTUS folder.
5. INVICTUS appears in your list of extensions.
<img width="1917" height="158" alt="image" src="https://github.com/user-attachments/assets/5795eac4-3351-4ac1-9bae-09e21c08829d" />

## Update
1. Replace the old files in your INVICTUS folder with the new ones.
2. Open `chrome://extensions`.
3. Press the **refresh icon** (circular arrow) on the INVICTUS card.
4. If Chrome asks you to approve new sites, accept. Your saved data and settings are kept.

## Pin the INVICTUS button to the toolbar
Pinning puts the INVICTUS icon next to the address bar, so you can open it with one click at any time.
1. Click the **puzzle-piece icon** (Extensions) at the top right of Chrome, next to the address bar.
2. Find **INVICTUS** in the list.
3. Click the **pin icon** next to it. The icon now stays visible in the toolbar.
   <img width="390" height="187" alt="image" src="https://github.com/user-attachments/assets/912259d6-aed4-46ae-a384-1f87f1012a44" />


To unpin, open the same menu and click the pin icon again. You can also drag the icon left or right to reorder it.

## When it opens
- INVICTUS opens **once each time Chrome starts**, as its own tab.
- Click the **INVICTUS toolbar icon** to open it again whenever you like.
- Normal new tabs are left alone and show Chrome's default page.

To show INVICTUS on **every** new tab instead:
1. Open `manifest.json` in the INVICTUS folder with a text editor.
2. After the `"description"` line, add this line:
   `"chrome_url_overrides": { "newtab": "newtab.html" },`
3. Save, then press the refresh icon on the INVICTUS card in `chrome://extensions`.

To go back, delete that line and refresh again.
<img width="1892" height="862" alt="image" src="https://github.com/user-attachments/assets/99e369d5-68af-44ad-a0a6-30f7ccf855fe" />


## Save pages and links
Right-click any page or link in Chrome and choose **Save to INVICTUS**. Saved items appear in the **Saved** tab. You can also paste a link there, or star any story.

## How it works
Each time it opens, it shows the last saved edition at once, then fetches fresh items from public RSS feeds and APIs (at most every 30 minutes per source). Everything is saved locally in Chrome. Nothing is sent anywhere except the requests to the sources themselves.

## Sources used by the extras
- Word of the day: dictionary.com, with meanings from api.dictionaryapi.dev. Backup: Merriam-Webster, then a built-in list.
- On this day: en.wikipedia.org.
- Quotes: zenquotes.io. Backup: built-in lines.

## Settings
Click **Settings** on the page to change your name, focus field, interests, look, layout, sources (untick to disable, or add your own feed), extra skills to track, front-page boxes, your own quotes, and to export or import a backup.
<img width="1651" height="863" alt="image" src="https://github.com/user-attachments/assets/4dd0af9d-0d72-46a7-9fff-7a3edc04cc04" />
<img width="1895" height="857" alt="image" src="https://github.com/user-attachments/assets/b92a51e8-597a-4d89-90a6-d6a217621a7f" />



## Troubleshooting
- **A section is empty:** open **Source status** at the bottom of the page to see which source failed, then press **Refresh**.
- **Word of the day shows "built-in list":** Dictionary.com and Merriam-Webster could not be reached. It will retry the next time you press Refresh or reopen the page.
- **INVICTUS did not open when Chrome started:** check that the extension is switched on in `chrome://extensions`, then close Chrome completely and start it again.
- **Moved or deleted the folder:** Chrome will mark the extension as broken. Put the folder back, or load it again with **Load unpacked**.

## Notes
Headlines and snippets come from the sources linked on each item. Confirm deadlines and eligibility on the original page.
