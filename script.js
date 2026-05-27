document.addEventListener("DOMContentLoaded", () => {
  const wheel = document.getElementById("wheel");
  const spinButton = document.getElementById("spin-button");
  const spinButtonFooter = document.getElementById("spin-button2");
  const registrationModal = document.getElementById("registration-modal");

  if (!wheel || !spinButton) {
    return;
  }

  const IS_NO_CARDS =
    typeof window !== "undefined" && window.IS_NO_CARDS === true;

  let isSpinning = false;
  let currentRotation = 0;

  const SPIN_DURATION_MS = 4000;
  const WIN_LABEL = "220 FS"; // целевой выигрыш
  const SECTOR_COUNT = 8;
  const SECTOR_ANGLE = 360 / SECTOR_COUNT;

  // Индексы зелёных секторов 220 FS, считая от верхнего по часовой стрелке:
  // 0 - чёрный RESPIN (верх)
  // 1 - зелёный 220 FS (право-верх)
  // 2 - жёлтый EMPTY (право)
  // 3 - красный 150 FS (право-низ)
  // 4 - чёрный RESPIN (низ)
  // 5 - зелёный 220 FS (лево-низ)
  // 6 - жёлтый EMPTY (лево)
  // 7 - красный 150 FS (лево-верх)
  const WIN_SECTORS = [1, 5];

  const spinToWin = () => {
    if (isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true;

    const FULL_TURNS = 5;
    const EXTRA_FRACTION = 0.05; // +5% круга

    const deltaRotation = (FULL_TURNS + EXTRA_FRACTION) * 360;

    currentRotation += deltaRotation;

    wheel.style.transition = `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.19, 1, 0.22, 1)`;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    const handleTransitionEnd = () => {
      wheel.removeEventListener("transitionend", handleTransitionEnd);

      // Нормализуем угол, чтобы число не росло бесконечно
      currentRotation = currentRotation % 360;

      console.log(`Результат спина: ${WIN_LABEL}`);

      const wheelLayer = document.querySelector(".wheel-layer");
      const bgLayers = Array.from(
        document.querySelectorAll(".bg-layer"),
      );

      if (wheelLayer) {
        wheelLayer.classList.add("hidden");
      }

      if (bgLayers.length > 0) {
        const isMobile =
          typeof window !== "undefined" &&
          window.matchMedia("(max-width: 768px)").matches;
        const resultBgUrl = isMobile
          ? 'url("assets/Mobile 336.jpg")'
          : 'url("assets/1920w light (3).jpg")';
        bgLayers.forEach((layer) => {
          layer.style.backgroundImage = resultBgUrl;
          layer.classList.add("is-visible");
        });
      }

      if (spinButtonFooter) {
        spinButtonFooter.classList.remove("hidden");
      }

      isSpinning = false;
      spinButton.disabled = false;
    };

    wheel.addEventListener("transitionend", handleTransitionEnd);
  };

  spinButton.addEventListener("click", spinToWin);

  const registrationBackdrop = document.getElementById(
    "registration-modal-backdrop",
  );

  if (registrationBackdrop) {
    registrationBackdrop.addEventListener(
      "click",
      (event) => {
        event.stopImmediatePropagation();
      },
      true,
    );
  }

  if (spinButtonFooter && registrationModal) {
    spinButtonFooter.addEventListener("click", () => {
      registrationModal.classList.remove("hidden");
      registrationModal.setAttribute("aria-hidden", "false");
    });
  }
});

