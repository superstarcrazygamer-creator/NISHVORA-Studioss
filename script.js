
document.addEventListener("DOMContentLoaded", function () {

  // 1. Automatic copyright year
  document.querySelectorAll(".current-year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // 2. Mobile navigation menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Welcome popup on homepage
  const welcomePopup = document.getElementById("welcomePopup");
  const closePopup = document.getElementById("closePopup");
  const enterWebsite = document.getElementById("enterWebsite");

  if (welcomePopup) {
    let popupSeen = false;

    try {
      popupSeen = sessionStorage.getItem("nishvoraWelcomeSeen") === "yes";
    } catch (error) {
      popupSeen = false;
    }

    if (!popupSeen) {
      window.setTimeout(function () {
        welcomePopup.classList.add("show");
      }, 700);
    }

    function hideWelcomePopup() {
      welcomePopup.classList.remove("show");

      try {
        sessionStorage.setItem("nishvoraWelcomeSeen", "yes");
      } catch (error) {
        // Popup can still close if browser storage is unavailable.
      }
    }

    if (closePopup) {
      closePopup.addEventListener("click", hideWelcomePopup);
    }

    if (enterWebsite) {
      enterWebsite.addEventListener("click", hideWelcomePopup);
    }

    welcomePopup.addEventListener("click", function (event) {
      if (event.target === welcomePopup) {
        hideWelcomePopup();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && welcomePopup.classList.contains("show")) {
        hideWelcomePopup();
      }
    });
  }

  // 4. Netlify contact form
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    const submitBtn = document.getElementById("submitBtn");
    const successMessage = document.getElementById("successMessage");
    const errorMessage = document.getElementById("errorMessage");

    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      successMessage.style.display = "none";
      errorMessage.style.display = "none";

      const originalButtonText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "SUBMITTING...";

      try {
        const formData = new FormData(contactForm);

        const encodedData = new URLSearchParams();

        for (const [key, value] of formData.entries()) {
          encodedData.append(key, value);
        }

        const response = await fetch("/", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: encodedData.toString()
        });

        if (!response.ok) {
          throw new Error("Form submission failed");
        }

        contactForm.reset();
        successMessage.style.display = "block";

        successMessage.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });

      } catch (error) {
        errorMessage.style.display = "block";

        errorMessage.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });

      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalButtonText;
      }
    });
  }

});
