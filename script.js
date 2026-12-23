// ==========================================
// A PLACE FOR OUR MEMORIES — INTERACTIVE SCRAPBOOK
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // PASSWORD: either code will unlock the scrapbook.
  const acceptedPasscodes = ["061000", "070426"];
  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordScreen = document.getElementById("passwordScreen");
  const passwordCard = document.querySelector(".password-card");
  const passwordError = document.getElementById("passwordError");
  const book = document.getElementById("book");
  const closeArchiveButton = document.getElementById("closeArchive");

  function unlockBook(skipAnimation = false) {
    if (skipAnimation) {
      passwordScreen.style.display = "none";
      book.classList.add("unlocked");
      showPage(0, "next");
      return;
    }

    passwordScreen.classList.add("unlocking");
    setTimeout(() => {
      passwordScreen.style.display = "none";
      passwordScreen.classList.remove("unlocking");
      book.classList.add("unlocked");
      showPage(0, "next");
    }, 450);
  }

  function lockBook() {
    sessionStorage.removeItem("archiveUnlocked");
    book.classList.remove("unlocked");
    passwordInput.value = "";
    passwordError.style.display = "none";
    passwordScreen.style.display = "grid";
  }

  if (sessionStorage.getItem("archiveUnlocked") === "true") {
    unlockBook(true);
  }

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (acceptedPasscodes.includes(passwordInput.value.trim())) {
      sessionStorage.setItem("archiveUnlocked", "true");
      passwordError.style.display = "none";
      unlockBook(false);
    } else {
      passwordError.style.display = "block";
      passwordCard.classList.remove("shake-error");
      void passwordCard.offsetWidth;
      passwordCard.classList.add("shake-error");
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  if (closeArchiveButton) {
    closeArchiveButton.addEventListener("click", lockBook);
  }

  // PAGE NAVIGATION (WITH DIRECTIONAL ANIMATIONS)
  const pages = [...document.querySelectorAll(".book-page")];
  const previousButton = document.getElementById("previousPage");
  const nextButton = document.getElementById("nextPage");
  const pageCounter = document.getElementById("pageCounter");
  const pageDots = document.getElementById("pageDots");
  const backToStartButton = document.getElementById("backToStart");
  let currentPage = 0;

  pages.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "page-dot";
    dot.setAttribute("aria-label", `Go to page ${index + 1}`);
    dot.addEventListener("click", () => {
      const direction = index < currentPage ? "prev" : "next";
      showPage(index, direction);
    });
    pageDots.appendChild(dot);
  });

  function showPage(index, direction = "next") {
    const targetPage = Math.max(0, Math.min(index, pages.length - 1));
    currentPage = targetPage;

    pages.forEach((page, i) => {
      page.classList.remove("active", "turn-next", "turn-prev");
      if (i === currentPage) {
        void page.offsetWidth;
        page.classList.add("active", direction === "prev" ? "turn-prev" : "turn-next");
      }
    });

    [...pageDots.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === currentPage);
      dot.setAttribute("aria-current", i === currentPage ? "page" : "false");
    });

    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

    nextButton.textContent =
      currentPage === pages.length - 2 ? "LAST PAGE →" : "NEXT PAGE →";

    pageCounter.textContent =
      `PAGE ${String(currentPage + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;

    pageCounter.classList.remove("pulse-count");
    void pageCounter.offsetWidth;
    pageCounter.classList.add("pulse-count");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  previousButton.addEventListener("click", () => {
    showPage(currentPage - 1, "prev");
  });

  nextButton.addEventListener("click", () => {
    showPage(currentPage + 1, "next");
  });

  if (backToStartButton) {
    backToStartButton.addEventListener("click", () => {
      showPage(0, "prev");
    });
  }

  // ALBUM CONTENT & CHOSEN PHOTO ANIMATIONS
  const albums = {
    august: {
      title: "August 🌻",
      description: "This folder holds more of YOU",
      photos: [
        {
          image: "images/august-01.jpg",
          title: "August entry 01",
          message: "YOU sa amin with Tialda."
        },
        {
          image: "images/august-02.jpg",
          title: "August entry 02",
          message: "YOU, na naka-pout kasi ayaw mo na akong mag picture."
        },
        {
          image: "images/august-03.jpg",
          title: "August entry 03",
          message: "YOU, na kumakain ng frutos habang nag ku-kwento."
        }
      ]
    },

    september: {
      title: "September 🌹",
      description: "Milktea and Taco Month",
      photos: [
        {
          image: "images/september-01.jpg",
          title: "September entry 01",
          message: "Boss, puwede pa sandal?."
        },
        {
          image: "images/september-02.jpg",
          title: "September entry 02",
          message: "Feeling nonchalant ako diyan wow."
        },
        {
          image: "images/september-03.jpg",
          title: "September entry 03",
          message: "Binabasa mo ba 'to? HAHAHA."
        }
      ]
    },

    october: {
      title: "October 🌻",
      description: "A DAY AT MOA - Basta yan yung highlights for this Month HAHAHA",
      photos: [
        {
          image: "images/october-01.jpg",
          title: "October entry 01",
          message: "Sa Chili's to, nilibre mo pa ako T.T."
        },
        {
          image: "images/october-02.jpg",
          title: "October entry 02",
          message: "Yung gusto mong puntahan sa MOA, when kaya ulit? JK."
        },
        {
          image: "images/october-03.jpg",
          title: "October entry 03",
          message: "Kape na naman, hays."
        }
      ]
    },

    november: {
      title: "November 🌹",
      description: "The last chapter worth keeping",
      photos: [
        {
          image: "images/november-01.jpg",
          title: "November entry 01",
          message: "Ang huling ramen ng dalawang tao."
        },
        {
          image: "images/november-02.jpg",
          title: "November entry 02",
          message: "Ang huling ramen ng dalawang tao (2)."
        },
        {
          image: "images/november-03.jpg",
          title: "November entry 03",
          message: "Heto Last picture na natin nung pinuntahan kita. Tapos after niyan hindi mo na ako kilala HAHAHAHA."
        }
      ]
    }
  };

  const albumGrid = document.querySelector(".album-grid");
  const albumDetail = document.getElementById("albumDetail");
  const albumBack = document.getElementById("albumBack");
  const albumEyebrow = document.getElementById("albumEyebrow");
  const albumTitle = document.getElementById("albumTitle");
  const albumDescription = document.getElementById("albumDescription");
  const albumPhotoGrid = document.getElementById("albumPhotoGrid");

  function openAlbum(key) {
    const album = albums[key];
    if (!album || !albumGrid || !albumDetail || !albumPhotoGrid) return;

    albumTitle.textContent = album.title;
    albumDescription.textContent = album.description;
    albumEyebrow.textContent = "FOLDER CONTENTS";
    albumPhotoGrid.replaceChildren();

    album.photos.forEach((photo) => {
      const article = document.createElement("article");
      article.className = "album-photo-card";

      const tape = document.createElement("div");
      tape.className = "washi-tape mini";

      const imgWrap = document.createElement("div");
      imgWrap.className = "album-photo-slot";
      imgWrap.style.width = "100%";
      imgWrap.style.aspectRatio = "4 / 3";
      imgWrap.style.background = "#e8dac0";
      imgWrap.style.border = "1px dashed #b59f7e";
      imgWrap.style.borderRadius = "6px";
      imgWrap.style.overflow = "hidden";
      imgWrap.style.display = "grid";
      imgWrap.style.placeItems = "center";
      imgWrap.style.marginBottom = "12px";

      const img = document.createElement("img");
      img.src = photo.image;
      img.alt = photo.title;
      img.loading = "lazy";
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "contain";
      img.onerror = () => {
        img.remove();
        const placeholder = document.createElement("span");
        placeholder.textContent = `Upload: ${photo.image}`;
        placeholder.style.fontSize = "11px";
        placeholder.style.color = "#6f655c";
        placeholder.style.fontFamily = "'DM Sans', sans-serif";
        placeholder.style.textAlign = "center";
        placeholder.style.padding = "8px";
        imgWrap.appendChild(placeholder);
      };

      imgWrap.appendChild(img);

      const heading = document.createElement("h3");
      heading.textContent = photo.title;

      const message = document.createElement("p");
      message.textContent = photo.message;

      article.addEventListener("click", () => {
        article.classList.remove("photo-chosen-bounce");
        void article.offsetWidth;
        article.classList.add("photo-chosen-bounce");
      });

      article.append(tape, imgWrap, heading, message);
      albumPhotoGrid.appendChild(article);
    });

    // Remove previous Drive button if switching folders
    const oldDriveWrap = albumDetail.querySelector(".album-drive-wrap");
    if (oldDriveWrap) oldDriveWrap.remove();

    // Category Google Drive link (only clickable once you paste a link into driveLink)
    const driveWrap = document.createElement("div");
    driveWrap.className = "album-drive-wrap";
    driveWrap.style.marginTop = "28px";
    driveWrap.style.textAlign = "center";

    const driveLink = document.createElement("a");
    driveLink.className = "dark-link btn-animate";
    const cleanTitle = album.title.replace(/[🌻🌹]/g, "").trim().toUpperCase();

    if (album.driveLink && album.driveLink.trim() !== "") {
      driveLink.href = album.driveLink.trim();
      driveLink.target = "_blank";
      driveLink.rel = "noopener noreferrer";
      driveLink.textContent = `MORE ${cleanTitle} PHOTOS ON DRIVE ↗`;
    } else {
      driveLink.href = "#";
      driveLink.textContent = `MORE ${cleanTitle} PHOTOS ON DRIVE (LINK PENDING)`;
      driveLink.style.opacity = "0.65";
      driveLink.addEventListener("click", (e) => e.preventDefault());
    }

    driveWrap.appendChild(driveLink);
    albumDetail.appendChild(driveWrap);

    albumGrid.hidden = true;
    albumGrid.style.display = "none";
    albumDetail.hidden = false;
    albumDetail.style.display = "block";

    albumDetail.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function closeAlbum() {
    if (!albumDetail || !albumGrid) return;
    albumDetail.hidden = true;
    albumDetail.style.display = "none";
    albumGrid.hidden = false;
    albumGrid.style.display = "";

    albumGrid.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  document.querySelectorAll(".album-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.remove("chosen-pulse");
      void card.offsetWidth;
      card.classList.add("chosen-pulse");

      setTimeout(() => {
        openAlbum(card.dataset.album);
      }, 160);
    });
  });

  if (albumBack) {
    albumBack.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeAlbum();
    });
  }

  // PHOTO LIGHTBOX WITH CHOSEN PICTURE TRANSITION ANIMATIONS
  const galleryCards = [...document.querySelectorAll(".photo-card")];
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");

  let activePhoto = 0;

  function openLightbox(index, transitionType = "photo-open") {
    activePhoto = (index + galleryCards.length) % galleryCards.length;

    const card = galleryCards[activePhoto];

    lightboxImage.src = card.querySelector("img").src;
    lightboxCaption.textContent = card.dataset.caption || "";

    lightboxContent.classList.remove("photo-open", "slide-next", "slide-prev");
    void lightboxContent.offsetWidth;
    lightboxContent.classList.add(transitionType);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      card.classList.remove("photo-chosen-bounce");
      void card.offsetWidth;
      card.classList.add("photo-chosen-bounce");

      setTimeout(() => {
        openLightbox(index, "photo-open");
      }, 150);
    });
  });

  document.getElementById("lightboxClose")
    .addEventListener("click", closeLightbox);

  document.getElementById("lightboxPrev")
    .addEventListener("click", () => {
      openLightbox(activePhoto - 1, "slide-prev");
    });

  document.getElementById("lightboxNext")
    .addEventListener("click", () => {
      openLightbox(activePhoto + 1, "slide-next");
    });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // SHAKE TO DEVELOP POLAROID
  const favoritePage = document.getElementById("favoritePage");
  const favoritePolaroid = document.getElementById("favoritePolaroid");
  const shakeMeterBar = document.getElementById("shakeMeterBar");
  const enableMotionBtn = document.getElementById("enableMotionBtn");
  const manualShakeBtn = document.getElementById("manualShakeBtn");

  let shakeProgress = 0;
  let favoriteRevealed = false;
  let lastShakeTime = 0;

  function addShakeProgress(amount) {
    if (favoriteRevealed) return;

    shakeProgress = Math.min(100, shakeProgress + amount);
    shakeMeterBar.style.width = `${shakeProgress}%`;

    favoritePolaroid.classList.remove("is-shaking");
    void favoritePolaroid.offsetWidth;
    favoritePolaroid.classList.add("is-shaking");

    if (navigator.vibrate) {
      navigator.vibrate(45);
    }

    if (shakeProgress >= 100) {
      favoriteRevealed = true;
      favoritePolaroid.classList.add("revealed");
      if (manualShakeBtn) manualShakeBtn.style.display = "none";
      if (enableMotionBtn) enableMotionBtn.style.display = "none";
    }
  }

  function handleDeviceMotion(event) {
    if (!favoritePage.classList.contains("active") || favoriteRevealed) return;

    const acc = event.accelerationIncludingGravity || event.acceleration;
    if (!acc) return;

    const totalForce = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
    const now = Date.now();

    if (totalForce > 26 && now - lastShakeTime > 260) {
      lastShakeTime = now;
      addShakeProgress(35);
    }
  }

  if (
    typeof DeviceMotionEvent === "undefined" ||
    typeof DeviceMotionEvent.requestPermission !== "function"
  ) {
    if (enableMotionBtn) enableMotionBtn.style.display = "none";
    window.addEventListener("devicemotion", handleDeviceMotion);
  } else if (enableMotionBtn) {
    enableMotionBtn.addEventListener("click", async () => {
      try {
        const permission = await DeviceMotionEvent.requestPermission();
        if (permission === "granted") {
          window.addEventListener("devicemotion", handleDeviceMotion);
          enableMotionBtn.textContent = "MOTION READY · SHAKE NOW!";
          enableMotionBtn.disabled = true;
        }
      } catch (err) {
        enableMotionBtn.style.display = "none";
      }
    });
  }

  if (manualShakeBtn) {
    manualShakeBtn.addEventListener("click", () => {
      addShakeProgress(35);
    });
  }

  // SCRATCH-OFF STICKER ON FINAL PAGE (DYNAMIC FULL-HEIGHT COVERAGE)
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d", {
    willReadFrequently: true
  });
  const letterPaper = document.querySelector(".letter-paper");
  const revealButton = document.getElementById("revealLetter");

  let isScratching = false;
  let scratched = false;

  function paintScratchCover() {
    if (scratched || !letterPaper) return;

    const paperRect = letterPaper.getBoundingClientRect();
    if (!paperRect.width || !paperRect.height) return;

    // Match the exact width and full height of the letter paper
    canvas.style.width = `${paperRect.width}px`;
    canvas.style.height = `${paperRect.height}px`;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(paperRect.width * dpr);
    canvas.height = Math.round(paperRect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Kraft-foil scratch-off sticker surface
    ctx.fillStyle = "#e8dac0";
    ctx.fillRect(0, 0, paperRect.width, paperRect.height);

    for (let i = 0; i < 650; i++) {
      const x = Math.random() * paperRect.width;
      const y = Math.random() * paperRect.height;
      ctx.fillStyle = i % 2 === 0 ? "#8c7a62" : "#ffffff";
      ctx.globalAlpha = 0.22;
      ctx.fillRect(x, y, 1.4, 1.4);
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#b59f7e";
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(14, 14, paperRect.width - 28, paperRect.height - 28);
    ctx.setLineDash([]);

    ctx.fillStyle = "#2f2a26";
    ctx.textAlign = "center";
    ctx.font = "700 11px 'DM Sans', sans-serif";
    ctx.letterSpacing = "2px";

    // Keep text near the upper-middle visible viewport of the letter
    const textY = Math.min(paperRect.height / 2, 320);

    ctx.fillText(
      "SCRATCH-OFF SCRAPBOOK NOTE",
      paperRect.width / 2,
      textY - 12
    );

    ctx.fillStyle = "#6f655c";
    ctx.font = "28px 'Caveat', cursive";

    ctx.fillText(
      "wipe away the sticker to read 🌻🌹",
      paperRect.width / 2,
      textY + 26
    );

    ctx.globalCompositeOperation = "destination-out";
  }

  function scratchAt(event) {
    if (!isScratching || scratched) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 23, 0, Math.PI * 2);
    ctx.fill();

    checkScratchProgress();
  }

  function checkScratchProgress() {
    const pixels = ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    ).data;

    let transparent = 0;
    const total = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 4 * 32) {
      if (pixels[i] < 80) {
        transparent++;
      }
    }

    if (transparent / Math.ceil(total / 32) > 0.48) {
      revealScratch();
    }
  }

  function revealScratch() {
    if (scratched) return;

    scratched = true;
    canvas.classList.add("scratched-away");
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (scratched) return;

    isScratching = true;
    canvas.setPointerCapture(event.pointerId);
    scratchAt(event);
  });

  canvas.addEventListener("pointermove", scratchAt);

  canvas.addEventListener("pointerup", () => {
    isScratching = false;
  });

  canvas.addEventListener("pointercancel", () => {
    isScratching = false;
  });

  revealButton.addEventListener("click", revealScratch);

  const finalPage = document.getElementById("finalPage");

  const resizeObserver = new ResizeObserver(() => {
    if (finalPage.classList.contains("active") && !scratched) {
      paintScratchCover();
    }
  });

  resizeObserver.observe(document.querySelector(".letter-wrap"));

  // KEYBOARD CONVENIENCE
  document.addEventListener("keydown", (event) => {
    if (lightbox.classList.contains("active")) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") openLightbox(activePhoto - 1, "slide-prev");
      if (event.key === "ArrowRight") openLightbox(activePhoto + 1, "slide-next");
      return;
    }

    if (
      book.classList.contains("unlocked") &&
      !event.target.matches("input, textarea")
    ) {
      if (event.key === "ArrowRight" && currentPage < pages.length - 1) {
        showPage(currentPage + 1, "next");
      }

      if (event.key === "ArrowLeft" && currentPage > 0) {
        showPage(currentPage - 1, "prev");
      }
    }
  });

  // INITIAL PAGE
  showPage(0, "next");
});
