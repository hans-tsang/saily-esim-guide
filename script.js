(() => {
  const PROMO_CODE = "HANSVE7940";

  // Safe DOM helper (prevents DOM XSS from any user input)
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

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

  // 2. Interactive Data Calculator (Home page)
  const daysInput = document.getElementById("trip-days");
  const daysOutput = document.getElementById("days-output");
  const recGbEl = document.getElementById("rec-gb");
  const recDetailEl = document.getElementById("rec-detail");
  const recSavingsEl = document.getElementById("rec-savings");

  if (daysInput && daysOutput && recGbEl && recDetailEl && recSavingsEl) {
    const usageRates = {
      light: { gbPerDay: 0.3, label: "light maps & messaging" },
      moderate: { gbPerDay: 0.7, label: "moderate browsing, maps & social" },
      heavy: { gbPerDay: 1.6, label: "heavy video, calls & hotspot" },
    };

    const state = { days: 7, usage: "moderate", tier: "regular" };

    function pickBucket(gb) {
      if (gb <= 1) return "1 GB Plan";
      if (gb <= 3) return "3 GB Plan";
      if (gb <= 5) return "5 GB Plan";
      if (gb <= 10) return "10 GB Plan";
      if (gb <= 20) return "20 GB Plan";
      return "20 GB+ Plan (or top up)";
    }

    function updateCalculator() {
      const rate = usageRates[state.usage];
      const estimated = +(state.days * rate.gbPerDay).toFixed(1);
      daysOutput.textContent = `${state.days} ${state.days === 1 ? "day" : "days"}`;
      recGbEl.textContent = pickBucket(estimated);
      recDetailEl.textContent = `Estimated usage: ~${estimated} GB over ${state.days} ${
        state.days === 1 ? "day" : "days"
      } (${rate.label}).`;
      recSavingsEl.textContent = state.tier === "ultra" ? "$10 OFF" : "$5 OFF";
    }

    daysInput.addEventListener("input", () => {
      state.days = Number(daysInput.value);
      updateCalculator();
    });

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
  }

  // 3. Popular Destinations Directory (Home page — safe DOM rendering)
  const destGrid = document.getElementById("dest-grid");
  const destSearch = document.getElementById("dest-search");

  if (destGrid) {
    const destinations = [
      {
        name: "Japan ✓ Tested",
        region: "asia",
        typical: "5 GB – 10 GB (7–14 days)",
        tip: "Tested on premium Japanese carriers—fast for Google Maps, transit routes, and translation.",
        url: "japan-esim.html",
      },
      {
        name: "Thailand ✓ Tested",
        region: "asia",
        typical: "5 GB – 10 GB (7–14 days)",
        tip: "Tested across Thailand—reliable 4G/5G for Grab rides, island ferries, and translation.",
        url: "thailand-esim.html",
      },
      {
        name: "South Korea ✓ Tested",
        region: "asia",
        typical: "5 GB – 10 GB (5–14 days)",
        tip: "Tested on fast Korean 5G—essential for Naver Map, KakaoT, and Papago.",
        url: "south-korea-esim.html",
      },
      {
        name: "Singapore ✓ Tested",
        region: "asia",
        typical: "3 GB – 10 GB (3–10 days)",
        tip: "Tested in Singapore—instant premium 5G from Changi Airport to Marina Bay.",
      },
      {
        name: "Hong Kong ✓ Tested",
        region: "asia",
        typical: "3 GB – 10 GB (3–10 days)",
        tip: "Tested in Hong Kong—fast MTR and citywide coverage on top local networks.",
      },
      {
        name: "Macau ✓ Tested",
        region: "asia",
        typical: "1 GB – 5 GB (1–5 days)",
        tip: "Tested in Macau—smooth handover for Cotai, Senado Square, and HK-Macau day trips.",
      },
      {
        name: "Indonesia ✓ Tested",
        region: "asia",
        typical: "5 GB – 10 GB (7–14 days)",
        tip: "Tested in Indonesia—dependable coverage for Bali, Jakarta, Gojek, and Grab.",
      },
      {
        name: "Dubai (UAE) ✓ Tested",
        region: "global",
        typical: "3 GB – 10 GB (4–10 days)",
        tip: "Tested in Dubai—strong 5G on premium UAE networks from DXB airport to downtown.",
      },
      {
        name: "Amsterdam (Netherlands) ✓ Tested",
        region: "europe",
        typical: "5 GB – 10 GB (4–10 days)",
        tip: "Tested in Amsterdam—fast connection for NS trains, trams, and museum tickets.",
        url: "europe-esim.html",
      },
      {
        name: "Austria ✓ Tested",
        region: "europe",
        typical: "5 GB – 10 GB (5–14 days)",
        tip: "Tested in Austria—reliable coverage across Vienna, Salzburg, and alpine rail routes.",
        url: "europe-esim.html",
      },
      {
        name: "Poland ✓ Tested",
        region: "europe",
        typical: "5 GB – 10 GB (5–14 days)",
        tip: "Tested in Poland—fast local 4G/5G in Warsaw, Krakow, and regional transit.",
        url: "europe-esim.html",
      },
      {
        name: "Australia ✓ Tested",
        region: "global",
        typical: "10 GB – 20 GB (7–21 days)",
        tip: "Tested in Australia—strong Tier-1 coverage across Sydney, Melbourne, and coastal highways.",
        url: "australia-esim.html",
      },
      {
        name: "New Zealand ✓ Tested",
        region: "global",
        typical: "10 GB – 20 GB (7–21 days)",
        tip: "Tested in New Zealand—dependable signal across North & South Island road trips.",
      },
      {
        name: "South Africa ✓ Tested",
        region: "global",
        typical: "5 GB – 10 GB (7–14 days)",
        tip: "Tested in South Africa—connects to premium local networks in Cape Town, Johannesburg & beyond.",
      },
      {
        name: "Europe (Multi-Country)",
        region: "europe",
        typical: "10 GB – 20 GB (10–30 days)",
        tip: "One regional eSIM can cover multiple countries—check the plan list. Tested in Amsterdam, Austria & Poland.",
        url: "europe-esim.html",
      },
      {
        name: "United States",
        region: "americas",
        typical: "5 GB – 20 GB (7–21 days)",
        tip: "Skip airport SIM kiosks; connect on 5G/LTE as soon as your plane lands.",
        url: "usa-esim.html",
      },
      {
        name: "United Kingdom",
        region: "europe",
        typical: "3 GB – 10 GB (5–14 days)",
        tip: "Great for Citymapper, contactless transit checks, and day trips outside London.",
        url: "uk-esim.html",
      },
      {
        name: "Taiwan",
        region: "asia",
        typical: "3 GB – 10 GB (4–10 days)",
        tip: "Reliable nationwide LTE/5G from Taipei night markets to Taichung and Kaohsiung.",
        url: "taiwan-esim.html",
      },
      {
        name: "No eSIM Phone? (9eSIM, BeeSIM, PlanB)",
        region: "global",
        typical: "USB Reader / Bluetooth / iPhone NekokoLPA2",
        tip: "Add eSIM to any non-eSIM phone using a physical eUICC adapter card.",
        url: "no-esim-phone-adapter-guide.html",
      },
    ];

    let activeRegion = "all";

    function renderDestinations() {
      const rawQuery = (destSearch?.value || "").trim();
      const query = rawQuery.toLowerCase();
      const filtered = destinations.filter((d) => {
        const regionMatch = activeRegion === "all" || d.region === activeRegion;
        const textMatch =
          !query ||
          d.name.toLowerCase().includes(query) ||
          d.tip.toLowerCase().includes(query) ||
          d.typical.toLowerCase().includes(query);
        return regionMatch && textMatch;
      });

      destGrid.textContent = "";

      if (filtered.length === 0) {
        const empty = createEl(
          "p",
          "",
          `No destinations matched "${rawQuery}". Saily covers many more destinations—check the Saily app.`
        );
        empty.style.color = "#64748b";
        destGrid.appendChild(empty);
        return;
      }

      const frag = document.createDocumentFragment();
      filtered.forEach((d) => {
        const card = createEl("article", "dest-card");
        const top = createEl("div", "dest-top");
        const nameSpan = createEl("span", "dest-name");
        if (d.url) {
          const a = createEl("a", "", `${d.name} →`);
          a.href = d.url;
          a.style.color = "inherit";
          a.style.textDecoration = "none";
          nameSpan.appendChild(a);
        } else {
          nameSpan.textContent = d.name;
        }
        top.appendChild(nameSpan);
        top.appendChild(createEl("span", "dest-tag", d.region.toUpperCase()));
        card.appendChild(top);

        card.appendChild(createEl("p", "dest-tip", d.tip));

        const meta = createEl("div", "dest-meta");
        if (d.url) {
          const a = createEl("a", "", `Read full guide: ${d.typical}`);
          a.href = d.url;
          a.style.color = "inherit";
          meta.appendChild(a);
        } else {
          meta.textContent = `Typical pick: ${d.typical}`;
        }
        card.appendChild(meta);
        frag.appendChild(card);
      });
      destGrid.appendChild(frag);
    }

    if (destSearch) destSearch.addEventListener("input", renderDestinations);

    document.querySelectorAll(".chip:not(.adapter-chip)").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".chip:not(.adapter-chip)").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeRegion = chip.getAttribute("data-region");
        renderDestinations();
      });
    });

    renderDestinations();
  }

  // 4. Physical eSIM Adapter Directory (no-esim-phone-adapter-guide.html — safe DOM rendering)
  const adapterGrid = document.getElementById("adapter-grid");
  const adapterSearch = document.getElementById("adapter-search");

  if (adapterGrid) {
    const items = [
      {
        name: "9eSIM",
        cat: "card",
        badge: "SIM CARD",
        meta: "Open-source LPA friendly • Multiple profiles",
        desc: "Popular removable eUICC nano-SIM adapter. Works with EasyEUICC, EasyLPAC, NekokoLPA2, USB readers, and Bluetooth writers. Great for HK/CN iPhones and Android.",
      },
      {
        name: "BeeSIM Physical eSIM",
        cat: "card",
        badge: "SIM CARD",
        meta: "Removable eUICC • Multi-profile storage",
        desc: "Physical eSIM adapter card that lets non-eSIM phones download and switch between travel eSIM profiles via standard LPA apps or USB/Bluetooth card readers.",
      },
      {
        name: "PlanB Physical eSIM",
        cat: "card",
        badge: "SIM CARD",
        meta: "Removable eUICC • STK profile switching",
        desc: "Nano-SIM eUICC adapter designed for phones without built-in eSIM support. Write profiles via PC reader, Bluetooth writer, or Android, then switch via SIM Toolkit.",
      },
      {
        name: "USB PC/SC CCID Smart Card Reader",
        cat: "writer",
        badge: "USB WRITER",
        meta: "Windows / macOS / Linux • Most reliable",
        desc: "Plug into any computer (e.g., 9eSIM USB reader or ACR38U) to write eSIM profiles onto 9eSIM, BeeSIM, or PlanB using EasyLPAC or NekokoLPA2.",
      },
      {
        name: "Bluetooth CCID SIM Card Writer",
        cat: "writer",
        badge: "BLUETOOTH WRITER",
        meta: "Portable wireless writing • Works with iPhone & Android",
        desc: "Pocket-sized Bluetooth smart card reader that pairs wirelessly with NekokoLPA2 so you can write new eSIMs while traveling without carrying a laptop.",
      },
      {
        name: "NekokoLPA2 (iPhone / Android / PC)",
        cat: "software",
        badge: "APP / SOFTWARE",
        meta: "iOS, Android, Windows, macOS, Linux",
        desc: "Cross-platform open-source eUICC manager. Even iPhone users can write eSIM profiles to 9eSIM, BeeSIM, and PlanB using a Bluetooth or USB-C/Lightning reader.",
      },
      {
        name: "EasyLPAC (Desktop) & EasyEUICC (Android)",
        cat: "software",
        badge: "APP / SOFTWARE",
        meta: "Open-source • Free",
        desc: "EasyLPAC handles PC/Mac/Linux USB card readers, while EasyEUICC writes profiles directly inside OMAPI-compatible Android phones.",
      },
    ];

    let activeCat = "all";

    function renderAdapters() {
      const rawQ = (adapterSearch?.value || "").trim();
      const q = rawQ.toLowerCase();
      const filtered = items.filter((it) => {
        const catOk = activeCat === "all" || it.cat === activeCat;
        const qOk =
          !q ||
          it.name.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q) ||
          it.meta.toLowerCase().includes(q);
        return catOk && qOk;
      });

      adapterGrid.textContent = "";

      if (!filtered.length) {
        const empty = createEl(
          "p",
          "",
          `No tools matched "${rawQ}". Try searching "9eSIM", "BeeSIM", "PlanB", "Bluetooth", "USB", or "NekokoLPA2".`
        );
        empty.style.color = "#64748b";
        adapterGrid.appendChild(empty);
        return;
      }

      const frag = document.createDocumentFragment();
      filtered.forEach((it) => {
        const card = createEl("article", "dest-card");
        const top = createEl("div", "dest-top");
        top.appendChild(createEl("span", "dest-name", it.name));
        top.appendChild(createEl("span", "dest-tag", it.badge));
        card.appendChild(top);
        card.appendChild(createEl("p", "dest-tip", it.desc));
        card.appendChild(createEl("div", "dest-meta", it.meta));
        frag.appendChild(card);
      });
      adapterGrid.appendChild(frag);
    }

    if (adapterSearch) adapterSearch.addEventListener("input", renderAdapters);
    document.querySelectorAll(".adapter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".adapter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeCat = chip.getAttribute("data-cat");
        renderAdapters();
      });
    });

    renderAdapters();
  }
})();
