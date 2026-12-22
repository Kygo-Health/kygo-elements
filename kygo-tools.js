/**
 * Kygo Health - Tools Page Custom Element
 * Tag: kygo-tools-page
 * Mobile-first tools index: hero, image-led featured card, data-motif tool grid, dark navy app promo.
 * Tools are configurable via the 'tools' attribute (JSON array).
 */

/** Loads the shared kygo-cta element on demand. Wix embeds this file on its
 *  own, so the CTA script has to come along rather than be assumed present. */
function __ensureKygoCta() {
  if (customElements.get('kygo-cta')) return;
  if (document.querySelector('script[data-kygo-cta-loader]')) return;
  const s = document.createElement('script');
  s.src = 'https://kygo-health.github.io/kygo-elements/kygo-cta.js';
  s.setAttribute('data-kygo-cta-loader', '');
  s.async = true;
  document.head.appendChild(s);
}

/** Loads the shared kygo-picks-card element on demand. Wix embeds this file on its
 *  own, so the card script has to come along rather than be assumed present. */
function __ensureKygoPicksCard() {
  if (customElements.get('kygo-picks-card')) return;
  if (document.querySelector('script[data-kygo-picks-card-loader]')) return;
  const s = document.createElement('script');
  s.src = 'https://kygo-health.github.io/kygo-elements/kygo-picks-card.js';
  s.setAttribute('data-kygo-picks-card-loader', '');
  s.async = true;
  document.head.appendChild(s);
}

class KygoToolsPage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._observer = null;
    this._tools = [];
  }

  connectedCallback() {
    __ensureKygoCta();
    this._parseTools();
    this.render();
    this._setupEvents();
    this._setupAnimations();
    this._renderSeo();
    this._injectStructuredData();
  }

  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }

  static get observedAttributes() { return ['tools']; }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'tools' && oldValue !== newValue) {
      this._parseTools();
      this.render();
      this._setupEvents();
      this._setupAnimations();
      this._renderSeo();
    }
  }

  _parseTools() {
    try {
      const attr = this.getAttribute('tools');
      if (attr) { this._tools = JSON.parse(attr); return; }
    } catch (e) {}
    // No Wix-provided `tools` attribute → use the built-in default list (kept in-repo,
    // version-controlled). Wix can still override by setting the `tools` attribute.
    this._tools = this._defaultTools();
  }

  _defaultTools() {
    return [
      { slug: 'wearable-accuracy', title: 'Most Accurate Wearable', description: 'Compare real accuracy data for Oura, Apple Watch, Garmin, WHOOP, Fitbit & Samsung across 9 health metrics backed by peer-reviewed research.', icon: 'activity', badge: 'Most Popular', url: '/tools/wearable-accuracy', features: ['30+ peer-reviewed studies', 'Head-to-head comparison', 'Full bias disclosure'] },
      { slug: 'sleep-tracker-accuracy', title: 'Most Accurate Sleep Tracker', description: 'Which wearable is most accurate for sleep vs a lab PSG? Compare Oura, Apple Watch, Fitbit, WHOOP, Garmin & Withings on 4-stage staging (healthy vs clinical), deep & REM detection, sleep/wake agreement, and total-sleep-time bias.', icon: 'moon', badge: 'New', url: '/tools/sleep-tracker-accuracy', features: ['Compare any 2–4 devices', 'Healthy vs clinical accuracy', '14 verified sources'] },
      { slug: 'heart-rate-accuracy', title: 'Most Accurate Heart Rate Wearable', description: 'Which wearable is most accurate for heart rate vs an ECG or chest strap? Compare Fitbit, Garmin, Apple Watch, Google Pixel, Polar, Oura & Xiaomi on error (MAPE), bias, limits of agreement and CCC, and see why arm motion, not intensity, is what breaks them.', icon: 'heart', badge: 'New', url: '/tools/heart-rate-accuracy', features: ['Compare any 2–4 devices', '10 devices ranked head-to-head', '28 verified sources'] },
      { slug: 'recovery-score-explorer', title: 'Recovery Score Explorer', description: 'Compare recovery and readiness scores across 12 wearables (WHOOP, Oura, Garmin, Fitbit, Samsung, Polar, Ultrahuman, Coros, Amazfit, Suunto, Apple & RingConn), see the 35 factors that move yours, and find which scores are actually validated.', icon: 'heart', badge: 'New', url: '/tools/recovery-score-explorer', features: ['12 wearables compared', '35 factors ranked', 'Only 2/12 scores validated'] },
      { slug: 'supplements-by-metric', title: 'Supplements by Metric', description: 'Pick a wearable metric (sleep latency, deep sleep, staying asleep, HRV, resting heart rate, or recovery) and see which of 27 supplements the research actually supports, graded by evidence with industry-funding flags and the popular stuff that doesn\'t work.', icon: 'sparkles', badge: 'New', url: '/tools/supplements-by-metric', features: ['6 metrics × 27 supplements', 'Evidence-graded with funding flags', '28 primary sources'] },
      { slug: 'how-food-affects-sleep', title: 'How Food Affects Sleep', description: 'Foods and drinks for each part of sleep: what caffeine, alcohol, carbs, protein, late dinners and more did to deep sleep, REM, falling asleep and night waking, every finding graded by evidence with industry funding flagged.', icon: 'moon', badge: 'New', url: '/tools/how-food-affects-sleep', features: ['32 findings, 4 sleep stages', 'Graded by evidence', '29 peer-reviewed studies'] },
      { slug: 'vo2-max-accuracy', title: 'Most Accurate VO2 Max Wearable', description: 'How accurately do Garmin, Apple, Polar, Fitbit, WHOOP, Oura, Samsung & Coros estimate VO2 max vs a lab CPET? Compare 9 devices by method and see which brands are actually independently validated.', icon: 'activity', badge: 'New', url: '/tools/vo2-max-accuracy', features: ['9 devices compared', 'Independent vs vendor validation', '13 peer-reviewed sources'] },
      { slug: 'vo2-max-factors', title: 'VO2 Max Factor Explorer', description: 'Explore 39 research-backed factors that raise or lower VO2 max (training, nutrition, environment, lifestyle & clinical), ranked by evidence strength, with doses and sources.', icon: 'zap', badge: 'New', url: '/tools/vo2-max-factors', features: ['39 factors ranked', '6 categories', '40 peer-reviewed sources'] },
      { slug: 'oura-ring-comparison-tool', title: 'Oura Ring Comparison: Gen 3 vs 4 vs 5 (2026)', description: 'Compare Oura Ring 5, Ring 4, and Gen 3 side-by-side. Size & dimensions, peer-reviewed accuracy data (Dial 2025, Khan 2025), and the real 3-year cost with subscription math included.', icon: 'scale', badge: 'New', url: '/tools/oura-ring-comparison-tool', features: ['3 generations compared', 'Peer-reviewed accuracy data', '3-year TCO calculator'] },
      { slug: 'oura-ring-5-vs-4', title: 'Oura Ring 5 vs 4: What\'s Different (2026)', description: 'Oura Ring 5 vs Ring 4, decided on the numbers: every spec difference, a direct upgrade verdict, peer-reviewed accuracy (Dial 2025, Robbins 2024), and the real 3-year cost with membership.', icon: 'gauge', badge: 'New', url: '/tools/oura-ring-5-vs-4', features: ['Two generations, head-to-head', 'Peer-reviewed accuracy', '3-year cost calculator'] },
      { slug: 'fitbit-air-vs-whoop-comparison', title: 'Fitbit Air vs WHOOP: Accuracy & Cost (2026)', description: 'Compare Fitbit Air, WHOOP 5.0, and WHOOP MG side by side: heart-rate, sleep, and calorie accuracy with numbers, sensors, battery, price, and 3-year cost of ownership.', icon: 'scale', badge: 'New', url: '/tools/fitbit-air-vs-whoop-comparison', features: ['35 specs across 5 categories', 'HR/sleep/calorie accuracy', '3-year cost calculator'] },
      { slug: 'smart-ring-comparison', title: 'Smart Ring Comparison & Picker (2026)', description: 'Compare all 9 current smart rings from Oura, RingConn, Ultrahuman and CUDIS: a priority-based ring finder, every spec model by model, a 50-feature software matrix, the validation record for each brand, and the real multi-year cost.', icon: 'scale', badge: 'New', url: '/tools/smart-ring-comparison', features: ['9 models, 4 brands', 'Ring finder by priority', 'Validation + cost math'] },
      { slug: 'oura-vs-ringconn', title: 'Oura Ring vs RingConn (2026)', description: 'Compare Oura (Ring 5, Ring 4) and RingConn (Gen 3, Gen 2, Gen 2 Air) side by side: every spec, a feature-by-feature software matrix, validation posture, and the real multi-year cost with Oura\'s membership included.', icon: 'scale', badge: 'New', url: '/tools/oura-vs-ringconn', features: ['5 models compared', 'Feature-by-feature matrix', 'No-subscription cost math'] },
      { slug: 'stress-factors', title: 'Stress Factor Explorer', description: 'What actually moves your wearable stress score? Explore every factor by device (Garmin, WHOOP, Oura, Fitbit, Samsung, Apple Watch), broken down by signal, direction & evidence.', icon: 'brain', badge: 'New', url: '/tools/stress-factors', features: ['10 wearables compared', '5 signal types mapped', '111 peer-reviewed sources'] },
      { slug: 'staying-asleep-factors', title: 'Staying Asleep Factors', description: 'Explore 27 research-backed factors that affect whether you stay asleep through the night: nutrition, supplements, exercise, environment & demographics ranked by evidence.', icon: 'moon', badge: 'New', url: '/tools/staying-asleep-factors', features: ['27 factors ranked', '40+ peer-reviewed studies', '5 categories'] },
      { slug: 'hrv-factors', title: 'HRV Factor Explorer', description: 'Explore 43 research-backed factors that affect Heart Rate Variability across supplements, lifestyle, exercise, micronutrients & demographics, ranked by evidence strength.', icon: 'heart', badge: 'Trending', url: '/tools/hrv-factors', features: ['43 factors ranked', '5 categories explored', 'Peer-reviewed sources'] },
      { slug: 'resting-heart-rate-factors', title: 'Resting Heart Rate Factors', description: '37 research-backed factors that move your resting heart rate, sorted by exact bpm impact. See what actually lowers, raises, or doesn\'t change your RHR.', icon: 'heart', badge: 'New', url: '/tools/resting-heart-rate-factors', features: ['37 peer-reviewed factors', 'Sortable by bpm impact', '33 myths debunked'] },
      { slug: 'sleep-latency-factors', title: 'Sleep Latency Factors', description: 'Explore 57 research-backed factors that affect how fast you fall asleep: environment, therapies, nutrition, supplements, exercise & demographics ranked by evidence.', icon: 'moon', badge: 'Sleep', url: '/tools/sleep-latency-factors', features: ['57 factors ranked', '65 peer-reviewed sources', '6 categories'] },
      { slug: 'calorie-burn-accuracy', title: 'Calorie Burn Accuracy Calculator', description: 'Enter your wearable\'s reported calorie burn and see the likely actual range, with peer-reviewed per-activity accuracy for Apple Watch, Fitbit, Garmin, WHOOP, Oura & Samsung.', icon: 'calculator', badge: 'Activity', url: '/tools/calorie-burn-accuracy', features: ['6 devices × 7 activities', 'Peer-reviewed per-activity data', '22 verified sources'] },
      { slug: 'deep-sleep-factors', title: 'Deep Sleep Factor Explorer', description: 'What affects your deep sleep? 28 factors ranked by research, with evidence strength, doses, and mechanisms from 40+ studies.', icon: 'moon', badge: 'Sleep', url: '/tools/deep-sleep-factors', features: ['28 evidence-based factors', '5 categories', '29 peer-reviewed sources'] },
      { slug: 'food-scanner', title: 'Food Scanner', description: 'Snap a photo of any meal and get instant calories, macros, health score, and nutrition insights powered by AI.', icon: 'camera', badge: 'Food', url: '/tools/calories-in-anything', features: ['Instant calorie count', 'Macro & vitamin breakdown', 'Health score 1–10'] },
      { slug: 'step-count-accuracy', title: 'Step Count Accuracy', description: 'See which wearable counts steps most accurately: Garmin, Apple Watch, Fitbit, Samsung, Oura and more, grouped into four evidence tiers.', icon: 'steps', badge: 'Activity', url: '/tools/step-count-accuracy', features: ['20+ peer-reviewed studies', 'Head-to-head comparison', '9 devices ranked'] },
      { slug: 'sleep-metrics', title: 'Sleep Metrics Comparison', description: 'Compare 34 sleep metrics tracked by Oura Ring, Fitbit, Apple Watch & Garmin across 9 categories. See exactly what each device measures while you sleep.', icon: 'moon', badge: 'Sleep', url: '/tools/sleep-metrics', features: ['38 metrics compared', '10 sleep categories', '29 verified sources'] },
      { slug: 'sensor-comparison', title: 'Hardware & Software Differences', description: 'See what actually makes Garmin, Whoop, Oura, Apple Watch, and Fitbit different: hardware sensors, health metrics, and proprietary software compared.', icon: 'activity', badge: 'Hardware', url: '/tools/sensor-comparison', features: ['Hardware vs software breakdown', '25 proprietary algorithms', '6 latest-gen devices'] },
      { slug: 'accuracy-factors', title: 'Wearable Accuracy: What Actually Affects It', description: 'Does hair, a tattoo, cold hands or which wrist change your readings? 12 questions people ask, 8 things that help and 6 things that quietly hurt, with what the studies found, what each brand says, and the free fixes that cut heart rate error from 20% to 7%.', icon: 'activity', badge: 'New', url: '/tools/accuracy-factors', features: ['12 questions answered', '8 free fixes ranked', '83 primary sources'] },
      { slug: 'rem-sleep-factors', title: 'REM Sleep Factor Explorer', description: 'What influences your REM (dream) sleep? Explore 37 research-backed factors across substances, supplements, exercise, environment & demographics, ranked by evidence strength, with mechanisms and sources.', icon: 'moon', badge: 'Sleep', url: '/tools/rem-sleep-factors', features: ['37 factors ranked', '5 categories', '37 peer-reviewed sources'] }
    ];
  }

  // Category taxonomy. Five of the six names are shared verbatim with the /blog
  // categories so the two pages read as one site; the blog's "Calories & Energy
  // Burn" + "Nutrition & Food Logging" are merged here because splitting them
  // would leave a one-tool group, and "Kygo Product & Updates" has no tools.
  // `slugs` also fixes the display order inside each group.
  _categories() {
    return [
      { id: 'sleep', label: 'Sleep', icon: 'moon',
        lede: 'What shapes how fast you fall asleep, how deep you go, whether you stay there, and which device measures it best.',
        slugs: ['staying-asleep-factors', 'sleep-latency-factors', 'deep-sleep-factors', 'rem-sleep-factors', 'sleep-metrics', 'sleep-tracker-accuracy'] },
      { id: 'heart-rate', label: 'Heart Rate & HRV', icon: 'heart',
        lede: 'The inputs that move HRV and resting heart rate, and how accurately wearables read them.',
        slugs: ['hrv-factors', 'resting-heart-rate-factors', 'heart-rate-accuracy'] },
      { id: 'stress-recovery', label: 'Stress & Recovery', icon: 'brain',
        lede: 'What recovery and stress scores are actually built from, and which ones are validated.',
        slugs: ['recovery-score-explorer', 'stress-factors'] },
      { id: 'activity', label: 'Activity & Fitness', icon: 'activity',
        lede: 'Steps, VO2 max and cardio fitness: what moves them and what your device gets right.',
        slugs: ['step-count-accuracy', 'vo2-max-factors', 'vo2-max-accuracy'] },
      { id: 'nutrition', label: 'Calories & Nutrition', icon: 'sparkles',
        lede: 'How food affects your sleep, calorie burn accuracy, what is actually in your food, and which supplements the research supports.',
        slugs: ['how-food-affects-sleep', 'calorie-burn-accuracy', 'food-scanner', 'supplements-by-metric'] },
      { id: 'devices', label: 'Devices & Buying Guides', icon: 'cpu',
        lede: 'Device accuracy, head-to-head comparisons, and what to buy.',
        slugs: ['wearable-accuracy', 'smart-ring-comparison', 'oura-vs-ringconn', 'oura-ring-comparison-tool', 'oura-ring-5-vs-4', 'fitbit-air-vs-whoop-comparison', 'sensor-comparison', 'accuracy-factors'] }
    ];
  }

  // Slug → category id. A tool may override with its own `category` field
  // (e.g. a tool list supplied from Wix). Unknown slugs fall through to
  // 'other', which is a safety net only — every shipped tool has a home.
  _categoryFor(tool) {
    if (tool.category) return tool.category;
    if (!this._slugCategoryMap) {
      this._slugCategoryMap = new Map();
      this._categories().forEach(c => c.slugs.forEach(s => this._slugCategoryMap.set(s, c.id)));
    }
    return this._slugCategoryMap.get(tool.slug) || 'other';
  }

  // Per-category presentation data — icon, label, lede. Unknown categories
  // get a humanised label and a default icon.
  _categoryMeta(id) {
    const c = this._categories().find(x => x.id === id);
    if (c) return { label: c.label, icon: c.icon, lede: c.lede };
    if (id === 'other') return { label: 'Other', icon: 'sparkles', lede: 'Specialty tools.' };
    return {
      label: id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' '),
      icon: 'sparkles',
      lede: ''
    };
  }

  // Group tools by category. Sections follow _categories() order; within a
  // section, tools follow that category's `slugs` order, with anything not
  // listed there (e.g. a Wix-supplied tool) appended in insertion order.
  _groupedByCategory() {
    const cats = this._categories();
    const preferredOrder = cats.map(c => c.id);
    const rank = new Map();
    cats.forEach(c => c.slugs.forEach((s, i) => rank.set(s, i)));

    const buckets = new Map();
    this._tools.forEach((t, i) => {
      const id = this._categoryFor(t);
      if (!buckets.has(id)) buckets.set(id, []);
      buckets.get(id).push({ tool: t, i });
    });

    const order = preferredOrder.filter(id => buckets.has(id));
    buckets.forEach((_, id) => { if (!order.includes(id)) order.push(id); });

    return order.map(id => ({
      id,
      meta: this._categoryMeta(id),
      tools: buckets.get(id)
        .sort((a, b) => {
          const ra = rank.has(a.tool.slug) ? rank.get(a.tool.slug) : 1000 + a.i;
          const rb = rank.has(b.tool.slug) ? rank.get(b.tool.slug) : 1000 + b.i;
          return ra - rb;
        })
        .map(e => e.tool)
    }));
  }

  // Parse "30+ peer-reviewed studies" → { n: '30+', l: 'peer-reviewed studies' }
  _statsFor(tool) {
    const features = Array.isArray(tool.features) ? tool.features.slice(0, 3) : [];
    return features.map(f => {
      const s = String(f);
      const space = s.indexOf(' ');
      if (space > 0 && /\d/.test(s.slice(0, space))) {
        return { n: s.slice(0, space), l: s.slice(space + 1) };
      }
      return { n: '', l: s };
    });
  }

  // Collapse features to a short "A · B" meta line (first two features).
  _metaFor(tool) {
    if (tool.meta) return tool.meta;
    const f = Array.isArray(tool.features) ? tool.features : [];
    // Normalize factor-count phrasing so every factor explorer reads "N factors"
    // (not "N evidence-based factors" / "N factors ranked" / "N peer-reviewed factors").
    const norm = s => {
      const m = String(s).match(/^(\d+\+?)[\s\S]*?\bfactors?\b/i);
      return m ? `${m[1]} factors` : String(s);
    };
    return f.slice(0, 2).map(norm).join(' · ');
  }

  // Per-tool data-motif config (slug → motif + illustrative params). A tool may
  // override via its own `motif`/`caption`/etc. fields (e.g. from Wix).
  _motifFor(tool) {
    if (tool.motif) {
      return { motif: tool.motif, caption: tool.caption || '', stage: tool.stage, rows: tool.rows,
        ringValue: tool.ringValue, ringNote: tool.ringNote, bpm: tool.bpm,
        gaugePct: tool.gaugePct, gaugeValue: tool.gaugeValue, gaugeUnit: tool.gaugeUnit, rangeLabel: tool.rangeLabel,
        radar: tool.radar, bars: tool.bars, versusA: tool.versusA, versusB: tool.versusB, versus: tool.versus, tiers: tool.tiers, dots: tool.dots, rings: tool.rings };
    }
    const map = {
      'wearable-accuracy': { motif: 'compare', caption: 'Accuracy vs lab', rows: [{ label: 'Oura', pct: 94 }, { label: 'Apple', pct: 88 }, { label: 'Garmin', pct: 80 }, { label: 'Fitbit', pct: 66 }] },
      'recovery-score-explorer': { motif: 'ring', caption: 'Readiness score', ringValue: 72, ringNote: 'Validated' },
      'supplements-by-metric': { motif: 'ranked', caption: 'Graded by evidence' },
      'vo2-max-accuracy': { motif: 'compare', caption: 'Accuracy vs lab CPET', rows: [{ label: 'Garmin', pct: 93 }, { label: 'Apple', pct: 85 }, { label: 'Polar', pct: 80 }, { label: 'Fitbit', pct: 64 }] },
      'sleep-tracker-accuracy': { motif: 'compare', caption: 'Sleep staging vs PSG', rows: [{ label: 'Oura', pct: 90 }, { label: 'Apple', pct: 78 }, { label: 'Fitbit', pct: 64 }, { label: 'Garmin', pct: 36 }] },
      'heart-rate-accuracy': { motif: 'compare', caption: 'HR accuracy vs strap', rows: [{ label: 'Fitbit', pct: 94 }, { label: 'Garmin', pct: 88 }, { label: 'Pixel', pct: 84 }, { label: 'Oura', pct: 60 }] },
      'vo2-max-factors': { motif: 'gauge', caption: 'VO2 max estimate', gaugePct: 78, gaugeValue: '48', gaugeUnit: 'VO2 MAX' },
      'oura-ring-comparison-tool': { motif: 'rings', caption: 'Relative thickness', rings: [{ label: 'Gen 3' }, { label: 'Ring 4' }, { label: 'Ring 5' }] },
      'fitbit-air-vs-whoop-comparison': { motif: 'versus', caption: 'Head-to-head accuracy', versusA: 'WHOOP', versusB: 'Fitbit Air', versus: [{ a: 90, b: 72 }, { a: 88, b: 68 }, { a: 82, b: 64 }] },
      'smart-ring-comparison': { motif: 'compare', caption: 'Published features', rows: [{ label: 'Oura', pct: 80 }, { label: 'Ultra', pct: 62 }, { label: 'RingConn', pct: 56 }, { label: 'CUDIS', pct: 30 }] },
      'oura-vs-ringconn': { motif: 'versus', caption: 'Features vs value', versusA: 'Oura', versusB: 'RingConn', versus: [{ a: 92, b: 58 }, { a: 55, b: 90 }, { a: 60, b: 88 }] },
      'stress-factors': { motif: 'gauge', caption: 'Stress load', gaugePct: 62, gaugeValue: '62', gaugeUnit: 'STRESS' },
      'staying-asleep-factors': { motif: 'ranked', caption: 'Factors ranked by evidence' },
      'hrv-factors': { motif: 'pulse', caption: 'HRV · beat-to-beat' },
      'resting-heart-rate-factors': { motif: 'pulse', caption: 'Resting heart rate', bpm: '58 bpm' },
      'sleep-latency-factors': { motif: 'decay', caption: 'Time to fall asleep' },
      'calorie-burn-accuracy': { motif: 'diverging', caption: 'Reported vs actual', bars: [{ label: 'Oura', val: 9 }, { label: 'Apple', val: 22 }, { label: 'Fitbit', val: -16 }, { label: 'Garmin', val: -31 }] },
      'deep-sleep-factors': { motif: 'hypno', stage: 'deep', caption: 'Sleep stages overnight' },
      'food-scanner': { motif: 'donut', caption: 'Macros & calories' },
      'step-count-accuracy': { motif: 'steps', caption: 'Daily step counts' },
      'sleep-metrics': { motif: 'dots', caption: 'Metrics tracked', dots: [{ label: 'Oura', n: 9 }, { label: 'Garmin', n: 7 }, { label: 'Apple', n: 6 }, { label: 'Fitbit', n: 5 }] },
      'sensor-comparison': { motif: 'radar', caption: 'Sensor & software focus', radar: [0.92, 0.6, 0.78, 0.5, 0.85] },
      'rem-sleep-factors': { motif: 'hypno', stage: 'rem', caption: 'Sleep stages overnight' },
      'how-food-affects-sleep': { motif: 'diverging', caption: 'REM minutes vs control', bars: [{ label: 'Carbs', val: 9 }, { label: 'Protein', val: -9 }, { label: 'Alcohol', val: -11 }, { label: 'Caffeine', val: 0 }] }
    };
    return map[tool.slug] || { motif: 'ranked', caption: 'Ranked by evidence' };
  }

  // The motif graphic (SVG/markup) that goes inside the white data panel.
  // Geometry mirrors ToolCard2.dc.html exactly.
  _motifBody(c) {
    const m = c.motif || 'ranked';
    if (m === 'compare') {
      const fills = ['#16A34A', '#22C55E', '#4ADE80', '#86EFAC'];
      const rows = Array.isArray(c.rows) ? c.rows : [];
      const body = rows.map((r, i) => {
        const fill = (i === rows.length - 1 && rows.length > 1) ? '#CBD5E1' : (fills[i] || '#86EFAC');
        const w = Math.max(0, Math.min(100, r.pct));
        return `<div style="display:flex;align-items:center;gap:8px;"><span style="width:48px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:9px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.label}</span><span style="flex:1;height:9px;border-radius:5px;background:#EEF1F4;overflow:hidden;"><span style="display:block;height:100%;border-radius:5px;background:${fill};width:${w}%;"></span></span></div>`;
      }).join('');
      return `<div style="display:flex;flex-direction:column;gap:8px;padding:2px 0;">${body}</div>`;
    }
    if (m === 'ring') {
      const v = c.ringValue != null ? c.ringValue : 72;
      const off = (238.8 * (1 - v / 100)).toFixed(1);
      return `<div style="display:flex;align-items:center;justify-content:center;gap:14px;padding:2px 0;"><svg viewBox="0 0 96 96" width="80" height="80"><circle cx="48" cy="48" r="38" fill="none" stroke="#E2E8F0" stroke-width="11"/><circle cx="48" cy="48" r="38" fill="none" stroke="#22C55E" stroke-width="11" stroke-linecap="round" stroke-dasharray="238.8" stroke-dashoffset="${off}" transform="rotate(-90 48 48)"/><text x="48" y="46" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="26" fill="#0F172A">${v}</text><text x="48" y="62" text-anchor="middle" font-family="Space Grotesk" font-weight="600" font-size="8" letter-spacing="0.5" fill="#64748B">SCORE</text></svg><div style="font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:13px;color:#15803D;">↑ ${c.ringNote || 'Validated'}</div></div>`;
    }
    if (m === 'pulse') {
      return `<svg viewBox="0 0 200 74" width="100%" style="display:block;"><path d="M0 48 L34 48 L44 48 L52 18 L60 60 L70 30 L80 48 L118 48 L128 48 L136 14 L144 58 L154 34 L164 48 L200 48" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="136" cy="14" r="4" fill="#22C55E"/>${c.bpm ? `<text x="200" y="68" text-anchor="end" font-family="Space Grotesk" font-weight="700" font-size="13" fill="#0F172A">${c.bpm}</text>` : ''}</svg>`;
    }
    if (m === 'gauge') {
      const pct = c.gaugePct != null ? c.gaugePct : 70;
      const off = (125.7 * (1 - pct / 100)).toFixed(1);
      return `<div style="display:flex;align-items:center;justify-content:center;padding:2px 0;"><svg viewBox="0 0 96 64" width="118" height="78"><path d="M8 56 A40 40 0 0 1 88 56" fill="none" stroke="#E2E8F0" stroke-width="10" stroke-linecap="round"/><path d="M8 56 A40 40 0 0 1 88 56" fill="none" stroke="#22C55E" stroke-width="10" stroke-linecap="round" stroke-dasharray="125.7" stroke-dashoffset="${off}"/><text x="48" y="50" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="22" fill="#0F172A">${c.gaugeValue || ''}</text><text x="48" y="62" text-anchor="middle" font-family="Space Grotesk" font-weight="600" font-size="7" letter-spacing="0.5" fill="#64748B">${c.gaugeUnit || ''}</text></svg></div>`;
    }
    if (m === 'decay') {
      return `<svg viewBox="0 0 200 88" width="100%" style="display:block;"><defs><linearGradient id="mtDecay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(34,197,94,0.22)"/><stop offset="1" stop-color="rgba(34,197,94,0)"/></linearGradient></defs><path d="M0 10 C40 10 46 58 96 66 L200 74 L200 88 L0 88 Z" fill="url(#mtDecay)"/><path d="M0 10 C40 10 46 58 96 66 L200 74" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="66" r="4" fill="#22C55E"/></svg>`;
    }
    if (m === 'hypno') {
      const rem = c.stage === 'rem', deep = c.stage === 'deep';
      return `<svg viewBox="0 0 200 80" width="100%" style="display:block;"><g font-family="Space Grotesk" font-weight="600" font-size="7" fill="#64748B"><text x="0" y="11">Awake</text><text x="0" y="33">REM</text><text x="0" y="55">Light</text><text x="0" y="77">Deep</text></g><path d="M36 8 L54 8 L54 52 L80 52 L80 74 L106 74 L106 30 L128 30 L128 52 L152 52 L152 30 L176 30 L176 52 L200 52" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${rem ? '<rect x="106" y="24" width="22" height="12" rx="3" fill="rgba(34,197,94,0.16)"/>' : ''}${deep ? '<rect x="80" y="68" width="26" height="12" rx="3" fill="rgba(34,197,94,0.16)"/>' : ''}</svg>`;
    }
    if (m === 'donut') {
      return `<div style="display:flex;align-items:center;justify-content:center;gap:14px;padding:2px 0;"><svg viewBox="0 0 84 84" width="78" height="78"><circle cx="42" cy="42" r="34" fill="none" stroke="#16A34A" stroke-width="12" stroke-dasharray="96 213.6" stroke-dashoffset="0" transform="rotate(-90 42 42)"/><circle cx="42" cy="42" r="34" fill="none" stroke="#22C55E" stroke-width="12" stroke-dasharray="64 213.6" stroke-dashoffset="-96" transform="rotate(-90 42 42)"/><circle cx="42" cy="42" r="34" fill="none" stroke="#86EFAC" stroke-width="12" stroke-dasharray="53 213.6" stroke-dashoffset="-160" transform="rotate(-90 42 42)"/><text x="42" y="40" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="17" fill="#0F172A">540</text><text x="42" y="53" text-anchor="middle" font-family="Space Grotesk" font-weight="600" font-size="7" letter-spacing="0.5" fill="#64748B">KCAL</text></svg><div style="display:flex;flex-direction:column;gap:5px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:9px;color:#475569;"><span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:8px;height:8px;border-radius:2px;background:#16A34A;"></span>Protein</span><span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:8px;height:8px;border-radius:2px;background:#22C55E;"></span>Carbs</span><span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:8px;height:8px;border-radius:2px;background:#86EFAC;"></span>Fat</span></div></div>`;
    }
    if (m === 'range') {
      return `<svg viewBox="0 0 200 74" width="100%" style="display:block;"><defs><linearGradient id="mtRange" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22C55E"/><stop offset="1" stop-color="#16A34A"/></linearGradient></defs><line x1="6" y1="50" x2="194" y2="50" stroke="#E2E8F0" stroke-width="2"/><g stroke="#CBD5E1" stroke-width="2"><line x1="6" y1="46" x2="6" y2="54"/><line x1="100" y1="46" x2="100" y2="54"/><line x1="194" y1="46" x2="194" y2="54"/></g><rect x="78" y="22" width="76" height="16" rx="8" fill="rgba(34,197,94,0.18)"/><rect x="78" y="44" width="76" height="12" rx="6" fill="url(#mtRange)"/><circle cx="116" cy="50" r="7" fill="#16A34A" stroke="#fff" stroke-width="2.5"/><text x="116" y="16" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="12" fill="#0F172A">${c.rangeLabel || ''}</text></svg>`;
    }
    if (m === 'steps') {
      return `<svg viewBox="0 0 200 88" width="100%" style="display:block;"><defs><linearGradient id="mtSteps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22C55E"/><stop offset="1" stop-color="#16A34A"/></linearGradient></defs><g><rect x="2" y="50" width="20" height="34" rx="4" fill="#CBD5E1"/><rect x="30" y="40" width="20" height="44" rx="4" fill="#86EFAC"/><rect x="58" y="58" width="20" height="26" rx="4" fill="#CBD5E1"/><rect x="86" y="20" width="20" height="64" rx="4" fill="url(#mtSteps)"/><rect x="114" y="44" width="20" height="40" rx="4" fill="#86EFAC"/><rect x="142" y="34" width="20" height="50" rx="4" fill="#22C55E" opacity="0.8"/><rect x="170" y="54" width="20" height="30" rx="4" fill="#CBD5E1"/></g></svg>`;
    }
    if (m === 'radar') {
      const vals = Array.isArray(c.radar) && c.radar.length === 5 ? c.radar : [0.92, 0.6, 0.78, 0.5, 0.85];
      const cx = 100, cy = 52, R = 38;
      const ang = k => (-90 + 72 * k) * Math.PI / 180;
      const pt = (k, r) => [cx + r * Math.cos(ang(k)), cy + r * Math.sin(ang(k))];
      const ring = r => 'M ' + [0, 1, 2, 3, 4].map(k => { const [x, y] = pt(k, r); return x.toFixed(1) + ' ' + y.toFixed(1); }).join(' L ') + ' Z';
      const dataPts = [0, 1, 2, 3, 4].map(k => pt(k, R * Math.max(0.08, Math.min(1, vals[k]))));
      const dataPath = 'M ' + dataPts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ') + ' Z';
      const spokes = [0, 1, 2, 3, 4].map(k => { const [x, y] = pt(k, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>`; }).join('');
      const dots = dataPts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="#22C55E"/>`).join('');
      return `<svg viewBox="0 0 200 104" width="100%" style="display:block;"><path d="${ring(R)}" fill="none" stroke="#E2E8F0" stroke-width="1"/><path d="${ring(R * 0.5)}" fill="none" stroke="#EEF1F4" stroke-width="1"/>${spokes}<path d="${dataPath}" fill="rgba(34,197,94,0.18)" stroke="#16A34A" stroke-width="2" stroke-linejoin="round"/>${dots}</svg>`;
    }
    if (m === 'diverging') {
      const fills = ['#16A34A', '#22C55E', '#4ADE80', '#86EFAC'];
      const rows = Array.isArray(c.bars) ? c.bars : [];
      const cx = 124, maxLen = 70;
      const dmax = Math.max(20, ...rows.map(r => Math.abs(r.val || 0)));
      const body = rows.map((r, i) => {
        const fill = (i === rows.length - 1 && rows.length > 1) ? '#CBD5E1' : (fills[i] || '#86EFAC');
        const v = r.val || 0;
        const len = Math.max(5, Math.abs(v) / dmax * maxLen);
        const x = v >= 0 ? cx : cx - len;
        const y = 6 + i * 20;
        return `<text x="0" y="${y + 11}" font-family="Space Grotesk" font-weight="600" font-size="9" fill="#475569">${r.label}</text><rect x="${x.toFixed(1)}" y="${y}" width="${len.toFixed(1)}" height="11" rx="3" fill="${fill}"/>`;
      }).join('');
      const h = 6 + rows.length * 20;
      return `<svg viewBox="0 0 200 ${h}" width="100%" style="display:block;"><line x1="${cx}" y1="2" x2="${cx}" y2="${h - 2}" stroke="#E2E8F0" stroke-width="2"/>${body}</svg>`;
    }
    if (m === 'rings') {
      // Same outer size, different wall thickness — mirrors the Oura tool hero's
      // "relative thickness" visual (Ring 5 thinnest, in green).
      const r = Array.isArray(c.rings) ? c.rings : [];
      const OE = 27, cy = 44;
      const sw = [10, 12, 8];
      const colors = ['#CBD5E1', '#94A3B8', '#16A34A'];
      const lbl = ['#64748B', '#64748B', '#15803D'];
      const cxs = [34, 100, 166];
      const body = r.map((rr, i) => {
        const w = sw[i] != null ? sw[i] : 10;
        const rad = OE - w / 2;
        const cx = cxs[i] != null ? cxs[i] : (200 / r.length) * (i + 0.5);
        return `<circle cx="${cx}" cy="${cy}" r="${rad.toFixed(1)}" fill="none" stroke="${colors[i] || '#16A34A'}" stroke-width="${w}"/><text x="${cx}" y="90" text-anchor="middle" font-family="Space Grotesk" font-weight="${i === r.length - 1 ? 700 : 600}" font-size="9" fill="${lbl[i] || '#64748B'}">${rr.label}</text>`;
      }).join('');
      return `<svg viewBox="0 0 200 100" width="100%" style="display:block;">${body}</svg>`;
    }
    if (m === 'versus') {
      const a = c.versusA || 'A', b = c.versusB || 'B';
      const rows = Array.isArray(c.versus) ? c.versus : [];
      const cx = 100, maxLen = 84;
      const body = rows.map((r, i) => {
        const y = 24 + i * 22;
        const la = Math.max(0, Math.min(100, r.a)) / 100 * maxLen;
        const lb = Math.max(0, Math.min(100, r.b)) / 100 * maxLen;
        return `<rect x="${(cx - la).toFixed(1)}" y="${y}" width="${la.toFixed(1)}" height="10" rx="5" fill="#16A34A"/><rect x="${cx}" y="${y}" width="${lb.toFixed(1)}" height="10" rx="5" fill="#86EFAC"/>`;
      }).join('');
      const h = 24 + rows.length * 22;
      return `<svg viewBox="0 0 200 ${h}" width="100%" style="display:block;"><text x="2" y="12" font-family="Space Grotesk" font-weight="600" font-size="10" fill="#15803D">${a}</text><text x="198" y="12" text-anchor="end" font-family="Space Grotesk" font-weight="600" font-size="10" fill="#64748B">${b}</text><line x1="${cx}" y1="18" x2="${cx}" y2="${h - 2}" stroke="#E2E8F0" stroke-width="2"/>${body}</svg>`;
    }
    if (m === 'tiers') {
      const t = Array.isArray(c.tiers) ? c.tiers : [];
      const n = t.length || 3;
      const gap = 16, colW = (200 - gap * (n + 1)) / n, base = 84;
      const fills = ['#86EFAC', '#22C55E', '#16A34A'];
      let x = gap;
      const bars = t.map((tt, i) => {
        const hh = Math.max(0.1, Math.min(1, tt.h)) * (base - 14);
        const y = base - hh;
        const fill = i === n - 1 ? 'url(#mtTier)' : (fills[i] || '#86EFAC');
        const out = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${colW.toFixed(1)}" height="${hh.toFixed(1)}" rx="6" fill="${fill}"/><text x="${(x + colW / 2).toFixed(1)}" y="96" text-anchor="middle" font-family="Space Grotesk" font-weight="600" font-size="8" fill="#64748B">${tt.label}</text>`;
        x += colW + gap;
        return out;
      }).join('');
      return `<svg viewBox="0 0 200 100" width="100%" style="display:block;"><defs><linearGradient id="mtTier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22C55E"/><stop offset="1" stop-color="#16A34A"/></linearGradient></defs><line x1="0" y1="84" x2="200" y2="84" stroke="#E2E8F0" stroke-width="1.5"/>${bars}</svg>`;
    }
    if (m === 'dots') {
      const rows = Array.isArray(c.dots) ? c.dots : [];
      const fills = ['#16A34A', '#22C55E', '#4ADE80', '#86EFAC'];
      const TOT = 10;
      const body = rows.map((r, i) => {
        const fill = fills[i] || '#86EFAC';
        const n = Math.max(0, Math.min(TOT, r.n || 0));
        let dots = '';
        for (let k = 0; k < TOT; k++) dots += `<span style="width:7px;height:7px;border-radius:50%;background:${k < n ? fill : '#E2E8F0'};display:block;"></span>`;
        return `<div style="display:flex;align-items:center;gap:8px;"><span style="width:42px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:9px;color:#475569;">${r.label}</span><span style="display:flex;gap:4px;">${dots}</span></div>`;
      }).join('');
      return `<div style="display:flex;flex-direction:column;gap:7px;padding:2px 0;">${body}</div>`;
    }
    // ranked (default)
    return `<svg viewBox="0 0 200 96" width="100%" style="display:block;"><defs><linearGradient id="mtRank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22C55E"/><stop offset="1" stop-color="#16A34A"/></linearGradient></defs><rect x="0" y="4" width="186" height="11" rx="5.5" fill="url(#mtRank)"/><rect x="0" y="25" width="150" height="11" rx="5.5" fill="url(#mtRank)" opacity="0.85"/><rect x="0" y="46" width="116" height="11" rx="5.5" fill="url(#mtRank)" opacity="0.7"/><rect x="0" y="67" width="82" height="11" rx="5.5" fill="url(#mtRank)" opacity="0.55"/><rect x="0" y="88" width="54" height="6" rx="3" fill="#CBD5E1"/></svg>`;
  }

  _featured() {
    return this._tools.find(t => t.featured === true)
      || this._tools.find(t => (t.badge || '').toLowerCase() === 'most popular')
      || null;
  }

  _badgeTone(badge) {
    const b = (badge || '').toLowerCase();
    if (b === 'most popular') return 'popular';
    if (b === 'new') return 'new';
    if (b === 'trending') return 'trending';
    return 'soft';
  }

  _getIcon(name) {
    const icons = {
      camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
      calculator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>',
      activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
      gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
      heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
      moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
      brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>',
      zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
      steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.48-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      'arrow-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
      apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
      playstore: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 2.246a.75.75 0 0 0-1.046 0l-1.817 1.818a8.212 8.212 0 0 0-5.32 0L7.523 2.246a.75.75 0 1 0-1.046 1.078L8.088 4.92A8.25 8.25 0 0 0 3.75 12v.75a8.25 8.25 0 0 0 16.5 0V12a8.25 8.25 0 0 0-4.338-7.08l1.611-1.596a.75.75 0 0 0 0-1.078zM9 10.5a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25zm6 0a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z"/></svg>',
      share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>'
    };
    return icons[name] || icons.sparkles;
  }

  _setupEvents() {
    const root = this.shadowRoot;

    // Tool cards are real <a href="/tools/..."> now, so cmd/middle-click, "open
    // in new tab", "copy link address", keyboard Enter and crawlers all work
    // natively — the browser owns navigation. This listener is only the hook
    // where per-card tracking lives, plus a fallback for any non-anchor element
    // that still carries data-open-tool (e.g. a Wix-supplied variant).
    root.querySelectorAll('[data-open-tool]').forEach(el => {
      el.addEventListener('click', (e) => {
        const url = el.getAttribute('data-open-tool');
        if (!url || url === '#') return;
        if (el.tagName === 'A' && el.hasAttribute('href')) return;
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)) return;
        e.preventDefault();
        window.location.href = url;
      });
    });

    const shareBtn = root.querySelector('[data-share]');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const url = window.location.href;
        const title = 'Kygo Health: Free Tools';
        if (navigator.share) {
          navigator.share({ title, url }).catch(() => {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(url).catch(() => {});
        }
      });
    }
  }

  _setupAnimations() {
    if (this._observer) this._observer.disconnect();
    requestAnimationFrame(() => {
      const cards = this.shadowRoot.querySelectorAll('.tool-card');
      if (!cards.length) return;
      this._observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target;
            const idx = Array.from(card.parentElement.children).indexOf(card);
            setTimeout(() => card.classList.add('visible'), Math.min(idx, 6) * 60);
            this._observer.unobserve(card);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
      cards.forEach(c => this._observer.observe(c));
    });
  }

  _styles() {
    return `
      :host {
        --dark: #0F172A;
        --dark-card: #1E293B;
        --light: #F1F5F9;
        --green: #22C55E;
        --green-dark: #16A34A;
        --green-light: rgba(34, 197, 94, 0.10);
        --green-glow: rgba(34, 197, 94, 0.30);
        --gray-50: #F1F5F9;
        --gray-100: #F1F5F9;
        --gray-200: #E2E8F0;
        --gray-400: #94A3B8;
        --gray-600: #475569;
        --gray-700: #334155;
        display: block;
        font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        background: var(--light);
        color: var(--dark);
        line-height: 1.6;
        width: 100%;
        max-width: 100%;
        overflow-x: hidden;
        box-sizing: border-box;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; min-width: 0; }
      h1, h2, h3 {
        font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
        font-weight: 600;
        line-height: 1.15;
        letter-spacing: -0.01em;
      }
      button { font-family: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      a { color: inherit; text-decoration: none; }

      /* ===== SECTIONS / BANDS ===== */
      .sec { width: 100%; }
      .sec-hero { background: #fff; border-bottom: 1px solid var(--gray-200); }
      .sec-tools { background: var(--light); }
      .sec-promo { background: #fff; }
      .wrap {
        width: 100%;
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 20px;
        box-sizing: border-box;
      }

      /* ===== HEADER ===== */
      .page-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 18px 0 6px;
      }
      .brand { display: flex; align-items: center; gap: 8px; }
      .brand-logo { height: 26px; width: auto; display: block; }
      .brand-name {
        font-family: 'Space Grotesk', sans-serif;
        font-weight: 700; font-size: 16px; color: var(--dark);
        letter-spacing: -0.005em;
      }
      .brand-sub {
        font-size: 12px; font-weight: 600;
        color: #475569; margin-left: 2px;
      }
      .icon-btn {
        border: none; background: transparent; color: var(--dark);
        padding: 6px; display: inline-flex; align-items: center; justify-content: center;
      }
      .icon-btn svg { width: 22px; height: 22px; }

      /* ===== HERO (centered, matches site pattern) ===== */
      .hero { padding: 32px 0 40px; text-align: center; }
      .kicker-pill {
        display: inline-flex; align-items: center; gap: 6px;
        background: var(--green-light); color: #166534;
        padding: 6px 14px; border-radius: 9999px;
        font-size: 12px; font-weight: 600;
        margin-bottom: 18px;
      }
      .kicker-pill svg { width: 14px; height: 14px; }
      .hero h1 {
        font-size: clamp(28px, 6vw, 40px); color: var(--dark);
        margin: 0 0 14px; letter-spacing: -0.02em;
      }
      .hero h1 .hl { color: #16A34A; }
      .hero p {
        font-size: clamp(15px, 2vw, 17px); color: var(--gray-600);
        line-height: 1.6; margin: 0 auto 20px;
        max-width: 560px;
      }
      .mini-stats {
        display: flex; flex-wrap: wrap; gap: 8px;
        font-size: 13px; color: var(--gray-600);
        justify-content: center;
      }
      .mini-stats .dot { color: #475569; }
      .mini-stats .item { display: inline-flex; align-items: center; gap: 5px; }
      .mini-stats .item svg { width: 13px; height: 13px; color: #15803D; }
      @media (min-width: 768px) {
        .hero { padding: 56px 0 56px; }
      }

      /* ===== CATEGORY SECTION HEADER ===== */
      .cat-section { padding: 48px 0 40px; scroll-margin-top: 24px; }
      /* Full width bands, white and grey in turn, so each category reads as its own section. */
      .cat-section { --band: #fff; background: var(--band); box-shadow: 0 0 0 100vmax var(--band); clip-path: inset(0 -100vmax); }
      .cat-section:nth-of-type(even) { --band: var(--light); }
      .sec-tools .kearly-section { margin: 24px auto 48px; }
      .cat-head {
        display: grid; grid-template-columns: auto 1fr; gap: 14px;
        align-items: flex-start; margin-bottom: 18px;
      }
      .cat-head-icon {
        width: 42px; height: 42px; border-radius: 12px;
        background: var(--green-light, rgba(34,197,94,0.1));
        color: #15803D;
        display: inline-flex; align-items: center; justify-content: center;
        flex-shrink: 0;
      }
      .cat-head-icon svg { width: 22px; height: 22px; }
      .cat-head-text { min-width: 0; }
      .cat-head-row { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
      .cat-head-label {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600;
        font-size: clamp(20px, 4.5vw, 26px); letter-spacing: -0.02em;
        color: var(--dark); margin: 0; line-height: 1.15;
      }
      .cat-head-count {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600;
        font-size: 11px; letter-spacing: 0.7px; text-transform: uppercase;
        color: #475569;
        background: #fff; border: 1px solid var(--gray-200); padding: 3px 10px; border-radius: 9999px;
      }
      .cat-head-lede { margin: 4px 0 0; font-size: 13.5px; color: var(--gray-600); line-height: 1.5; max-width: 56ch; }
      @media (min-width: 768px) {
        .cat-section { padding: 64px 0 56px; }
        .cat-head-icon { width: 48px; height: 48px; border-radius: 14px; }
        .cat-head-icon svg { width: 26px; height: 26px; }
        .cat-head-lede { font-size: 14.5px; }
      }
    `;
  }

  _styles2() {
    return `
      /* ===== FEATURED (image-led, light) ===== */
      .featured-wrap { padding: 24px 0 4px; }
      .feat-head { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
      .feat-star {
        flex: 0 0 auto; width: 36px; height: 36px; border-radius: 10px;
        background: #22C55E; color: #0F172A;
        display: inline-flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 14px rgba(34,197,94,0.3);
      }
      .feat-head-text { min-width: 0; }
      .feat-head-title {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600;
        font-size: 20px; letter-spacing: -0.01em; color: var(--dark); margin: 0;
      }
      .feat-head-sub { font-size: 13px; color: #475569; margin: 2px 0 0; }
      .feat-rule { flex: 1; height: 1px; background: var(--gray-200); margin-left: 4px; }

      .feat-card {
        display: flex; flex-direction: column; width: 100%; text-align: left;
        background: #fff; border: 1px solid var(--gray-200);
        border-radius: 20px; overflow: hidden;
        box-shadow: 0 4px 16px rgba(15,23,42,0.06);
        transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
      }
      .feat-card:hover {
        transform: translateY(-4px); box-shadow: 0 18px 48px rgba(15,23,42,0.12);
        border-color: #CBD5E1; cursor: pointer;
      }
      .feat-scene {
        position: relative; min-height: 300px; background: #DDF3E5;
        overflow: hidden; display: flex; align-items: center; justify-content: center;
      }
      .feat-panel {
        position: relative; background: #fff; border: 1px solid #EAECEF;
        border-radius: 20px; box-shadow: 0 12px 32px rgba(15,23,42,0.10);
        padding: 20px 22px; width: 74%; max-width: 330px;
      }
      @media (max-width: 560px) {
        .feat-panel { width: 90%; max-width: none; padding: 16px 14px; }
      }
      .feat-panel-cap {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 10px;
        letter-spacing: 0.6px; text-transform: uppercase; color: #475569; margin-bottom: 14px;
      }
      .feat-matrix { display: flex; flex-direction: column; gap: 9px; }
      .fm-row { display: grid; grid-template-columns: 62px repeat(4, 1fr); align-items: center; column-gap: 2px; }
      .fm-dev { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 8px; color: #475569; text-align: center; }
      .fm-metric { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 9.5px; color: var(--gray-600); }
      .fm-cell { display: flex; justify-content: center; }
      .fm-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--gray-200); }
      .fm-dot.on { background: #16A34A; box-shadow: 0 0 0 3px rgba(34,197,94,0.14); }

      .feat-content { padding: 28px; display: flex; flex-direction: column; gap: 14px; }
      .feat-pop {
        display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
        padding: 5px 12px; border-radius: 9999px;
        background: #22C55E; color: #0F172A;
        font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em;
        box-shadow: 0 4px 10px rgba(34,197,94,0.25);
      }
      .feat-content h2 {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 26px;
        line-height: 1.15; letter-spacing: -0.01em; color: var(--dark); margin: 0;
      }
      .feat-blurb { font-size: 15px; color: var(--gray-600); line-height: 1.55; margin: 0; }
      .feat-stats { display: flex; gap: 24px; padding: 14px 0 4px; border-top: 1px solid var(--gray-100); margin-top: 4px; }
      .feat-stats .n { font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #15803D; line-height: 1; }
      .feat-stats .l { font-size: 11px; color: #475569; margin-top: 4px; }
      .feat-open {
        display: inline-flex; align-items: center; gap: 8px; align-self: flex-start;
        background: var(--green); color: #0F172A; padding: 12px 20px; border-radius: 12px;
        font-weight: 600; font-size: 14px; margin-top: 6px;
      }
      .feat-open svg { width: 16px; height: 16px; }
      @media (min-width: 900px) {
        .feat-card { flex-direction: row; align-items: stretch; }
        .feat-scene { flex: 0 0 52%; min-height: 380px; }
        .feat-content { flex: 1; justify-content: center; }
      }
      @media (max-width: 600px) { .feat-rule { display: none; } }

    `;
  }

  _styles3() {
    return `
      /* ===== TOOL CARDS (data-motif) ===== */
      .grid {
        padding: 0 0 8px;
        display: grid; grid-template-columns: 1fr; gap: 22px;
      }
      .tool-card {
        position: relative;
        display: flex; flex-direction: column;
        background: #fff; border: 1px solid var(--gray-200);
        border-radius: 20px; overflow: hidden;
        box-shadow: 0 2px 12px rgba(15,23,42,0.05);
        opacity: 0; transform: translateY(12px);
        transition: opacity 400ms ease, transform 400ms ease,
                    border-color .25s ease, box-shadow .25s ease;
      }
      .tool-card::after {
        content: ''; position: absolute; left: 0; right: 0; top: 0; height: 3px;
        background: linear-gradient(90deg, var(--green), var(--green-dark));
        opacity: 0; transition: opacity .25s ease; pointer-events: none; z-index: 2;
      }
      .tool-card.visible { opacity: 1; transform: translateY(0); }
      .tool-card:hover, .tool-card:active {
        transform: translateY(-4px);
        box-shadow: 0 18px 40px rgba(15,23,42,0.10);
        border-color: #CBD5E1; cursor: pointer;
      }
      .tool-card:hover::after, .tool-card:active::after { opacity: 1; }
      .tool-card:focus-visible, .feat-card:focus-visible {
        outline: 2px solid var(--green); outline-offset: 3px;
      }
      .card-media {
        position: relative; aspect-ratio: 16 / 10; overflow: hidden;
        background: #DDF3E5;
        display: flex; align-items: center; justify-content: center;
      }
      .card-panel {
        position: relative; background: #fff; border: 1px solid #EAECEF;
        border-radius: 14px; box-shadow: 0 6px 18px rgba(15,23,42,0.08);
        padding: 13px 15px; width: 76%;
      }
      .panel-cap {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 9px;
        letter-spacing: 0.6px; text-transform: uppercase; color: #475569;
        margin-bottom: 8px;
      }
      .card-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 7px; }
      .card-title {
        font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 17px;
        line-height: 1.25; letter-spacing: -0.01em; color: var(--dark); margin: 0;
      }
      .card-blurb {
        font-family: 'Space Grotesk', sans-serif; font-size: 13.5px; line-height: 1.55;
        color: var(--gray-600); margin: 0;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      }
      .card-foot2 {
        display: flex; align-items: center; justify-content: space-between;
        gap: 10px; margin-top: 5px;
      }
      .card-meta {
        font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 500;
        color: #475569; min-width: 0;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .card-open {
        display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0;
        font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 600; color: #15803D;
      }
      .card-open svg { width: 15px; height: 15px; }

      /* ===== EMPTY STATE ===== */
      .empty {
        padding: 48px 0; text-align: center;
      }
      .empty-icon {
        width: 60px; height: 60px; border-radius: 20px;
        background: var(--gray-100); color: #475569;
        display: inline-flex; align-items: center; justify-content: center;
        margin-bottom: 12px;
      }
      .empty-icon svg { width: 24px; height: 24px; }
      .empty-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 16px; font-weight: 600; color: var(--dark); margin-bottom: 4px;
      }
      .empty-sub { font-size: 13px; color: var(--gray-600); }

      /* ===== APP PROMO ===== */
      .promo-wrap { padding: 48px 0; }
      .promo {
        background: linear-gradient(180deg, #0F172A 0%, #0F172A 100%);
        border-radius: 20px; padding: 40px 24px;
        color: #fff; position: relative; overflow: hidden;
        box-shadow: 0 12px 32px rgba(15,23,42,0.25);
      }
      @media (min-width: 768px) {
        .promo { padding: 56px 40px; }
      }
      .promo::before {
        content: ''; position: absolute; top: -60px; right: -60px;
        width: 220px; height: 220px; border-radius: 50%;
        background: radial-gradient(circle, rgba(34,197,94,0.28) 0%, transparent 65%);
        pointer-events: none;
      }
      .promo-inner { position: relative; text-align: center; }
      .promo-pill {
        display: inline-flex; align-items: center; gap: 6px;
        background: rgba(34,197,94,0.15);
        color: var(--green);
        border: 1px solid rgba(34,197,94,0.3);
        padding: 5px 12px; border-radius: 9999px;
        font-size: 12px; font-weight: 600;
        margin-bottom: 18px;
      }
      .promo-pill .d {
        width: 6px; height: 6px; border-radius: 9999px;
        background: var(--green); display: inline-block;
      }
      .promo h2 {
        font-size: 26px; color: #fff;
        margin: 0 0 12px; line-height: 1.15;
      }
      .promo h2 .hl { color: var(--green); }
      .promo p {
        font-size: 14px; color: rgba(255,255,255,0.7);
        line-height: 1.55; margin: 0 auto 22px; max-width: 320px;
      }
      .promo-buttons { display: flex; justify-content: center; margin: 0 auto 22px; }
        background: var(--green); color: #fff;
        border: none; border-radius: 12px;
        padding: 14px 16px;
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        font-weight: 700; font-size: 15px;
        box-shadow: 0 8px 20px rgba(34,197,94,0.25);
        text-decoration: none;
      }

      /* Mid-content contextual app CTA (compact green card) */
      .kearly-section { margin: 48px auto; }
      .kband { max-width: 1100px; margin: 0 auto; container-type: inline-size; }
      .kband-inner { position: relative; overflow: hidden; background: #fff; border: 2px solid #E2E8F0; border-radius: 20px; padding: 22px 32px; display: flex; align-items: center; justify-content: space-between; gap: 40px; box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
      .kband-glow { position: absolute; top: -120px; right: -80px; width: 360px; height: 360px; background: radial-gradient(circle, rgba(34,197,94,0.14), transparent 65%); pointer-events: none; }
      .kband-copy { position: relative; display: flex; flex-direction: column; gap: 10px; flex: 1 1 300px; min-width: 0; max-width: 620px; }
      .kband-eyebrow { display: inline-flex; align-items: center; gap: 9px; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 12px; letter-spacing: 0.7px; text-transform: uppercase; color: #15803D; }
      .kband-dot { width: 7px; height: 7px; border-radius: 50%; background: #22C55E; animation: kygoPulse 2s ease-out infinite; flex-shrink: 0; }
      .kband-headline { margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 22px; line-height: 1.3; color: #0F172A; }
      .kband-actions { position: relative; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px; flex: 0 1 auto; min-width: min(440px, 100%); }
      @keyframes kygoPulse { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,0.55); } 70% { box-shadow: 0 0 0 8px rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }
      /* The band stacks on its own width, not the viewport's: on Wix this
         strip is sometimes laid out narrow inside a wide document, and a
         viewport-only breakpoint leaves the buttons hanging off the card.
         The media query stays as the fallback for browsers without
         container queries. */
      @media (max-width: 720px) {
        .kband-inner { flex-direction: column; align-items: flex-start; gap: 22px; padding: 28px 24px; }
        .kband-copy { flex: none; max-width: 100%; }
        .kband-actions { flex: none; width: 100%; min-width: 0; flex-direction: column; justify-content: flex-start; }
      }
      @container (max-width: 720px) {
        .kband-inner { flex-direction: column; align-items: flex-start; gap: 22px; padding: 28px 24px; }
        .kband-copy { flex: none; max-width: 100%; }
        .kband-actions { flex: none; width: 100%; min-width: 0; flex-direction: column; justify-content: flex-start; }
      }
      @media (prefers-reduced-motion: reduce) { .kband-dot { animation: none; } }
      .works-with {
        display: flex; align-items: center; justify-content: center;
        gap: 10px; flex-wrap: wrap;
      }
      .works-label {
        font-size: 11px; color: rgba(255,255,255,0.55); font-weight: 500;
      }
      /* Logo tile + brand label, matching the homepage step-2 chips. Always one line. */
      .works-dots { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 6px; row-gap: 12px; }
      .wd { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 0 0 auto; transition: transform 150ms ease; }
      .wd:hover { transform: translateY(-2px); }
      .wd-tile {
        width: 40px; height: 40px; border-radius: 11px; background: #fff;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; overflow: hidden;
      }
      .wd-tile img { width: 100%; height: 100%; object-fit: cover; border-radius: 11px; display: block; }
      .wd-label { font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.6); white-space: nowrap; }
      @media (max-width: 449px) { .works-dots { gap: 4px; } .wd-tile { width: 36px; height: 36px; } .wd-label { font-size: 9.5px; } }
      @media (max-width: 403px) { .works-dots { gap: 3px; } .wd-tile { width: 30px; height: 30px; } .wd-label { font-size: 8px; } }
      @media (max-width: 360px) { .works-dots { gap: 2px; } .wd-tile { width: 28px; height: 28px; } .wd-label { font-size: 7.5px; } }
      @media (max-width: 340px) { .works-dots { gap: 2px; } .wd-tile { width: 26px; height: 26px; } .wd-label { font-size: 7px; } }

      /* ===== RESPONSIVE ===== */
      @media (min-width: 600px) {
        .grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (min-width: 900px) {
        .grid { grid-template-columns: repeat(3, 1fr); }
      }

      @media (prefers-reduced-motion: reduce) {
        .tool-card { opacity: 1; transform: none; transition: none; }
      }
    `;
  }

  _renderFeatured(tool) {
    if (!tool) return '';
    // "Leader by metric" grid — the accuracy crown moves between devices, so
    // no single wearable wins everything (a teaser of the real per-metric data).
    const devices = ['Oura', 'Apple', 'Garmin', 'WHOOP'];
    const metrics = [
      { label: 'Sleep', winner: 0 },
      { label: 'HRV', winner: 0 },
      { label: 'Steps', winner: 1 },
      { label: 'VO₂ max', winner: 2 },
      { label: 'Recovery', winner: 3 }
    ];
    const matrixHtml = `<div class="fm-row fm-head"><span class="fm-metric"></span>${devices.map(d => `<span class="fm-dev">${d}</span>`).join('')}</div>` +
      metrics.map(m => `<div class="fm-row"><span class="fm-metric">${m.label}</span>${devices.map((d, i) => `<span class="fm-cell"><span class="fm-dot${i === m.winner ? ' on' : ''}"></span></span>`).join('')}</div>`).join('');
    const stats = [
      { n: '30+', l: 'peer-reviewed studies' },
      { n: '6', l: 'wearables compared' },
      { n: '9', l: 'health metrics' }
    ];
    return `
      <div class="featured-wrap">
        <header class="feat-head">
          <span class="feat-star"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2l2.39 6.94H22l-6.18 4.49L18.21 21 12 16.77 5.79 21l2.39-7.57L2 8.94h7.61L12 2z"/></svg></span>
          <div class="feat-head-text">
            <h2 class="feat-head-title">Featured Tool</h2>
            <p class="feat-head-sub">Our most-used comparison, backed by peer-reviewed data</p>
          </div>
          <span class="feat-rule"></span>
        </header>
        <a class="feat-card" href="${tool.url || '#'}" data-open-tool="${tool.url || '#'}" data-tool-control="featured-tool-card" data-tool-value="${String(tool.url || '').split('/').filter(Boolean).pop() || ''}" data-tool-action="open" aria-label="${tool.title}">
          <div class="feat-scene">
            <div class="feat-panel">
              <div class="feat-panel-cap">Accuracy leader by metric</div>
              <div class="feat-matrix">${matrixHtml}</div>
            </div>
          </div>
          <div class="feat-content">
            <span class="feat-pop">Most Popular</span>
            <h2>${tool.title}</h2>
            <p class="feat-blurb">${tool.description || ''}</p>
            <div class="feat-stats">
              ${stats.map(s => `<div><div class="n">${s.n}</div><div class="l">${s.l}</div></div>`).join('')}
            </div>
            <span class="feat-open">Open tool ${this._getIcon('arrow-right')}</span>
          </div>
        </a>
      </div>
    `;
  }

  _renderCard(tool) {
    const motif = this._motifFor(tool);
    return `
      <a class="tool-card" href="${tool.url || '#'}" data-open-tool="${tool.url || '#'}" data-tool-control="tool-card" data-tool-value="${String(tool.url || '').split('/').filter(Boolean).pop() || ''}" data-tool-action="open" aria-label="${tool.title}">
        <div class="card-media">
          <div class="card-panel">
            <div class="panel-cap">${motif.caption || ''}</div>
            ${this._motifBody(motif)}
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${tool.title}</h3>
          <p class="card-blurb">${tool.description || ''}</p>
          <div class="card-foot2">
            <span class="card-meta">${this._metaFor(tool)}</span>
            <span class="card-open">Open ${this._getIcon('arrow-right')}</span>
          </div>
        </div>
      </a>
    `;
  }

  _renderCategorySection(group) {
    const { id, meta, tools } = group;
    return `
      <section class="cat-section" data-cat-id="${id}" aria-labelledby="cat-${id}-title">
        <div class="cat-head">
          <div class="cat-head-icon">${this._getIcon(meta.icon)}</div>
          <div class="cat-head-text">
            <div class="cat-head-row">
              <h2 class="cat-head-label" id="cat-${id}-title">${meta.label}</h2>
              <span class="cat-head-count">${tools.length} ${tools.length === 1 ? 'tool' : 'tools'}</span>
            </div>
            ${meta.lede ? `<p class="cat-head-lede">${meta.lede}</p>` : ''}
          </div>
        </div>
        <div class="grid">
          ${tools.map(t => this._renderCard(t)).join('')}
        </div>
      </section>
    `;
  }

  // ── Kygo Picks card · shared <kygo-picks-card> ───────────────────────────
  // The /best-wearables promo (all card), placed right after the Devices &
  // Buying Guides category (the index has no buy buttons of its own). Its links
  // carry data-action="related-tool", so kygo-tracking.js files every click
  // in GA4 as a cta_click (related_tool_click, to_tool best-wearables).
  _renderPicksCard() {
    __ensureKygoPicksCard();
    return `
      <style>
      .kp-wrap{margin:32px 0 0}
      .kp-wrap kygo-picks-card{display:block}
      .kp-hub{margin:14px 0 0;font-size:14px;line-height:1.5;color:#475569}
      .kp-hub a{color: #15803D;font-weight:600;text-decoration:underline;text-underline-offset:3px}
      .kp-hub a:hover{color:#0F172A}
      </style>
      <div class="kp-wrap">
        <kygo-picks-card focus="all" slug="tools"></kygo-picks-card>
      </div>`;
  }

  render() {
    const logoUrl = 'https://static.wixstatic.com/media/273a63_d0b94a6b9cb54aff93a61cb4f2229b21~mv2.png/v1/crop/x_138,y_134,w_720,h_720/fill/w_160,h_160,al_c/kygo-logo.png';

    const featured = this._featured();
    const grouped = this._groupedByCategory();
    // The featured tool gets its own card up top — strip it from its category bucket
    const groupedNoFeatured = featured
      ? grouped.map(g => ({ ...g, tools: g.tools.filter(t => t !== featured) }))
                .filter(g => g.tools.length > 0)
      : grouped;

    const totalCategories = grouped.length;

    this.shadowRoot.innerHTML = `
      <style>${this._styles()}${this._styles2()}${this._styles3()}</style>

      <section class="sec sec-hero">
        <div class="wrap">
          <header class="page-header">
            <a class="brand" href="https://www.kygo.app">
              <img class="brand-logo" src="${logoUrl}" alt="Kygo Health" />
              <span class="brand-name">Kygo</span>
              <span class="brand-sub">/ Tools</span>
            </a>
            <button class="icon-btn" aria-label="Share" data-share data-tool-control="share" data-tool-value="tools-hub">${this._getIcon('share')}</button>
          </header>

          <div class="hero">
            <div class="kicker-pill">${this._getIcon('sparkles')} Free Health Tools</div>
            <h1>Tools to understand <span class="hl">your well-being.</span></h1>
            <p>Research-backed calculators and factor explorers. No signup. Free forever.</p>
            <div class="mini-stats">
              <span class="item">${this._getIcon('check')} ${this._tools.length} tools</span>
              <span class="dot">•</span>
              <span class="item">${this._getIcon('check')} ${totalCategories} ${totalCategories === 1 ? 'category' : 'categories'}</span>
              <span class="dot">•</span>
              <span class="item">${this._getIcon('check')} No signup</span>
            </div>
          </div>
        </div>
      </section>

      <section class="sec sec-tools">
        <div class="wrap">
          ${featured ? this._renderFeatured(featured) : ''}
          ${featured ? `
          <div class="kearly-section">
            <div class="kband">
              <div class="kband-inner">
                <div class="kband-glow"></div>
                <div class="kband-copy">
                  <span class="kband-eyebrow"><span class="kband-dot"></span>From guessing to knowing</span>
                  <h2 class="kband-headline">See how your food affects your sleep, energy &amp; recovery.</h2>
                </div>
                <div class="kband-actions">
                  <kygo-cta compact slug="tools-mid" surface="tool"
                    note="7-day free trial, then $49.99/year. Cancel anytime."></kygo-cta>
                </div>
              </div>
            </div>
          </div>` : ''}
          ${groupedNoFeatured.length
            ? groupedNoFeatured.map(g => this._renderCategorySection(g) + (g.id === 'devices' ? this._renderPicksCard() : '')).join('')
            : `<div class="empty">
                 <div class="empty-icon">${this._getIcon('sparkles')}</div>
                 <div class="empty-title">No tools yet</div>
                 <div class="empty-sub">Check back soon.</div>
               </div>`}
        </div>
      </section>

      <section class="sec sec-promo">
        <div class="wrap">
          <div class="promo-wrap">
            <div class="promo">
              <div class="promo-inner">
                <div class="promo-pill"><span class="d"></span> iOS, Android &amp; web</div>
                <h2>These tools are a snapshot.<br/><span class="hl">Kygo is the full picture.</span></h2>
                <p>Connect your wearable. Log your meals. See how food affects your sleep, HRV, energy, and recovery.</p>
                <div class="promo-buttons">
                  <kygo-cta theme="dark" slug="tools-footer" surface="tool"
                    note="7-day free trial, then $49.99/year. Cancel anytime."></kygo-cta>
                </div>
                <div class="works-with">
                  <span class="works-label">Works with</span>
                  <div class="works-dots">
                    <span class="wd" title="Oura Ring"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_56ac2eb53faf43fab1903643b29c0bce~mv2.png" alt="Oura Ring" loading="lazy"/></span><span class="wd-label">Oura</span></span>
                    <span class="wd" title="Apple Health"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_1a1ba0e735ea4d4d865c04f7c9540e69~mv2.png" alt="Apple Health" loading="lazy"/></span><span class="wd-label">Apple</span></span>
                    <span class="wd" title="Fitbit"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_c451e954ff8740338204915f904d8798~mv2.png" alt="Fitbit" loading="lazy"/></span><span class="wd-label">Fitbit</span></span>
                    <span class="wd" title="Garmin"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_0a60d1d6c15b421e9f0eca5c4c9e592b~mv2.png" alt="Garmin" loading="lazy"/></span><span class="wd-label">Garmin</span></span>
                    <span class="wd" title="WHOOP"><span class="wd-tile" style="background:#000"><img src="https://static.wixstatic.com/media/273a63_874a026381ad469698b84e11a2736609~mv2.png" alt="WHOOP" loading="lazy"/></span><span class="wd-label">WHOOP</span></span>
                    <span class="wd" title="Polar"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_e7e3c05ed0bc4cec8f456cd7f995e70b~mv2.png" alt="Polar" loading="lazy"/></span><span class="wd-label">Polar</span></span>
                    <span class="wd" title="Google Health"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_3f4fd0ee0a0d42dd9eecbeba00b8493e~mv2.png" alt="Google Health" loading="lazy"/></span><span class="wd-label">Google</span></span>
                    <span class="wd" title="Health Connect"><span class="wd-tile"><img src="https://static.wixstatic.com/media/273a63_0c0e48cc065d4ee3bf506f6d47440518~mv2.png" alt="Health Connect" loading="lazy"/></span><span class="wd-label">Health</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Light-DOM mirror for crawlers and AI tools. The tool cards are real anchors,
   * but they live in the shadow root, which many crawlers don't traverse — so the
   * index's outbound links are repeated here as plain <a> elements, grouped under
   * the same six category headings the page shows.
   */
  _renderSeo() {
    const existing = this.querySelector('[data-seo]');
    if (existing) existing.remove();
    const d = document.createElement('div');
    d.setAttribute('data-seo', '');
    d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';

    const summary = document.createElement('p');
    summary.textContent = `Kygo Health Free Tools: ${this._tools.length} free research-backed tools to understand your health, grouped by what they measure: sleep, heart rate and HRV, stress and recovery, activity and fitness, calories and nutrition, and devices and buying guides. Wearable accuracy rankings, head-to-head device comparisons, evidence-ranked factor explorers, and calculators for Oura, Apple Watch, Garmin, WHOOP, Fitbit and Samsung. No signup required.`;
    d.appendChild(summary);

    this._groupedByCategory().forEach(group => {
      if (!group.tools.length) return;
      const h = document.createElement('h2');
      h.textContent = group.meta.label;
      d.appendChild(h);
      const ul = document.createElement('ul');
      group.tools.forEach(tool => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = tool.url || '/tools';
        a.textContent = tool.title || tool.slug || 'Tool';
        li.appendChild(a);
        const desc = document.createTextNode(tool.description ? `: ${tool.description}` : '');
        li.appendChild(desc);
        ul.appendChild(li);
      });
      d.appendChild(ul);
    });

    this.appendChild(d);
  }

  _injectStructuredData() {
    if (document.querySelector('script[data-kygo-tools-ld]')) return;
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Kygo Health Free Tools',
      'description': 'Free research-backed health tools by Kygo Health. Compare wearable accuracy, explore sleep and HRV factors, analyze calorie burn accuracy, and more.',
      'url': 'https://www.kygo.app/tools',
      'mainEntity': {
        '@type': 'ItemList',
        'itemListElement': this._tools.map((t, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'name': t.title,
          'description': t.description || '',
          'url': t.url ? (t.url.startsWith('http') ? t.url : `https://www.kygo.app${t.url.startsWith('/') ? '' : '/'}${t.url}`) : 'https://www.kygo.app/tools'
        }))
      },
      'author': { '@type': 'Organization', 'name': 'Kygo Health', 'url': 'https://www.kygo.app' }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-kygo-tools-ld', '');
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }
}

if (!customElements.get('kygo-tools-page')) {
  customElements.define('kygo-tools-page', KygoToolsPage);
}
