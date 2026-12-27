document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");

  const updateHeader = () => {
    if (!header) return;
    const shouldFill = window.scrollY > 32 || body.classList.contains("inner-page");
    header.classList.toggle("is-scrolled", shouldFill);
  };

  const closeMenu = () => {
    body.classList.remove("nav-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const opening = !body.classList.contains("nav-open");
      body.classList.toggle("nav-open", opening);
      menuToggle.setAttribute("aria-expanded", String(opening));
      menuToggle.setAttribute("aria-label", opening ? "Close navigation" : "Open navigation");
      if (opening) {
        header?.classList.add("is-scrolled");
      } else {
        updateHeader();
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) {
      closeMenu();
      menuToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880 && body.classList.contains("nav-open")) {
      closeMenu();
    }
  });

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  document.documentElement.classList.add("js-ready");
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const inquiryForm = document.querySelector("[data-inquiry-form]");
  if (inquiryForm) {
    const params = new URLSearchParams(window.location.search);
    const requestedInterest = params.get("interest");
    const interestField = inquiryForm.elements.namedItem("interest");
    const messageField = inquiryForm.elements.namedItem("message");

    if (requestedInterest && interestField) {
      const options = Array.from(interestField.options);
      const matched = options.find((option) =>
        option.value.toLowerCase().includes(requestedInterest.toLowerCase()) ||
        option.textContent.toLowerCase().includes(requestedInterest.toLowerCase())
      );
      if (matched) {
        interestField.value = matched.value;
      } else if (messageField) {
        messageField.value = `I am interested in: ${requestedInterest}\n\n`;
      }
    }

    const buildBrief = () => {
      const data = new FormData(inquiryForm);
      const get = (key) => String(data.get(key) || "").trim();
      const lines = [
        `Name: ${get("name")}`,
        `Company: ${get("company") || "Not provided"}`,
        `Email: ${get("email")}`,
        `Country / region: ${get("country") || "Not provided"}`,
        `Collection or service: ${get("interest") || "General inquiry"}`,
        `Estimated quantity: ${get("quantity") || "To be discussed"}`,
        `Target timeline: ${get("timeline") || "To be discussed"}`,
        "",
        "Project notes:",
        get("message") || "Not provided",
      ];
      return {
        subject: `Yunjin project inquiry — ${get("company") || get("name") || "Website inquiry"}`,
        body: lines.join("\n"),
      };
    };

    const status = inquiryForm.querySelector("[data-form-status]");
    const showStatus = (message) => {
      if (!status) return;
      status.textContent = message;
      status.classList.add("is-visible");
    };

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;
      const { subject, body } = buildBrief();
      const mailto = `mailto:cczx2018@sina.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showStatus("Your email app is opening with the project brief ready to send. This website does not store form data.");
      window.location.href = mailto;
    });

    const copyButton = inquiryForm.querySelector("[data-copy-brief]");
    copyButton?.addEventListener("click", async () => {
      if (!inquiryForm.reportValidity()) return;
      const { subject, body } = buildBrief();
      const text = `${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(text);
        showStatus("Project brief copied. Paste it into an email to cczx2018@sina.com or share it with the sales team.");
      } catch {
        showStatus("Clipboard access is unavailable in this browser. Please complete the form and use the email button instead.");
      }
    });
  }
});
