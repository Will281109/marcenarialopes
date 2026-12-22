(() => {
  document.querySelectorAll(".room-row").forEach((row) => {
    let slides;
    let labels;
    let descriptions;
    try {
      slides = JSON.parse(row.dataset.slides || "[]");
      labels = JSON.parse(row.dataset.labels || "[]");
      descriptions = JSON.parse(row.dataset.descriptions || "[]");
    } catch (error) {
      console.error("Não foi possível ler os dados deste ambiente.", error);
      return;
    }

    const image = row.querySelector(".room-slider__img");
    const tag = row.querySelector(".room-slider__tag");
    const description = row.querySelector(".room-row__desc");
    const dotsContainer = row.querySelector(".room-slider__dots");
    const slider = row.querySelector(".room-slider");
    if (!slides.length || !image || !dotsContainer || !slider) return;

    const roomName = row.querySelector("h3")?.textContent.trim() || "Ambiente";
    let index = 0;

    dotsContainer.innerHTML = slides.map((_, slideIndex) =>
      `<button type="button" class="room-slider__dot${slideIndex === 0 ? " is-active" : ""}" aria-label="Ver ${roomName}, opção ${slideIndex + 1}" aria-pressed="${slideIndex === 0}"></button>`
    ).join("");
    const dots = [...dotsContainer.querySelectorAll(".room-slider__dot")];

    const controls = document.createElement("div");
    controls.className = "room-slider__controls";
    controls.innerHTML = `<button type="button" class="room-slider__control" data-direction="-1" aria-label="Imagem anterior de ${roomName}">‹</button><button type="button" class="room-slider__control" data-direction="1" aria-label="Imagem seguinte de ${roomName}">›</button>`;
    slider.append(controls);

    const showSlide = (nextIndex) => {
      index = (nextIndex + slides.length) % slides.length;
      image.src = slides[index];
      image.alt = `${roomName} — referência ${labels[index] || `opção ${index + 1}`}`;
      if (tag) tag.textContent = labels[index] || `Opção ${index + 1}`;
      if (description && descriptions[index]) description.textContent = descriptions[index];
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
        dot.setAttribute("aria-pressed", String(dotIndex === index));
      });
    };

    dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => showSlide(dotIndex)));
    controls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-direction]");
      if (button) showSlide(index + Number(button.dataset.direction));
    });
    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showSlide(index - 1);
      if (event.key === "ArrowRight") showSlide(index + 1);
    });
    image.addEventListener("error", () => {
      image.alt = `Imagem indisponível: ${roomName} — ${labels[index] || "referência"}`;
      console.error(`Imagem não encontrada para ${roomName}: ${slides[index]}`);
    });
  });
})();
