# Zucht, Van Gucht

*"Zucht, alweer Van Gucht..."*

A tiny Chrome extension that hides articles on [HLN.be](https://www.hln.be) about people you are tired of reading about. It comes preloaded with one name. You can guess which one.

No tracking, no ads, no data collection. It runs only on hln.be and does exactly one thing: make the front page Gucht-free.

## How to install (no technical knowledge needed)

Chrome extensions normally come from the Chrome Web Store, but this one you install directly from this page. It takes two minutes:

1. **Download the extension.** Click the green **Code** button at the top of this page, then click **Download ZIP**.
2. **Unzip it.** Find the downloaded file (usually in your Downloads folder) and double-click it. You now have a folder called `zucht-van-gucht-main`. Move it somewhere permanent, for example your Documents folder. Do not delete it later: Chrome loads the extension from this folder every time it starts.
3. **Open the Chrome extensions page.** Type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode.** Use the toggle in the top-right corner of that page.
5. **Load the extension.** Click the **Load unpacked** button (top left) and select the `zucht-van-gucht-main` folder you unzipped in step 2.
6. **Pin it (optional but handy).** Click the puzzle-piece icon to the right of the address bar, find "Zucht, Van Gucht" and click the pin icon.

That's it. Open [hln.be](https://www.hln.be) and enjoy the silence.

## Blocking other people

Click the extension icon in the toolbar. A small panel opens with the list of blocked names, one per line. Add or remove names and click **Save**. Open HLN tabs update instantly.

Matching is forgiving: capitalization and extra spaces do not matter.

## How it works (for the curious)

A content script scans every article teaser card on hln.be and hides the whole tile when the text mentions a blocked name. It keeps watching while you scroll, because HLN loads more articles as you go. It even strips the invisible soft hyphens HLN hides inside headlines, so hyphenated headlines cannot sneak past. Blocked names are stored in Chrome's own settings storage and sync across your devices if you are signed into Chrome.
