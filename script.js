(() => {
  const PROMO_CODE = "HANSVE7940";

  // 1. Copy-to-clipboard with toast feedback
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyCode(code) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = code;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(`Code ${code} copied! Paste it at Saily checkout.`);
    } catch {
      showToast(`Copy failed — please enter ${code} manually at checkout.`);
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".copy-trigger");
    if (!btn) return;
    const code = btn.getAttribute("data-code") || PROMO_CODE;
    copyCode(code);
  });

  // 2. Interactive Data Calculator
  const daysInput = document.getElementById("trip-days");
  const daysOutput = document.getElementById("days-output");
  const recGbEl = document.getElementById("rec-gb");
  const recDetailEl = document.getElementById("rec-detail");
  const recSavingsEl = document.getElementById("rec-savings");

  const usageRates = {
    light: { gbPerDay: 0.3, label: "light maps & messaging" },
    moderate: { gbPerDay: 0.7, label: "moderate browsing, maps & social" },
    heavy: { gbPerDay: 1.6, label: "heavy video, calls & hotspot" },
  };

  let state = {
    days: 7,
    usage: "moderate",
    tier: "regular",
  };

  function pickBucket(gb) {
    if (gb <= 1) return "1 GB Plan";
    if (gb <= 3) return "3 GB Plan";
    if (gb <= 5) return "5 GB Plan";
    if (gb <= 10) return "10 GB Plan";
    if (gb <= 20) return "20 GB Plan";
    return "Unlimited / Ultra Plan";
  }

  function updateCalculator() {
    const rate = usageRates[state.usage];
    const estimated = +(state.days * rate.gbPerDay).toFixed(1);
    const bucket = pickBucket(estimated);
    const savings = state.tier === "ultra" ? "$10 OFF" : "$5 OFF";

    daysOutput.textContent = `${state.days} ${state.days === 1 ? "day" : "days"}`;
    recGbEl.textContent = bucket;
    recDetailEl.textContent = `Estimated usage: ~${estimated} GB over ${state.days} ${
      state.days === 1 ? "day" : "days"
    } (${rate.label}).`;
    recSavingsEl.textContent = savings;
  }

  if (daysInput) {
    daysInput.addEventListener("input", () => {
      state.days = Number(daysInput.value);
      updateCalculator();
    });
  }

  document.querySelectorAll("[data-usage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-usage]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.usage = btn.getAttribute("data-usage");
      updateCalculator();
    });
  });

  document.querySelectorAll("[data-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tier]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.tier = btn.getAttribute("data-tier");
      updateCalculator();
    });
  });

  updateCalculator();

  // 3. Popular Destinations Directory
  const destinations = [
    {
      name: "Japan",
      region: "asia",
      typical: "5 GB – 10 GB (7–14 days)",
      tip: "Essential for Google Maps, Hyperdia/Navitime transit routes, and translation apps.",
    },
    {
      name: "Europe (30+ Countries)",
      region: "europe",
      typical: "10 GB – 20 GB (10–30 days)",
      tip: "One regional eSIM covers France, Italy, Spain, Germany, UK & more without swapping.",
    },
    {
      name: "United States",
      region: "americas",
      typical: "5 GB – 20 GB (7–21 days)",
      tip: "Skip airport SIM kiosks; connect on 5G/LTE as soon as your plane lands.",
    },
    {
      name: "United Kingdom",
      region: "europe",
      typical: "3 GB – 10 GB (5–14 days)",
      tip: "Great for Citymapper, contactless transit checks, and day trips outside London.",
    },
    {
      name: "Thailand",
      region: "asia",
      typical: "5 GB – 10 GB (7–14 days)",
      tip: "Handy for Grab rides, island ferry bookings, and translation.",
    },
    {
      name: "South Korea",
      region: "asia",
      typical: "5 GB – 10 GB (5–14 days)",
      tip: "Fast urban 5G coverage for Naver Map, KakaoT, and Papago translation.",
    },
    {
      name: "Taiwan",
      region: "asia",
      typical: "3 GB – 10 GB (4–10 days)",
      tip: "Reliable nationwide LTE/5G from Taipei night markets to Taroko and Kaohsiung.",
    },
    {
      name: "Canada",
      region: "americas",
      typical: "5 GB – 10 GB (7–14 days)",
      tip: "Much cheaper than local prepaid SIMs, which are notoriously pricey in Canada.",
    },
    {
      name: "Global (100+ Countries)",
      region: "global",
      typical: "10 GB – Ultra Plan",
      tip: "Ideal for multi-continent itineraries, flight crews, and digital nomads.",
    },
    {
      name: "No eSIM Phone? (9eSIM, BeeSIM, PlanB)",
      region: "global",
      typical: "USB Reader / Bluetooth / iPhone NekokoLPA2",
      tip: "Add eSIM to any non-eSIM phone using a physical eUICC adapter card.",
      url: "no-esim-phone-adapter-guide.html",
    },
  ];

  const destGrid = document.getElementById("dest-grid");
  const destSearch = document.getElementById("dest-search");
  let activeRegion = "all";

  function renderDestinations() {
    if (!destGrid) return;
    const query = (destSearch?.value || "").trim().toLowerCase();
    const filtered = destinations.filter((d) => {
      const regionMatch = activeRegion === "all" || d.region === activeRegion;
      const textMatch =
        !query ||
        d.name.toLowerCase().includes(query) ||
        d.tip.toLowerCase().includes(query) ||
        d.typical.toLowerCase().includes(query);
      return regionMatch && textMatch;
    });

    if (filtered.length === 0) {
      destGrid.innerHTML = `<p style="color:#64748b;">No destinations matched "${query}". Saily still covers 190+ destinations worldwide.</p>`;
      return;
    }

    destGrid.innerHTML = filtered
      .map(
        (d) => `
        <article class="dest-card">
          <div class="dest-top">
            <span class="dest-name">${d.url ? `<a href="${d.url}" style="color:inherit;text-decoration:none;">${d.name} →</a>` : d.name}</span>
            <span class="dest-tag">${d.region.toUpperCase()}</span>
          </div>
          <p class="dest-tip">${d.tip}</p>
          <div class="dest-meta">${d.url ? `<a href="${d.url}" style="color:inherit;">Read full guide: ${d.typical}</a>` : `Typical pick: ${d.typical}`}</div>
        </article>
      `
      )
      .join("");
  }

  if (destSearch) {
    destSearch.addEventListener("input", renderDestinations);
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeRegion = chip.getAttribute("data-region");
      renderDestinations();
    });
  });

  renderDestinations();
})();
