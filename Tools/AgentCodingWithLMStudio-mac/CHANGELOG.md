# Changelog

`release.sh` publishes the section of the released version as the GitHub release notes — write it before releasing.

## 1.4.5

- **Preview fullscreen toggle**: added a fullscreen toggle button next to the reload button in the preview header (uses the native Fullscreen API in browsers and macOS Electron with an in-window fallback).
- **Three.js `GLTFLoader` support**: exposed `THREE.GLTFLoader` alongside `THREE.OrbitControls` in both the preview runtime and standalone HTML exports.
- **New `three.js` example — Curiosity on Mars (Mont Mercou)**: added a 21-step bilingual example recreating NASA's Sol 3070 Mont Mercou panoramic scene (360° terrain, Curiosity GLB, Mont Mercou cliff, Mount Sharp foothills, instanced rocks, 194° equirectangular panoramic pass with 100% argentic film grain, and camera presets) with static assets hosted on GitHub. **Cube wave** remains the default `three.js` example.

## 1.4.4

- **Replace Cerebras with Cohere (`Command A`) in Settings**: replaced Cerebras (which now requires a payment method upfront) with **Cohere** (`https://dashboard.cohere.com/api-keys`, `command-a-03-2025`, free Trial API key with 1,000 requests/month and no credit card required).

## 1.4.3

- **Replace Mistral with Cerebras Cloud (`Qwen 3.8 27B`) in Settings**: replaced Mistral (which discontinued its free API tier) with **Cerebras Cloud** (`https://cloud.cerebras.ai/`, `qwen-3.8-27b`, free tier with 1M tokens/day and no credit card required).

## 1.4.2

- **Default example**: starts on the **Simple canvas** example in JavaScript mode by default.
- **Bilingual step titles**: translated all step titles across example processus (French & English) and updated the publisher to automatically generate both French and English step titles.
- **Web editor local access banner**: added a dismissible info banner for the browser permission (“Apps on device” / « Applis sur l'appareil ») with automatic re-appearance and a shortcut to free cloud tiers if local access is refused.

## 1.4.1

- **Fix code-to-prompt generation with local models (`qwen2.5-coder`)**: prevent markdown code fences (` ``` `) in `@error` explanations from overwriting the generated prompt, format fenced snippets as inline code in pedagogical advice, and keep the cell run indicator continuous until prompt generation finishes.

## 1.4.0

- **Smart step subdivision**: when a cell prompt requests code that would be too sophisticated for a single simple cell, the model automatically splits the process into logical sub-steps (`// @step`), keeps a short explanatory comment in the initial cell, and generates and runs each sub-cell sequentially.
- **Code-first prompt generation & pedagogical error feedback**: writing or editing code directly in a cell and pressing Run executes the code immediately, generates (or updates) the matching prompt on the left, and pedagogically explains any errors or bugs below the cell.
- **Faster LLM responses**: streamlined system instructions and cached model resolution in LM Studio.
- **Default startup state**: starts on an empty “New processus” cell by default.

## 1.3.1

- **Toolbar layout**: the toolbar moves to its own row under the title, aligned left; the ⚙︎ settings icon sits alone on the right. The header now stays identical whatever the language or label lengths.

## 1.3.0

- **French and English**: the app follows the macOS language — French if it is French (any region), English otherwise. It can be forced in ⚙︎ Settings → Langue / Language.
- The whole interface, the four example processus (titles, prompts **and code comments**), the update capsule and the camera permission prompt are translated.
- Code generated from a custom prompt gets its comments (and on-page texts) in the app's language, whatever language the prompt is written in.
- Model instructions rewritten in English, which small local models follow best.

## 1.2.0

- **Update checker**: at launch (then every 6 hours) the app checks GitHub for a newer release. If there is one, a small capsule appears at the top right of the window — **Télécharger** opens the new `.dmg`, **×** hides it until the next version. Works silently offline.
- From this version on, you'll be told automatically when a new proce55us is available.

## 1.1.0

- **Four modes** for each processus: **JavaScript** canvas (default), **p5.js** (1.11.13, global mode), **three.js** (r186, with OrbitControls) and **DOM** (a whole web page: HTML + CSS + JS). The preview, the instructions given to the model and the HTML export adapt to the mode.
- A ready-made example per mode: Raster Image, Particules, Vague de cubes, Palette de couleurs. Switching mode loads its example.
- p5.js and three.js are bundled in the app: every mode works offline.

## 1.0.0

- First standalone macOS release of proce55us (universal: Apple Silicon + Intel, macOS 12+).
- Prompt-driven processus with editable code, live preview and HTML export.
- LM Studio by default; Google AI Studio, Groq, Mistral or OpenRouter with a free API key.
