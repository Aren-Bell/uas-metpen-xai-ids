# DESIGN.md: UAS Metodologi Penelitian Slide Deck

## Design Read
Reading this as: **Academic research presentation web deck** for **Informatics lecturers, examiners, and 5 student co-presenters (UPN "Veteran" Jakarta)**, in an **editorial archival telemetry & paper** visual language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Identity & Mood
- **Domain**: Network Intrusion Detection Systems (IDS), Class Imbalance (SMOTE vs Class Weighting), XGBoost, and TreeSHAP Explanation Stability on CICIoT2023.
- **Mood**: Rigorous, scholarly, high-legibility projection deck paired with an intimate presenter script & speaker-handoff workflow. Distinct from the reference deck's forest-green/cream palette by adopting an **Oxford Navy, Royal Cobalt, and Signal Vermilion on Warm Alabaster Paper** system.

## Dials
- **ENERGY: 2 (Balanced)** — Confident display headlines with single-phrase semantic color emphasis, dark navy theater framing on Cover (#1) and Closing (#25), and crisp data visualizations without gratuitous glow or marketing theatrics.
- **RHYTHM: 3 (Varied)** — Every slide composition follows its specific empirical payload: 5-node speaker timeline (#2), asymmetric accuracy-paradox split (#3), head-to-head mechanism matrix (#4), research-gap bridge (#5), 4x3x5 experimental grid (#6), branched leak-free pipeline SVG (#7), 46-to-35 feature funnel (#8), Tabel I + proportion bars (#9), 3-strategy spec + parameter bar (#10), dual-lens protocol (#11), Tabel II + key callouts (#12), multi-panel SVG line trends (#13), 3-panel confusion matrices (#14), Tabel III compute-time horizontal bars (#15), 3-column Top-10 SHAP bars (#16), local beeswarm directional schematic (#17), Tabel IV stability matrix (#18), diverging delta chart + 95:5 scope paradox (#19), Macro F1 vs Spearman scatter quadrant (#20), 35-to-10 feature reduction comparison (#21), practitioner decision matrix (#22), 4-threat validity grid (#23), takeaways + future agenda split (#24), and dark closing Q&A (#25).
- **MOTION: 2 (Transitions & Staggered Entrance)** — Subtle staggered slide-item entrance (`--k` index delay, 220ms cubic-bezier) and smooth notes/TOC drawer transitions that guide eye flow on slide change, wrapped strictly inside `@media (prefers-reduced-motion: no-preference)`.

## Color System (2 Core Hues + 1 Semantic Accent + Neutrals, WCAG AA Verified)
- **Theater / Cover Surface (`--navy-950`, `--navy-900`)**: `#0B1120` outer stage, `#0F172A` cover/closing canvas, `#162033` dark theme card surface.
- **Light Slide Surface (`--paper`, `--card`)**: `#F8F6F1` warm alabaster slide canvas, `#FFFFFF` elevated data card.
- **Core 1: Slate Ink (`--ink-900`, `--ink-700`, `--ink-600`)**: `#0F172A` primary text (16.53:1 on paper), `#334155` body text (9.59:1), `#475569` secondary caption/Baseline series (7.02:1).
- **Core 2: Royal Cobalt (`--cobalt-700`, `--cobalt-800`, `--sky-300`)**: `#1E40AF` primary brand & SMOTE series on light (8.08:1 on paper, 8.72:1 on white); `#93C5FD` on dark surfaces (9.04:1+).
- **Deliberate Accent: Signal Vermilion & Ochre (`--vermilion-700`, `--ochre-700`)**: `#B42318` reserved strictly for missed attacks, false negatives, and stability drops (6.09:1 on paper); `#9A3412` warm sienna-ochre for Class Weighting series (7.31:1 on white); `#FCA5A5` / `#FDBA74` on dark surfaces (8.59:1+).
- **Interactive Control Borders**: `#5B6B82` on light paper (5.02:1) and `#7C8EA6` on dark surfaces (4.87:1+), exceeding the 3:1 non-text contrast requirement.

## Typography
- **Headings & UI Controls**: `Plus Jakarta Sans` — selected for sharp Indonesian academic legibility and tabular figures (`font-variant-numeric: tabular-nums`) across dense 4-decimal tables.
- **Verbatim Speaker Notes**: `Source Serif 4` — selected to give long-form spoken Bahasa Indonesia scripts comfortable editorial reading cadence in the notes drawer and reading view.
- **Technical Identifiers**: `IBM Plex Mono` — restricted strictly to dataset feature names (`urg_count`, `rst_count`, `Number`), hyperparameter keys (`scale_pos_weight`), and slide counters.

## One-Line Purpose Reasons (R-31)
- **Why this palette?** Warm alabaster paper prevents projector glare on data-dense tables while Royal Cobalt and Signal Vermilion separate detection gains from missed-attack risks at >6:1 contrast.
- **Why dual Presentation + Reading modes?** Presentation mode fits a 16:9 classroom screen with a live speaker-notes drawer, whereas Reading mode lets examiners and teammates scroll all 25 slides and scripts vertically on laptops or phones.
- **Why a Light/Dark theme toggle?** Classroom projectors vary between bright ambient rooms (light paper) and dimmed rooms or late-night rehearsal on laptops (dark slate), so both themes are first-class and contrast-verified.
- **Why explicit 5-speaker badges, filter tabs, and handoff scripts?** Five co-authors share one 25-slide defense; persistent speaker headers, TOC speaker filters, and verbal handoff cues eliminate confusion about who reads which slide and visual section.
- **Why custom inline SVG charts instead of static raster screenshots?** Vector charts scale crisply at any projector resolution, adapt cleanly across light and dark themes, and expose accessible data labels directly from the notebook outputs.
- **Why varied radius tokens (`6px` badges, `10px` controls, `14px` cards, `18px` slide frame)?** Differentiated corner radii separate outer slide containers from inner data cards and interactive buttons instead of flattening everything into pills.
- **Why subtle elevation shadows only on the active slide frame and slide-over TOC drawer?** Restricting shadow to the floating stage frame and overlay drawer marks true z-axis layering while keeping inner cards flat and bordered.
