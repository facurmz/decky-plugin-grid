# decky-grid

**An unofficial fork of [SteamGridDB for Decky Loader](https://github.com/SteamGridDB/decky-steamgriddb) by Jozen Blue Martinez, with contributions from Travis Lane (Tormak) and the [original contributors](https://github.com/SteamGridDB/decky-steamgriddb/graphs/contributors).** Thanks to the [testers and translators](#credits) who helped make the plugin available worldwide.

[facurmz](https://github.com/facurmz/decky-grid) maintains this fork under the original [GPL-3.0-or-later license](LICENSE). Decky still identifies the plugin as **SteamGridDB**.

## What changed

- On Home or in the Library, open the context menu for a single game and choose **Manage → Change Artwork...**. The command appears once, just after **Mark as Private** when that entry is available, or at the end if Steam provides no privacy entry.
- Quick Access keeps the settings and removes the quick guide, translation credits panel and social links.
- Artwork style filters and the Back and Save prompts now support translated labels. This fork updates both Latin American and European Spanish.

Easily browse and manage Steam artwork from SteamGridDB or your local files from within gaming mode.

<img src="docs/capsule.png" width="33.33%"><img src="docs/manage.png" width="33.33%"><img src="docs/filters.png" width="33.33%">

## Features
- Browse assets from SteamGridDB for the selected game.
- Support for non-Steam shortcuts and Source/GoldSrc mods.
- Ability to change icons for Steam or non-Steam shortcuts.
- Manually select images from the local file system.
- Utility to apply invisible assets.
- Logo anchor point positioner and resizer.
- Square capsules.
- Change capsule type of recently played game.

## Installation

The Decky store listing installs the original plugin. This fork shares its identity, so the two versions cannot be installed side by side as separate plugins.

To build from source, clone [facurmz/decky-grid](https://github.com/facurmz/decky-grid), then run `pnpm install --frozen-lockfile` and `pnpm build` in the repository. The compiled frontend goes into `dist/`.

## Credits

**Early Testing:** Emenesu, Mr. Mendelli  
**Development Help:** [SDH Discord](https://discord.gg/ZU74G2NJzk)  

[Original translation project](https://crowdin.com/project/decky-steamgriddb)

| Language | Translators |
| - | - |
| **Čeština** | zenobit, theczechczech |
| **Dansk** | Jakob Frank Mogensen |
| **Deutsch** | Kurikuo, benutzer_artur7, Anja, FL0W, Remirax, LittleFreak, 'bignutty, Tom Taylor |
| **Español-España** | Andrea Laguillo, Kam, m0uch0 |
| **Español-Latinoamérica** | Kam, Knux03 |
| **Français** | Michael Jean, Xunkar |
| **Magyar** | minttuNB, BudaiChris |
| **Italiano** | SpagottoB37, RodoMa92, federico-ntr |
| **Nederlands** | Phanpy100 (Fanny), Jannes Verlinde |
| **Norsk** | minttuNB |
| **Polski** | DRS, Michał Kwiatkowski, MAX0R, Szymon Kucharski, minttuNB |
| **Português-Brasil** | Oregano, Thomas Eric |
| **Português** | Kokasgui, Ev1lbl0w |
| **Română** | Munt |
| **Suomi** | Jage |
| **Svenska** | Moneyman Dan, Super, Daniel Nylander |
| **Türkçe** | Bilgehan Ceviz, Sib &#124; Twig |
| **Ελληνικά** | Emenesu |
| **Русский** | fycher, LostHikking |
| **Українська** | Veydzher, Kefir |
| **한국어** | yor42, sua (sua_owo) |
| **日本語** | Nes, Hogman |
| **正體中文** | mingyc |
| **简体中文** | zhzy0077, XHXIAIEIN, simon3000 |
