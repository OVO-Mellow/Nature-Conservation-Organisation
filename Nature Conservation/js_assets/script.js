document.addEventListener("DOMContentLoaded", () => {

    // ------------------------------
    // Highlight active page in navbar
    // ------------------------------
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#008000";
            link.style.fontWeight = "bold";
            link.style.textDecoration = "underline";
        }
    });

    // ------------------------------
    // Smooth hover effect for Donate buttons
    // ------------------------------
    const donateButtons = document.querySelectorAll(".btndonate a");
    donateButtons.forEach(btn => {
        btn.addEventListener("mouseenter", () => {
            btn.style.transform = "scale(1.1)";
            btn.style.transition = "0.3s";
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });

    // ------------------------------
    // STOP page redirect + show popup message
    // ------------------------------
    const forms = document.querySelectorAll(".submit-form");
    forms.forEach(form => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you! Your information has been received.");
        });
    });

    // ------------------------------
    // Gallery hover effect
    // ------------------------------
    const galleryItems = document.querySelectorAll(".gallery-item img");
    galleryItems.forEach(img => {
        img.addEventListener("mouseenter", () => {
            img.style.transform = "scale(1.05)";
            img.style.transition = "0.3s";
        });

        img.addEventListener("mouseleave", () => {
            img.style.transform = "scale(1)";
        });
    });

    // ------------------------------
    // LIGHTBOX / MODAL
    // ------------------------------
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    document.body.appendChild(lightbox);

    const closeBtn = document.createElement("div");
    closeBtn.id = "closeBtn";
    closeBtn.innerHTML = "&times;";
    lightbox.appendChild(closeBtn);

    const lightboxImg = document.createElement("img");
    lightbox.appendChild(lightboxImg);

    document.querySelectorAll(".gallery-item img").forEach(image => {
        image.addEventListener("click", (e) => {
            e.preventDefault();
            lightboxImg.src = image.src;
            lightbox.classList.add("active");
        });
    });

    closeBtn.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) lightbox.classList.remove("active");
    });

    // ------------------------------
    // SCROLL FADE-UP TRANSITIONS
    // ------------------------------
    const fadeItems = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    fadeItems.forEach(item => observer.observe(item));

    console.log("Website running: Conservation Mode ");
});
document.addEventListener("DOMContentLoaded", () => {
  // --- Form Submission Modal ---
  const forms = document.querySelectorAll(".submit-form");
  const modal = document.getElementById("infoModal");
  const closeBtn = modal.querySelector(".close-modal");

  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      modal.classList.add("show");
    });
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("show"));
  modal.addEventListener("click", e => { if(e.target === modal) modal.classList.remove("show"); });

  // --- Lightbox for gallery images ---
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  document.body.appendChild(lightbox);
  const img = document.createElement("img");
  lightbox.appendChild(img);

  document.querySelectorAll(".gallery-item img").forEach(image => {
    image.addEventListener("click", () => {
      img.src = image.src;
      lightbox.classList.add("show");
    });
  });

  lightbox.addEventListener("click", () => lightbox.classList.remove("show"));
});
