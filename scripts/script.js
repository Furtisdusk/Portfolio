const stem = document.querySelector(".stem");
const blossom = document.querySelector(".blossom");
const leaves = document.querySelectorAll(".leaf");

function updateFlower() {
  // De hele bloem groeit tijdens de eerste 300 pixels scrollen.
  const progress = Math.min(window.scrollY / 400, 1);

  // Steel groeit.
  stem.style.strokeDashoffset = 100 - progress * 100;

  // Bloemknop opent later.
  const bloomProgress = Math.min(
    Math.max((progress - 0.45) / 0.45, 0),
    1
  );

  blossom.style.opacity = bloomProgress;
  blossom.style.transform = `scale(${0.2 + bloomProgress * 0.8})`;

  // Bladeren groeien één voor één uit de steel.
  leaves.forEach((leaf, index) => {
    const start = index * 0.16;
    const leafProgress = Math.min(
      Math.max((progress - start) / 0.22, 0),
      1
    );

    leaf.style.setProperty("--leaf-scale", leafProgress);
    leaf.style.opacity = leafProgress;

    // Voorkom dat een nog onzichtbaar blad per ongeluk klikbaar is.
    leaf.style.pointerEvents = leafProgress > 0.8 ? "auto" : "none";
  });
}

window.addEventListener("scroll", updateFlower, { passive: true });
window.addEventListener("resize", updateFlower);
updateFlower();
