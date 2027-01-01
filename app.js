(function () {
  const LEGACY_API_URL = "https://script.google.com/macros/s/AKfycbw7RcNYQv85FWxatdlWC88iRv1GwUeYkDSNikPZv7E56B63HFhPEeKjdZiNWGKppnx3IQ/exec";
  const translations = {
    en: {
      dashboard:"Dashboard", inventory:"Inventory", sales:"Sales", subscription:"Subscription", settings:"Settings",
      adminConsole:"Admin console", workspace:"Workspace", administration:"Administration", signOut:"Sign out",
      administrator:"Administrator", platformAdmin:"Platform Admin", overview:"Overview",
      save:"Save", cancel:"Cancel", close:"Close", search:"Search", exportCsv:"Export CSV",
      operatingOverview:"Operating overview", productCatalog:"Product catalog", manageProducts:"Manage stock levels and product details.",
      salesManagement:"Sales management", recordTransactions:"Record transactions and review sales history.",
      plansBilling:"Plans and billing", workspaceSettings:"Workspace settings", configureAlerts:"Configure integrations and operational alerts.",
      addProduct:"Add product", editProduct:"Edit product", saveProduct:"Save product", productName:"Product name",
      category:"Category", stockQuantity:"Stock quantity", unitPrice:"Unit price", minimumThreshold:"Minimum threshold",
      adjustStock:"Adjust stock", stockAdjustment:"Stock adjustment", adjustmentType:"Adjustment type", addStock:"Add stock",
      removeStock:"Remove stock", adjustmentQuantity:"Quantity to adjust", adjustmentNote:"Reason / note",
      stockCannotNegative:"Stock cannot go below zero.", stockUpdated:"Stock updated successfully.",
      totalProducts:"Total products", lowStock:"Low stock", todaysSales:"Today's sales", monthlyRevenue:"Monthly revenue",
      activeCatalog:"Active catalog", needsAttention:"Needs attention", grossRevenue:"Gross revenue", thisMonth:"This month",
      revenueTrend:"Revenue trend", inventoryHealth:"Inventory health", todayWeekMonth:"Today / Week / Month",
      allCategories:"All categories", lowStockOnly:"Low stock only", product:"Product", price:"Price",
      threshold:"Threshold", status:"Status", actions:"Actions", inStock:"In stock", outOfStock:"Out of stock",
      noProducts:"No products match your filters.", saleId:"Sale", quantity:"Quantity", amount:"Amount", date:"Date",
      salesHistory:"Sales history", revenueOverview:"Revenue overview", todaysRevenue:"Today's revenue",
      weeklyRevenue:"Weekly revenue", transactions:"Transactions", searchSales:"Search sales",
      recordSale:"Record sale", productIdOrName:"Product ID or name", saleQuantity:"Quantity", salePrice:"Unit price",
      currentPlan:"Current plan", paymentReference:"UPI transaction ID", submitForVerification:"Submit for verification",
      choosePlan:"Choose a plan", telegramNotifications:"Telegram notifications", botToken:"Bot token",
      chatId:"Chat ID", saveSettings:"Save settings", businessName:"Business name", workspaceId:"Workspace ID",
      signIn:"Sign in", welcomeBack:"Welcome back", signInWorkspace:"Sign in to your workspace.",
      workEmail:"Work email", password:"Password", createWorkspace:"Create your workspace",
      startManaging:"Start managing inventory and sales in minutes.", businessNameLabel:"Business name",
      createAccount:"Create workspace", noAccount:"New to StockPilot?", hasAccount:"Already registered?",
      platformOperations:"Platform operations", reviewWorkspaces:"Review workspaces and payment requests.",
      allWorkspaces:"All workspaces", paymentRequests:"Payment requests", shopId:"Shop ID", ownerEmail:"Owner email",
      created:"Created", transaction:"Transaction", pendingReview:"Pending review", approvedPayments:"Approved payments",
      noActiveSubscription:"No active subscription. Choose a plan to continue.", paymentServicePending:"Payment verification is still pending.",
      totalWorkspaces:"Total workspaces", refreshData:"Refresh data", allStatuses:"All statuses", payment:"Payment",
      features:"Features", startFree:"Start free", heroHeadline:"Inventory operations,", heroAccent:"under control.",
      heroDescription:"StockPilot gives every shop a clear view of products, sales, revenue, and low-stock risks—without spreadsheets or operational guesswork.",
      createYourWorkspace:"Create your workspace", demoDashboard:"View demo dashboard", realtimeInventory:"Real-time inventory",
      inventoryFeature:"Track quantities, minimum stock thresholds, categories, pricing, and product health from one workspace.",
      salesIntelligence:"Sales intelligence", salesFeature:"Record transactions and monitor daily, weekly, and monthly performance with visual analytics.",
      builtForOperators:"Built for operators", operatorFeature:"Fast workflows, clear alerts, subscription controls, and a responsive interface for every device.",
      noSales:"No sales match these filters.", allStatusesLabel:"All statuses", pending:"Pending", approved:"Approved",
      today:"Today", week:"Week", month:"Month", healthy:"Healthy", low:"Low stock", out:"Out of stock",
      darkMode:"Dark", lightMode:"Light", starterPlan:"Starter", growthPlan:"Growth", proPlan:"Pro",
      twoMonths:"/ 2 months", sixMonths:"/ 6 months", twelveMonths:"/ 12 months", upTo500:"Up to 500 products",
      upTo2500:"Up to 2,500 products", unlimitedProducts:"Unlimited products", salesManagementFeature:"Sales management",
      emailSupport:"Email support", advancedAnalytics:"Advanced analytics", telegramAlerts:"Telegram alerts",
      prioritySupport:"Priority support", allIntegrations:"All integrations", chooseStarter:"Choose Starter",
      chooseGrowth:"Choose Growth", choosePro:"Choose Pro", completePayment:"Complete payment",
      approve:"Approve", delete:"Delete", confirmDeleteProduct:"Delete this product?",
      productDeleted:"Product deleted.", productUpdated:"Product updated.", productCreated:"Product created.",
      saveFailed:"Could not save the product.", loadingPrice:"Loading price from billing service…",
      invalidPaymentResponse:"Billing service returned an invalid amount or payment link.",
      paymentLinkFailed:"Could not verify the payment link. Try again later; no payment was initiated.",
      transactionPending:"Reference submitted. Waiting for payment verification.",
      paymentVerified:"Payment verified. Refreshing subscription…", paymentSubmitted:"Payment reference submitted for verification.",
      expires:"Expires", noWorkspaces:"No matching workspaces.", noPaymentRequests:"No payment requests match this filter.",
      searchWorkspaces:"Search workspaces", system:"System", openPaymentLink:"Open payment link",
      authHeadline:"One workspace. Every stock decision.", authDescription:"Move faster with a complete operating view of your inventory, sales, and customer growth.",
      emptyProducts:"No products match your filters.", adminSecurityNote:"Admin operations must be authorized by the backend. This static page is an interface, not an access-control boundary.",
      signupHeadline:"Build a stronger retail operation.",
      signupDescription:"Bring inventory visibility, sales tracking, and subscription management into one dependable platform.",
      stockSalesValue:"Stock value (selling price)", salesCountToday:"Sales count today",
      importCsv:"Import CSV", downloadTemplate:"CSV template", stockHistory:"Stock adjustment history",
      localHistoryNote:"Saved on this browser only; not a server audit log.", movementType:"Movement",
      change:"Change", reason:"Reason", time:"Time", actor:"User", noMovements:"No stock adjustments recorded here yet.",
      importSuccess:"CSV import finished.", importFailed:"CSV import failed.", invalidCsv:"CSV format is invalid or required columns are missing.",
      backupJson:"Download JSON backup", backupSuccess:"Backup downloaded.", backupFailed:"Could not create a backup.",
      topProducts:"Top-selling products", unitsSold:"Units sold", noSalesData:"No sales data available.",
      historySaveFailed:"Stock changed, but local history could not be saved.",
      backupContents:"Products, sales and this browser's stock history; store the file safely."
    },
    hi: {
      dashboard:"डैशबोर्ड", inventory:"इन्वेंटरी", sales:"बिक्री", subscription:"सब्सक्रिप्शन", settings:"सेटिंग्स",
      adminConsole:"एडमिन कंसोल", workspace:"वर्कस्पेस", administration:"प्रशासन", signOut:"साइन आउट",
      administrator:"एडमिनिस्ट्रेटर", platformAdmin:"प्लेटफ़ॉर्म एडमिन", overview:"ओवरव्यू",
      save:"सेव करें", cancel:"रद्द करें", close:"बंद करें", search:"खोजें", exportCsv:"CSV निर्यात",
      operatingOverview:"बिज़नेस ओवरव्यू", productCatalog:"प्रोडक्ट कैटलॉग", manageProducts:"स्टॉक और प्रोडक्ट विवरण प्रबंधित करें।",
      salesManagement:"बिक्री प्रबंधन", recordTransactions:"लेन-देन दर्ज करें और बिक्री इतिहास देखें।",
      plansBilling:"प्लान और बिलिंग", workspaceSettings:"वर्कस्पेस सेटिंग्स", configureAlerts:"इंटीग्रेशन और स्टॉक अलर्ट सेट करें।",
      addProduct:"प्रोडक्ट जोड़ें", editProduct:"प्रोडक्ट संपादित करें", saveProduct:"प्रोडक्ट सेव करें", productName:"प्रोडक्ट का नाम",
      category:"श्रेणी", stockQuantity:"स्टॉक मात्रा", unitPrice:"प्रति यूनिट कीमत", minimumThreshold:"न्यूनतम स्टॉक सीमा",
      adjustStock:"स्टॉक समायोजित करें", stockAdjustment:"स्टॉक समायोजन", adjustmentType:"समायोजन प्रकार", addStock:"स्टॉक जोड़ें",
      removeStock:"स्टॉक घटाएँ", adjustmentQuantity:"समायोजन मात्रा", adjustmentNote:"कारण / टिप्पणी",
      stockCannotNegative:"स्टॉक शून्य से कम नहीं हो सकता।", stockUpdated:"स्टॉक सफलतापूर्वक अपडेट हुआ।",
      totalProducts:"कुल प्रोडक्ट", lowStock:"कम स्टॉक", todaysSales:"आज की बिक्री", monthlyRevenue:"मासिक आय",
      activeCatalog:"सक्रिय कैटलॉग", needsAttention:"ध्यान देना ज़रूरी", grossRevenue:"कुल आय", thisMonth:"इस महीने",
      revenueTrend:"आय का रुझान", inventoryHealth:"इन्वेंटरी स्थिति", todayWeekMonth:"आज / सप्ताह / महीना",
      allCategories:"सभी श्रेणियाँ", lowStockOnly:"केवल कम स्टॉक", product:"प्रोडक्ट", price:"कीमत",
      threshold:"सीमा", status:"स्थिति", actions:"कार्रवाई", inStock:"स्टॉक में", outOfStock:"स्टॉक खत्म",
      noProducts:"फ़िल्टर से मेल खाते प्रोडक्ट नहीं मिले।", saleId:"बिक्री", quantity:"मात्रा", amount:"राशि", date:"तारीख",
      salesHistory:"बिक्री इतिहास", revenueOverview:"आय का सारांश", todaysRevenue:"आज की आय",
      weeklyRevenue:"साप्ताहिक आय", transactions:"लेन-देन", searchSales:"बिक्री खोजें",
      recordSale:"बिक्री दर्ज करें", productIdOrName:"प्रोडक्ट ID या नाम", saleQuantity:"मात्रा", salePrice:"प्रति यूनिट कीमत",
      currentPlan:"मौजूदा प्लान", paymentReference:"UPI ट्रांज़ैक्शन ID", submitForVerification:"सत्यापन के लिए भेजें",
      choosePlan:"प्लान चुनें", telegramNotifications:"Telegram सूचनाएँ", botToken:"बॉट टोकन",
      chatId:"चैट ID", saveSettings:"सेटिंग्स सेव करें", businessName:"बिज़नेस का नाम", workspaceId:"वर्कस्पेस ID",
      signIn:"साइन इन", welcomeBack:"वापस स्वागत है", signInWorkspace:"अपने वर्कस्पेस में साइन इन करें।",
      workEmail:"काम का ईमेल", password:"पासवर्ड", createWorkspace:"अपना वर्कस्पेस बनाएँ",
      startManaging:"कुछ ही मिनटों में इन्वेंटरी और बिक्री प्रबंधित करें।", businessNameLabel:"बिज़नेस का नाम",
      createAccount:"वर्कस्पेस बनाएँ", noAccount:"StockPilot पर नए हैं?", hasAccount:"पहले से अकाउंट है?",
      platformOperations:"प्लेटफ़ॉर्म संचालन", reviewWorkspaces:"वर्कस्पेस और भुगतान अनुरोध देखें।",
      allWorkspaces:"सभी वर्कस्पेस", paymentRequests:"भुगतान अनुरोध", shopId:"शॉप ID", ownerEmail:"मालिक का ईमेल",
      created:"बनाया गया", transaction:"लेन-देन", pendingReview:"समीक्षा बाकी", approvedPayments:"स्वीकृत भुगतान",
      noActiveSubscription:"कोई सक्रिय सब्सक्रिप्शन नहीं है। आगे बढ़ने के लिए प्लान चुनें।", paymentServicePending:"भुगतान सत्यापन अभी बाकी है।",
      totalWorkspaces:"कुल वर्कस्पेस", refreshData:"डेटा रिफ़्रेश करें", allStatuses:"सभी स्थितियाँ", payment:"भुगतान",
      features:"फ़ीचर", startFree:"मुफ़्त शुरू करें", heroHeadline:"इन्वेंटरी संचालन,", heroAccent:"अब आपके नियंत्रण में।",
      heroDescription:"StockPilot प्रोडक्ट, बिक्री, आय और कम स्टॉक का स्पष्ट दृश्य देता है—बिना स्प्रेडशीट और अंदाज़े के।",
      createYourWorkspace:"अपना वर्कस्पेस बनाएँ", demoDashboard:"डेमो डैशबोर्ड देखें", realtimeInventory:"रियल-टाइम इन्वेंटरी",
      inventoryFeature:"एक ही वर्कस्पेस में मात्रा, न्यूनतम स्टॉक सीमा, श्रेणी, कीमत और प्रोडक्ट स्थिति ट्रैक करें।",
      salesIntelligence:"बिक्री विश्लेषण", salesFeature:"लेन-देन दर्ज करें और दैनिक, साप्ताहिक व मासिक प्रदर्शन देखें।",
      builtForOperators:"व्यवसाय के लिए बनाया", operatorFeature:"तेज़ काम, स्पष्ट अलर्ट, सब्सक्रिप्शन कंट्रोल और हर डिवाइस के लिए responsive इंटरफ़ेस।",
      noSales:"इन फ़िल्टर से मेल खाती बिक्री नहीं मिली।", allStatusesLabel:"सभी स्थितियाँ", pending:"लंबित", approved:"स्वीकृत",
      today:"आज", week:"सप्ताह", month:"महीना", healthy:"ठीक", low:"कम स्टॉक", out:"स्टॉक खत्म",
      darkMode:"डार्क", lightMode:"लाइट", starterPlan:"स्टार्टर", growthPlan:"ग्रोथ", proPlan:"प्रो",
      twoMonths:"/ 2 महीने", sixMonths:"/ 6 महीने", twelveMonths:"/ 12 महीने", upTo500:"500 प्रोडक्ट तक",
      upTo2500:"2,500 प्रोडक्ट तक", unlimitedProducts:"असीमित प्रोडक्ट", salesManagementFeature:"बिक्री प्रबंधन",
      emailSupport:"ईमेल सहायता", advancedAnalytics:"उन्नत विश्लेषण", telegramAlerts:"Telegram अलर्ट",
      prioritySupport:"प्राथमिक सहायता", allIntegrations:"सभी इंटीग्रेशन", chooseStarter:"स्टार्टर चुनें",
      chooseGrowth:"ग्रोथ चुनें", choosePro:"प्रो चुनें", completePayment:"भुगतान पूरा करें",
      approve:"स्वीकृत करें", delete:"हटाएँ", confirmDeleteProduct:"यह प्रोडक्ट हटाएँ?",
      productDeleted:"प्रोडक्ट हटाया गया।", productUpdated:"प्रोडक्ट अपडेट हुआ।", productCreated:"प्रोडक्ट बनाया गया।",
      saveFailed:"प्रोडक्ट सेव नहीं हो सका।", loadingPrice:"बिलिंग सेवा से कीमत ली जा रही है…",
      invalidPaymentResponse:"बिलिंग सेवा ने अमान्य राशि या भुगतान लिंक दिया।",
      paymentLinkFailed:"भुगतान लिंक सत्यापित नहीं हुआ। बाद में कोशिश करें; भुगतान शुरू नहीं हुआ।",
      transactionPending:"रेफ़रेंस भेजा गया। भुगतान सत्यापन बाकी है।",
      paymentVerified:"भुगतान सत्यापित। सब्सक्रिप्शन अपडेट हो रहा है…", paymentSubmitted:"भुगतान रेफ़रेंस सत्यापन के लिए भेजा गया।",
      expires:"समाप्ति", noWorkspaces:"मेल खाते वर्कस्पेस नहीं मिले।", noPaymentRequests:"इस फ़िल्टर से मेल खाते भुगतान नहीं मिले।",
      searchWorkspaces:"वर्कस्पेस खोजें", system:"सिस्टम", openPaymentLink:"भुगतान लिंक खोलें",
      authHeadline:"एक वर्कस्पेस। हर स्टॉक निर्णय।", authDescription:"इन्वेंटरी, बिक्री और बिज़नेस की पूरी जानकारी के साथ तेज़ी से आगे बढ़ें।",
      emptyProducts:"फ़िल्टर से मेल खाते प्रोडक्ट नहीं मिले।", adminSecurityNote:"एडमिन कार्रवाई बैकएंड से अधिकृत होनी चाहिए। यह स्टैटिक पेज इंटरफ़ेस है, सुरक्षा सीमा नहीं।",
      signupHeadline:"अपने रिटेल बिज़नेस को बेहतर बनाएँ।",
      signupDescription:"इन्वेंटरी, बिक्री ट्रैकिंग और सब्सक्रिप्शन प्रबंधन को एक भरोसेमंद प्लेटफ़ॉर्म में जोड़ें।",
      stockSalesValue:"स्टॉक मूल्य (बिक्री कीमत पर)", salesCountToday:"आज की बिक्री संख्या",
      importCsv:"CSV आयात", downloadTemplate:"CSV टेम्पलेट", stockHistory:"स्टॉक समायोजन इतिहास",
      localHistoryNote:"यह केवल इसी ब्राउज़र में सेव है; सर्वर ऑडिट लॉग नहीं।", movementType:"मूवमेंट",
      change:"बदलाव", reason:"कारण", time:"समय", actor:"यूज़र", noMovements:"अभी यहाँ कोई स्टॉक समायोजन दर्ज नहीं है।",
      importSuccess:"CSV आयात पूरा हुआ।", importFailed:"CSV आयात विफल हुआ।", invalidCsv:"CSV फ़ॉर्मैट गलत है या ज़रूरी कॉलम नहीं हैं।",
      backupJson:"JSON बैकअप डाउनलोड", backupSuccess:"बैकअप डाउनलोड हो गया।", backupFailed:"बैकअप नहीं बन सका।",
      topProducts:"सबसे ज़्यादा बिके प्रोडक्ट", unitsSold:"बिकी हुई यूनिट", noSalesData:"बिक्री डेटा उपलब्ध नहीं है।",
      historySaveFailed:"स्टॉक बदला, लेकिन लोकल इतिहास सेव नहीं हो सका।",
      backupContents:"प्रोडक्ट, बिक्री और इस ब्राउज़र का स्टॉक इतिहास; फ़ाइल सुरक्षित रखें।"
    }
  };

  window.StockPilot = {
    apiUrl: LEGACY_API_URL,
    legacyApiUrl: LEGACY_API_URL,
    t(key) {
      const language = localStorage.getItem("stockpilot-language") || "en";
      return translations[language]?.[key] || translations.en[key] || key;
    },
    setLanguage(language) {
      const selected = translations[language] ? language : "en";
      localStorage.setItem("stockpilot-language", selected);
      document.documentElement.lang = selected;
      document.querySelectorAll("[data-i18n]").forEach(node => {
        node.textContent = this.t(node.dataset.i18n);
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
        node.placeholder = this.t(node.dataset.i18nPlaceholder);
      });
      document.querySelectorAll("[data-i18n-title]").forEach(node => {
        node.title = this.t(node.dataset.i18nTitle);
      });
      document.querySelectorAll(".language-toggle").forEach(select => {
        select.value = selected;
        select.setAttribute("aria-label", selected === "hi" ? "भाषा चुनें" : "Choose language");
      });
      document.dispatchEvent(new CustomEvent("stockpilot:languagechange", { detail: { language: selected } }));
    },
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
      const locale = (localStorage.getItem("stockpilot-language") || "en") === "hi" ? "hi-IN" : "en-IN";
      return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString(locale, { day:"2-digit", month:"short", year:"numeric" });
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
        localStorage.removeItem("user_email");
        location.href = "login.html";
      }));
      const shopName = localStorage.getItem("shop_name") || "StockPilot Store";
      document.querySelectorAll("[data-shop-name]").forEach(node => {
        if (node.tagName === "INPUT") node.value = shopName;
        else node.textContent = shopName;
      });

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
        themeButton.textContent = isDark ? `☀ ${this.t("lightMode")}` : `☾ ${this.t("darkMode")}`;
        themeButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
      };
      themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("stockpilot-theme", isDark ? "dark" : "light");
        updateThemeButton();
      });
      const languageSelect = document.createElement("select");
      languageSelect.className = "language-toggle";
      languageSelect.setAttribute("aria-label", "Choose language");
      languageSelect.innerHTML = '<option value="en">EN</option><option value="hi">हिन्दी</option>';
      languageSelect.addEventListener("change", () => {
        this.setLanguage(languageSelect.value);
        updateThemeButton();
      });
      const topbar = document.querySelector(".topbar");
      const actions = document.querySelector(".topbar-actions");
      if (actions) {
        actions.appendChild(languageSelect);
        actions.appendChild(themeButton);
      } else if (topbar) {
        const actionGroup = document.createElement("div");
        actionGroup.className = "topbar-actions";
        actionGroup.appendChild(languageSelect);
        actionGroup.appendChild(themeButton);
        topbar.appendChild(actionGroup);
      } else if (document.querySelector(".landing-nav")) {
        document.querySelector(".landing-nav").append(languageSelect, themeButton);
      } else {
        const controls = document.createElement("div");
        controls.className = "global-controls";
        controls.append(languageSelect, themeButton);
        document.body.appendChild(controls);
      }
      updateThemeButton();
      this.setLanguage(localStorage.getItem("stockpilot-language") || "en");
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.StockPilot.initShell();
  });
})();
