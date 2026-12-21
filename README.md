# NineOne Studio 0.2

A local voiceover editor for desktop Chrome or Edge. Download **NineOne.html** and open it directly. No account, Python, terminal or server required. The editor makes no network requests. Work is in memory and closing the window clears it.

1. Pick a short voice recording. Add optional music and UTF-8 SRT captions.
2. Add clips, reorder them with arrows, and pick portrait or landscape. The sequence plays muted and loops for the narration duration. The clip strip shows one cycle. Click the waveform to seek.
3. Play to review. Voice processing uses high-pass filtering, compression and peak adjustment. Shortening pauses changes timing, so use SRT timed to the shortened narration.
4. Save a stereo WAV or export video in real time. Keep the tab visible. The browser chooses MP4 when supported or WebM. Try a short test first. Long recordings can exhaust memory, and cuts may stutter on slower hardware. Source codecs must be browser-decodable.

This version supports manual clip ordering and SRT import. It does not generate captions, choose scenes automatically or provide YouTube analytics. Avoid committing recordings or credentials here.

## Windows and testing

The optional Windows launcher embeds the same HTML and opens Edge in app mode, falling back to the default HTML handler. It is unsigned. To build locally on Windows with .NET Framework, run build.ps1 from PowerShell. The HTML works independently.

Run node test.cjs for startup and processing checks. For the optional browser smoke test install Playwright with npm install --no-save playwright@1.56.1, run npx playwright install chromium, then node smoke.cjs. The test generates its own short sample media.
