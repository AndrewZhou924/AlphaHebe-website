import type {ProjectContent} from './celestial';

// Public README checked 2026-11-30; content/assets pinned to 646291b12e143434a5e47195e2353e2c0e50d2e1.
const repo = 'https://github.com/tmlr-group/AlphaHebe';
const doc = (path: string) => `${repo}/blob/646291b12e143434a5e47195e2353e2c0e50d2e1/docs/${path}`;
export const hebe: ProjectContent = {
  id: 'hebe', name: 'AlphaHebe',
  subtitle: 'Agent harness and model optimization from task feedback.',
  paper: '', paperNote: '', authors: '', citation: '',
  code: repo, docs: doc('README.md'),
  intro: 'AlphaHebe diagnoses feedback, proposes harness edits or model updates, evaluates candidates and selects the next version within a defined budget. Run history preserves artifact versions, scores and lineage.',
  frameworkTitle: 'Lifecycle',
  overview: '/img/hebe/improvement-lifecycle.svg',
  overviewCaption: 'The model/agent runtime performs Run; Hebe handles steps 1–4: diagnose, propose, evaluate and select. The selected version returns to Run within budget, with run history retained throughout.',
  exploreTitle: '', stages: [],
  features: [
    {category: 'Optimization targets', capabilities: 'Prompts, skills, workflows, source code and model checkpoints'},
    {category: 'Harness optimization', capabilities: 'GEPA/ComBEE, TextGrad, SkillOpt, Meta-Harness and AFlow', link: doc('reference/methods.md')},
    {category: 'Model optimization', capabilities: 'SFT, DPO, GRPO, CoDaPO, RewardFlow and OPD', link: doc('guides/model_learning.md')},
    {category: 'Distributed training', capabilities: 'Multi-node SFT and GRPO through verl', link: doc('guides/verl-installation.md#multi-node-sft-and-grpo')},
    {category: 'Search control', capabilities: 'Budgeted proposals, candidate evaluation and selection'},
    {category: 'History', capabilities: 'Versioned artifacts, scores and lineage; recovery on supported routes', link: doc('guides/history-and-recovery.md')},
    {category: 'Example tasks', capabilities: 'ALE-Bench and three SkyDiscover mathematics tasks'},
  ],
  resultNote: 'Reported scores include the verified initial solution at round 0; mean ± sample standard deviation is over all three runs.',
  results: [
    {title: 'Improve Pi agent with AlphaHebe', images: [{src: '/img/hebe/pi-only-final-best-bars.png', caption: 'Pi-only final best-so-far results: mean and sample standard deviation over seeds 0, 1 and 2, including the verified initial solution. Fixed Pi is gray and Hebe methods use green shades; axis breaks mark truncated y-axes.'}]},
    {title: 'Improve AlphaApollo with AlphaHebe', images: [
      {src: '/img/hebe/agent-ecosystem.svg', caption: 'AlphaApollo runs the agent, AlphaDiana measures its performance, and AlphaHebe optimizes the harness or model. All three share AlphaCore.'},
      {src: '/img/hebe/apollo-best-bars.png', caption: 'Apollo recorded best results: mean and sample standard deviation over three seeds. The fixed baseline is gray and Hebe methods use green shades; axis breaks mark truncated y-axes.'},
    ]},
  ],
  startTitle: 'Run examples',
  startDescription: 'The commands run GEPA against an existing model endpoint. Installation requires Conda and a matching source checkout or sdist, with Python 3.10+ (3.12 shown). First-party dependencies are pinned to exact release commits. Apollo trajectory access uses the optional apollo extra.',
  startDocs: doc('guides/installation.md'),
  setup: [
    {title: 'Source checkout', code: 'git clone https://github.com/tmlr-group/AlphaHebe.git\ncd AlphaHebe'},
    {title: 'Installation', code: 'conda create -n alphahebe python=3.12 pip -y\nconda activate alphahebe\npython -m pip install ".[cli,diana,gepa]"\npython -m pip check'},
    {title: 'Model endpoint and task prerequisites', code: 'export MODEL="served-model-name"\nexport OPENAI_BASE_URL="http://127.0.0.1:8000/v1"\nexport OPENAI_API_KEY="endpoint-api-key"\nexport PI_BIN="/path/to/pinned/pi"\nexport SKYDISCOVER_ROOT="/path/to/pinned/skydiscover"'},
  ],
  examples: [
    {title: 'ALE-Bench', language: 'bash', code: 'ALE_TASK=ahc027 bash examples/ale_bench/run_gepa.sh'},
    {title: 'Circle Packing', language: 'bash', code: 'bash examples/skydiscover_math_optimization/circle_packing/run_gepa.sh'},
    {title: 'Autocorrelation C₃', language: 'bash', code: 'bash examples/skydiscover_math_optimization/third_autocorr_ineq/run_gepa.sh'},
    {title: 'Finite Sets C₆', language: 'bash', code: 'bash examples/skydiscover_math_optimization/sums_diffs_finite_sets/run_gepa.sh'},
  ],
  exampleNote: 'Recipes are embedded in each script. --help lists options; validate compiles the configuration without model or evaluator dispatch. Each task also has run_naive.sh for a fixed Pi harness. SKYDISCOVER_ROOT is used by the three mathematics tasks.',
  resourceLinks: [
    {label: 'Quickstart and resume', href: doc('guides/quickstart.md')},
    {label: 'Benchmark setup', href: doc('guides/benchmarks.md#task-assets-and-scoring')},
    {label: 'Architecture', href: doc('architecture/ownership.md')},
    {label: 'API', href: doc('reference/public-api.md')},
    {label: 'Development', href: doc('development/README.md')},
    {label: 'Validation scope', href: 'https://github.com/tmlr-group/AlphaHebe/blob/a7d34248bdbaa51c78eba44f25707cb3e480994b/docs/reference/validation.md'},
    {label: 'Release notes', href: doc('release-notes.md')},
    {label: 'Apache 2.0', href: `${repo}/blob/main/LICENSE`},
    {label: 'Third-party notices', href: `${repo}/blob/main/third_party/NOTICE.txt`},
  ],
};
