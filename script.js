(function () {
  const grid = document.getElementById("grid");
  const filterButtons = document.querySelectorAll(".filter");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxMeta = document.getElementById("lightbox-meta");
  let visible = paintings;
  let current = 0;
  let lastFocus = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  function capitalise(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function describe(painting) {
    return `${painting.year} · ${capitalise(painting.medium)} on canvas · ${painting.size}`;
  }

  function renderGrid() {
    grid.replaceChildren();
    visible.forEach((painting, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "card";
      button.setAttribute("aria-label", `View ${painting.title}`);
      button.addEventListener("click", () => openLightbox(index));

      const image = document.createElement("img");
      image.src = painting.image;
      image.alt = painting.alt;
      image.loading = "lazy";

      const caption = document.createElement("span");
      caption.className = "card-caption";
      const title = document.createElement("strong");
      title.textContent = painting.title;
      const meta = document.createElement("span");
      meta.textContent = describe(painting);
      caption.append(title, meta);

      button.append(image, caption);
      item.append(button);
      grid.append(item);
    });
  }

  function showImage(index) {
    current = (index + visible.length) % visible.length;
    const painting = visible[current];
    lightboxImg.src = painting.image;
    lightboxImg.alt = painting.alt;
    lightboxTitle.textContent = painting.title;
    lightboxMeta.textContent = describe(painting);
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      const filter = button.dataset.filter;
      visible = filter === "all" ? paintings : paintings.filter((painting) => painting.medium === filter);
      renderGrid();
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(current + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(current - 1);
    if (event.key === "ArrowRight") showImage(current + 1);
  });

  renderGrid();
})();
