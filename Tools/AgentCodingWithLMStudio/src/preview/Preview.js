import { el } from "../ui/dom.js";
import { icons } from "../ui/icons.js";
import { t, tn } from "../i18n/index.js";

/**
 * Panneau de droite : affiche le résultat en direct dans une iframe.
 * L'iframe est autorisée à utiliser la caméra (attribut allow).
 */
export class Preview {
  /** Appelé quand on clique sur « Relancer » (branché par main.js). */
  onReload = () => {};

  constructor(root) {
    this.root = root;
    this.info = el("p", "preview__info", t("preview.none"));
    const reload = el("button", "icon-button", icons.restart);
    reload.title = t("preview.reload");
    reload.setAttribute("aria-label", t("preview.reload"));
    reload.addEventListener("click", () => this.onReload());

    this.fullscreenBtn = el("button", "icon-button", icons.fullscreen);
    this.fullscreenBtn.addEventListener("click", () => this.toggleFullscreen());
    this.updateFullscreenButton();

    const actions = el("div", "preview__actions");
    actions.append(reload, this.fullscreenBtn);

    const header = el("header", "preview__header");
    const title = el("div", "preview__title", `<h2>${t("preview.title")}</h2>`);
    title.append(this.info);
    header.append(title, actions);

    this.iframe = el("iframe", "preview__frame");
    this.iframe.allow = "camera; fullscreen";
    this.empty = el("div", "preview__empty", t("preview.empty"));

    const stage = el("div", "preview__stage");
    stage.append(this.iframe, this.empty);
    root.append(header, stage);

    const syncFullscreen = () => this.updateFullscreenButton();
    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("webkitfullscreenchange", syncFullscreen);
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        this.root.classList.contains("is-fullscreen")
      ) {
        this.root.classList.remove("is-fullscreen");
        this.updateFullscreenButton();
      }
    });
  }

  get isNativeFullscreen() {
    return (
      (document.fullscreenElement ?? document.webkitFullscreenElement) ===
      this.root
    );
  }

  get isFullscreen() {
    return (
      this.isNativeFullscreen || this.root.classList.contains("is-fullscreen")
    );
  }

  async toggleFullscreen() {
    if (this.isNativeFullscreen) {
      await (document.exitFullscreen ?? document.webkitExitFullscreen)?.call(
        document,
      );
      return;
    }
    if (this.root.classList.contains("is-fullscreen")) {
      this.root.classList.remove("is-fullscreen");
      this.updateFullscreenButton();
      return;
    }
    const request =
      this.root.requestFullscreen ?? this.root.webkitRequestFullscreen;
    if (request) {
      try {
        await request.call(this.root);
        return;
      } catch {
        // Repli en plein écran dans la fenêtre si l'API Fullscreen est refusée
      }
    }
    this.root.classList.add("is-fullscreen");
    this.updateFullscreenButton();
  }

  updateFullscreenButton() {
    const active = this.isFullscreen;
    const label = t(active ? "preview.exitFullscreen" : "preview.fullscreen");
    this.fullscreenBtn.innerHTML = active
      ? icons.fullscreenExit
      : icons.fullscreen;
    this.fullscreenBtn.title = label;
    this.fullscreenBtn.setAttribute("aria-label", label);
    this.fullscreenBtn.setAttribute("aria-pressed", String(active));
  }

  /** Fenêtre de l'iframe (pour filtrer les messages reçus). */
  get window() {
    return this.iframe.contentWindow;
  }

  /** Charge un nouveau document dans l'iframe. */
  load(html, count) {
    this.iframe.srcdoc = html;
    this.empty.hidden = true;
    this.info.textContent = tn("preview.loaded", count);
  }

  /** Vide l'aperçu. */
  clear() {
    this.iframe.srcdoc = "";
    this.empty.hidden = false;
    this.info.textContent = t("preview.none");
  }
}
