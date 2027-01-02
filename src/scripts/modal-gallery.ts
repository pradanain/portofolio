function setGalleryIndex(gallery: HTMLElement, rawIndex: number) {
  const slides = Array.from(gallery.querySelectorAll<HTMLElement>("[data-gallery-slide]"));
  if (!slides.length) return;

  const total = slides.length;
  const index = ((rawIndex % total) + total) % total;
  gallery.dataset.galleryIndex = String(index);

  slides.forEach((slide, idx) => {
    const active = idx === index;
    slide.classList.toggle("hidden", !active);
    if (active) slide.scrollTop = 0;
  });

  const thumbs = Array.from(gallery.querySelectorAll<HTMLButtonElement>("[data-gallery-thumb]"));
  thumbs.forEach((thumb, idx) => {
    const active = idx === index;
    thumb.setAttribute("aria-pressed", active ? "true" : "false");
    if (active) {
      thumb.setAttribute("aria-current", "true");
    } else {
      thumb.removeAttribute("aria-current");
    }
    thumb.classList.toggle("border-primary", active);
    thumb.classList.toggle("ring-2", active);
    thumb.classList.toggle("ring-primary/35", active);
    thumb.classList.toggle("opacity-100", active);
    thumb.classList.toggle("border-border/70", !active);
    thumb.classList.toggle("opacity-65", !active);
  });

  const labelEl = gallery.querySelector<HTMLElement>("[data-gallery-current-label]");
  if (labelEl) {
    labelEl.textContent = slides[index]?.dataset.galleryLabel || "";
  }

  const counterEl = gallery.querySelector<HTMLElement>("[data-gallery-counter]");
  if (counterEl) {
    counterEl.textContent = `${index + 1} / ${total}`;
  }
}

export function initModals() {
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const openBtn = target.closest("[data-modal-open]");
    if (openBtn) {
      const container =
        openBtn.closest("[data-modal-scope]") ??
        openBtn.closest("[data-project-item]") ??
        openBtn.closest("article");
      const dialog = container?.querySelector<HTMLDialogElement>("[data-modal]");
      if (dialog && !dialog.open) {
        const template = dialog.querySelector<HTMLTemplateElement>("template[data-modal-template]");
        const panel = dialog.querySelector<HTMLElement>("[data-modal-panel]");
        if (template && panel) {
          panel.appendChild(template.content.cloneNode(true));
          template.remove();
        }
        const gallery = dialog.querySelector<HTMLElement>("[data-gallery]");
        if (gallery) setGalleryIndex(gallery, 0);
        dialog.showModal();
      }
      return;
    }

    const closeBtn = target.closest("[data-modal-close]");
    if (closeBtn) {
      const dialog = closeBtn.closest<HTMLDialogElement>("[data-modal]");
      if (dialog?.open) {
        dialog.close();
      }
      return;
    }

    const prevBtn = target.closest("[data-gallery-prev]");
    if (prevBtn) {
      const gallery = prevBtn.closest<HTMLElement>("[data-gallery]");
      if (gallery) {
        const current = Number.parseInt(gallery.dataset.galleryIndex || "0", 10) || 0;
        setGalleryIndex(gallery, current - 1);
      }
      return;
    }

    const nextBtn = target.closest("[data-gallery-next]");
    if (nextBtn) {
      const gallery = nextBtn.closest<HTMLElement>("[data-gallery]");
      if (gallery) {
        const current = Number.parseInt(gallery.dataset.galleryIndex || "0", 10) || 0;
        setGalleryIndex(gallery, current + 1);
      }
      return;
    }

    const thumbBtn = target.closest<HTMLButtonElement>("[data-gallery-thumb]");
    if (thumbBtn) {
      const gallery = thumbBtn.closest<HTMLElement>("[data-gallery]");
      if (gallery) {
        const idx = Number.parseInt(thumbBtn.dataset.galleryThumb || "0", 10) || 0;
        setGalleryIndex(gallery, idx);
      }
      return;
    }

    if (target instanceof HTMLDialogElement && target.hasAttribute("data-modal") && target.open) {
      target.close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const openDialog = document.querySelector<HTMLDialogElement>("dialog[data-modal][open]");
    const gallery = openDialog?.querySelector<HTMLElement>("[data-gallery]");
    if (!gallery) return;

    event.preventDefault();
    const current = Number.parseInt(gallery.dataset.galleryIndex || "0", 10) || 0;
    setGalleryIndex(gallery, event.key === "ArrowRight" ? current + 1 : current - 1);
  });

  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    (event) => {
      const gallery =
        event.target instanceof Element ? event.target.closest<HTMLElement>("[data-gallery]") : null;
      if (!gallery || event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      const gallery =
        event.target instanceof Element ? event.target.closest<HTMLElement>("[data-gallery]") : null;
      if (!gallery || event.changedTouches.length !== 1) return;

      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy)) return;

      const current = Number.parseInt(gallery.dataset.galleryIndex || "0", 10) || 0;
      setGalleryIndex(gallery, dx < 0 ? current + 1 : current - 1);
    },
    { passive: true }
  );
}
