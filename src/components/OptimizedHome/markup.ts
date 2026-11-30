// Authored HTML and SVG stay readable; Docusaurus renders this trusted static content.
import {piResultsChart, apolloResultsChart} from './resultsCharts';
const markup = `<div class="read-progress" id="read-progress" aria-hidden="true"></div>
  <div class="suite-bar">
    <div class="suite-bar-inner">
      <div class="suite-brand">TMLR Group · Alpha research suite</div>
      <div class="suite-links">
        <a class="suite-link " href="https://alphaapollo.org/" target="_blank" rel="noopener"><span class="dot dot-apollo"></span>AlphaApollo · Execute</a>
        <a class="suite-link " href="https://alphadiana.org/" target="_blank" rel="noopener"><span class="dot dot-diana"></span>AlphaDiana · Measure</a>
        <a class="suite-link is-active" href="https://alphahebe.org/" target="_blank" rel="noopener"><span class="dot dot-hebe"></span>AlphaHebe · Optimize</a>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-home" href="#top"><svg class="nav-logo" viewBox="260 175 745 890" aria-hidden="true" focusable="false"><image href="/img/brand/green-h-logo.svg" width="1254" height="1254" /></svg><span>AlphaHebe</span></a>
      <nav class="site-nav" aria-label="AlphaHebe sections">
        <a href="#lifecycle">Lifecycle</a>
        <a href="#results">Results</a>
        <a href="#ecosystem">Ecosystem</a>
        <a href="#quickstart">Quick start</a>
        <a href="#docs">Docs</a>
      </nav>
      <a class="btn-outline-sm" href="https://github.com/tmlr-group/AlphaHebe" target="_blank" rel="noopener">GitHub</a>
    </div>
  </header>

  <section class="hero" id="top">
    <div class="container hero-inner">
      <div class="hero-eyebrow">Open optimization system · TMLR Group</div>
      <div class="hero-lockup"><svg class="hero-logo" viewBox="260 175 745 890" aria-hidden="true" focusable="false"><image href="/img/brand/green-h-logo.svg" width="1254" height="1254" /></svg><span class="hero-wordmark">AlphaHebe</span></div>
      <h1 class="hero-title">Agent harness and model optimization from task feedback.</h1>
      <p class="hero-abstract">
        <strong>AlphaHebe</strong> diagnoses feedback, proposes harness edits or model updates, evaluates candidates, and selects the next version within a defined budget. Run history preserves artifact versions, scores, and lineage across prompts, skills, workflows, source code, and model checkpoints.
      </p>
      <div class="hero-actions">
        <a class="btn-primary" href="https://github.com/tmlr-group/AlphaHebe" target="_blank" rel="noopener">GitHub</a>
        <a class="btn-secondary" href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/README.md" target="_blank" rel="noopener">Documentation</a>
        <a class="btn-secondary" href="#quickstart">Run examples</a>
        <a class="btn-secondary" href="#results">Results</a>
      </div>
      <div class="triad-bar" aria-label="Alpha research suite"><a class="triad-item" href="https://alphaapollo.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="50 148 1155 930" aria-hidden="true" focusable="false"><image href="/img/optimized/brand-890d0f84caad.svg" width="1254" height="1254" /></svg><div><span class="triad-step">01 · Execute</span><strong class="triad-name">AlphaApollo</strong></div></div><span class="triad-desc">Deep agentic reasoning across domains</span></a><a class="triad-item" href="https://alphadiana.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="198 168 905 890" aria-hidden="true" focusable="false"><image href="/img/optimized/brand-bb51074a2d4f.svg" width="1254" height="1254" /></svg><div><span class="triad-step">02 · Measure</span><strong class="triad-name">AlphaDiana</strong></div></div><span class="triad-desc">Verifiable benchmarking & trace analysis</span></a><a class="triad-item is-active" href="https://alphahebe.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="260 175 745 890" aria-hidden="true" focusable="false"><image href="/img/brand/green-h-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">03 · Optimize</span><strong class="triad-name">AlphaHebe</strong></div></div><span class="triad-desc">Harness & model optimization from feedback</span></a></div>
    </div>
  </section>

  <section class="section" id="lifecycle">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">01 · Interactive lifecycle and capabilities</span>
        <h2>Runtime and optimization loop</h2>
        <p class="sec-lead">Click any stage in the interactive lifecycle diagram below to inspect how AlphaHebe diagnoses feedback and evolves agent harnesses or model checkpoints.</p>
      </div>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Figure 1 · Improvement lifecycle</span>
          <div class="idiag-hint"><span>Run configuration: Target · Method · Budget</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="flow-2col">
            <div class="dgroup">
              <div class="dgroup-title"><span>Model or agent runtime</span></div>
              <div class="stack-v">
                <button type="button" class="dnode"
                  data-kicker="External runtime"
                  data-title="Run — model or agent inference"
                  data-desc="The model or agent runtime executes tasks under the current harness or model checkpoint, emitting structured trajectories and evaluator feedback."
                  data-meta="Execution output: Trajectories · Feedback"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/architecture/ownership.md" data-href-label="Architecture →">
                  <span class="dnode-tag">Runtime</span>
                  <span class="dnode-title">Run</span>
                  <span class="dnode-sub">Model inference · Emits trajectories &amp; task feedback</span>
                </button>
              </div>
            </div>

            <div class="darrow" aria-hidden="true">→</div>

            <div class="dgroup">
              <div class="dgroup-title"><span>AlphaHebe</span><span>Steps 1–4 within budget</span></div>
              <div class="grid-4">
                <button type="button" class="dnode" data-default="true"
                  data-kicker="Step 1 · AlphaHebe"
                  data-title="1. Diagnose"
                  data-desc="Inspects execution trajectories, failure traces, and evaluator verdicts (e.g., from AlphaDiana) to guide the next harness edit or model update."
                  data-meta="Input: Execution output (Trajectories · Feedback)"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/methods.md" data-href-label="Methods reference →">
                  <span class="dnode-tag">Step 1</span><span class="dnode-title">Diagnose</span><span class="dnode-sub">Feedback analysis</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Step 2 · AlphaHebe"
                  data-title="2. Propose"
                  data-desc="Generates budgeted harness edits (GEPA/ComBEE, TextGrad, SkillOpt, Meta-Harness, AFlow) or model updates (SFT, DPO, GRPO, CoDaPO, RewardFlow, OPD)."
                  data-meta="Targets: Prompts · Skills · Workflows · Code · Checkpoints"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/model_learning.md" data-href-label="Model learning →">
                  <span class="dnode-tag">Step 2</span><span class="dnode-title">Propose</span><span class="dnode-sub">Harness edit or model update</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Step 3 · AlphaHebe"
                  data-title="3. Evaluate"
                  data-desc="Scores candidate versions against task verifiers while tracking compute and token cost under explicit budget limits."
                  data-meta="Measures: Score &amp; cost under defined budget"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/benchmarks.md#task-assets-and-scoring" data-href-label="Benchmark setup →">
                  <span class="dnode-tag">Step 3</span><span class="dnode-title">Evaluate</span><span class="dnode-sub">Score &amp; cost</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Step 4 · AlphaHebe"
                  data-title="4. Select"
                  data-desc="Accepts or rejects candidate versions and returns the selected version to Run for the next round within budget."
                  data-meta="Output: Selected version → next run within budget"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/history-and-recovery.md" data-href-label="History &amp; recovery →">
                  <span class="dnode-tag">Step 4</span><span class="dnode-title">Select</span><span class="dnode-sub">Accept or reject</span>
                </button>
              </div>
              <div style="margin-top: 10px;">
                <button type="button" class="dnode"
                  data-kicker="Persistence layer"
                  data-title="Run history"
                  data-desc="Preserves versioned artifacts, scores, parent-child lineage, and selection decisions across every round, with recovery available on supported routes."
                  data-meta="Versions · Scores · Lineage · Decisions"
                  data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/history-and-recovery.md" data-href-label="History &amp; recovery →">
                  <span class="dnode-tag">State</span>
                  <span class="dnode-title">Run history</span>
                  <span class="dnode-sub">Versions · Scores · Lineage · Decisions</span>
                </button>
              </div>
            </div>
          </div>
          <div class="dloop-bar">↺ Selected version returns to Run · next round within budget</div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/methods.md" target="_blank" rel="noopener">Methods →</a>
        </div>
      </div>

      <div class="table-wrap" style="margin-top: 26px;">
        <table class="acad-table">
          <thead><tr><th style="width:24%">Capability</th><th>Coverage</th></tr></thead>
          <tbody>
            <tr><td><strong>Optimization targets</strong></td><td>Prompts, skills, workflows, source code and model checkpoints</td></tr>
            <tr><td><strong>Harness optimization</strong></td><td><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/methods.md" target="_blank" rel="noopener">GEPA/ComBEE, TextGrad, SkillOpt, Meta-Harness and AFlow</a></td></tr>
            <tr><td><strong>Model optimization</strong></td><td><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/model_learning.md" target="_blank" rel="noopener">SFT, DPO, GRPO, CoDaPO, RewardFlow and OPD</a></td></tr>
            <tr><td><strong>Distributed training</strong></td><td><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/verl-installation.md#multi-node-sft-and-grpo" target="_blank" rel="noopener">Multi-node SFT and GRPO through verl</a></td></tr>
            <tr><td><strong>Search control</strong></td><td>Budgeted proposals, candidate evaluation and selection</td></tr>
            <tr><td><strong>History</strong></td><td><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/history-and-recovery.md" target="_blank" rel="noopener">Versioned artifacts, scores and lineage; recovery on supported routes</a></td></tr>
            <tr><td><strong>Example tasks</strong></td><td>ALE-Bench and three SkyDiscover mathematics tasks</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="results">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">02 · Benchmark results</span>
        <h2>Improving Pi and AlphaApollo</h2>
        <p class="sec-lead">Reported scores include the verified initial solution at round 0; mean ± sample standard deviation is over all three runs (seeds 0, 1, 2).</p>
      </div>

      <h3 class="sub-heading">Improve Pi with AlphaHebe</h3>
      <figure class="acad-figure">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" data-zoom-caption="Figure 2. Pi-only final best-so-far results: mean and sample standard deviation over seeds 0, 1 and 2, including the verified initial solution. Fixed Pi is gray and Hebe methods use green shades; axis breaks mark truncated y-axes.">
            ${piResultsChart}
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 2.</strong> Pi-only final best-so-far results: mean ± sample SD over seeds 0, 1, and 2, including the verified initial solution. Fixed Pi is gray; Hebe methods use green shades; axis breaks mark truncated y-axes.</figcaption>
      </figure>

      <h3 class="sub-heading" style="margin-top: 34px;">Improve AlphaApollo with AlphaHebe</h3>
      <figure class="acad-figure">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" data-zoom-caption="Figure 3. Apollo recorded best results: mean and sample standard deviation over three seeds from the 28 November 2026, 00:40 HKT snapshot, including unfinished runs. The fixed baseline is gray and Hebe methods use green shades; axis breaks mark truncated y-axes.">
            ${apolloResultsChart}
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 3.</strong> Apollo recorded best results: mean ± sample SD over three seeds from the 28 November 2026, 00:40 HKT snapshot, including unfinished runs. Fixed baseline is gray; Hebe methods use green shades; axis breaks mark truncated y-axes.</figcaption>
      </figure>

      <div class="protocol-box">
        <div class="protocol-title">Evaluation protocol and snapshot notes</div>
        <ul class="protocol-list">
          <li><strong>Aggregation &amp; baseline:</strong> Every score includes the verified initial solution at round 0 and reports mean ± sample SD across seeds 0, 1, and 2. Axis breaks indicate truncated y-axes.</li>
          <li><strong>Apollo snapshot status:</strong> Figure 3 reflects the 28 November 2026, 00:40 HKT snapshot, including unfinished runs.</li>
          <li><strong>Protocol links:</strong> See <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/benchmarks.md#task-assets-and-scoring" target="_blank" rel="noopener">Benchmark setup</a> and <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/validation.md" target="_blank" rel="noopener">Validation scope</a> for task assets, scorer prerequisites, and validation boundaries.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section" id="ecosystem">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">03 · Interactive ecosystem diagram</span>
        <h2>How Apollo, Diana, and Hebe connect</h2>
        <p class="sec-lead">Click any system in the closed-loop ecosystem diagram below to inspect its role and shared AlphaCore interfaces.</p>
      </div>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Figure 4 · AlphaCore agent ecosystem</span>
          <div class="idiag-hint"><span>Click a system to highlight</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="flow-3col">
            <button type="button" class="dnode"
              data-kicker="01 · Agent execution"
              data-title="AlphaApollo — Agent"
              data-desc="Runs tasks and uses domain tools, producing answers, structured trajectories, and tool artifacts."
              data-meta="Outputs → AlphaDiana"
              data-href="https://alphaapollo.org/" data-href-label="AlphaApollo →">
              <span class="dnode-tag">Agent</span>
              <span class="dnode-title">AlphaApollo</span>
              <span class="dnode-sub">Run tasks and use tools · Produce answers and trajectories</span>
            </button>
            <div class="darrow" aria-hidden="true">→</div>
            <button type="button" class="dnode"
              data-kicker="02 · Agent measurement"
              data-title="AlphaDiana — Measurement"
              data-desc="Evaluates agent performance under explicit scoring contracts and returns benchmark scores and single-rollout diagnostics."
              data-meta="Feedback → AlphaHebe"
              data-href="https://alphadiana.org/" data-href-label="AlphaDiana →">
              <span class="dnode-tag">Measurement</span>
              <span class="dnode-title">AlphaDiana</span>
              <span class="dnode-sub">Evaluate agent performance · Return scores and diagnostics</span>
            </button>
            <div class="darrow" aria-hidden="true">→</div>
            <button type="button" class="dnode" data-default="true"
              data-kicker="03 · Agent optimization"
              data-title="AlphaHebe — Optimization"
              data-desc="Optimizes harnesses and models from evaluation feedback, tracks artifact versions, and selects the version for the next AlphaApollo run."
              data-meta="Loop: Update harness / model → AlphaApollo"
              data-href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/architecture/ownership.md" data-href-label="Ownership &amp; architecture →">
              <span class="dnode-tag">Optimization</span>
              <span class="dnode-title">AlphaHebe</span>
              <span class="dnode-sub">Optimize harnesses and models · Select &amp; track versions</span>
            </button>
          </div>
          <div class="dloop-bar">↺ Update harness / model — closed-loop feedback from AlphaHebe back to AlphaApollo</div>
          <div style="margin-top: 12px;">
            <button type="button" class="dnode"
              data-kicker="Shared runtime foundation"
              data-title="AlphaCore"
              data-desc="Shared runtime layer providing model access, sandboxed tool execution, storage, and identity &amp; access contracts across all three systems."
              data-meta="Model access · Tool execution · Storage · Identity &amp; access"
              data-href="https://github.com/tmlr-group/AlphaCore" data-href-label="AlphaCore →">
              <span class="dnode-tag">Shared foundation</span>
              <span class="dnode-title">AlphaCore</span>
              <span class="dnode-sub">Model access · Tool execution · Storage · Identity &amp; access</span>
            </button>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/architecture/ownership.md" target="_blank" rel="noopener">Architecture →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="quickstart">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">04 · Quick start</span>
        <h2>Run GEPA examples</h2>
        <p class="sec-lead">Prepare the installation and benchmark prerequisites, then run GEPA against an existing model endpoint. Installation requires Conda and Python 3.10+ (3.12 shown); first-party dependencies are pinned to exact release commits.</p>
      </div>
      <div class="code-shell">
        <div class="code-header">
          <div class="code-tabs" role="tablist">
            <button type="button" class="code-tab is-active" data-tab="ale">ALE-Bench</button>
            <button type="button" class="code-tab" data-tab="cp">Circle Packing</button>
            <button type="button" class="code-tab" data-tab="c3">Autocorrelation C₃</button>
            <button type="button" class="code-tab" data-tab="c6">Finite sets C₆</button>
          </div>
          <button type="button" class="copy-btn">Copy</button>
        </div>
        <pre class="code-pane is-active" data-pane="ale"><code>ALE_TASK=ahc027 bash examples/ale_bench/run_gepa.sh</code></pre>
        <pre class="code-pane" data-pane="cp"><code>bash examples/skydiscover_math_optimization/circle_packing/run_gepa.sh</code></pre>
        <pre class="code-pane" data-pane="c3"><code>bash examples/skydiscover_math_optimization/third_autocorr_ineq/run_gepa.sh</code></pre>
        <pre class="code-pane" data-pane="c6"><code>bash examples/skydiscover_math_optimization/sums_diffs_finite_sets/run_gepa.sh</code></pre>
      </div>
      <p class="sub-note">Recipes are embedded in each script. <code>--help</code> lists options; <code>validate</code> compiles the configuration without model or evaluator dispatch. Each task also has <code>run_naive.sh</code> for a fixed Pi harness. <code>SKYDISCOVER_ROOT</code> is used by the three mathematics tasks.</p>

      <details class="acad-details">
        <summary>Installation &amp; prerequisites (Conda + endpoint setup)</summary>
        <pre class="inline-pre"><code># 1. Source checkout
git clone https://github.com/tmlr-group/AlphaHebe.git
cd AlphaHebe

# 2. Conda installation (Python 3.10+, 3.12 shown)
conda create -n alphahebe python=3.12 pip -y
conda activate alphahebe
python -m pip install &quot;.[cli,diana,gepa]&quot;
python -m pip check

# 3. Model endpoint &amp; task prerequisites
export MODEL=&quot;served-model-name&quot;
export OPENAI_BASE_URL=&quot;http://127.0.0.1:8000/v1&quot;
export OPENAI_API_KEY=&quot;endpoint-api-key&quot;
export PI_BIN=&quot;/path/to/pinned/pi&quot;
export SKYDISCOVER_ROOT=&quot;/path/to/pinned/skydiscover&quot;</code></pre>
        <p class="sub-note" style="margin-top:10px;">Full instructions: <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/installation.md" target="_blank" rel="noopener">Installation guide →</a></p>
      </details>
    </div>
  </section>

  <section class="section" id="docs">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">05 · Documentation and governance</span>
        <h2>Resources and license</h2>
      </div>
      <div class="two-col-grid">
        <div class="info-card">
          <h3>Documentation index</h3>
          <ul class="clean-links">
            <li><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/quickstart.md" target="_blank" rel="noopener">Quickstart and resume</a> · <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/installation.md" target="_blank" rel="noopener">Installation guide</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/guides/benchmarks.md#task-assets-and-scoring" target="_blank" rel="noopener">Benchmark setup</a> and <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/validation.md" target="_blank" rel="noopener">Validation scope</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/architecture/ownership.md" target="_blank" rel="noopener">Architecture</a> and <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/reference/public-api.md" target="_blank" rel="noopener">Public API</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/development/README.md" target="_blank" rel="noopener">Development guide</a> and <a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/release-notes.md" target="_blank" rel="noopener">Release notes</a></li>
          </ul>
        </div>
        <div class="info-card">
          <h3>License and source version</h3>
          <p>AlphaHebe is released under the <a href="https://github.com/tmlr-group/AlphaHebe/blob/main/LICENSE" target="_blank" rel="noopener">Apache 2.0 license</a>. Third-party attributions are in <a href="https://github.com/tmlr-group/AlphaHebe/blob/main/third_party/NOTICE.txt" target="_blank" rel="noopener">NOTICE.txt</a>.</p>
          <p style="margin-top:12px;">Content and assets on this page are pinned to public release commit <code>646291b</code>.</p>
        </div>
      </div>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-suite"><span class="footer-label">Alpha research suite:</span><a href="https://alphaapollo.org/" target="_blank" rel="noopener">AlphaApollo</a><a href="https://alphadiana.org/" target="_blank" rel="noopener">AlphaDiana</a><strong>AlphaHebe</strong></div>
      <div class="footer-links"><a href="https://github.com/tmlr-group/AlphaHebe" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/tmlr-group/AlphaHebe/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/README.md" target="_blank" rel="noopener">Documentation</a><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>

  <div class="toast-host" id="toast-host" aria-live="polite"></div>
  <dialog class="zoom-dialog" id="fig-dialog" aria-label="Expanded research figure">
    <div class="dialog-top"><button type="button" class="dialog-close" id="fig-dialog-close">Close ×</button></div>
    <div class="dialog-chart" id="fig-dialog-chart" tabindex="0" role="region" aria-label="Scrollable benchmark chart"></div>
    <p class="dialog-cap" id="fig-dialog-cap"></p>
  </dialog>`;
export default markup;
