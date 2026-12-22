(() => {
  const filters = document.querySelector(".paper-filters");
  const buttons = filters.querySelectorAll("button");
  const papers = document.querySelectorAll("#papers .paper");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const topic = button.dataset.topic;
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      for (const paper of papers) {
        paper.hidden = topic !== "all" && paper.dataset.topic !== topic;
        if (paper.hidden) paper.querySelector("video")?.pause();
      }
    });
  }
  filters.hidden = false;
})();
