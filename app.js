(function () {
  const STORAGE_KEY = "farmhouse_kitchen_planner_qc_v3";
  const catalog = window.APPLIANCE_CATALOG || [];

  const defaultState = {
    activeCategoryId: catalog[0]?.id || "cooking",
    activeSubtypeFilter: "all", // "all" | "cooktop" | "range" (when category defines subtypes)
    activeTierFilter: "all", // "all" | 1 | 2 | 3
    selections: {
      cooking: "gaggenau-ci292602m",
      refrigerator: "forno-maderno-60"
    },
    customPrices: {},
    taxRate: 0.14975,
    updatedAt: 0
  };

  let serverSyncAvailable = false;
  let serverSyncTimer = null;

  function encodeSharePayload(st) {
    try {
      const payload = {
        s: st.selections || {},
        p: st.customPrices || {},
        t: st.taxRate
      };
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch {
      return "";
    }
  }

  function decodeSharePayload(hashStr) {
    try {
      const match = String(hashStr || "").match(/#s=([A-Za-z0-9\-_]+)/);
      if (!match) return null;
      let b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== "object") return null;
      return {
        selections: parsed.s && typeof parsed.s === "object" ? parsed.s : {},
        customPrices: parsed.p && typeof parsed.p === "object" ? parsed.p : {},
        taxRate: typeof parsed.t === "number" ? parsed.t : 0.14975
      };
    } catch {
      return null;
    }
  }

  function syncUrlHash() {
    try {
      const encoded = encodeSharePayload(state);
      if (!encoded) return;
      const nextHash = `#s=${encoded}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    } catch {
      // Ignore history errors
    }
  }

  function updateSyncStatusUI(customMsg) {
    const el = document.getElementById("syncStatus");
    if (!el) return;
    if (customMsg) {
      el.textContent = customMsg;
      return;
    }
    if (serverSyncAvailable) {
      el.classList.add("live");
      el.textContent = "● Auto-synced across all LAN devices + URL";
    } else {
      el.classList.remove("live");
      el.textContent = "● Saved in URL & browser · Copy link to sync devices";
    }
  }

  function loadState() {
    // 1. Check URL hash first (explicit shared/synced link takes priority on open)
    const fromHash = decodeSharePayload(window.location.hash);
    if (fromHash) {
      return {
        ...structuredClone(defaultState),
        selections: { ...fromHash.selections },
        customPrices: { ...fromHash.customPrices },
        taxRate: fromHash.taxRate,
        updatedAt: Date.now()
      };
    }

    // 2. Otherwise fall back to localStorage
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        selections: { ...defaultState.selections, ...(parsed.selections || {}) },
        customPrices: { ...(parsed.customPrices || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function pushStateToServer() {
    if (!serverSyncAvailable) return;
    clearTimeout(serverSyncTimer);
    serverSyncTimer = setTimeout(() => {
      const payload = {
        selections: state.selections,
        customPrices: state.customPrices,
        taxRate: state.taxRate,
        updatedAt: state.updatedAt || Date.now()
      };
      fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then((res) => {
          if (res.ok) updateSyncStatusUI();
        })
        .catch(() => {
          // Silently keep local + URL sync if offline
        });
    }, 120);
  }

  async function pullStateFromServer(initialLoad) {
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) {
        serverSyncAvailable = false;
        updateSyncStatusUI();
        return;
      }
      const remote = await res.json();
      serverSyncAvailable = true;

      const hasRemoteData =
        remote && typeof remote === "object" && typeof remote.updatedAt === "number";
      const openedWithHash = initialLoad && Boolean(decodeSharePayload(window.location.hash));

      if (openedWithHash) {
        // User explicitly opened a shared link — push it to LAN server so other devices match
        pushStateToServer();
      } else if (hasRemoteData && remote.updatedAt > (state.updatedAt || 0)) {
        state.selections = remote.selections || {};
        state.customPrices = remote.customPrices || {};
        if (typeof remote.taxRate === "number") state.taxRate = remote.taxRate;
        state.updatedAt = remote.updatedAt;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {}
        syncUrlHash();
        const taxEl = document.getElementById("taxSelect");
        if (taxEl) taxEl.value = String(state.taxRate);
        renderAll();
      } else if (!hasRemoteData) {
        // Seed the LAN server with current state on first run
        state.updatedAt = Date.now();
        pushStateToServer();
      }
      updateSyncStatusUI();
    } catch {
      serverSyncAvailable = false;
      updateSyncStatusUI();
    }
  }

  function saveState(touchTimestamp = true) {
    if (touchTimestamp) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
    syncUrlHash();
    pushStateToServer();
  }

  let state = loadState();

  function formatCAD(amount) {
    return new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getAllOptions(category) {
    const out = [];
    (category.tiers || []).forEach((tierGroup) => {
      (tierGroup.options || []).forEach((opt) => {
        out.push({
          ...opt,
          tier: tierGroup.tier,
          tierLabel: tierGroup.tierLabel
        });
      });
    });
    return out;
  }

  function getSelectedOption(category) {
    const selectedId = state.selections[category.id];
    if (!selectedId) return null;
    return getAllOptions(category).find((o) => o.id === selectedId) || null;
  }

  function getEffectivePrice(category) {
    const selected = getSelectedOption(category);
    if (!selected) return null;
    const override = state.customPrices[category.id];
    if (override !== undefined && override !== "" && !Number.isNaN(Number(override))) {
      return Math.max(0, Number(override));
    }
    return selected.priceCAD;
  }

  function getTierPriceRange(tierGroup) {
    const prices = (tierGroup.options || []).map((o) => o.priceCAD);
    if (!prices.length) return "";
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max ? `${formatCAD(min)} CAD` : `${formatCAD(min)} – ${formatCAD(max)} CAD`;
  }

  function renderSidebar() {
    const listEl = document.getElementById("categoryList");
    listEl.innerHTML = catalog
      .map((cat) => {
        const isActive = cat.id === state.activeCategoryId;
        const selected = getSelectedOption(cat);
        const price = getEffectivePrice(cat);
        const optionCount = getAllOptions(cat).length;
        const pillClass = cat.status === "ready" ? "ready" : "upcoming";
        const pillText = cat.status === "ready" ? `${optionCount} opts` : "Next";

        let subline = "Not selected yet";
        let subClass = "";
        if (cat.status !== "ready") {
          subline = "Coming up next";
        } else if (selected) {
          subline = `T${selected.tier} · ${selected.brand} (${formatCAD(price)})`;
          subClass = "accent";
        }

        return `
          <button
            type="button"
            class="cat-btn ${isActive ? "active" : ""}"
            data-cat-id="${escapeHtml(cat.id)}"
          >
            <div class="cat-btn-top">
              <span class="cat-name">${escapeHtml(cat.name)}</span>
              <span class="cat-pill ${pillClass}">${pillText}</span>
            </div>
            <span class="cat-picked ${subClass}">${escapeHtml(subline)}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategoryId = btn.dataset.catId;
        state.activeSubtypeFilter = "all";
        state.activeTierFilter = "all";
        saveState();
        renderAll();
      });
    });
  }

  function renderMain() {
    const mainEl = document.getElementById("mainContent");
    const cat = catalog.find((c) => c.id === state.activeCategoryId) || catalog[0];
    if (!cat) return;

    const selectedOptId = state.selections[cat.id] || null;
    const allOptions = getAllOptions(cat);

    let bodyHtml = "";
    if (cat.status !== "ready" || !allOptions.length) {
      bodyHtml = `
        <section class="upcoming-box">
          <span class="meta-tag">Queued for Research</span>
          <h3 class="upcoming-title">${escapeHtml(cat.name)} — Ready When You Are</h3>
          <p class="upcoming-text">${escapeHtml(cat.description)}</p>
          <p class="upcoming-text" style="font-size: 14px;">
            Ask in chat whenever you're ready to research <strong>${escapeHtml(
              cat.name
            )}</strong> and we'll add Greater Montreal (QC) options across 3 tiers right here.
          </p>
        </section>
      `;
    } else {
      // Optional Subtype filter (e.g. Cooktops & Rangetops vs. 36" Induction Ranges)
      const hasSubtypes = Array.isArray(cat.subtypes) && cat.subtypes.length > 0;
      const activeSubtype = hasSubtypes ? state.activeSubtypeFilter || "all" : "all";

      const subtypeBarHtml = hasSubtypes
        ? `
          <div class="subtype-filter-bar" role="tablist" aria-label="Filter by appliance format">
            ${cat.subtypes
              .map((st) => {
                const count =
                  st.id === "all"
                    ? allOptions.length
                    : allOptions.filter((o) => o.subtype === st.id).length;
                const isAct = activeSubtype === st.id;
                return `<button type="button" class="subtype-filter-btn ${
                  isAct ? "active" : ""
                }" data-subtype-filter="${escapeHtml(st.id)}">${escapeHtml(
                  st.label
                )} <span class="filter-count">(${count})</span></button>`;
              })
              .join("")}
          </div>
        `
        : "";

      // Filter tier groups by active subtype first
      const subtypeFilteredTiers = cat.tiers
        .map((tg) => ({
          ...tg,
          options:
            activeSubtype === "all"
              ? tg.options
              : (tg.options || []).filter((o) => o.subtype === activeSubtype)
        }))
        .filter((tg) => tg.options.length > 0);

      const subtypeOptionCount = subtypeFilteredTiers.reduce(
        (sum, tg) => sum + tg.options.length,
        0
      );

      // Tier filter tabs
      const filterButtons = [
        { val: "all", label: `All Tiers (${subtypeOptionCount})` },
        ...subtypeFilteredTiers.map((tg) => ({
          val: String(tg.tier),
          label: `Tier ${tg.tier} (${tg.options.length})`
        }))
      ]
        .map((f) => {
          const isAct = String(state.activeTierFilter) === f.val;
          return `<button type="button" class="tier-filter-btn ${isAct ? "active" : ""}" data-tier-filter="${f.val}">${escapeHtml(
            f.label
          )}</button>`;
        })
        .join("");

      const visibleTiers =
        state.activeTierFilter === "all"
          ? subtypeFilteredTiers
          : subtypeFilteredTiers.filter(
              (tg) => String(tg.tier) === String(state.activeTierFilter)
            );

      const tierSectionsHtml = visibleTiers
        .map((tg) => {
          const multiCount = tg.options.length;
          const cardsHtml = tg.options
            .map((opt) => {
              const isSelected = selectedOptId === opt.id;
              const prosHtml = (opt.pros || [])
                .map((p) => `<li>${escapeHtml(p)}</li>`)
                .join("");
              const consHtml = (opt.cons || [])
                .map((c) => `<li>${escapeHtml(c)}</li>`)
                .join("");

              const photoHtml = opt.image
                ? `
                  <div class="tier-photo-wrap">
                    <img
                      class="tier-photo"
                      src="${escapeHtml(opt.image)}"
                      alt="${escapeHtml(opt.brand)} ${escapeHtml(opt.model)}"
                      loading="lazy"
                    />
                  </div>
                `
                : "";

              const diffHtml = opt.diffHighlight
                ? `
                  <div class="diff-callout">
                    <span class="diff-callout-label">
                      ${multiCount > 1 ? `Why pick this in Tier ${tg.tier}` : `Tier ${tg.tier} Highlight`}
                    </span>
                    <p class="diff-callout-text">${escapeHtml(opt.diffHighlight)}</p>
                  </div>
                `
                : "";

              return `
                <article class="tier-card ${isSelected ? "selected" : ""}">
                  <div class="tier-header">
                    <span class="tier-label">Tier ${tg.tier}</span>
                    <span class="tier-badge">${escapeHtml(opt.badge)}</span>
                  </div>

                  ${photoHtml}

                  <div class="tier-identity">
                    <span class="tier-brand">${escapeHtml(opt.brand)}</span>
                    <h3 class="tier-model">${escapeHtml(opt.model)}</h3>
                    <span class="tier-sku">${escapeHtml(opt.sku)}</span>
                  </div>

                  <div class="tier-price-block">
                    <div class="tier-price">
                      ${formatCAD(opt.priceCAD)}<span class="tier-price-cad">CAD</span>
                    </div>
                    <div class="tier-price-note">${escapeHtml(opt.priceNote)}</div>
                  </div>

                  ${diffHtml}

                  <div class="tier-highlights">
                    <div>
                      <div class="highlight-section-title">Why it works</div>
                      <ul class="bullet-list pros">${prosHtml}</ul>
                    </div>
                    <div>
                      <div class="highlight-section-title">Keep in mind</div>
                      <ul class="bullet-list cons">${consHtml}</ul>
                    </div>
                  </div>

                  <div class="tier-actions">
                    <button
                      type="button"
                      class="select-btn"
                      data-select-cat="${escapeHtml(cat.id)}"
                      data-select-opt="${escapeHtml(opt.id)}"
                    >
                      ${isSelected ? "Selected for Kitchen ✓" : "Select This Option"}
                    </button>
                    <a
                      class="tier-link"
                      href="${escapeHtml(opt.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Official Product Page ↗
                    </a>
                  </div>
                </article>
              `;
            })
            .join("");

          return `
            <section class="tier-group" aria-label="${escapeHtml(tg.tierLabel)}">
              <div class="tier-group-head">
                <div class="tier-group-title-row">
                  <h3 class="tier-group-title">${escapeHtml(tg.tierLabel)}</h3>
                  <span class="tier-group-range">${escapeHtml(getTierPriceRange(tg))}</span>
                </div>
                <p class="tier-group-summary">${escapeHtml(tg.tierSummary || "")}</p>
              </div>
              <div class="tiers-grid ${multiCount === 1 ? "single-col-cap" : ""}">
                ${cardsHtml}
              </div>
            </section>
          `;
        })
        .join("");

      // Comparison options (respects active tier filter!)
      const compOptions = visibleTiers.flatMap((tg) =>
        tg.options.map((opt) => ({ ...opt, tier: tg.tier }))
      );

      const headerColsHtml = compOptions
        .map((opt) => {
          const isSel = selectedOptId === opt.id;
          return `<th class="${isSel ? "col-selected" : ""}">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent);">Tier ${opt.tier}</div>
            ${escapeHtml(opt.brand)}
            <div style="font-weight: 400; font-size: 12px; color: var(--text-muted); margin-top: 2px;">
              ${formatCAD(opt.priceCAD)} CAD
            </div>
          </th>`;
        })
        .join("");

      const matrixRowsHtml = (cat.comparisonRows || [])
        .map((row) => {
          const cells = compOptions
            .map((opt) => {
              const isSel = selectedOptId === opt.id;
              return `<td class="${isSel ? "col-selected" : ""}">${escapeHtml(
                opt[row.key] || "—"
              )}</td>`;
            })
            .join("");
          return `
            <tr>
              <td class="row-label">${escapeHtml(row.label)}</td>
              ${cells}
            </tr>
          `;
        })
        .join("");

      const mobileMatrixHtml = (cat.comparisonRows || [])
        .map((row) => {
          const items = compOptions
            .map((opt) => {
              const isSel = selectedOptId === opt.id;
              return `
                <div class="m-comp-item ${isSel ? "selected" : ""}">
                  <div class="m-comp-tier">T${opt.tier} · ${escapeHtml(opt.brand)} (${formatCAD(
                opt.priceCAD
              )})</div>
                  <div class="m-comp-val">${escapeHtml(opt[row.key] || "—")}</div>
                </div>
              `;
            })
            .join("");
          return `
            <div class="m-comp-group">
              <div class="m-comp-label">${escapeHtml(row.label)}</div>
              <div class="m-comp-items">${items}</div>
            </div>
          `;
        })
        .join("");

      const compScopeLabel =
        state.activeTierFilter === "all"
          ? `Comparing all ${compOptions.length} options · Filter by tier above to compare within a single tier`
          : `Comparing ${compOptions.length} option${compOptions.length === 1 ? "" : "s"} inside Tier ${state.activeTierFilter}`;

      bodyHtml = `
        ${subtypeBarHtml}

        <div class="tier-filter-bar" role="tablist" aria-label="Filter by price tier">
          ${filterButtons}
        </div>

        ${tierSectionsHtml}

        <section class="comparison-card" aria-label="Detailed specification comparison">
          <div class="comparison-head">
            <h3 class="comparison-title">Side-by-Side Comparison</h3>
            <span class="comparison-sub">${escapeHtml(compScopeLabel)}</span>
          </div>
          <div class="table-scroll desktop-only-table">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Specification</th>
                  ${headerColsHtml}
                </tr>
              </thead>
              <tbody>
                ${matrixRowsHtml}
              </tbody>
            </table>
          </div>
          <div class="mobile-comp-list">
            ${mobileMatrixHtml}
          </div>
        </section>
      `;
    }

    mainEl.innerHTML = `
      <section class="category-hero">
        <div class="category-meta">
          <span class="meta-tag">${escapeHtml(cat.subtitle)}</span>
        </div>
        <h2 class="category-title">${escapeHtml(cat.name)}</h2>
        <p class="category-desc">${escapeHtml(cat.description)}</p>
      </section>
      ${bodyHtml}
    `;

    mainEl.querySelectorAll(".subtype-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSubtypeFilter = btn.dataset.subtypeFilter;
        state.activeTierFilter = "all";
        saveState();
        renderMain();
      });
    });

    mainEl.querySelectorAll(".tier-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.tierFilter;
        state.activeTierFilter = val === "all" ? "all" : Number(val);
        saveState();
        renderMain();
      });
    });

    mainEl.querySelectorAll(".select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const catId = btn.dataset.selectCat;
        const optId = btn.dataset.selectOpt;
        if (state.selections[catId] === optId) {
          delete state.selections[catId];
          delete state.customPrices[catId];
        } else {
          state.selections[catId] = optId;
          delete state.customPrices[catId];
        }
        saveState();
        renderAll();
      });
    });
  }

  function renderSummary() {
    const listEl = document.getElementById("summaryList");
    const totalsEl = document.getElementById("summaryTotals");

    let subtotal = 0;
    let selectedCount = 0;
    const readyCount = catalog.filter((c) => c.status === "ready").length;

    listEl.innerHTML = catalog
      .map((cat) => {
        const selected = getSelectedOption(cat);
        const effectivePrice = getEffectivePrice(cat);

        if (selected && effectivePrice !== null) {
          subtotal += effectivePrice;
          selectedCount += 1;
        }

        const overrideVal =
          state.customPrices[cat.id] !== undefined ? state.customPrices[cat.id] : "";

        return `
          <div class="summary-row">
            <div class="summary-row-top">
              <span class="summary-cat" data-jump-cat="${escapeHtml(cat.id)}">
                ${escapeHtml(cat.name)}
              </span>
              <span class="summary-price ${selected ? "" : "muted"}">
                ${selected ? formatCAD(effectivePrice) : cat.status === "ready" ? "Unselected" : "TBD"}
              </span>
            </div>
            <div class="summary-model">
              ${
                selected
                  ? `Tier ${selected.tier} · ${escapeHtml(selected.brand)} (${escapeHtml(
                      selected.sku
                    )})`
                  : cat.status === "ready"
                  ? "Choose an option to include"
                  : "Pending research"
              }
            </div>
            ${
              selected && selected.subtype === "range"
                ? `<div class="summary-range-note">Includes 36″ oven · Wall Oven optional</div>`
                : ""
            }
            ${
              selected
                ? `
              <div class="custom-price-wrap">
                <span class="custom-price-label">Quote override:</span>
                <input
                  type="number"
                  min="0"
                  step="50"
                  class="custom-price-input"
                  data-override-cat="${escapeHtml(cat.id)}"
                  placeholder="${selected.priceCAD}"
                  value="${escapeHtml(overrideVal)}"
                  aria-label="Custom CAD quote for ${escapeHtml(cat.name)}"
                />
              </div>
            `
                : ""
            }
          </div>
        `;
      })
      .join("");

    const taxRate = Number(state.taxRate) || 0;
    const taxAmount = subtotal * taxRate;
    const grandTotal = subtotal + taxAmount;
    const taxPctLabel =
      taxRate === 0
        ? "Before tax"
        : `Incl. ${(taxRate * 100).toFixed(taxRate === 0.14975 ? 3 : 0)}% tax`;

    totalsEl.innerHTML = `
      <div class="total-line">
        <span>Selected Categories</span>
        <span>${selectedCount} / ${catalog.length} (${readyCount} researched)</span>
      </div>
      <div class="total-line">
        <span>Appliances Subtotal</span>
        <span>${formatCAD(subtotal)}</span>
      </div>
      <div class="total-line">
        <span>Est. Tax (${(taxRate * 100).toFixed(taxRate === 0.14975 ? 3 : 0)}%)</span>
        <span>${formatCAD(taxAmount)}</span>
      </div>
      <div class="total-line grand">
        <span>Total (CAD)</span>
        <span class="total-amount-grand">${formatCAD(grandTotal)}</span>
      </div>
    `;

    // Sync mobile sticky bottom bar
    const mobileBarMeta = document.getElementById("mobileBarMeta");
    const mobileBarTotal = document.getElementById("mobileBarTotal");
    if (mobileBarMeta && mobileBarTotal) {
      mobileBarMeta.textContent = `${selectedCount} selected · ${taxPctLabel}`;
      mobileBarTotal.textContent = `${formatCAD(grandTotal)} CAD`;
    }

    listEl.querySelectorAll("[data-jump-cat]").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeCategoryId = el.dataset.jumpCat;
        state.activeTierFilter = "all";
        closeMobileDrawer();
        saveState();
        renderAll();
      });
    });

    listEl.querySelectorAll(".custom-price-input").forEach((input) => {
      input.addEventListener("change", () => {
        const catId = input.dataset.overrideCat;
        const val = input.value.trim();
        if (val === "") {
          delete state.customPrices[catId];
        } else {
          state.customPrices[catId] = Number(val);
        }
        saveState();
        renderAll();
      });
    });
  }

  function renderPresetButtons() {
    const readyCats = catalog.filter((c) => c.status === "ready");
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      const presetTier = Number(btn.dataset.preset);
      const allMatch =
        readyCats.length > 0 &&
        readyCats.every((c) => {
          const sel = getSelectedOption(c);
          return sel && sel.tier === presetTier;
        });
      btn.classList.toggle("active", allMatch);
    });
  }

  function renderAll() {
    renderSidebar();
    renderMain();
    renderSummary();
    renderPresetButtons();
  }

  // Global controls
  const taxSelect = document.getElementById("taxSelect");
  taxSelect.value = String(state.taxRate);
  taxSelect.addEventListener("change", () => {
    state.taxRate = Number(taxSelect.value);
    saveState();
    renderSummary();
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tierNum = Number(btn.dataset.preset);
      catalog.forEach((cat) => {
        if (cat.status === "ready") {
          const tg = (cat.tiers || []).find((t) => t.tier === tierNum);
          if (tg && tg.options && tg.options.length) {
            state.selections[cat.id] = tg.options[0].id;
            delete state.customPrices[cat.id];
          }
        }
      });
      saveState();
      renderAll();
    });
  });

  // Mobile budget drawer
  const summaryPanel = document.getElementById("summaryPanel");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const openDrawerBtn = document.getElementById("openDrawerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  function openMobileDrawer() {
    summaryPanel.classList.add("drawer-open");
    drawerBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    summaryPanel.classList.remove("drawer-open");
    drawerBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (openDrawerBtn) openDrawerBtn.addEventListener("click", openMobileDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMobileDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeMobileDrawer);

  const copySyncLinkBtn = document.getElementById("copySyncLinkBtn");
  if (copySyncLinkBtn) {
    copySyncLinkBtn.addEventListener("click", async () => {
      syncUrlHash();
      const shareUrl = window.location.href;
      try {
        await navigator.clipboard.writeText(shareUrl);
        copySyncLinkBtn.textContent = "Copied Sync Link ✓";
      } catch {
        // Fallback for non-HTTPS LAN browsers where clipboard API is restricted
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        copySyncLinkBtn.textContent = "Copied Sync Link ✓";
      }
      setTimeout(() => {
        copySyncLinkBtn.textContent = "Copy Sync Link for Other Devices";
      }, 2200);
    });
  }

  document.getElementById("clearSelectionsBtn").addEventListener("click", () => {
    state.selections = {};
    state.customPrices = {};
    saveState(true);
    renderAll();
  });

  renderAll();
  syncUrlHash();
  pullStateFromServer(true);

  // Re-sync from LAN server whenever returning to the tab on another device
  window.addEventListener("focus", () => {
    if (serverSyncAvailable) pullStateFromServer(false);
  });
})();
