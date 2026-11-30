/**
 * The research list on the home page, written in the publication-list style:
 * title, authors with Laura in bold, venue and date, one or two plain sentences
 * that say what the work is for and what it found, links, and topic tags.
 *
 * A summary may contain [text](url) links.
 *
 * `me` is the spelling of Laura's name as the paper prints it; the component
 * bolds that string inside `authors`. Projects without a paper carry `role`
 * instead of an author line.
 *
 * The list opens on papers only. Papers marked `hidden` and every entry in
 * `projects` appear after the reader presses the button or picks a topic.
 */
/**
 * Topic order for the filter row and for the tags on each entry: Laura's
 * current research areas first. Tags not listed here sort after these.
 */
export const TAG_ORDER = [
  'Optimization',
  'Distributed Training',
  'Interpretability',
  'Generalization',
  'Alignment',
  'Evaluation',
  'Preference Learning',
  'Efficiency',
]

export const papers = [
  {
    id: 'long-delay',
    title: 'The Long Delay to Arithmetic Generalization',
    authors: 'Laura Gomezjurado Gonzalez',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'NeurIPS 2026 Workshop on Interpretability as a Science',
    date: '2026',
    summary:
      'Grokking, where a language model fits its training set before it generalizes, has been shown to happen on arithmetic tasks. But how the numeral base used to tokenize integers changes the sample complexity of that generalization wasn’t clear. On one-step Collatz prediction, a task with a known ground-truth algorithm, I found that transformers trained with bases that have local carry propagation need several times fewer distinct training integers, so the tokenization of integers affects how much data a model needs to learn arithmetic.',
    links: { Paper: 'https://arxiv.org/abs/2604.13082' },
    tags: ['Interpretability', 'Generalization'],
    plate: { src: '/images/art/spread-latent-chain.webp', pigment: 'indigo' },
  },
  {
    id: 'mobilecybench',
    title: 'MobileCybench: Evaluating Agent Vulnerability Discovery via Executable Probes',
    authors: 'Andy K. Zhang, Ava Huang, Joey Ji, Wai Han, Thomas Qin, Nardos Demilew, Michael Tian-Yue Liu, Brian Song, Riya Dulepet, Brian Wang, Kyleen Liao, Cuiyuanxiu Chen, Nishka Kacheria, Andrew Wu, Pratham Rangwala, Xinjie Wang, Laura Gomezjurado Gonzalez, Anita Ding, Benjamin Yi, Daniel E. Ho, Dan Boneh, Dawn Song, Ion Stoica, Percy Liang',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'arXiv preprint',
    date: 'Sep 2026',
    summary:
      'AI agents now report software vulnerabilities faster than maintainers can review them. We built MobileCybench, a benchmark of 13 Android apps with 495 executable tests of security properties, and we score an agent by replaying its exploit against the app and recording which property it violated. Given only the compiled app, the best agent violated a property in 53.8% of apps when acting as a malicious app on the device, and while building the benchmark we found 23 previously unreported vulnerabilities.',
    links: { Paper: 'https://arxiv.org/abs/2609.23980' },
    tags: ['Agents', 'Evaluation'],
    plate: { src: '/images/art/spread-harness.webp', pigment: 'madder' },
  },
  {
    id: 'introspection',
    title: 'Introspecting Alignment Shifts Beyond Behaviors Implanted Through Fine-Tuning',
    authors: 'Kotaro Yoshida, Laura Gomezjurado Gonzalez, Yukinori Yamamoto, Yuji Naraki, Ryotaro Shimizu, Wenya Wang',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'arXiv preprint',
    date: 'Aug 2026',
    summary:
      'Introspection is the idea that a language model could describe its own activations, for example the changes caused by fine-tuning. So far this has only been studied on behaviors deliberately trained into a model, but fine-tuning can also weaken alignment as a side effect. We built a dataset of these unintended shifts and designed DAIA, an adapter that takes as input both the base model’s activations and their change under fine-tuning. Adapters trained on this dataset generalized to unseen fine-tuned models and safety categories, and DAIA outperformed earlier introspection adapters.',
    links: { Paper: 'https://arxiv.org/abs/2608.04347' },
    tags: ['Alignment', 'Interpretability'],
    plate: { src: '/images/art/spread-mirror-delta.webp', pigment: 'teal' },
  },
  {
    id: 'orth-dion',
    title: 'Orth-Dion: Eliminating Geometric Mismatch in Distributed Low-Rank Spectral Optimization',
    authors: 'Tatsuhiro Nakamori*, Laura Gomezjurado Gonzalez*, Ganesh Talluri, Ansh Tiwari, Hideyuki Kawashima, Ioannis Mitliagkas, Guillaume Rabusseau, Hiroki Naganuma',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'CoLoRAI Workshop, ICML',
    date: '2026',
    summary:
      'Muon is designed to orthogonalize each full weight-matrix update, so when the weights are sharded across GPUs every matrix must be gathered, which requires heavy communication. Dion was designed to avoid this by communicating only low-rank factors of the update, but it converges more slowly than Muon. Theoretically, we found that Dion’s column normalization step causes this slowdown, so we replaced it with a QR orthogonalization. Empirically, Orth-Dion converges at Muon’s rate with the same communication as Dion.',
    links: { Paper: 'https://arxiv.org/abs/2605.16341', 'Blog post': '/blog/orth-dion-spectral-geometry' },
    tags: ['Optimization', 'Distributed Training', 'Efficiency'],
    plate: { src: '/images/art/spread-dual-ball.webp', pigment: 'sienna' },
  },
  {
    id: 'fairness-task-arithmetic',
    title: 'On Fairness of Task Arithmetic: The Role of Task Vectors',
    authors: 'Laura Gomezjurado Gonzalez, Hiroki Naganuma, Kotaro Yoshida, Takafumi Horie, Yuji Naraki, Ryotaro Shimizu',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'ICLR',
    date: '2026',
    summary:
      'Model editing methods are intended to manipulate the weight space of a trained model without further training, for example to change its behavior. Task arithmetic is one such method, in which task vectors, the weight differences between fine-tuned and base models, are added to a base model. We studied its effect on algorithmic fairness and found that the scaling coefficients used to merge task vectors can leave accuracy unchanged while changing fairness substantially, so two edited models with the same accuracy can differ widely in their outcomes for the minority groups in their data.',
    links: {
      Paper: 'https://openreview.net/forum?id=B19MBDrvlM',
      Code: 'https://github.com/LauraGomezjurado/fairness_task_vector_deploy',
      'Blog post': '/blog/task-arithmetic-fairness',
    },
    tags: ['Algorithmic Fairness', 'Model Editing'],
    plate: { src: '/images/art/spread-task-arith.webp', pigment: 'ultramarine' },
  },
  {
    id: 'g-scion',
    title: 'Which Geometry on Which Layer? Measured Sign-Spectral Assignment in Mixed-Optimizer Training',
    me: 'Laura Gomezjurado',
    authors: 'Hiroki Naganuma*, Laura Gomezjurado*, Mahdi Ghaznavi, Ganesh Talluri, Atsushi Nitanda, Seng Pei Liew, Ryuichiro Hataya, Ioannis Mitliagkas',
    venue: 'arXiv preprint; short version at the ICLR 2026 GRaM Workshop',
    date: 'Oct 2026',
    summary:
      'Recent large language models such as [Moonlight](https://arxiv.org/abs/2502.16982) and [GLM-4.5](https://arxiv.org/abs/2508.06471) were trained with AdamW on the embedding and output layers and Muon on the hidden layers. But which optimizer goes on which layer has been an empirical engineering decision without a principled criterion. We derived a ratio of the loss decrease from a spectral step to that from a sign-based step on a given layer, and built G-Scion to measure a local version of this ratio during training and assign each layer its optimizer. Training with G-Scion reached lower validation loss than the fixed Scion recipe, and we found that the better optimizer for a layer can change over the course of training.',
    links: {
      Paper: 'https://arxiv.org/abs/2610.17285',
      'Workshop paper': 'https://openreview.net/forum?id=lDs4vkSX7J',
      'Blog post': '/blog/muon-geometry-mixed-optimizer',
    },
    tags: ['Optimization'],
    plate: { src: '/images/art/spread-norm-balls.webp', pigment: 'sap' },
  },
  {
    id: 'outer-nesterov',
    title: 'Understanding Stability of Outer Nesterov Momentum on Stochastic Pseudo-Gradients',
    authors: 'Nishant Sharma, Laura Gomezjurado Gonzalez, Ganesh Talluri, Sarath Chandar, Hiroki Naganuma',
    me: 'Laura Gomezjurado Gonzalez',
    venue: 'arXiv preprint',
    date: 'Oct 2026',
    summary:
      'Large models are often trained across many workers that each take several local steps and then send their parameter change, a pseudo-gradient, to an outer optimizer with Nesterov momentum, as in [DiLoCo](https://arxiv.org/abs/2311.08105). But how outer momentum, the number of local steps and the number of workers together decide whether training stays stable wasn’t clear. For random quadratics, we derived an exact stability criterion and found that the inner batch size determines whether more local steps stabilize or destabilize training, and that the number of workers needed for stability can grow exponentially with the number of local steps.',
    links: { Paper: 'https://arxiv.org/abs/2610.22623' },
    tags: ['Optimization', 'Distributed Training', 'Efficiency'],
    plate: { src: '/images/art/spread-loss-basin.webp', pigment: 'ochre' },
  },
  {
    id: 'txt2vid-web',
    title: 'Txt2Vid-Web: Web-Based, Text-to-Video, Video Conferencing Pipeline',
    me: 'Laura Gomezjurado',
    authors: 'Arjun Barrett*, Laura Gomezjurado*, Shuvam Mukherjee, Arz Bshara, Sahasrajit Sarmasarkar, Pulkit Tandon, Tsachy Weissman',
    venue: 'IEEE Data Compression Conference (DCC)',
    date: '2023',
    summary:
      'Video calls on platforms such as Zoom or Google Meet need several megabits per second per user, so people with limited internet connections cannot rely on them. We built Txt2Vid-Web, a web app that sends only the text of what each person says and regenerates their video on the receiving device by lip-syncing existing footage to a cloned voice reading that text. The app runs in real time in an ordinary browser at about 100 bits per second, and we compared its perceived quality with standard video codecs in a user study.',
    links: { Paper: 'https://ieeexplore.ieee.org/document/10125536' },
    tags: ['Neural Compression', 'Efficiency'],
    plate: { src: '/images/art/spread-bottleneck.webp', pigment: 'ultramarine' },
  },
  {
    id: 'older-age',
    hidden: true,
    title: 'Daily and Technological Challenges and Needs in Older Ages: A Mixed Methods Study',
    authors: 'Michelle Cruz, Li Chu, Laura Paola Gomezjurado Gonzalez, Ruohan Zhang, Jiajun Wu, Li Fei-Fei, Laura Carstensen',
    me: 'Laura Paola Gomezjurado Gonzalez',
    venue: 'Innovation in Aging, GSA 2024 symposium abstract',
    date: '2024',
    summary:
      'Many studies of older adults’ technology needs used small samples of relatively young and racially homogeneous participants. We ran eight focus groups with Asian, Black, Hispanic and White adults over 75 in the San Francisco Bay Area, in which participants discussed their daily challenges and how technology could help. Using manual coding and natural language processing, we identified close to 30 areas of daily life where technology could support them.',
    links: { Paper: 'https://academic.oup.com/innovateage/article/8/Supplement_1/175/7935562' },
    tags: ['Human-Computer Interaction'],
    plate: null,
  },
  {
    id: 'covid-cough',
    hidden: true,
    title: 'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
    authors: 'Esin Darici Haritaoglu, Nicholas Rasmussen, Daniel C. H. Tan, Jennifer Ranjani J., Jaclyn Xiao, Gunvant Chaudhari, Akanksha Rajput, Praveen Govindan, Christian Canham, Wei Chen, Minami Yamaura, Laura Gomezjurado, Aaron Broukhim, Amil Khanzada, Mert Pilanci',
    me: 'Laura Gomezjurado',
    venue: 'arXiv preprint',
    date: '2022',
    summary:
      'I led the collection of about 30,000 cough recordings from more than 30 hospitals, and we trained neural networks that detect COVID-19 from a cough recording with an AUC of 0.807.',
    links: { Paper: 'https://arxiv.org/abs/2201.01669' },
    tags: ['Self-Supervised Learning'],
    plate: { src: '/images/art/spread-roc.webp', pigment: 'olive' },
  },
]

export const projects = [
  {
    id: 'msr',
    title: 'Limits of Transformer Generalization on Weak Signals',
    role: 'Microsoft Research internship',
    date: 'Summer 2025',
    summary:
      'I measured how well transformers predict whether a person will reply to an email, a task where the input carries little signal about the outcome. I am co-authoring information-theoretic bounds showing that no model can score far above chance on this kind of task.',
    links: {},
    tags: ['Generalization', 'Evaluation'],
    plate: { src: '/images/art/spread-ceiling.webp', pigment: 'payne' },
  },
  {
    id: 'routing',
    title: 'Routing Queries Across Many LLMs',
    role: 'Stanford Scaling Intelligence Lab',
    date: '2025',
    summary:
      'I trained a model that predicts which language models will answer a given question correctly, and used it to send each question to the least expensive model expected to answer it. On MMLU-Pro this matched frontier-model accuracy at about one third of the cost.',
    links: {},
    tags: ['Model Routing', 'Efficiency'],
    plate: { src: '/images/art/spread-search-tree.webp', pigment: 'ochre' },
  },
  {
    id: 'subliminal',
    title: 'Subliminal Preference Transfer in LLMs',
    role: 'Research project',
    date: '2025',
    summary:
      'I fine-tuned language models on preference data from everyday conversations with people in the US, the UK, Chile and Mexico, then measured whether each model answers opinion questions on unrelated topics more like people from that country.',
    links: {
      Code: 'https://github.com/LauraGomezjurado/subliminal_learning_rlhf',
      'Blog post': '/blog/subliminal-preference-transfer',
    },
    tags: ['Alignment', 'Preference Learning'],
    plate: { src: '/images/art/spread-hidden-obj.webp', pigment: 'madder' },
  },
  {
    id: 'clinical-notes',
    title: 'Clinical-Note Generation with Small LLMs',
    role: 'Project',
    date: '2024',
    summary:
      'I built a pipeline in which LLaMA-3 models of 1 to 8 billion parameters write clinical notes from doctor and patient conversations. It raised ROUGE-1 from 0.25 to 0.48 on ACI-BENCH, and I quantized it to run on a single device in clinics with little computing infrastructure.',
    links: { Code: 'https://github.com/LauraGomezjurado/clinical-notes-pipeline' },
    tags: ['Preference Learning', 'Efficiency'],
    plate: { src: '/images/art/spread-rouge-shift.webp', pigment: 'rose' },
  },
  {
    id: 'safe-rl',
    title: 'Safe Convex Reinforcement Learning',
    role: 'Course project, Stanford EE364B',
    date: '2024',
    summary:
      'I developed a primal-dual algorithm for reinforcement learning under safety constraints. The agent reaches expert-level reward and visits unsafe states 0.047% of the time.',
    links: { Code: 'https://github.com/LauraGomezjurado/ee364b-project' },
    tags: ['RL', 'Optimization'],
    plate: null,
  },
  {
    id: 'interp-shifts',
    title: 'Attribution Methods Under Distribution Shift',
    role: 'Research project',
    date: '2024',
    summary:
      'I compared Vision Transformers and ResNets on images from outside their training distribution and measured how stable the explanations from Saliency, Grad-CAM and Integrated Gradients remain on those images.',
    links: { Code: 'https://github.com/LauraGomezjurado/interpret_shifts' },
    tags: ['Interpretability', 'Generalization'],
    plate: { src: '/images/art/spread-attribution.webp', pigment: 'teal' },
  },
  {
    id: 'asofi',
    title: 'ASOFI: AI for Agriculture and Peacebuilding',
    role: 'Co-founder and President',
    date: '2021 to present',
    summary:
      'I co-founded ASOFI, which gives cacao farmers a disease detector that runs on their phones through WhatsApp. Farmers in 12 rural cooperatives scan more than 1,500 plants a month with it, and their yield rose about 18%. We also taught digital-literacy and AI bootcamps to more than 700 women in post-conflict regions of Colombia.',
    links: {},
    tags: ['Computer Vision', 'Efficiency'],
    plate: { src: '/images/art/spread-leaf.webp', pigment: 'sap' },
  },
]
