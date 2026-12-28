import type { AppState, BranchKey, YearKey } from '../types';

export const IG_HANDLE = 'engineers_hub.in';
export const IG_URL = 'https://instagram.com/engineers_hub.in';

export const todayISO = (): string => new Date().toISOString().slice(0, 10);

export const daysLeft = (iso: string): number => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  return Math.round((target.getTime() - now.getTime()) / 86400000);
};

export const uid = (prefix = 'id'): string =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;

export const YEAR_META: Record<YearKey, { label: string; short: string; focus: string; milestones: string[] }> = {
  '1': {
    label: '1st Year',
    short: 'Y1',
    focus: 'Basics & learning habits',
    milestones: [
      'Master C/Python basics and version control (Git & GitHub)',
      'Keep CGPA above 7.5+ from Semester 1',
      'Claim GitHub Student Pack using your college email',
      'Build 2 tiny weekend mini-projects to lose fear of code',
    ],
  },
  '2': {
    label: '2nd Year',
    short: 'Y2',
    focus: 'Coding practice & core skills',
    milestones: [
      'Solve 150+ DSA problems (Arrays, Trees, Graphs, DP)',
      'Pick one track: Web, Mobile, AI/ML, Embedded, or Core CAD',
      'Join at least 1 hackathon (SIH / Unstop / college fest)',
      'Keep GitHub green and publish a clean LinkedIn profile',
    ],
  },
  '3': {
    label: '3rd Year',
    short: 'Y3',
    focus: 'Internships & resume projects',
    milestones: [
      'Ship 2 deployed end-to-end projects with real users or metrics',
      'Apply to 5+ internships weekly on Internshala, Unstop & AICTE',
      'Revise OS, DBMS, CN, and OOPs for technical rounds',
      'Freeze a crisp one-page ATS-friendly resume',
    ],
  },
  '4': {
    label: '4th Year',
    short: 'Y4',
    focus: 'Placements, mocks & backup path',
    milestones: [
      'Practice 2 mock interviews + aptitude tests weekly',
      'Track every campus and off-campus drive in Jobs tab',
      'Lock a backup track: GATE, PSU, SSC JE, or higher studies',
      'Finalize major project documentation and demo video',
    ],
  },
  grad: {
    label: 'Graduate / Job Seeker',
    short: 'Grad',
    focus: 'Job hunt, referrals & backup exams',
    milestones: [
      'Send 10 tailored applications + 5 alumni outreach notes weekly',
      'Do timed aptitude, reasoning & core sprints every morning',
      'Prepare a clear 60-second story for every resume project',
      'Parallel-track GATE / state AE / bank IT / govt exam dates',
    ],
  },
};

export const BRANCHES: BranchKey[] = ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE', 'AI/ML', 'Other'];

export const SUBJECT_SUGGESTIONS: Record<BranchKey, string[]> = {
  CSE: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'OOPs', 'Software Engineering', 'Compiler Design', 'Discrete Maths'],
  IT: ['Data Structures', 'Web Technologies', 'DBMS', 'Computer Networks', 'Cloud Computing', 'Information Security', 'Operating Systems'],
  ECE: ['Digital Electronics', 'Signals & Systems', 'Microprocessors', 'Analog Circuits', 'Communication Systems', 'VLSI Design', 'Embedded C'],
  EEE: ['Circuit Theory', 'Electrical Machines', 'Power Systems', 'Control Systems', 'Power Electronics', 'Signals & Systems', 'Measurements'],
  ME: ['Thermodynamics', 'Strength of Materials', 'Fluid Mechanics', 'Manufacturing Processes', 'CAD / CAM', 'Machine Design', 'Heat Transfer'],
  CE: ['Structural Analysis', 'Geotechnical Engineering', 'Surveying', 'Concrete Technology', 'Fluid Mechanics', 'Environmental Engg', 'Transportation'],
  'AI/ML': ['Linear Algebra', 'Probability & Statistics', 'Machine Learning', 'Deep Learning', 'NLP', 'Python & Data Engg', 'DBMS'],
  Other: ['Engineering Mathematics', 'Engineering Physics', 'Programming Basics', 'Core Lab', 'Project Management', 'Communication Skills'],
};

/* ---------------- Daily AI & AI Development News ---------------- */
export type AiNewsCategory = 'Models & LLMs' | 'Dev Tools' | 'Agents & APIs' | 'India AI & Jobs';

export interface AiNewsItem {
  id: string;
  date: string;
  category: AiNewsCategory;
  source: string;
  title: string;
  summary: string;
  whyItMatters: string;
  url: string;
}

export const DAILY_AI_NEWS: AiNewsItem[] = [
  {
    id: 'ai-1',
    date: '2026-12-27',
    category: 'Dev Tools',
    source: 'GitHub Blog',
    title: 'Agentic coding workflows shift code review toward tests & specs',
    summary: 'Engineering teams increasingly generate draft PRs with coding agents and spend human review time verifying edge cases, tests, and security boundaries.',
    whyItMatters: 'Interviewers now test whether you can debug, write unit tests, and explain AI-generated code line by line.',
    url: 'https://github.blog/ai-and-ml/',
  },
  {
    id: 'ai-2',
    date: '2026-12-26',
    category: 'Models & LLMs',
    source: 'Google DeepMind',
    title: 'Multimodal reasoning models push faster on-device inference',
    summary: 'Compact quantized weights let developers run vision + text reasoning locally on laptops and edge hardware with lower memory overhead.',
    whyItMatters: 'Great opportunity for 3rd/4th-year capstone projects running offline AI assistants without cloud bills.',
    url: 'https://deepmind.google/discover/blog/',
  },
  {
    id: 'ai-3',
    date: '2026-12-25',
    category: 'Agents & APIs',
    source: 'OpenAI Developers',
    title: 'Structured tool-calling & MCP standards simplify AI integrations',
    summary: 'Standardized schemas let backends expose SQL queries, docs, and APIs cleanly to AI agents with strict input validation and permission scopes.',
    whyItMatters: 'Learn JSON Schema, REST security, and eval harnesses—these skills beat prompt tricks on resumes.',
    url: 'https://openai.com/news/',
  },
  {
    id: 'ai-4',
    date: '2026-12-24',
    category: 'India AI & Jobs',
    source: 'IndiaAI Portal',
    title: 'IndiaAI Mission expands GPU access & fellowships for college builders',
    summary: 'National compute subsidies and campus datasets lower the barrier for student teams prototyping regional-language and domain AI tools.',
    whyItMatters: 'Apply with a sharp problem statement in agriculture, healthcare, or education for standout portfolio credibility.',
    url: 'https://indiaai.gov.in/',
  },
  {
    id: 'ai-5',
    date: '2026-12-23',
    category: 'Models & LLMs',
    source: 'Hugging Face Blog',
    title: 'Open-weight models narrow the gap on coding and SQL benchmarks',
    summary: 'Lightweight open-weight checkpoints paired with RAG pipelines now deliver reliable results for internal docs and analytics search.',
    whyItMatters: 'Hands-on experience with embeddings, vector search, and chunking metrics stands out for Data/AI intern roles.',
    url: 'https://huggingface.co/blog',
  },
  {
    id: 'ai-6',
    date: '2026-12-22',
    category: 'Dev Tools',
    source: 'Anthropic Engineering',
    title: 'Evaluation-driven development becomes standard for AI features',
    summary: 'Teams track small golden test sets measuring accuracy, latency, and hallucination rates before shipping prompt or model upgrades.',
    whyItMatters: 'Add a 20-case accuracy benchmark table to your AI project README to immediately stand out to recruiters.',
    url: 'https://www.anthropic.com/engineering',
  },
  {
    id: 'ai-7',
    date: '2026-12-21',
    category: 'Agents & APIs',
    source: 'Google Developers Blog',
    title: 'Hybrid retrieval combines keyword search with semantic vectors',
    summary: 'Combining BM25 exact matching with dense embeddings reduces missed error codes, part numbers, and API names inside RAG apps.',
    whyItMatters: 'Strong systems fundamentals (indexing, caching, API latency) remain essential for AI engineering interviews.',
    url: 'https://developers.googleblog.com/',
  },
  {
    id: 'ai-8',
    date: '2026-12-20',
    category: 'India AI & Jobs',
    source: 'NASSCOM Insights',
    title: 'Indian GCCs increase fresher hiring for AI-assisted full-stack roles',
    summary: 'Global Capability Centers are seeking engineers who pair solid DSA/SQL basics with practical API integration and cloud debugging.',
    whyItMatters: 'Combine our Role Adviser checklist with SQL & DSA tests rather than chasing hype-only courses.',
    url: 'https://nasscom.in/',
  },
];

/* ---------------- Role-wise & Company-wise Skillset Adviser ---------------- */
export interface AdviserProfile {
  id: string;
  name: string;
  summary: string;
  focusTip: string;
  coreSkills: string[];
  bonusSkills: string[];
  recommendedQuizId: string;
}

export const ROLE_ADVISER: AdviserProfile[] = [
  {
    id: 'role-fullstack',
    name: 'Frontend / Full-Stack',
    summary: 'Build responsive UIs, REST APIs, databases, and ship reliable web apps.',
    focusTip: 'Deploy 2 real apps with auth, error states, and clean mobile layouts.',
    coreSkills: ['HTML & Semantic CSS', 'JavaScript (ES6+)', 'TypeScript', 'React & Hooks', 'Git & GitHub', 'SQL Basics', 'REST APIs'],
    bonusSkills: ['Auth & Security', 'Tailwind CSS', 'Automated Testing', 'CI/CD Deployment'],
    recommendedQuizId: 'skill-web',
  },
  {
    id: 'role-sde',
    name: 'Backend / SDE',
    summary: 'Problem solving, scalable APIs, core CS subjects, and clean systems code.',
    focusTip: 'Pair 150+ DSA patterns with OS, DBMS, CN, and OOP revision.',
    coreSkills: ['DSA (Arrays to Graphs)', 'OOPs Principles', 'SQL & Indexing', 'Operating Systems', 'Computer Networks', 'Java / Python / Node', 'Git'],
    bonusSkills: ['Caching & Redis', 'Docker Basics', 'System Design Basics', 'Unit Testing'],
    recommendedQuizId: 'skill-dsa',
  },
  {
    id: 'role-data-ai',
    name: 'Data / AI Engineer',
    summary: 'Analytics pipelines, ML fundamentals, RAG/LLM integration, and evaluation.',
    focusTip: 'Every notebook should end with metrics, trade-offs, and a crisp chart.',
    coreSkills: ['Python', 'SQL Window Functions', 'Probability & Stats', 'Pandas & NumPy', 'Data Visualization', 'Scikit-learn'],
    bonusSkills: ['Embeddings & RAG', 'Model Evaluation', 'FastAPI / APIs', 'Cloud Notebooks'],
    recommendedQuizId: 'skill-python-ai',
  },
  {
    id: 'role-cloud',
    name: 'Cloud / DevOps',
    summary: 'Linux reliability, containers, pipelines, monitoring, and secure infra.',
    focusTip: 'Automate deploying one app with Docker + GitHub Actions from scratch.',
    coreSkills: ['Linux & Shell', 'Git & Branching', 'Networking (DNS/HTTP)', 'Docker Containers', 'CI/CD Pipelines', 'Cloud Fundamentals'],
    bonusSkills: ['Kubernetes Basics', 'Terraform / IaC', 'Security Headers & TLS', 'Logging & Alerts'],
    recommendedQuizId: 'skill-cs',
  },
  {
    id: 'role-embedded',
    name: 'Core ECE / Embedded',
    summary: 'Low-level C firmware, microcontrollers, digital logic, and protocols.',
    focusTip: 'Document pinouts, timing diagrams, and test waveforms for every lab build.',
    coreSkills: ['Embedded C & Pointers', 'Digital Electronics', 'UART / SPI / I2C', 'Microcontrollers (STM32/ESP)', 'Circuits & Sensors', 'Debugging / Oscilloscope'],
    bonusSkills: ['RTOS Basics', 'PCB Design (KiCad)', 'MATLAB / Simulink', 'Linux Device Basics'],
    recommendedQuizId: 'skill-core',
  },
  {
    id: 'role-core-me',
    name: 'Core ME / CE / EEE',
    summary: 'Domain design, CAD/simulation, standards, and field engineering readiness.',
    focusTip: 'Combine solid fundamentals + Excel reporting + GATE-level numerical speed.',
    coreSkills: ['Core Subject Basics', 'CAD / AutoCAD / SolidWorks', 'Engineering Maths', 'Measurements & Safety', 'Excel & Reporting', 'Aptitude Speed'],
    bonusSkills: ['MATLAB / ANSYS', 'PLC / SCADA Basics', 'Project Planning', 'Technical Presentation'],
    recommendedQuizId: 'skill-core',
  },
];

export const COMPANY_ADVISER: AdviserProfile[] = [
  {
    id: 'co-tcs',
    name: 'TCS / Infosys / Wipro',
    summary: 'High-volume campus & NQT drives focusing on aptitude, coding basics, and core CS.',
    focusTip: 'Score 75%+ in timed Quant + Reasoning before chasing hard DP problems.',
    coreSkills: ['Quant Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Basic DSA (Loops/Strings)', 'SQL Queries', 'OOPs Concepts', 'Project Walkthrough'],
    bonusSkills: ['DBMS Normalization', 'Python / Java Fluency', 'Communication Clarity'],
    recommendedQuizId: 'drive-tcs',
  },
  {
    id: 'co-accenture',
    name: 'Accenture / Cognizant / Capgemini',
    summary: 'Balanced screening with cognitive assessment, pseudocode, cloud basics & HR fit.',
    focusTip: 'Practice pseudocode dry-runs, networking basics, and concise STAR HR stories.',
    coreSkills: ['Pseudocode Tracing', 'Logical Reasoning', 'Verbal & Reading', 'MS Office / Excel Basics', 'Computer Networks', 'OOPs & SQL'],
    bonusSkills: ['Cloud Basics (AWS/Azure)', 'Cybersecurity Basics', 'Agile Terminology'],
    recommendedQuizId: 'drive-service',
  },
  {
    id: 'co-amazon',
    name: 'Amazon',
    summary: 'Strong DSA accuracy, edge-case thinking, and Leadership Principle stories.',
    focusTip: 'Prepare 6 real situations mapped to Ownership, Dive Deep, and Bias for Action.',
    coreSkills: ['Trees, Graphs & DP', 'HashMaps & Sliding Window', 'Time/Space Complexity', 'Clean Code & Edge Cases', 'OS / DBMS Basics', 'STAR Behavioral Stories'],
    bonusSkills: ['Low-Level Design', 'Scalability Basics', 'Unit Test Cases'],
    recommendedQuizId: 'drive-product',
  },
  {
    id: 'co-microsoft',
    name: 'Microsoft',
    summary: 'Clarity of thought, collaborative debugging, CS fundamentals, and clean design.',
    focusTip: 'Think aloud while solving—explain brute force, bottleneck, then optimal approach.',
    coreSkills: ['Problem Solving (DSA)', 'Debugging & Testability', 'Operating Systems', 'Computer Networks', 'OOP / Clean Architecture', 'SQL & APIs'],
    bonusSkills: ['System Design Basics', 'Distributed Systems Intro', 'Accessibility & UX'],
    recommendedQuizId: 'drive-product',
  },
  {
    id: 'co-google',
    name: 'Google',
    summary: 'Deep algorithmic elegance, optimality proofs, and ambiguity handling.',
    focusTip: 'Always analyze worst-case complexity and clarify input constraints before coding.',
    coreSkills: ['Graphs & Shortest Paths', 'Dynamic Programming', 'Greedy & Binary Search', 'Complexity Analysis', 'Data Structures Design', 'Clear Communication'],
    bonusSkills: ['Concurrency Basics', 'Bit Manipulation', 'Large-Scale Thinking'],
    recommendedQuizId: 'skill-dsa',
  },
  {
    id: 'co-zoho',
    name: 'Zoho',
    summary: 'Hands-on C/Java logic rounds, tricky output questions, and practical app building.',
    focusTip: 'Skip memorizing theory; drill loops, patterns, string parsing, and modular console apps.',
    coreSkills: ['Strong C / Java Logic', 'Strings & 2D Arrays', 'Pointers & Dry Runs', 'Low-Level OOP Design', 'SQL & Forms', 'Debugging Speed'],
    bonusSkills: ['UI Polish Basics', 'File Handling', 'Regex / Parsing'],
    recommendedQuizId: 'skill-dsa',
  },
  {
    id: 'co-flipkart',
    name: 'Flipkart / Swiggy / Product Startups',
    summary: 'Machine-coding round + DSA + fast product-minded engineering trade-offs.',
    focusTip: 'Practice structuring clean classes & APIs in 60–90 minutes under time pressure.',
    coreSkills: ['Machine Coding (Clean OOP)', 'DSA (Medium-Hard)', 'REST APIs & DBMS', 'Caching & Concurrency', 'Deployed Project Demo', 'Product Thinking'],
    bonusSkills: ['React / TypeScript', 'Performance Profiling', 'Metrics & Logging'],
    recommendedQuizId: 'drive-product',
  },
  {
    id: 'co-core-tech',
    name: 'Qualcomm / TI / Bosch / L&T',
    summary: 'Deep branch fundamentals, numerical problem solving, and real hardware/design builds.',
    focusTip: 'Expect chalkboard derivations straight from your core 2nd & 3rd-year subjects.',
    coreSkills: ['Core Branch Fundamentals', 'Embedded C / Domain Tool', 'Signal/Power/Design Math', 'Lab Project Depth', 'Datasheet Reading', 'Aptitude'],
    bonusSkills: ['Testing & Verification', 'CAD / Simulation Portfolio', 'Industry Standards'],
    recommendedQuizId: 'drive-core',
  },
];

/* ---------------- Test Arena: Aptitude, Reasoning, Skill-wise & Drive Mocks ---------------- */
export type TestTrack = 'Aptitude & Reasoning' | 'Skill-wise' | 'Drive Mocks';

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // 0..3
  explain: string;
}

export interface QuizDefinition {
  id: string;
  title: string;
  track: TestTrack;
  durationMin: number;
  tag: string;
  questions: QuizQuestion[];
}

export const TEST_CATALOG: QuizDefinition[] = [
  {
    id: 'apt-quant',
    title: 'Quantitative Aptitude Sprint',
    track: 'Aptitude & Reasoning',
    durationMin: 6,
    tag: 'Quant',
    questions: [
      { q: 'A train 150m long passes a pole in 15 seconds. What is its speed in km/h?', options: ['30 km/h', '36 km/h', '42 km/h', '45 km/h'], answer: 1, explain: '150 / 15 = 10 m/s. Multiply by 18/5 = 36 km/h.' },
      { q: 'If 6 engineers finish a module in 10 days, how many days will 10 engineers take?', options: ['4 days', '5 days', '6 days', '8 days'], answer: 2, explain: 'Total work = 6 × 10 = 60 engineer-days. 60 / 10 = 6 days.' },
      { q: 'Cost price is ₹400 and selling price is ₹500. What is the profit percentage?', options: ['20%', '22%', '25%', '30%'], answer: 2, explain: 'Profit = ₹100. Profit % = (100 / 400) × 100 = 25%.' },
      { q: 'What is the simple interest on ₹2,000 at 5% per annum for 3 years?', options: ['₹250', '₹300', '₹350', '₹400'], answer: 1, explain: 'SI = (P × R × T) / 100 = (2000 × 5 × 3) / 100 = ₹300.' },
      { q: 'Ratio of boys to girls is 3:2. If there are 40 students, how many girls?', options: ['12', '16', '20', '24'], answer: 1, explain: '2 / (3 + 2) × 40 = 16 girls.' },
    ],
  },
  {
    id: 'apt-reason',
    title: 'Logical Reasoning & Verbal',
    track: 'Aptitude & Reasoning',
    durationMin: 6,
    tag: 'Reasoning',
    questions: [
      { q: 'Find the next number: 2, 6, 12, 20, 30, ?', options: ['38', '40', '42', '44'], answer: 2, explain: 'Differences are +4, +6, +8, +10, so next is +12 → 42.' },
      { q: 'Pointing to a photo, A says "He is my mother’s only son." Who is in the photo?', options: ['A’s father', 'A himself', 'A’s uncle', 'A’s cousin'], answer: 1, explain: 'Mother’s only son refers to A himself (assuming A is male).' },
      { q: 'If CODE is written as DPEF, how is HUB written?', options: ['IVC', 'IUC', 'HVC', 'JWC'], answer: 0, explain: 'Each letter shifts forward by +1: H→I, U→V, B→C.' },
      { q: 'Choose the best synonym for "PRAGMATIC":', options: ['Careless', 'Practical', 'Secretive', 'Ancient'], answer: 1, explain: 'Pragmatic means dealing with things sensibly and practically.' },
      { q: 'All servers are nodes. Some nodes are fast. Which definitely follows?', options: ['All servers are fast', 'Some fast things are nodes', 'No node is fast', 'All nodes are servers'], answer: 1, explain: 'Since some nodes are fast, at least some fast things must be nodes.' },
    ],
  },
  {
    id: 'skill-dsa',
    title: 'DSA & Complexity Check',
    track: 'Skill-wise',
    durationMin: 7,
    tag: 'DSA',
    questions: [
      { q: 'Worst-case time complexity of binary search on a sorted array of n items?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 1, explain: 'Each comparison halves the remaining search space → O(log n).' },
      { q: 'Which data structure uses LIFO (Last In, First Out) ordering?', options: ['Queue', 'Stack', 'Min Heap', 'Graph'], answer: 1, explain: 'A stack pushes and pops from the top (LIFO).' },
      { q: 'To detect a cycle in a linked list in O(1) extra space, which method works?', options: ['Recursion', 'HashSet', 'Floyd’s fast/slow pointers', 'Sorting'], answer: 2, explain: 'If a cycle exists, fast pointer eventually laps slow pointer in O(1) space.' },
      { q: 'Inorder traversal of a Binary Search Tree (BST) always produces values in:', options: ['Reverse order', 'Sorted ascending order', 'Level order', 'Random order'], answer: 1, explain: 'Left → Root → Right visits smaller keys before root and larger keys after.' },
      { q: 'Average lookup time in a well-sized hash table?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'Good hashing keeps buckets short so lookup averages O(1).' },
    ],
  },
  {
    id: 'skill-cs',
    title: 'SQL, DBMS, OS & Networks',
    track: 'Skill-wise',
    durationMin: 7,
    tag: 'Core CS',
    questions: [
      { q: 'Which SQL clause filters rows AFTER aggregation (GROUP BY)?', options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], answer: 1, explain: 'WHERE filters before grouping; HAVING filters grouped aggregate results.' },
      { q: 'Which of these is NOT one of the 4 Coffman deadlock conditions?', options: ['Mutual exclusion', 'Hold and wait', 'Preemption allowed', 'Circular wait'], answer: 2, explain: 'Deadlock requires NO preemption, not preemption allowed.' },
      { q: 'Which HTTP status code means "Unauthorized" (authentication required)?', options: ['301', '401', '404', '502'], answer: 1, explain: '401 indicates missing or invalid authentication credentials.' },
      { q: 'What does the "A" in ACID database transactions stand for?', options: ['Availability', 'Atomicity', 'Aggregation', 'Alignment'], answer: 1, explain: 'Atomicity ensures a transaction either fully succeeds or fully rolls back.' },
      { q: 'Which protocol translates domain names like example.com into IP addresses?', options: ['SMTP', 'DNS', 'FTP', 'ARP'], answer: 1, explain: 'Domain Name System (DNS) resolves hostnames to IP addresses.' },
    ],
  },
  {
    id: 'skill-web',
    title: 'JavaScript, React & Security',
    track: 'Skill-wise',
    durationMin: 6,
    tag: 'Web Dev',
    questions: [
      { q: 'Which React hook avoids re-running a heavy pure calculation on unrelated renders?', options: ['useRef', 'useMemo', 'useId', 'useEffect'], answer: 1, explain: 'useMemo caches the derived value until its dependency array changes.' },
      { q: 'Best default defense against XSS in React templates?', options: ['innerHTML', 'Safe JSX text bindings', 'eval()', 'document.write'], answer: 1, explain: 'JSX automatically escapes strings before inserting them into the DOM.' },
      { q: 'What does the HTTP header "X-Content-Type-Options: nosniff" prevent?', options: ['Slow images', 'MIME-type sniffing attacks', 'CSS resets', 'Database locks'], answer: 1, explain: 'nosniff stops browsers from guessing/executing files as unintended MIME types.' },
      { q: 'Which array method returns a new array keeping only elements matching a test?', options: ['map', 'filter', 'forEach', 'reduce'], answer: 1, explain: 'filter returns a new array with items where the callback returns truthy.' },
      { q: 'In TypeScript, which keyword defines a closed union of allowed strings?', options: ['type Status = "a" | "b"', 'var Status = ["a"]', 'class Status = "a"', 'enum only'], answer: 0, explain: 'String literal union types enforce exact allowed values at compile time.' },
    ],
  },
  {
    id: 'skill-python-ai',
    title: 'Python, ML & Modern AI Dev',
    track: 'Skill-wise',
    durationMin: 6,
    tag: 'Data / AI',
    questions: [
      { q: 'Overfitting occurs when a model:', options: ['Has too few parameters', 'Memorizes training noise & fails on new data', 'Trains faster', 'Uses cross-validation'], answer: 1, explain: 'High training accuracy + low validation accuracy signals overfitting.' },
      { q: 'Which technique reduces LLM hallucinations on private docs?', options: ['Larger font', 'Retrieval-Augmented Generation (RAG)', 'Removing tests', 'Higher temperature'], answer: 1, explain: 'RAG grounds answers with retrieved source chunks from trusted documents.' },
      { q: 'What metric is best for highly imbalanced fraud detection?', options: ['Raw accuracy only', 'Precision, Recall & F1', 'File size', 'Epoch count'], answer: 1, explain: 'Raw accuracy misleads when 99% of labels belong to one class.' },
      { q: 'In Python, what makes a dictionary lookup fast on average?', options: ['Binary tree', 'Hash table', 'Linked list', 'Stack'], answer: 1, explain: 'Python dicts use open-addressing hash tables for O(1) average lookup.' },
      { q: 'Why keep a small golden evaluation dataset when building AI apps?', options: ['To decorate UI', 'To measure accuracy & regressions across changes', 'To bypass SQL', 'To slow builds'], answer: 1, explain: 'Evals verify objectively whether prompt or model tweaks actually help.' },
    ],
  },
  {
    id: 'skill-core',
    title: 'Core Engineering (ECE/EEE/ME)',
    track: 'Skill-wise',
    durationMin: 6,
    tag: 'Core',
    questions: [
      { q: 'Which serial bus uses only 2 wires (SDA and SCL) and supports multiple addresses?', options: ['SPI', 'I2C', 'RS-232', 'Parallel bus'], answer: 1, explain: 'I2C uses Serial Data (SDA) and Serial Clock (SCL) with 7/10-bit addressing.' },
      { q: 'What is the main advantage of a microcontroller over a general microprocessor?', options: ['Higher power', 'Built-in RAM, flash & peripherals on one chip', 'No C support', 'Requires external GPU'], answer: 1, explain: 'MCUs integrate CPU, memory, timers, ADC, and I/O onto a single chip.' },
      { q: 'Factor of safety (FoS) in mechanical design is defined as:', options: ['Working stress / Ultimate', 'Yield (or Ultimate) stress / Working stress', 'Mass / Area', 'Strain × Stress'], answer: 1, explain: 'FoS keeps allowable working stress safely below material failure limits.' },
      { q: 'In a three-phase balanced system, line voltage equals what times phase voltage (Star)?', options: ['1', '√2', '√3', '2'], answer: 2, explain: 'For a Star (Y) connection, V_L = √3 × V_ph.' },
      { q: 'What does a PID controller’s "I" (Integral) term primarily eliminate?', options: ['Clock jitter', 'Steady-state error', 'Wire resistance', 'Battery drain'], answer: 1, explain: 'Integrating accumulated error over time drives steady-state error to zero.' },
    ],
  },
  {
    id: 'drive-tcs',
    title: 'TCS NQT Pattern Mini-Mock',
    track: 'Drive Mocks',
    durationMin: 8,
    tag: 'TCS NQT',
    questions: [
      { q: 'If A finishes a job in 12 days and B in 6 days, how long working together?', options: ['3 days', '4 days', '5 days', '6 days'], answer: 1, explain: '1/12 + 1/6 = 3/12 = 1/4 → 4 days.' },
      { q: 'Output of: x = [1,2,3]; print(x[-1] + x[0]) in Python?', options: ['3', '4', '5', 'Error'], answer: 1, explain: 'x[-1] is 3 and x[0] is 1 → 3 + 1 = 4.' },
      { q: 'Find the odd one out: 9, 16, 25, 32, 49.', options: ['9', '16', '32', '49'], answer: 2, explain: 'All except 32 are perfect squares.' },
      { q: 'In OOP, wrapping data and methods together in a class is called:', options: ['Inheritance', 'Encapsulation', 'Overloading', 'Threading'], answer: 1, explain: 'Encapsulation bundles state and behavior while controlling access.' },
      { q: 'Which SQL command removes all rows from a table without deleting the table structure?', options: ['DROP TABLE', 'TRUNCATE TABLE', 'REMOVE ROW', 'ALTER TABLE'], answer: 1, explain: 'TRUNCATE empties rows while keeping schema intact.' },
    ],
  },
  {
    id: 'drive-service',
    title: 'Service IT Drive Mock (Infosys / Accenture)',
    track: 'Drive Mocks',
    durationMin: 8,
    tag: 'Service IT',
    questions: [
      { q: 'Pseudocode: sum=0; for i=1 to 5 step 2: sum += i. Final sum?', options: ['6', '9', '12', '15'], answer: 1, explain: 'Values of i are 1, 3, 5 → sum = 1 + 3 + 5 = 9.' },
      { q: 'A shop discounts a ₹1,000 item by 20%, then adds 10% tax. Final price?', options: ['₹880', '₹900', '₹920', '₹960'], answer: 0, explain: 'After 20% discount = ₹800. Add 10% (₹80) = ₹880.' },
      { q: 'Which OSI layer handles routing packets across networks?', options: ['Physical', 'Data Link', 'Network', 'Session'], answer: 2, explain: 'Network layer (Layer 3) performs IP addressing and routing.' },
      { q: 'Choose the grammatically correct sentence:', options: ['Neither of the laptops are charged.', 'Neither of the laptops is charged.', 'Neither laptop are charge.', 'None of laptop is charged.'], answer: 1, explain: '"Neither" takes a singular verb ("is").' },
      { q: 'Least privilege security means giving a user:', options: ['Full admin rights', 'Only the permissions required for their task', 'Shared passwords', 'No login'], answer: 1, explain: 'Minimizing permissions limits blast radius if an account is compromised.' },
    ],
  },
  {
    id: 'drive-product',
    title: 'Product SDE Screening Mock',
    track: 'Drive Mocks',
    durationMin: 9,
    tag: 'Product SDE',
    questions: [
      { q: 'Optimal time complexity to find two indices summing to target in an unsorted array?', options: ['O(n²)', 'O(n log n)', 'O(n) using HashMap', 'O(1)'], answer: 2, explain: 'Store seen numbers in a map to check complement in O(1) each step.' },
      { q: 'Which index structure do most relational databases use by default?', options: ['Stack', 'B-Tree / B+ Tree', 'FIFO Queue', 'Graph matrix'], answer: 1, explain: 'B+ Trees support fast equality lookups and sorted range scans.' },
      { q: 'Why do read-heavy APIs add Redis/in-memory caching?', options: ['Increase latency', 'Serve hot reads fast and reduce DB load', 'Replace backups', 'Hide bugs'], answer: 1, explain: 'Caching avoids repeated expensive database queries for frequent reads.' },
      { q: 'Which strategy keeps password storage safe after a DB leak?', options: ['Plaintext', 'Base64', 'Salted bcrypt/Argon2 hash', 'MD5 without salt'], answer: 2, explain: 'Slow salted adaptive hashes resist rainbow tables and brute-force attacks.' },
      { q: 'When solving an interview problem, what should you state BEFORE coding?', options: ['Favorite color', 'Assumptions, edge cases, approach & complexity', 'Only final syntax', 'Skip straight to loops'], answer: 1, explain: 'Clear scoping prevents wasted edits and signals senior-level engineering habits.' },
    ],
  },
  {
    id: 'drive-core',
    title: 'Core Tech Drive Mock (ECE/EEE/ME)',
    track: 'Drive Mocks',
    durationMin: 8,
    tag: 'Core Tech',
    questions: [
      { q: 'Nyquist theorem states minimum sampling rate must be:', options: ['Equal to max frequency', 'At least 2× highest signal frequency', 'Half max frequency', '10× fixed'], answer: 1, explain: 'Sampling ≥ 2·f_max prevents aliasing distortion.' },
      { q: 'Which memory loses its contents when power turns off?', options: ['Flash', 'EEPROM', 'SRAM / DRAM', 'ROM'], answer: 2, explain: 'SRAM and DRAM are volatile memories.' },
      { q: 'Heat transfer without requiring any material medium is:', options: ['Conduction', 'Convection', 'Radiation', 'Diffusion'], answer: 2, explain: 'Thermal radiation travels via electromagnetic waves.' },
      { q: 'A 10Ω and 10Ω resistor in parallel have equivalent resistance:', options: ['20Ω', '10Ω', '5Ω', '2.5Ω'], answer: 2, explain: '(10 × 10) / (10 + 10) = 5Ω.' },
      { q: 'Which logic gate outputs HIGH only when its two inputs differ?', options: ['AND', 'OR', 'XOR', 'XNOR'], answer: 2, explain: 'Exclusive OR (XOR) outputs 1 for (0,1) and (1,0).' },
    ],
  },
];

/* ---------------- Offers, Portals, Interviews, Resources ---------------- */
export interface OfferItem {
  id: string;
  title: string;
  provider: string;
  perk: string;
  validTill: string;
  link: string;
  category: 'Dev Tools' | 'AI' | 'Cloud' | 'Design';
}

export const OFFERS_LIST: OfferItem[] = [
  { id: 'gh-pack', title: 'GitHub Student Developer Pack', provider: 'GitHub Education', perk: 'Free Copilot, domain, credits, JetBrains & 70+ tools', validTill: '2027-12-31', link: 'https://education.github.com/pack', category: 'Dev Tools' },
  { id: 'jetbrains', title: 'JetBrains All Products Pack', provider: 'JetBrains', perk: 'IntelliJ, PyCharm, WebStorm & CLion free while studying', validTill: '2027-08-31', link: 'https://www.jetbrains.com/community/education/', category: 'Dev Tools' },
  { id: 'figma-edu', title: 'Figma Education Plan', provider: 'Figma', perk: 'Unlimited design files & Dev Mode free for students', validTill: '2027-06-30', link: 'https://www.figma.com/education/', category: 'Design' },
  { id: 'notion-edu', title: 'Notion Plus for Education', provider: 'Notion', perk: 'Free Plus plan with your verified college email', validTill: '2027-05-31', link: 'https://www.notion.so/product/notion-for-education', category: 'Dev Tools' },
  { id: 'azure-stu', title: 'Azure for Students', provider: 'Microsoft', perk: '$100 cloud credits with no credit card required', validTill: '2027-09-30', link: 'https://azure.microsoft.com/en-in/free/students/', category: 'Cloud' },
  { id: 'ai-student-plan', title: 'Free AI Learning & Study Plans', provider: 'Perplexity / Google One Student', perk: 'Check seasonal campus verification promos for free Pro months', validTill: '2027-03-31', link: 'https://edu.google.com/', category: 'AI' },
  { id: 'canva-edu-old', title: 'Seasonal Hackathon Cloud Voucher', provider: 'Partner Promo', perk: '₹2,500 sandbox credit for 2025 sprint cohort', validTill: '2025-11-30', link: 'https://unstop.com/', category: 'Cloud' },
];

export const JOB_PORTALS = [
  { name: 'Internshala', desc: 'Paid internships & fresher roles across India', url: 'https://internshala.com/' },
  { name: 'Unstop', desc: 'Hackathons, hiring challenges & campus competitions', url: 'https://unstop.com/' },
  { name: 'AICTE Internship', desc: 'Govt-verified internships for engineering students', url: 'https://internship.aicte-india.org/' },
  { name: 'TCS iON', desc: 'NQT tests, certifications & corporate drives', url: 'https://www.tcsion.com/' },
  { name: 'Forage', desc: 'Free virtual job simulations from top companies', url: 'https://www.theforage.com/' },
];

export const INTERVIEW_BANK = [
  { id: 'i1', company: 'TCS / Infosys', topic: 'HR', q: 'Walk me through your final year or best resume project in 60 seconds.', quizId: 'drive-tcs' },
  { id: 'i2', company: 'TCS / Infosys', topic: 'SQL', q: 'Difference between WHERE, HAVING, and GROUP BY with an example.', quizId: 'skill-cs' },
  { id: 'i3', company: 'TCS / Infosys', topic: 'OOP', q: 'Explain polymorphism vs abstraction in real code.', quizId: 'drive-tcs' },
  { id: 'i4', company: 'Amazon / Product', topic: 'DSA', q: 'Find the longest substring without repeating characters in O(n).', quizId: 'drive-product' },
  { id: 'i5', company: 'Amazon / Product', topic: 'DSA', q: 'Detect a cycle in a linked list and find where the cycle begins.', quizId: 'skill-dsa' },
  { id: 'i6', company: 'Amazon / Product', topic: 'OS', q: 'What causes a deadlock? Name the 4 Coffman conditions.', quizId: 'skill-cs' },
  { id: 'i7', company: 'Microsoft / SaaS', topic: 'CN', q: 'Explain what happens step by step when you open a URL in a browser.', quizId: 'skill-cs' },
  { id: 'i8', company: 'Microsoft / SaaS', topic: 'DBMS', q: 'ACID properties and why indexing speeds up reads but slows writes.', quizId: 'drive-product' },
  { id: 'i9', company: 'Core ECE/EEE', topic: 'Core', q: 'Difference between microcontroller and microprocessor; SPI vs I2C.', quizId: 'drive-core' },
  { id: 'i10', company: 'Core ME/CE', topic: 'Core', q: 'Explain stress-strain curve yield point and factor of safety.', quizId: 'skill-core' },
];

export const RESOURCE_LINKS = [
  { subject: 'DSA & Coding', title: 'NPTEL Design & Analysis of Algorithms', source: 'NPTEL', type: 'Video', url: 'https://nptel.ac.in/' },
  { subject: 'DSA & Coding', title: 'SWAYAM Programming & Topic Notes', source: 'SWAYAM', type: 'Notes', url: 'https://swayam.gov.in/' },
  { subject: 'OS / DBMS / CN', title: 'NPTEL Operating Systems Lectures', source: 'NPTEL', type: 'Video', url: 'https://onlinecourses.nptel.ac.in/' },
  { subject: 'OS / DBMS / CN', title: 'GATE Previous Year Question Papers', source: 'GATE Official', type: 'PYQ', url: 'https://gate2025.iitr.ac.in/' },
  { subject: 'Web & Cloud', title: 'freeCodeCamp Full-Stack Curriculum', source: 'freeCodeCamp', type: 'Course', url: 'https://www.freecodecamp.org/' },
  { subject: 'ECE / EEE Core', title: 'NPTEL Signals, Digital & Machines', source: 'NPTEL', type: 'Video', url: 'https://nptel.ac.in/' },
  { subject: 'ME / CE Core', title: 'SWAYAM Engineering Mechanics & CAD', source: 'SWAYAM', type: 'Notes', url: 'https://swayam.gov.in/' },
  { subject: 'Maths & Aptitude', title: 'NPTEL Engineering Mathematics', source: 'NPTEL', type: 'PYQ', url: 'https://nptel.ac.in/' },
];

export const HACKATHONS = [
  { name: 'Smart India Hackathon (SIH)', window: 'Aug – Dec (Annual)', prize: '₹1,00,000 per winner', url: 'https://www.sih.gov.in/' },
  { name: 'Unstop Hackathons Feed', window: 'Rolling weekly', prize: 'Cash + PPO interviews', url: 'https://unstop.com/hackathons' },
  { name: 'Flipkart GRiD', window: 'Jun – Sep (Annual)', prize: 'PPIs + prizes', url: 'https://unstop.com/' },
  { name: 'Devfolio Community Builds', window: 'Year-round', prize: 'Bounties & grants', url: 'https://devfolio.co/hackathons' },
];

export const SCHOLARSHIPS = [
  { name: 'NSP Central Sector Scheme', who: 'BTech merit students (family income criteria)', url: 'https://scholarships.gov.in/' },
  { name: 'AICTE Pragati (Girls) & Saksham', who: 'Technical degree students across India', url: 'https://www.aicte-india.org/schemes/students-development-schemes' },
  { name: 'Reliance Foundation Scholarship', who: '1st year UG engineering students', url: 'https://www.scholarships.reliancefoundation.org/' },
  { name: 'HDFC Badhte Kadam', who: 'Merit-cum-means college learners', url: 'https://www.buddy4study.com/' },
];

export const PLACEMENT_CALENDAR = [
  { month: 'Jan – Mar', title: 'Off-campus fresher drives & GATE exam', note: 'TCS NQT, Infosys SP, GATE mock window' },
  { month: 'Apr – Jun', title: 'Summer internship sprints', note: 'Apply 6–8 weeks early on Internshala & AICTE' },
  { month: 'Jul – Sep', title: 'Peak campus placement season opens', note: 'Product & IT service companies visit colleges' },
  { month: 'Oct – Dec', title: 'Phase 2 drives + SIH finals + PSU alerts', note: 'Keep resume updated & track interview feedback' },
];

export const PROJECT_IDEAS = [
  { level: 'Beginner', title: 'Campus Expense & Mess Splitter', stack: 'HTML, JS, LocalStorage' },
  { level: 'Intermediate', title: 'Placement Drive & Resume Tracker', stack: 'React, Tailwind, Supabase' },
  { level: 'Intermediate', title: 'IoT Smart Classroom Power Monitor', stack: 'ESP32, MQTT, Web Dashboard' },
  { level: 'Advanced', title: 'ATS Keyword Analyzer & Job Matcher', stack: 'TypeScript, NLP tokenization' },
];

export const RESUME_CHECKLIST = [
  'Fits strictly on 1 clean A4 page',
  'Top line: Name, Phone, Email, GitHub, LinkedIn',
  'Every bullet starts with an action verb + metric',
  'Projects include live demo or GitHub repo link',
  'No typos, tables, or heavy graphics that break ATS',
  'Exported as selectable text PDF (not a screenshot)',
];

export const PROFILE_CHECKLIST = [
  'GitHub: clear bio, pinned 3 best repos, clean READMEs',
  'GitHub: at least one live link per pinned project',
  'LinkedIn: crisp headshot + role-focused headline',
  'LinkedIn: Featured section has resume + top project',
  'LinkedIn: connected with 20+ alumni from your college',
];

export const WELLNESS_TIPS = [
  'Use the 25-minute timer, then stand up and drink water for 5 minutes.',
  'Never compare your chapter 1 with someone else’s placement post.',
  'Sleep 7 hours before exams—memory consolidation beats 3 AM cramming.',
  'Break panic into one tiny next task you can finish in 15 minutes.',
];

/* ---------------- Unlocked Roadmaps, Courses & Earn/Invest Edu ---------------- */
export const ROLE_ROADMAPS: Record<string, string[]> = {
  'SDE / Full-Stack (12 wks)': [
    'Wk 1–2: Arrays, Hashing, Two Pointers + Git workflow',
    'Wk 3–4: Linked Lists, Stacks, Queues + SQL fundamentals',
    'Wk 5–6: Trees, Graphs, BFS/DFS + React UI basics',
    'Wk 7–8: Dynamic Programming essentials + REST APIs & Auth',
    'Wk 9–10: Build & deploy 1 full-stack project with README',
    'Wk 11–12: 6 mock interviews, resume polish, 30 targeted apps',
  ],
  'Data / AI Engineer (12 wks)': [
    'Wk 1–2: Python, NumPy, Pandas & Statistics refresh',
    'Wk 3–4: SQL window functions, Joins & EDA notebooks',
    'Wk 5–6: Supervised ML models & cross-validation',
    'Wk 7–8: Feature engineering + clean portfolio dashboard',
    'Wk 9–10: Intro to LLMs, embeddings, RAG & evaluation metrics',
    'Wk 11–12: Case-study interviews + publish 2 Kaggle notebooks',
  ],
  'Core ECE / Embedded (12 wks)': [
    'Wk 1–2: C pointers, bitwise ops & memory layout',
    'Wk 3–4: Digital logic, flip-flops & FSM problems',
    'Wk 5–6: Microcontroller GPIOs, Timers, UART, SPI, I2C',
    'Wk 7–8: Sensor integration mini-project + schematics',
    'Wk 9–10: Signals basics & PCB review checklist',
    'Wk 11–12: Core interview drills + GATE formula sheet',
  ],
  'GATE / PSU Backup (12 wks)': [
    'Wk 1–2: Syllabus map, weightage audit & Engineering Maths',
    'Wk 3–4: Core Subject 1 & 2 theory + PYQ batch',
    'Wk 5–6: Core Subject 3 & 4 + short formula notebook',
    'Wk 7–8: General Aptitude daily 30-minute drills',
    'Wk 9–10: Topic-wise tests & error log review',
    'Wk 11–12: Full 3-hour mock exams under timer',
  ],
};

export const CURATED_COURSES = [
  { goal: 'DSA', branch: 'CSE / IT', title: 'Programming, Data Structures & Algorithms', platform: 'NPTEL', url: 'https://nptel.ac.in/' },
  { goal: 'Web Dev', branch: 'All', title: 'Responsive Web Design & JS Algorithms', platform: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' },
  { goal: 'AI/ML', branch: 'CSE / AI/ML', title: 'Machine Learning Specialization (Audit free)', platform: 'Coursera', url: 'https://www.coursera.org/' },
  { goal: 'Cloud', branch: 'All', title: 'Cloud Computing Essentials', platform: 'SWAYAM', url: 'https://swayam.gov.in/' },
  { goal: 'Core', branch: 'ECE / EEE / ME', title: 'Embedded Systems & Control Engineering', platform: 'NPTEL', url: 'https://onlinecourses.nptel.ac.in/' },
];

export const EARN_AND_INVEST = {
  earning: [
    { idea: 'Paid Internships (Internshala / AICTE)', range: '₹5,000 – ₹25,000 / mo', note: 'Start with 3-month remote roles in content, QA, web, or CAD.' },
    { idea: 'Freelance Web / Video / Notes Design', range: '₹3,000 – ₹15,000 / project', note: 'Build 2 sample demos first; invoice clearly before starting.' },
    { idea: 'Campus Tutoring & Lab Mentoring', range: '₹2,000 – ₹8,000 / mo', note: 'Teach junior batches coding, Maths, or exam prep.' },
    { idea: 'Ethical Reselling (books, calc, gear)', range: '₹1,000 – ₹5,000 / sem', note: 'Buy/sell used textbooks and hardware kits within campus.' },
  ],
  investing: [
    { title: 'Emergency Buffer First', body: 'Keep 3–6 months of hostel/living expenses in a basic savings account before investing.' },
    { title: 'What is a SIP?', body: 'Systematic Investment Plan puts a fixed amount monthly into a mutual fund to average out price swings.' },
    { title: 'What is an Index Fund?', body: 'A low-cost fund that tracks a broad market basket (like Nifty 50) instead of guessing single stocks.' },
    { title: 'Avoid Scams & Tips', body: 'Skip Telegram stock tips, F&O gambling, and "double money" apps during college.' },
  ],
};

export const createDefaultState = (): AppState => {
  const plusDays = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  return {
    onboarded: false,
    name: '',
    year: '2',
    branch: 'CSE',
    theme: 'dark',
    subjects: [
      {
        id: uid('sub'),
        name: 'Data Structures & Algorithms',
        notes: 'Revise sliding window, recursion trees, and BFS/DFS before mid-sem.',
        checklist: [
          { id: uid('ck'), text: 'Arrays & Hashing notes', done: true },
          { id: uid('ck'), text: 'Linked List & Stack problems', done: false },
          { id: uid('ck'), text: 'Solve 2 previous year papers', done: false },
        ],
      },
    ],
    tasks: [
      { id: uid('tsk'), title: 'Update 1-page resume PDF', dueDate: plusDays(5), kind: 'deadline', done: false },
      { id: uid('tsk'), title: 'Take Quant Aptitude Sprint', dueDate: plusDays(2), kind: 'study', done: false },
      { id: uid('tsk'), title: 'Internal exam revision', dueDate: plusDays(12), kind: 'exam', done: false },
    ],
    timetable: [
      { id: uid('tt'), day: 'Mon', time: '09:00', label: 'Core Lecture' },
      { id: uid('tt'), day: 'Tue', time: '18:30', label: 'DSA Practice (60m)' },
      { id: uid('tt'), day: 'Thu', time: '19:00', label: 'Project Build' },
      { id: uid('tt'), day: 'Sat', time: '10:30', label: 'Mock Test & Review' },
    ],
    quickNotes: 'Keep one 25-minute focus block daily—small steady steps beat cramming.',
    streak: {
      count: 1,
      freezes: 1,
      lastActiveDate: todayISO(),
      weekDots: [todayISO()],
      focusMinutesToday: 0,
    },
    coursesFinished: 0,
    savedOffers: ['gh-pack'],
    savedNews: ['ai-1'],
    readNews: [],
    jobs: [
      {
        id: uid('job'),
        company: 'TCS / Infosys',
        role: 'Software Intern',
        link: 'https://internshala.com/',
        status: 'Saved',
        notes: 'Check Company Skill Adviser and run TCS NQT mini-mock.',
        saved: true,
        updatedAt: todayISO(),
      },
    ],
    checkedInterviews: [],
    checkedResume: ['Fits strictly on 1 clean A4 page'],
    checkedProfiles: [],
    checkedSkills: {},
    checkedCompanySkills: {},
    testHistory: [],
    activityLog: [],
    autoTrackTasks: true,
    resume: {
      fullName: '',
      email: '',
      phone: '',
      location: 'India',
      linkedin: '',
      github: '',
      summary: 'BTech student building practical projects and preparing for engineering internships.',
      education: 'B.Tech — Your College Name (2024 – 2028) · CGPA: 8.2/10',
      skills: 'C, Python, JavaScript, SQL, Git, Data Structures',
      projects: 'Campus Notes Tracker — Built a responsive web app to organize subjects, notes, and exam checklists.',
      experience: '',
      achievements: 'Participated in college hackathon · Active problem solver',
      template: 'classic',
    },
    seenDots: {
      offers: true,
      jobs: true,
    },
  };
};

export function computeReadiness(state: AppState): { score: number; breakdown: { label: string; pct: number }[] } {
  const totalChecks = state.subjects.reduce((acc, s) => acc + s.checklist.length, 0);
  const doneChecks = state.subjects.reduce((acc, s) => acc + s.checklist.filter((c) => c.done).length, 0);
  const examPct = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;
  const appsSent = state.jobs.filter((j) => j.status !== 'Saved').length;
  const appPct = Math.min(100, appsSent * 20);
  const resumePct = Math.round((state.checkedResume.length / RESUME_CHECKLIST.length) * 100);
  const interviewPct = Math.min(100, Math.round((state.checkedInterviews.length / INTERVIEW_BANK.length) * 100));
  const avgTestPct = state.testHistory.length
    ? Math.round(state.testHistory.reduce((acc, t) => acc + t.pct, 0) / state.testHistory.length)
    : 0;
  const streakPct = Math.min(100, state.streak.count * 10);

  const score = Math.round(
    examPct * 0.2 + appPct * 0.15 + resumePct * 0.15 + interviewPct * 0.15 + avgTestPct * 0.2 + streakPct * 0.15
  );
  return {
    score,
    breakdown: [
      { label: 'Exams prepared', pct: examPct },
      { label: 'Mock test avg', pct: avgTestPct },
      { label: 'Applications sent', pct: appPct },
      { label: 'Resume checklist', pct: resumePct },
      { label: 'Mock interviews', pct: interviewPct },
      { label: 'Consistency streak', pct: streakPct },
    ],
  };
}
