(function () {
  const LEGACY_API_URL = "https://script.google.com/macros/s/AKfycbw7RcNYQv85FWxatdlWC88iRv1GwUeYkDSNikPZv7E56B63HFhPEeKjdZiNWGKppnx3IQ/exec";

  window.StockPilot = {
    apiUrl: LEGACY_API_URL,
    legacyApiUrl: LEGACY_API_URL,
    escapeHtml(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
      }[char]));
    },
    formatCurrency(value) {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));
    },
    formatDate(value) {
      if (!value) return "—";
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
    },
    shopId() { return localStorage.getItem("shop_id"); },
    requireSession() {
      if (!this.shopId() && !/login\.html|signup\.html|index\.html/.test(location.pathname)) {
        location.href = "login.html";
      }
    },
    async post(action, payload = {}) {
      const response = await fetch(this.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, shop_id: this.shopId(), ...payload })
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      return response.json();
    },
    toast(message, type = "success") {
      let stack = document.querySelector(".toast-stack");
      if (!stack) {
        stack = document.createElement("div");
        stack.className = "toast-stack";
        document.body.appendChild(stack);
      }
      const toast = document.createElement("div");
      toast.className = `toast ${type === "error" ? "error" : ""}`;
      toast.textContent = message;
      stack.appendChild(toast);
      setTimeout(() => toast.remove(), 4200);
    },
    initShell() {
      const mobileMenu = document.querySelector(".mobile-menu");
      const sidebar = document.querySelector(".sidebar");
      mobileMenu?.addEventListener("click", () => sidebar?.classList.toggle("open"));
      document.querySelectorAll(".logout").forEach(button => button.addEventListener("click", () => {
        localStorage.removeItem("shop_id");
        localStorage.removeItem("shop_name");
        location.href = "login.html";
      }));
      const shopName = localStorage.getItem("shop_name") || "StockPilot Store";
      document.querySelectorAll("[data-shop-name]").forEach(node => node.textContent = shopName);

      const savedTheme = localStorage.getItem("stockpilot-theme");
      if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.body.classList.add("dark-mode");
      }

      const themeButton = document.createElement("button");
      themeButton.type = "button";
      themeButton.className = "theme-toggle";
      themeButton.setAttribute("aria-label", "Switch color theme");
      const updateThemeButton = () => {
        const isDark = document.body.classList.contains("dark-mode");
        themeButton.setAttribute("aria-pressed", String(isDark));
        themeButton.textContent = isDark ? "☀ Light" : "☾ Dark";
        themeButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
      };
      themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("stockpilot-theme", isDark ? "dark" : "light");
        updateThemeButton();
      });
      const topbar = document.querySelector(".topbar");
      const actions = document.querySelector(".topbar-actions");
      if (actions) {
        actions.appendChild(themeButton);
      } else if (topbar) {
        const actionGroup = document.createElement("div");
        actionGroup.className = "topbar-actions";
        actionGroup.appendChild(themeButton);
        topbar.appendChild(actionGroup);
      } else {
        themeButton.classList.add("theme-toggle-floating");
        document.body.appendChild(themeButton);
      }
      updateThemeButton();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.StockPilot.initShell();
  });
})();
