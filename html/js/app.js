"use strict";

/* =========================================================================
 * UI CONTROLLER, DOM RENDERING & LIVE URL/SEED SYNCHRONIZATION
 * ========================================================================= */
(() => {
  const {
    DEFAULT_RULES,
    PRESET_LIST,
    PRESETS,
    SECTIONS,
    ATTACK_NAMES,
    COSMIC_BENCHMARKS,
    RULE_META_BY_KEY,
    encodeRulesToSeed,
    decodeSeedToRules,
    calculateDetailed,
    formatRawConsoleOutput,
    formatSI
  } = globalThis.SteveCalc;

  const currentRules = { ...DEFAULT_RULES };
  const controlByKey = new Map();

  function isDefaultState(rules = currentRules) {
    return Object.keys(DEFAULT_RULES).every((k) => rules[k] === DEFAULT_RULES[k]);
  }

  function encodeHashFromRules() {
    if (isDefaultState()) return "";
    return `#seed=${encodeRulesToSeed(currentRules)}`;
  }

  function syncSeedInputFromState() {
    const seedInput = document.getElementById("seed-input");
    const seedStatus = document.getElementById("seed-status");
    if (!seedInput) return;
    seedInput.value = encodeRulesToSeed(currentRules);
    seedInput.removeAttribute("aria-invalid");
    seedStatus.classList.remove("is-error");
    seedStatus.textContent = "Paste any seed or URL to load all 61 rulings";
  }

  function syncUrlFromState() {
    const hash = encodeHashFromRules();
    if (window.location.hash === hash || (!window.location.hash && hash === "")) return;
    const baseUrl = window.location.href.split("#")[0];
    try {
      window.history.replaceState(null, "", baseUrl + hash);
    } catch {
      window.location.hash = hash;
    }
  }

  function loadRulesFromHash() {
    Object.assign(currentRules, DEFAULT_RULES);
    const raw = window.location.hash.slice(1);
    if (!raw) return false;

    const fromSeed = decodeSeedToRules(raw);
    if (fromSeed) {
      Object.assign(currentRules, fromSeed);
      return !isDefaultState();
    }

    let changed = false;
    for (const part of raw.split("&")) {
      const [kEnc, vStr] = part.split("=");
      const k = decodeURIComponent(kEnc || "");
      if (Object.hasOwn(DEFAULT_RULES, k)) {
        const entry = RULE_META_BY_KEY.get(k);
        const maxVal = entry.opts ? entry.opts.length - 1 : 1;
        const v = parseInt(vStr, 10);
        if (!Number.isNaN(v) && v >= 0 && v <= maxVal) {
          currentRules[k] = v;
          if (v !== DEFAULT_RULES[k]) changed = true;
        }
      }
    }
    return changed;
  }

  function updateMatchingPresetHighlight() {
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      const presetRules = PRESETS[btn.dataset.preset]?.();
      const matches = presetRules && Object.keys(DEFAULT_RULES).every((k) => currentRules[k] === presetRules[k]);
      btn.classList.toggle("btn-primary", Boolean(matches));
    });
  }

  function syncControlsFromState() {
    let modifiedCount = 0;
    for (const [key, entry] of controlByKey.entries()) {
      const val = currentRules[key];
      if (entry.kind === "checkbox") {
        entry.input.checked = Boolean(val);
      } else {
        entry.input.value = String(val);
      }
      const isMod = val !== DEFAULT_RULES[key];
      entry.wrapper.classList.toggle("is-modified", isMod);
      if (isMod) modifiedCount++;
    }

    const badge = document.getElementById("modified-badge");
    const resetBtn = document.getElementById("reset-btn");
    if (modifiedCount === 0) {
      badge.textContent = "Default rulings active";
      resetBtn.hidden = true;
    } else {
      badge.textContent = `${modifiedCount} ruling${modifiedCount === 1 ? "" : "s"} modified`;
      resetBtn.hidden = false;
    }
  }

  function computeCosmicSentence(massDec) {
    if (massDec.isZero()) return "No mass counted (0 kg).";
    const logM = massDec.log10Approx();
    let chosen = COSMIC_BENCHMARKS[0];
    for (const b of COSMIC_BENCHMARKS) {
      if (logM >= Math.log10(b.mass) - 0.5) {
        chosen = b;
      }
    }
    const ratioLog = logM - Math.log10(chosen.mass);
    let ratioStr;
    if (ratioLog >= -2 && ratioLog < 6) {
      const val = Math.pow(10, ratioLog);
      ratioStr = val >= 100
        ? Math.round(val).toLocaleString("en-US")
        : val.toFixed(2);
    } else {
      const exp = Math.floor(ratioLog);
      const mant = Math.pow(10, ratioLog - exp).toFixed(2);
      ratioStr = `${mant} × 10^${exp}`;
    }
    return `Cosmic scale: Steve lifts roughly ${ratioStr}× the mass of ${chosen.name}.`;
  }

  function recalculateAndRender() {
    const res = calculateDetailed(currentRules);

    const heroCard = document.getElementById("hero-card");
    const finiteMetrics = document.getElementById("finite-metrics");
    const nonfinitePanel = document.getElementById("nonfinite-panel");
    const breakdownCard = document.getElementById("breakdown-card");
    const attacksCard = document.getElementById("attacks-card");

    heroCard.classList.remove("state-infinity", "state-boundless");

    if (res.kind === "boundless") {
      heroCard.classList.add("state-boundless");
      document.getElementById("out-si-newtons").textContent = "BOUNDLESS";
      document.getElementById("out-force-subnote").textContent = "Beyond dimensional / physical scaling";
      finiteMetrics.hidden = true;
      breakdownCard.hidden = true;
      attacksCard.hidden = true;
      nonfinitePanel.hidden = false;
      document.getElementById("nonfinite-desc").textContent =
        "With The End poem ruling enabled, Steve transcends the game's universe itself, rendering numerical force metrics meaningless.";
      document.getElementById("nonfinite-triggers").textContent = "";
    } else if (res.kind === "infinity") {
      heroCard.classList.add("state-infinity");
      document.getElementById("out-si-newtons").textContent = "∞ INFINITY";
      document.getElementById("out-force-subnote").textContent = "Infinite mass & lifting force";
      finiteMetrics.hidden = true;
      breakdownCard.hidden = true;
      attacksCard.hidden = true;
      nonfinitePanel.hidden = false;
      document.getElementById("nonfinite-desc").textContent = "At least one active ruling produces infinite mass:";

      const ul = document.getElementById("nonfinite-triggers");
      ul.textContent = "";
      for (const key of res.triggers) {
        const li = document.createElement("li");
        const meta = RULE_META_BY_KEY.get(key);
        const optLabel = meta.opts ? meta.opts[currentRules[key]] : String(currentRules[key]);
        li.textContent = `${meta.label} (${key} → ${optLabel})`;
        ul.appendChild(li);
      }
    } else {
      finiteMetrics.hidden = false;
      breakdownCard.hidden = false;
      attacksCard.hidden = false;
      nonfinitePanel.hidden = true;

      document.getElementById("out-si-newtons").textContent = formatSI(res.newtons, "N");
      document.getElementById("out-force-subnote").textContent = res.newtons.isZero()
        ? "No mass counted (0 kg)."
        : `Order of magnitude: ~10^${res.newtons.orderOfMagnitude()} Newtons`;

      document.getElementById("out-kgf").textContent = `${res.kgf.toFixed(0, true)} kgf`;
      document.getElementById("out-lbf").textContent = `${res.lbf.toSciPython(3)} lbf`;
      document.getElementById("out-mass-si").textContent = formatSI(res.total_mass, "kg");
      document.getElementById("out-elantras").textContent = res.elantras.toFixed(0, true);
      document.getElementById("out-cosmic").textContent = computeCosmicSentence(res.total_mass);

      document.getElementById("out-inv-mass").textContent = formatSI(res.inv_mass, "kg");
      document.getElementById("out-player-mass").textContent = formatSI(res.player_mass, "kg");
      document.getElementById("out-llama-mass").textContent = formatSI(res.llama, "kg");
      document.getElementById("out-stack-mass").textContent = formatSI(res.heaviest_stack, "kg");

      const attacksList = document.getElementById("attacks-list");
      attacksList.textContent = "";
      const logs = res.attacks.map((a) => Math.max(0, a.log10Approx()));
      const maxLog = Math.max(1, ...logs);

      res.attacks.forEach((atk, idx) => {
        const li = document.createElement("li");
        li.className = "attack-item";

        const row = document.createElement("div");
        row.className = "attack-row";

        const nameSpan = document.createElement("span");
        nameSpan.className = "attack-name";
        nameSpan.textContent = ATTACK_NAMES[idx];

        const valSpan = document.createElement("span");
        valSpan.className = "attack-energy";
        valSpan.textContent = formatSI(atk, "J");

        row.append(nameSpan, valSpan);

        const track = document.createElement("div");
        track.className = "energy-bar-track";
        const fill = document.createElement("div");
        fill.className = "energy-bar-fill";
        const pct = atk.isZero() ? 0 : Math.max(3, Math.min(100, (logs[idx] / maxLog) * 100));
        fill.style.setProperty("--bar-pct", `${pct.toFixed(1)}%`);
        track.appendChild(fill);

        li.append(row, track);
        attacksList.appendChild(li);
      });
    }

    const rawCode = document.querySelector("#raw-output > code");
    rawCode.textContent = formatRawConsoleOutput(res);
  }

  function onRulesMutated({ skipSeedInput = false } = {}) {
    syncControlsFromState();
    updateMatchingPresetHighlight();
    if (!skipSeedInput) syncSeedInputFromState();
    syncUrlFromState();
    recalculateAndRender();
  }

  function buildRulesDOM() {
    const container = document.getElementById("rules-container");
    container.textContent = "";

    for (const sec of SECTIONS) {
      const details = document.createElement("details");
      details.className = "rule-section";
      details.id = sec.id;
      details.open = true;

      const summary = document.createElement("summary");
      const titleSpan = document.createElement("span");
      titleSpan.textContent = sec.title;

      const countRules = sec.groups.reduce((acc, g) => acc + g.items.length, 0);
      const countSpan = document.createElement("span");
      countSpan.className = "summary-count";
      countSpan.textContent = `${countRules} rules`;

      summary.append(titleSpan, countSpan);
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "section-body";

      sec.groups.forEach((grp) => {
        const sub = document.createElement("div");
        sub.className = "subsection-label";
        sub.textContent = grp.label;
        body.appendChild(sub);

        if (grp.bulkControls) {
          const bulkRow = document.createElement("div");
          bulkRow.className = "bulk-row";

          const btnAllOn = document.createElement("button");
          btnAllOn.type = "button";
          btnAllOn.textContent = "Enable all";
          btnAllOn.addEventListener("click", () => {
            for (const it of grp.items) currentRules[it.key] = 1;
            onRulesMutated();
          });

          const btnAllOff = document.createElement("button");
          btnAllOff.type = "button";
          btnAllOff.textContent = "Disable all";
          btnAllOff.addEventListener("click", () => {
            for (const it of grp.items) currentRules[it.key] = 0;
            onRulesMutated();
          });

          bulkRow.append(btnAllOn, btnAllOff);
          body.appendChild(bulkRow);
        }

        if (grp.type === "checkboxes") {
          const grid = document.createElement("div");
          grid.className = "checkbox-grid";

          for (const item of grp.items) {
            const label = document.createElement("label");
            label.className = "checkbox-card";
            label.dataset.searchText = `${item.key} ${item.label}`.toLowerCase();

            const input = document.createElement("input");
            input.type = "checkbox";
            input.checked = Boolean(currentRules[item.key]);
            input.addEventListener("change", () => {
              currentRules[item.key] = input.checked ? 1 : 0;
              onRulesMutated();
            });

            const textWrap = document.createElement("span");
            textWrap.className = "checkbox-text";

            const titleEl = document.createElement("span");
            titleEl.textContent = item.label;

            const keyEl = document.createElement("span");
            keyEl.className = "rule-key";
            keyEl.textContent = item.key;

            textWrap.append(titleEl, keyEl);
            label.append(input, textWrap);
            grid.appendChild(label);

            controlByKey.set(item.key, { kind: "checkbox", input, wrapper: label, item });
          }
          body.appendChild(grid);
        } else {
          for (const item of grp.items) {
            const row = document.createElement("div");
            row.className = "rule-item";
            row.dataset.searchText = `${item.key} ${item.label} ${item.opts.join(" ")}`.toLowerCase();

            const header = document.createElement("div");
            header.className = "rule-header";

            const lbl = document.createElement("label");
            lbl.className = "rule-title";
            lbl.htmlFor = `ctrl-${item.key}`;
            lbl.textContent = item.label;

            const keySpan = document.createElement("span");
            keySpan.className = "rule-key";
            keySpan.textContent = item.key;

            header.append(lbl, keySpan);

            const select = document.createElement("select");
            select.className = "rule-select";
            select.id = `ctrl-${item.key}`;

            item.opts.forEach((optText, idx) => {
              const opt = document.createElement("option");
              opt.value = String(idx);
              opt.textContent = optText;
              select.appendChild(opt);
            });
            select.value = String(currentRules[item.key]);

            select.addEventListener("change", () => {
              currentRules[item.key] = parseInt(select.value, 10);
              onRulesMutated();
            });

            row.append(header, select);
            body.appendChild(row);

            controlByKey.set(item.key, { kind: "select", input: select, wrapper: row, item });
          }
        }
      });

      details.appendChild(body);
      container.appendChild(details);
    }
  }

  function buildPresetsDOM() {
    const container = document.getElementById("preset-buttons");
    if (!container) return;
    container.textContent = "";

    const labelSpan = document.createElement("span");
    labelSpan.className = "preset-label";
    labelSpan.textContent = "Presets:";
    container.appendChild(labelSpan);

    for (const preset of PRESET_LIST) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.preset = preset.id;
      btn.textContent = preset.label;
      btn.addEventListener("click", () => applyPreset(preset.id));
      container.appendChild(btn);
    }
  }

  function applyPreset(name) {
    const fn = PRESETS[name];
    if (!fn) {
      Object.assign(currentRules, DEFAULT_RULES);
    } else {
      Object.assign(currentRules, fn());
    }
    onRulesMutated();
  }

  function updateToggleAllButtonLabel() {
    const btn = document.getElementById("toggle-sections-btn");
    const allDetails = Array.from(document.querySelectorAll("#rules-container > details.rule-section"));
    const everyOpen = allDetails.every((d) => d.open);
    btn.setAttribute("aria-expanded", String(everyOpen));
    btn.textContent = everyOpen ? "Collapse all" : "Expand all";
  }

  function syncThemeButtonLabel() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const isLight = meta.content === "light";
    document.getElementById("theme-toggle-btn").textContent = isLight ? "Dark theme" : "Light theme";
  }

  /* Initialize UI */
  buildPresetsDOM();
  buildRulesDOM();
  loadRulesFromHash();
  syncControlsFromState();
  updateMatchingPresetHighlight();
  syncSeedInputFromState();
  syncUrlFromState();
  syncThemeButtonLabel();
  recalculateAndRender();

  window.addEventListener("hashchange", () => {
    loadRulesFromHash();
    syncControlsFromState();
    updateMatchingPresetHighlight();
    syncSeedInputFromState();
    recalculateAndRender();
  });

  const seedInputEl = document.getElementById("seed-input");
  const seedStatusEl = document.getElementById("seed-status");

  seedInputEl.addEventListener("focus", () => {
    seedInputEl.select();
  });

  seedInputEl.addEventListener("input", () => {
    const parsed = decodeSeedToRules(seedInputEl.value);
    if (!parsed) {
      seedInputEl.setAttribute("aria-invalid", "true");
      seedStatusEl.classList.add("is-error");
      seedStatusEl.textContent = "Invalid seed (checksum or format mismatch)";
      return;
    }
    seedInputEl.removeAttribute("aria-invalid");
    seedStatusEl.classList.remove("is-error");
    seedStatusEl.textContent = "Seed applied!";
    Object.assign(currentRules, parsed);
    onRulesMutated({ skipSeedInput: true });
  });

  seedInputEl.addEventListener("change", () => {
    const parsed = decodeSeedToRules(seedInputEl.value);
    if (parsed) {
      seedInputEl.value = encodeRulesToSeed(currentRules);
    }
  });

  document.getElementById("copy-seed-btn").addEventListener("click", async () => {
    const seed = encodeRulesToSeed(currentRules);
    syncSeedInputFromState();
    try {
      await navigator.clipboard.writeText(seed);
      seedStatusEl.classList.remove("is-error");
      seedStatusEl.textContent = "Seed copied!";
      setTimeout(() => {
        if (!seedInputEl.hasAttribute("aria-invalid")) {
          seedStatusEl.textContent = "Paste any seed or URL to load all 61 rulings";
        }
      }, 1800);
    } catch {}
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    Object.assign(currentRules, DEFAULT_RULES);
    onRulesMutated();
  });

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const next = meta.content === "light" ? "dark" : "light";
    meta.content = next;
    try {
      if (next === "dark") localStorage.removeItem("steve-calc-theme");
      else localStorage.setItem("steve-calc-theme", "light");
    } catch {}
    syncThemeButtonLabel();
  });

  document.getElementById("rule-search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    for (const entry of controlByKey.values()) {
      const match = !q || entry.wrapper.dataset.searchText.includes(q);
      entry.wrapper.hidden = !match;
    }
    if (q) {
      document.querySelectorAll("#rules-container > details.rule-section").forEach((d) => {
        d.open = true;
      });
      updateToggleAllButtonLabel();
    }
  });

  document.getElementById("toggle-sections-btn").addEventListener("click", () => {
    const allDetails = Array.from(document.querySelectorAll("#rules-container > details.rule-section"));
    const expand = !allDetails.every((d) => d.open);
    for (const d of allDetails) d.open = expand;
    updateToggleAllButtonLabel();
  });

  document.getElementById("rules-container").addEventListener("toggle", () => {
    updateToggleAllButtonLabel();
  }, { capture: true });

  document.getElementById("copy-raw-btn").addEventListener("click", async () => {
    const text = document.querySelector("#raw-output > code").textContent;
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById("copy-raw-btn");
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = "Copy"; }, 1600);
    } catch {}
  });

  document.getElementById("share-link-btn").addEventListener("click", async () => {
    syncUrlFromState();
    const baseUrl = window.location.href.split("#")[0];
    const shareUrl = `${baseUrl}#seed=${encodeRulesToSeed(currentRules)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      const fb = document.getElementById("share-feedback");
      fb.textContent = "Share link copied!";
      setTimeout(() => { fb.textContent = ""; }, 1800);
    } catch {}
  });
})();
