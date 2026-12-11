// ======================================
// RESPONSIVE NAVIGATION
// ======================================

const siteHeader = document.querySelector("header");
const menuToggle = siteHeader && siteHeader.querySelector(".menu-toggle");
const dropdownToggle = siteHeader && siteHeader.querySelector(".dropdown-toggle");
const dropdown = dropdownToggle && dropdownToggle.closest(".nav-dropdown");

const setDropdownOpen = (isOpen) => {
    if (!dropdown || !dropdownToggle) return;

    dropdown.classList.toggle("dropdown-open", isOpen);
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
};

if (siteHeader && menuToggle) {
    const setMenuOpen = (isOpen) => {
        siteHeader.classList.toggle("menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    };

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    if (dropdownToggle && dropdown) {
        dropdownToggle.addEventListener("click", () => {
            setDropdownOpen(dropdownToggle.getAttribute("aria-expanded") !== "true");
        });

        document.addEventListener("click", event => {
            if (!dropdown.contains(event.target)) {
                setDropdownOpen(false);
            }
        });
    }

    siteHeader.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", () => {
            setDropdownOpen(false);
            setMenuOpen(false);
        });
    });

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            dropdownToggle &&
            dropdownToggle.getAttribute("aria-expanded") === "true"
        ) {
            setDropdownOpen(false);
            dropdownToggle.focus();
            return;
        }

        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1200) {
            setMenuOpen(false);
            setDropdownOpen(false);
        }
    });
}

// ======================================
// FAQ ACCORDION
// ======================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        document.querySelectorAll(".faq-answer").forEach(item => {
            if (item !== answer) {
                item.style.display = "none";
            }
        });

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });
});

// ======================================
// STICKY HEADER SHADOW
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }

});

// ======================================
// ACTIVE NAVIGATION LINK
// ======================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    if (link.href === window.location.href) {
        link.style.color = "#C56F80";
        link.style.fontWeight = "600";
    }

});

// ======================================
// SCROLL ANIMATION
// ======================================

const sections = document.querySelectorAll(
    ".service-card, .feature, .industry-card, .faq-item"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});

// ======================================
// SCROLL TO TOP ON PAGE LOAD
// ======================================

window.onload = () => {
    window.scrollTo(0, 0);
};

// ======================================
// CONSOLE MESSAGE
// ======================================

console.log("KBNR Website Loaded Successfully.");

    const form = document.getElementById("quoteForm");
    const status = document.getElementById("formStatus");
    const submitButton = document.getElementById("submitButton");

    if (form) form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const formData = Object.fromEntries(new FormData(form).entries());

      // TODO: Send formData to your backend, CRM, or approved form service.
      // No data is transmitted by this starter file.
      console.log("Enquiry preview:", formData);

      status.textContent = "Enquiry validated, but not sent. Contact KBNR by email or phone until online submission is available.";
      status.className = "status success";
      submitButton.textContent = "Enquiry Validated";
    });
