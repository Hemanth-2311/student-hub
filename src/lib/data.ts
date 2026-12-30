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
export type OfferCategory =
  | 'Dev & Code'
  | 'AI'
  | 'Cloud'
  | 'Design & CAD'
  | 'Learning'
  | 'Hardware'
  | 'Travel'
  | 'Food & Dining'
  | 'Streaming'
  | 'Fashion & Care'
  | 'Banking & Aid'
  | 'Discount Hubs';

export const OFFER_CATEGORIES: OfferCategory[] = [
  'Dev & Code',
  'AI',
  'Cloud',
  'Design & CAD',
  'Learning',
  'Hardware',
  'Travel',
  'Food & Dining',
  'Streaming',
  'Fashion & Care',
  'Banking & Aid',
  'Discount Hubs',
];

export interface OfferItem {
  id: string;
  title: string;
  provider: string;
  perk: string;
  verify: string;
  tip?: string;
  validTill: string; // 'Ongoing' or 'YYYY-MM-DD'
  link: string;
  category: OfferCategory;
}

export const isOfferExpired = (validTill: string): boolean => {
  if (!validTill || validTill.toLowerCase() === 'ongoing') return false;
  return daysLeft(validTill) < 0;
};

export const OFFERS_LIST: OfferItem[] = [
  /* --- Dev & Code --- */
  {
    id: 'gh-pack',
    title: 'GitHub Student Developer Pack',
    provider: 'GitHub Education',
    perk: 'GitHub Pro, Copilot Student, free domains, cloud & DB credits, and 100+ developer tools bundled free.',
    verify: 'College email or ID / fee receipt',
    tip: 'Claim this first — it unlocks several other dev offers below.',
    validTill: 'Ongoing',
    link: 'https://education.github.com/pack',
    category: 'Dev & Code',
  },
  {
    id: 'jetbrains',
    title: 'JetBrains All Products Pack',
    provider: 'JetBrains',
    perk: 'Free IntelliJ IDEA, PyCharm, WebStorm, CLion, GoLand & DataGrip licenses while enrolled.',
    verify: 'Institute email or GitHub Pack',
    tip: 'Renew free every year until graduation.',
    validTill: 'Ongoing',
    link: 'https://www.jetbrains.com/community/education/',
    category: 'Dev & Code',
  },
  {
    id: 'ms365-edu',
    title: 'Microsoft 365 Education',
    provider: 'Microsoft',
    perk: 'Free access to Word, Excel, PowerPoint, OneNote & Teams via participating Indian colleges.',
    verify: 'Institutional .edu / .ac.in email',
    validTill: 'Ongoing',
    link: 'https://www.microsoft.com/en-in/education/products/office',
    category: 'Dev & Code',
  },
  {
    id: 'notion-edu',
    title: 'Notion Plus for Education',
    provider: 'Notion',
    perk: 'Free Plus plan with unlimited file uploads, blocks, and databases for notes & project planning.',
    verify: 'Verified college email',
    validTill: 'Ongoing',
    link: 'https://www.notion.so/product/notion-for-education',
    category: 'Dev & Code',
  },
  {
    id: 'postman-stu',
    title: 'Postman Student Expert Program',
    provider: 'Postman',
    perk: 'Free API Fundamentals training, hands-on badge & resume-ready Student Expert certification.',
    verify: 'Open to students',
    validTill: 'Ongoing',
    link: 'https://www.postman.com/student-program/',
    category: 'Dev & Code',
  },
  {
    id: 'namecheap-me',
    title: 'Namecheap Free .me Domain',
    provider: 'Namecheap Education',
    perk: '1-year free .me domain registration + SSL certificate for your portfolio or hackathon project.',
    verify: 'GitHub Student Pack',
    tip: 'Turn off auto-renew after Year 1 if you do not plan to keep paying.',
    validTill: 'Ongoing',
    link: 'https://nc.me/',
    category: 'Dev & Code',
  },
  {
    id: 'mongodb-stu',
    title: 'MongoDB Atlas Student Credits',
    provider: 'MongoDB',
    perk: 'Free M0 cluster plus bonus Atlas credits and free certification exam voucher via GitHub Pack.',
    verify: 'GitHub Student Pack',
    validTill: 'Ongoing',
    link: 'https://www.mongodb.com/atlas/database',
    category: 'Dev & Code',
  },
  {
    id: 'overleaf-edu',
    title: 'Overleaf LaTeX Student Plans',
    provider: 'Overleaf',
    perk: 'Free LaTeX editor for final-year thesis/IEEE papers; check if your college includes campus Pro.',
    verify: 'College email (check campus tier)',
    validTill: 'Ongoing',
    link: 'https://www.overleaf.com/user/subscription/plans',
    category: 'Dev & Code',
  },

  /* --- AI --- */
  {
    id: 'gh-copilot',
    title: 'GitHub Copilot Student',
    provider: 'GitHub',
    perk: '100% free AI coding assistant, completions, and editor chat while your student status is active.',
    verify: 'GitHub Education approval',
    validTill: 'Ongoing',
    link: 'https://github.com/features/copilot',
    category: 'AI',
  },
  {
    id: 'gemini-student',
    title: 'Google Gemini AI Student Plan',
    provider: 'Google',
    perk: 'Check seasonal 1-year free student promos on eligible Google AI plans for study, research & coding.',
    verify: 'Student verification (regional)',
    tip: 'Set a reminder before any trial renewal date.',
    validTill: 'Ongoing',
    link: 'https://gemini.google/students/',
    category: 'AI',
  },
  {
    id: 'perplexity-edu',
    title: 'Perplexity Education Pro',
    provider: 'Perplexity',
    perk: 'Discounted Pro research plan for students via SheerID (plus periodic telecom partner promos in India).',
    verify: 'SheerID verification',
    tip: 'Also check active Airtel/carrier bundles before paying.',
    validTill: 'Ongoing',
    link: 'https://www.perplexity.ai/',
    category: 'AI',
  },
  {
    id: 'cursor-stu',
    title: 'Cursor Hobby & Student Access',
    provider: 'Cursor',
    perk: 'Free Hobby coding tier for everyone; check live regional student Pro eligibility with your college email.',
    verify: 'College email (availability varies)',
    validTill: 'Ongoing',
    link: 'https://www.cursor.com/students',
    category: 'AI',
  },

  /* --- Cloud --- */
  {
    id: 'azure-stu',
    title: 'Microsoft Azure for Students',
    provider: 'Microsoft Azure',
    perk: '$100 cloud credits for 12 months plus always-free core services — no credit card required.',
    verify: 'College email or GitHub Pack',
    tip: 'Renewable yearly while enrolled.',
    validTill: 'Ongoing',
    link: 'https://azure.microsoft.com/en-in/free/students/',
    category: 'Cloud',
  },
  {
    id: 'aws-educate',
    title: 'AWS Educate',
    provider: 'Amazon Web Services',
    perk: 'Free self-paced cloud courses, hands-on AWS console labs & digital badges with no credit card needed.',
    verify: 'Student signup (no card)',
    validTill: 'Ongoing',
    link: 'https://aws.amazon.com/education/awseducate/',
    category: 'Cloud',
  },
  {
    id: 'gcp-free',
    title: 'Google Cloud Free Tier & Badges',
    provider: 'Google Cloud',
    perk: 'Always-free micro cloud tier plus seasonal Student Arcade / Cloud Skills Boost lab credit programs.',
    verify: 'Google account',
    validTill: 'Ongoing',
    link: 'https://cloud.google.com/free',
    category: 'Cloud',
  },
  {
    id: 'docker-free',
    title: 'Docker Personal & Open-Source Tools',
    provider: 'Docker',
    perk: 'Free Docker Personal tier for learning containers, Compose, and deploying academic projects locally.',
    verify: 'Open to students',
    validTill: 'Ongoing',
    link: 'https://www.docker.com/pricing/',
    category: 'Cloud',
  },
  {
    id: 'canva-edu-old',
    title: 'Seasonal Hackathon Cloud Voucher',
    provider: 'Partner Promo',
    perk: '₹2,500 sandbox credit for the 2025 sprint cohort (kept visible as an expired archive sample).',
    verify: 'Cohort code',
    validTill: '2025-11-30',
    link: 'https://unstop.com/',
    category: 'Cloud',
  },

  /* --- Design & CAD --- */
  {
    id: 'autodesk-edu',
    title: 'Autodesk Education Suite',
    provider: 'Autodesk',
    perk: 'Free 1-year renewable licenses for AutoCAD, Fusion 360, Revit, Maya & Inventor (must-have for ME/CE/EEE).',
    verify: 'College ID / fee receipt',
    validTill: 'Ongoing',
    link: 'https://www.autodesk.com/education/edu-software/overview',
    category: 'Design & CAD',
  },
  {
    id: 'figma-edu',
    title: 'Figma Education Plan',
    provider: 'Figma',
    perk: 'Free Professional plan with unlimited files, FigJam whiteboards & Dev Mode inspection.',
    verify: 'School email / enrollment proof',
    validTill: 'Ongoing',
    link: 'https://www.figma.com/education/',
    category: 'Design & CAD',
  },
  {
    id: 'adobe-cc-stu',
    title: 'Adobe Creative Cloud Student',
    provider: 'Adobe India',
    perk: 'Over 60% off Photoshop, Premiere Pro, Illustrator, After Effects & Acrobat for students.',
    verify: 'SheerID / college email',
    tip: 'Compare annual prepaid vs monthly commitment before checkout.',
    validTill: 'Ongoing',
    link: 'https://www.adobe.com/in/creativecloud/buy/students.html',
    category: 'Design & CAD',
  },
  {
    id: 'canva-edu',
    title: 'Canva for Education',
    provider: 'Canva',
    perk: 'Free premium templates & design features for eligible institutions and verified campus programs.',
    verify: 'Institutional eligibility',
    validTill: 'Ongoing',
    link: 'https://www.canva.com/education/',
    category: 'Design & CAD',
  },
  {
    id: 'miro-edu',
    title: 'Miro Education Plan',
    provider: 'Miro',
    perk: 'Free collaborative team whiteboard workspace for system design diagrams & group projects.',
    verify: 'College email (intake may vary)',
    validTill: 'Ongoing',
    link: 'https://miro.com/education/',
    category: 'Design & CAD',
  },

  /* --- Learning --- */
  {
    id: 'nptel-free',
    title: 'NPTEL Free Courses & Exam Waivers',
    provider: 'IITs / IISc (Govt)',
    perk: 'All engineering video lectures free. SC/ST & eligible local-chapter learners can get exam fee waivers.',
    verify: 'Category proof / college chapter',
    validTill: 'Ongoing',
    link: 'https://nptel.ac.in/',
    category: 'Learning',
  },
  {
    id: 'swayam-free',
    title: 'SWAYAM Credit-Transfer Courses',
    provider: 'Ministry of Education',
    perk: 'Free national MOOCs across CS, Core, Maths & Management with optional university credit transfer.',
    verify: 'Free signup',
    validTill: 'Ongoing',
    link: 'https://swayam.gov.in/',
    category: 'Learning',
  },
  {
    id: 'coursera-aid',
    title: 'Coursera Financial Aid & Free Audit',
    provider: 'Coursera',
    perk: 'Audit most courses free, or apply for Financial Aid for steep discounts / waivers on certificates.',
    verify: 'In-app Financial Aid form',
    tip: 'Click "Financial aid available" on the course page — review takes ~15 days.',
    validTill: 'Ongoing',
    link: 'https://www.coursera.org/',
    category: 'Learning',
  },
  {
    id: 'matlab-onramp',
    title: 'MATLAB & Simulink Onramp',
    provider: 'MathWorks',
    perk: 'Free interactive browser-based courses for MATLAB, Simulink, Control Systems & Signal Processing.',
    verify: 'Free MathWorks account',
    validTill: 'Ongoing',
    link: 'https://matlabacademy.mathworks.com/',
    category: 'Learning',
  },
  {
    id: 'ndli-free',
    title: 'National Digital Library of India',
    provider: 'IIT Kharagpur / Govt',
    perk: 'Free digital textbooks, GATE/university PYQs, theses & engineering journals in one portal.',
    verify: 'Free student registration',
    validTill: 'Ongoing',
    link: 'https://ndl.education.gov.in/',
    category: 'Learning',
  },
  {
    id: 'forage-sims',
    title: 'Forage Virtual Job Simulations',
    provider: 'Forage',
    perk: 'Free self-paced industry task simulations from top tech & consulting firms with completion certs.',
    verify: 'Open to all',
    validTill: 'Ongoing',
    link: 'https://www.theforage.com/',
    category: 'Learning',
  },

  /* --- Hardware --- */
  {
    id: 'apple-edu-in',
    title: 'Apple Education Store India',
    provider: 'Apple India',
    perk: 'Education pricing on MacBooks, iPads & AppleCare+, plus seasonal Back-to-School accessory bundles.',
    verify: 'UNiDAYS verification',
    tip: 'Best window is usually Jun–Sep for bundled AirPods / Pencil promos.',
    validTill: 'Ongoing',
    link: 'https://www.apple.com/in-edu/store',
    category: 'Hardware',
  },
  {
    id: 'samsung-edu-in',
    title: 'Samsung Student+ Advantage',
    provider: 'Samsung India',
    perk: 'Extra student discounts across Galaxy Books, tabs, phones, monitors & watches with no-cost EMI.',
    verify: 'College email / UNiDAYS',
    tip: 'Combine with eligible bank cashback for maximum savings.',
    validTill: 'Ongoing',
    link: 'https://www.samsung.com/in/multistore/campus/',
    category: 'Hardware',
  },
  {
    id: 'lenovo-edu-in',
    title: 'Lenovo Education Store India',
    provider: 'Lenovo India',
    perk: 'Extra student savings on IdeaPad, ThinkPad, Legion laptops & tablets plus discounted ADP warranty.',
    verify: 'SheerID / UNiDAYS',
    validTill: 'Ongoing',
    link: 'https://www.lenovo.com/in/en/d/deals/education/',
    category: 'Hardware',
  },
  {
    id: 'dell-edu-in',
    title: 'Dell India Education Discounts',
    provider: 'Dell India',
    perk: 'Special student laptop bundles, accessory markdowns & education pricing on Inspiron/XPS ranges.',
    verify: 'College email / ID',
    validTill: 'Ongoing',
    link: 'https://www.dell.com/en-in/shop/dell-packet/cp/education-discounts-in',
    category: 'Hardware',
  },
  {
    id: 'hp-edu-in',
    title: 'HP Student Store India',
    provider: 'HP India',
    perk: 'Student pricing, warranty extensions & accessory combos on Pavilion, Victus & Envy laptops.',
    verify: 'College ID / SheerID',
    validTill: 'Ongoing',
    link: 'https://www.hp.com/in-en/shop/students',
    category: 'Hardware',
  },
  {
    id: 'asus-edu-in',
    title: 'ASUS Education Store India',
    provider: 'ASUS India',
    perk: 'Periodic campus promotions & extended warranty offers on VivoBook, ZenBook & ROG laptops.',
    verify: 'College ID / student promo',
    validTill: 'Ongoing',
    link: 'https://in.store.asus.com/',
    category: 'Hardware',
  },
  {
    id: 'acer-edu-in',
    title: 'Acer India Education Store',
    provider: 'Acer India',
    perk: 'Student offers on Aspire, Swift & Nitro laptops plus monitor bundles.',
    verify: 'College email / ID',
    validTill: 'Ongoing',
    link: 'https://store.acer.com/en-in/',
    category: 'Hardware',
  },

  /* --- Travel --- */
  {
    id: 'irctc-concession',
    title: 'Indian Railways Concession & MST',
    provider: 'Indian Railways',
    perk: 'Up to 50% concession (75% SC/ST) in Second/Sleeper for hometown/study tours + subsidized daily MST passes.',
    verify: 'Stamped college form at PRS counter',
    tip: 'Not bookable online on IRCTC — carry the signed Principal/HOD form to a reservation counter.',
    validTill: 'Ongoing',
    link: 'https://www.indianrail.gov.in/',
    category: 'Travel',
  },
  {
    id: 'airindia-stu',
    title: 'Air India Student Fare',
    provider: 'Air India',
    perk: 'Up to 10% off base fare (domestic & intl), +10 kg extra baggage & 1 free date change (fare diff applies).',
    verify: 'Student ID / APAAR ID at check-in',
    validTill: 'Ongoing',
    link: 'https://www.airindia.com/in/en/book/special-offers/student-discount.html',
    category: 'Travel',
  },
  {
    id: 'indigo-stu',
    title: 'IndiGo Student Fare',
    provider: 'IndiGo',
    perk: 'Up to 10% off domestic base fare, +10 kg extra check-in baggage & reduced/zero change fees per fare rules.',
    verify: 'College ID / ISIC at counter',
    validTill: 'Ongoing',
    link: 'https://www.goindigo.in/add-on-services/student-discount.html',
    category: 'Travel',
  },
  {
    id: 'abhibus-stu',
    title: 'AbhiBus Student Pass',
    provider: 'AbhiBus × UNiDAYS',
    perk: 'Up to 20% off first booking and flat 10% off subsequent eligible bus rides (up to 20 trips/year).',
    verify: 'UNiDAYS verification',
    validTill: 'Ongoing',
    link: 'https://www.abhibus.com/',
    category: 'Travel',
  },
  {
    id: 'redbus-stu',
    title: 'redBus Student Offers',
    provider: 'redBus',
    perk: 'Seasonal student promo codes and wallet cashback drops on private intercity bus routes.',
    verify: 'Check active app offer tab',
    validTill: 'Ongoing',
    link: 'https://www.redbus.in/',
    category: 'Travel',
  },

  /* --- Food & Dining --- */
  {
    id: 'swiggy-stu',
    title: 'Swiggy Student Rewards',
    provider: 'Swiggy India',
    perk: 'Campus-only meal deals, delivery discounts, trial One/One Lite perks & extra Dineout restaurant savings.',
    verify: 'College email or ID in Swiggy app',
    tip: 'Open Swiggy → search "Student Rewards" to check if your campus is active.',
    validTill: 'Ongoing',
    link: 'https://www.swiggy.com/',
    category: 'Food & Dining',
  },

  /* --- Streaming --- */
  {
    id: 'spotify-stu',
    title: 'Spotify Premium Student India',
    provider: 'Spotify',
    perk: '50% off monthly Premium (~₹69/mo; exact pricing varies with promos) with ad-free music & downloads.',
    verify: 'SheerID (annual renewal)',
    validTill: 'Ongoing',
    link: 'https://www.spotify.com/in-en/student/',
    category: 'Streaming',
  },
  {
    id: 'youtube-stu',
    title: 'YouTube Premium Student India',
    provider: 'YouTube',
    perk: 'Discounted plan (~₹79/mo) with ad-free lectures/videos, background play & YouTube Music.',
    verify: 'SheerID (annual renewal)',
    tip: 'Great for listening to NPTEL/GATE lectures with screen locked.',
    validTill: 'Ongoing',
    link: 'https://www.youtube.com/premium/student',
    category: 'Streaming',
  },
  {
    id: 'amazon-prime-note',
    title: 'Amazon Prime India (Youth Status Note)',
    provider: 'Amazon India',
    perk: 'The old 50% Prime Youth cashback has largely been phased out — compare Prime Lite & sale offers instead.',
    verify: 'Open to all (no active Youth cashback)',
    validTill: 'Ongoing',
    link: 'https://www.amazon.in/amazonprime',
    category: 'Streaming',
  },

  /* --- Fashion & Care --- */
  {
    id: 'myntra-unidays',
    title: 'Myntra Student Discount',
    provider: 'Myntra × UNiDAYS',
    perk: 'Extra student coupon markdowns (commonly up to ~15% off eligible fashion & interview-wear styles).',
    verify: 'UNiDAYS India',
    validTill: 'Ongoing',
    link: 'https://www.myunidays.com/IN/en-IN',
    category: 'Fashion & Care',
  },
  {
    id: 'sportswear-unidays',
    title: 'Adidas, Puma, Nike & Reebok Student Codes',
    provider: 'UNiDAYS India',
    perk: 'Standing student codes (typically 12%–15% off select items) for campus shoes, bags & sportswear.',
    verify: 'UNiDAYS India',
    tip: 'Check stackability during End of Season Sales.',
    validTill: 'Ongoing',
    link: 'https://www.myunidays.com/IN/en-IN',
    category: 'Fashion & Care',
  },
  {
    id: 'crocs-unidays',
    title: 'Crocs Student Extra Off',
    provider: 'Crocs × UNiDAYS',
    perk: 'Extra percentage off (commonly ~5% stackable) on eligible hostel/campus footwear.',
    verify: 'UNiDAYS India',
    validTill: 'Ongoing',
    link: 'https://www.myunidays.com/IN/en-IN',
    category: 'Fashion & Care',
  },
  {
    id: 'lenskart-stu',
    title: 'Lenskart Student & Eyewear Deals',
    provider: 'Lenskart',
    perk: 'Compare Student Beans vouchers with Lenskart Gold/Hustlr pricing for blue-light & power glasses.',
    verify: 'Student Beans or app membership',
    validTill: 'Ongoing',
    link: 'https://www.lenskart.com/',
    category: 'Fashion & Care',
  },

  /* --- Banking & Aid --- */
  {
    id: 'pm-vidyalaxmi',
    title: 'PM-Vidyalaxmi Education Loan Portal',
    provider: 'Govt of India',
    perk: 'Single national portal for collateral-free / merit-based education loans & interest subvention info.',
    verify: 'Admission letter & KYC',
    validTill: 'Ongoing',
    link: 'https://pmvidyalaxmi.co.in/',
    category: 'Banking & Aid',
  },
  {
    id: 'sbi-scholar',
    title: 'SBI Scholar & Student Accounts',
    provider: 'State Bank of India',
    perk: 'Preferential education loans for eligible institutes plus zero/low-balance youth savings options.',
    verify: 'Institute admission proof & KYC',
    validTill: 'Ongoing',
    link: 'https://www.sbi.co.in/web/personal-banking/loans/education-loan',
    category: 'Banking & Aid',
  },
  {
    id: 'nsp-scholarships',
    title: 'National Scholarship Portal (NSP)',
    provider: 'Govt of India',
    perk: 'Central & state scholarships for merit, minority, SC/ST/OBC & income-eligible BTech students.',
    verify: 'Aadhaar, income cert & college bonafide',
    validTill: 'Ongoing',
    link: 'https://scholarships.gov.in/',
    category: 'Banking & Aid',
  },
  {
    id: 'aicte-schemes',
    title: 'AICTE Pragati, Saksham & Swanath',
    provider: 'AICTE',
    perk: 'Official technical-degree scholarships for girls (Pragati), differently-abled & eligible students.',
    verify: 'Apply via NSP during open window',
    validTill: 'Ongoing',
    link: 'https://www.aicte-india.org/schemes/students-development-schemes',
    category: 'Banking & Aid',
  },

  /* --- Discount Hubs --- */
  {
    id: 'unidays-in',
    title: 'UNiDAYS India',
    provider: 'UNiDAYS',
    perk: 'Free verification hub unlocking codes for Apple, Samsung, Myntra, AbhiBus, Adidas, Puma, Nike & more.',
    verify: 'College email or ID card',
    validTill: 'Ongoing',
    link: 'https://www.myunidays.com/IN/en-IN',
    category: 'Discount Hubs',
  },
  {
    id: 'sheerid-hub',
    title: 'SheerID Verification Hub',
    provider: 'SheerID',
    perk: 'Powers instant student status checks for Spotify, YouTube, Lenovo, Perplexity, Adobe & global brands.',
    verify: 'College email / enrollment doc',
    validTill: 'Ongoing',
    link: 'https://www.sheerid.com/shoppers/',
    category: 'Discount Hubs',
  },
  {
    id: 'isic-india',
    title: 'ISIC India Student Identity Card',
    provider: 'ISIC',
    perk: 'Internationally recognized digital/physical student ID accepted for travel, software & abroad perks.',
    verify: 'Enrollment proof (paid card fee)',
    tip: 'Useful if your college lacks an official .ac.in email or for international travel.',
    validTill: 'Ongoing',
    link: 'https://www.isic.co.in/',
    category: 'Discount Hubs',
  },
  {
    id: 'buddy4study',
    title: 'Buddy4Study Scholarship & Deals Hub',
    provider: 'Buddy4Study',
    perk: 'Tracks 60+ Indian corporate/private scholarships and student brand discounts in one place.',
    verify: 'Free signup',
    validTill: 'Ongoing',
    link: 'https://www.buddy4study.com/',
    category: 'Discount Hubs',
  },
];

export const OFFER_PRO_TIPS: string[] = [
  'Keep one clean PDF of your college ID card and current-semester fee receipt — accepted by GitHub Education, Autodesk, and Indian airlines.',
  'Activate your official .ac.in / .edu email first; it unlocks fast approvals on JetBrains, Figma, Notion, Microsoft 365, and Azure.',
  'Claim the GitHub Student Developer Pack before individual tools — it unlocks Copilot, Namecheap .me, MongoDB credits, and JetBrains.',
  'For train concessions and daily MST passes, get a signed/stamped Student Concession Form from college and visit a Railways PRS counter.',
  'Stack UNiDAYS or SheerID codes on top of festive or bank sales, and double-check checkout totals before paying.',
  'Set a calendar reminder 3 days before any promotional trial renewal (AI or streaming plans) so auto-billing never catches you off guard.',
];

export type OpportunityTrack = 'No Interview' | 'Assessment / Test' | 'Freelancing';

export interface JobPortalItem {
  id: string;
  name: string;
  track: OpportunityTrack;
  payModel: string;
  howToEnter: string;
  desc: string;
  url: string;
  quizId?: string;
}

export const JOB_PORTALS: JobPortalItem[] = [
  /* --- No Interview / Direct Enroll --- */
  {
    id: 'op-forage',
    name: 'Forage Virtual Job Simulations',
    track: 'No Interview',
    payModel: 'Free · Unpaid Simulation',
    howToEnter: 'Direct signup · Zero interview',
    desc: 'Self-paced task simulations from JPMorgan, Accenture, KPMG & more with verifiable completion certificates.',
    url: 'https://www.theforage.com/',
  },
  {
    id: 'op-infy-spring',
    name: 'Infosys Springboard Virtual Internships',
    track: 'No Interview',
    payModel: 'Free · Project Certificate',
    howToEnter: 'Finish prerequisite module · No multi-round interview',
    desc: 'Batch-based virtual tech internships for Indian college students completing required free learning tracks.',
    url: 'https://infyspringboard.onwingspan.com/',
  },
  {
    id: 'op-tcs-ion',
    name: 'TCS iON Remote Internships',
    track: 'No Interview',
    payModel: 'Free & Paid Tracks',
    howToEnter: 'Direct enrollment (check track fee)',
    desc: 'Guided remote project internships, Career Edge certs & corporate assessment prep by TCS.',
    url: 'https://learning.tcsionhub.in/iDH/India/',
  },
  {
    id: 'op-smartinternz',
    name: 'SmartInternz Guided Virtual Internships',
    track: 'No Interview',
    payModel: 'Free Cohorts & Guided Tracks',
    howToEnter: 'Direct registration · Project-based',
    desc: 'Academic-credit virtual internships aligned with Salesforce, ServiceNow & IBM partner tracks.',
    url: 'https://smartinternz.com/',
  },
  {
    id: 'op-skilldzire',
    name: 'SkillDzire (AICTE-Recognized)',
    track: 'No Interview',
    payModel: 'Check Free vs Paid Training',
    howToEnter: 'Direct enrollment · Project submission',
    desc: 'Short-term & semester engineering internships across CSE, ECE, EEE, ME & CE.',
    url: 'https://skilldzire.com/',
  },
  {
    id: 'op-gssoc',
    name: 'GirlScript Summer of Code (GSSoC)',
    track: 'No Interview',
    payModel: 'Free · Open Source',
    howToEnter: 'Direct contributor signup · Mentor-led',
    desc: 'India’s large open-source & AI builder program with real GitHub PRs and contributor certificates.',
    url: 'https://gssoc.girlscript.org/',
  },
  {
    id: 'op-hacktoberfest',
    name: 'Hacktoberfest Open Source',
    track: 'No Interview',
    payModel: 'Free · Global Event',
    howToEnter: 'Open to all · Submit PRs (Oct)',
    desc: 'Annual open-source contribution sprint giving beginners real GitHub experience without interviews.',
    url: 'https://hacktoberfest.com/',
  },
  {
    id: 'op-aicte',
    name: 'AICTE Internship Portal',
    track: 'No Interview',
    payModel: 'Stipend & Unpaid Govt Listings',
    howToEnter: 'Direct apply (varies by listing)',
    desc: 'Govt-verified virtual, corporate & MSME internships; filter for direct/task-based shortlisting.',
    url: 'https://internship.aicte-india.org/',
  },

  /* --- Assessment / Test-Based --- */
  {
    id: 'op-unstop',
    name: 'Unstop Hiring Challenges',
    track: 'Assessment / Test',
    payModel: 'Stipend · PPI / PPO',
    howToEnter: 'Online quiz, coding or case round',
    desc: 'Primary Indian hub for corporate hackathons, assessment-based internships & campus competitions.',
    url: 'https://unstop.com/',
    quizId: 'apt-quant',
  },
  {
    id: 'op-codevita',
    name: 'TCS CodeVita',
    track: 'Assessment / Test',
    payModel: 'Full-Time / Drive Pathway',
    howToEnter: 'Online coding contest',
    desc: 'TCS’s flagship global programming competition used to fast-track top coders into Ninja/Digital/Prime.',
    url: 'https://codevita.tcsapps.com/',
    quizId: 'drive-tcs',
  },
  {
    id: 'op-hackwithinfy',
    name: 'Infosys HackWithInfy',
    track: 'Assessment / Test',
    payModel: 'Paid Internship / PPI',
    howToEnter: 'National coding round',
    desc: 'Annual BTech coding contest offering Specialist Programmer & Power Programmer opportunities.',
    url: 'https://www.infosys.com/careers/hackwithinfy.html',
    quizId: 'drive-service',
  },
  {
    id: 'op-grid',
    name: 'Flipkart GRiD',
    track: 'Assessment / Test',
    payModel: 'Paid Internship / PPO',
    howToEnter: 'Online quiz + coding challenge',
    desc: 'Flagship engineering campus challenge across SDE, AI & Robotics with direct internship pathways.',
    url: 'https://www.flipkartcareers.com/',
    quizId: 'drive-product',
  },
  {
    id: 'op-hackerearth',
    name: 'HackerEarth Hiring Challenges',
    track: 'Assessment / Test',
    payModel: 'Stipend / Salary',
    howToEnter: 'Timed coding / MCQ test',
    desc: 'Company-hosted coding tests & hackathons that shortlist directly into tech internships and jobs.',
    url: 'https://www.hackerearth.com/',
    quizId: 'skill-dsa',
  },
  {
    id: 'op-hackerrank',
    name: 'HackerRank Skills & Assessments',
    track: 'Assessment / Test',
    payModel: 'Free Skill Certs + Hiring',
    howToEnter: 'Timed skill assessment test',
    desc: 'Earn free skill badges & clear company screening tests used widely across IT & product firms.',
    url: 'https://www.hackerrank.com/',
    quizId: 'skill-cs',
  },
  {
    id: 'op-gsoc',
    name: 'Google Summer of Code (GSoC)',
    track: 'Assessment / Test',
    payModel: 'Paid Stipend (USD)',
    howToEnter: 'Proposal + open-source PRs',
    desc: 'Global paid open-source program selected via technical proposal & code instead of classic interviews.',
    url: 'https://summerofcode.withgoogle.com/',
    quizId: 'skill-web',
  },
  {
    id: 'op-google-stu',
    name: 'Google Student Careers (incl. STEP)',
    track: 'Assessment / Test',
    payModel: 'Paid Internship',
    howToEnter: 'Online coding test + resume',
    desc: 'Early-year engineering programs & SDE internships using technical assessments.',
    url: 'https://www.google.com/about/careers/students',
    quizId: 'drive-product',
  },

  /* --- Freelancing & Remote Gigs --- */
  {
    id: 'op-internshala',
    name: 'Internshala & Gigs',
    track: 'Freelancing',
    payModel: 'INR Stipend / Per-Project',
    howToEnter: 'Resume + assignment / short call',
    desc: 'India’s largest student platform for WFH internships & verified startup micro-projects paid in INR.',
    url: 'https://internshala.com/',
  },
  {
    id: 'op-upwork',
    name: 'Upwork',
    track: 'Freelancing',
    payModel: 'USD Hourly / Fixed',
    howToEnter: 'Client proposal + portfolio',
    desc: 'Global freelance marketplace for web dev, writing, UI/UX, video editing & automation.',
    url: 'https://www.upwork.com/',
  },
  {
    id: 'op-fiverr',
    name: 'Fiverr',
    track: 'Freelancing',
    payModel: 'USD Packaged Gigs',
    howToEnter: 'List services · Clients buy',
    desc: 'Sell fixed-price gigs (logos, editing, scripts, decks, Notion setups) without bidding daily.',
    url: 'https://www.fiverr.com/',
  },
  {
    id: 'op-freelancer',
    name: 'Freelancer.com',
    track: 'Freelancing',
    payModel: 'Contests & Fixed Projects',
    howToEnter: 'Bids or direct contest entries',
    desc: 'Build an early portfolio via design/CAD/writing contests and entry-level coding projects.',
    url: 'https://www.freelancer.com/',
  },
  {
    id: 'op-contra',
    name: 'Contra',
    track: 'Freelancing',
    payModel: '0% Commission Contracts',
    howToEnter: 'Portfolio profile',
    desc: 'Modern commission-free network & invoicing hub for student designers, developers & creators.',
    url: 'https://contra.com/',
  },
  {
    id: 'op-wellfound',
    name: 'Wellfound (Startup Gigs)',
    track: 'Freelancing',
    payModel: 'Paid / Remote / Equity',
    howToEnter: 'Direct message to founders',
    desc: 'Connect directly with tech startups for part-time freelance roles and remote paid internships.',
    url: 'https://wellfound.com/',
  },
  {
    id: 'op-outlier',
    name: 'Outlier AI',
    track: 'Freelancing',
    payModel: 'Flexible Hourly (USD)',
    howToEnter: 'Skills onboarding assessment',
    desc: 'Flexible remote AI-training tasks for students strong in coding, maths, or technical writing.',
    url: 'https://outlier.ai/',
    quizId: 'skill-python-ai',
  },
  {
    id: 'op-dataannotation',
    name: 'DataAnnotation.tech',
    track: 'Freelancing',
    payModel: 'Flexible Hourly (USD)',
    howToEnter: 'Online evaluation assessment',
    desc: 'Evaluate AI outputs, prompt logic & code snippets on your own college schedule.',
    url: 'https://dataannotation.tech/',
    quizId: 'skill-python-ai',
  },
  {
    id: 'op-workindia',
    name: 'WorkIndia',
    track: 'Freelancing',
    payModel: 'INR Part-Time / Flexible',
    howToEnter: 'Direct employer connect',
    desc: 'India-focused verified part-time, remote ops & entry-level student gig opportunities.',
    url: 'https://www.workindia.in/',
  },
  {
    id: 'op-toptal',
    name: 'Toptal (Advanced Dev Track)',
    track: 'Freelancing',
    payModel: 'High Hourly (USD)',
    howToEnter: 'Strict technical screening',
    desc: 'For experienced final-year coders & designers ready for vetted global client contracts.',
    url: 'https://www.toptal.com/',
    quizId: 'drive-product',
  },
];

export const INTERNSHIP_SAFETY_TIPS: string[] = [
  'Never pay a registration fee, laptop deposit, or "refundable" fee to get a guaranteed paid internship or freelance job.',
  'Be clear on what "No Interview" means: simulations (Forage) and open-source sprints (GSSoC, Hacktoberfest) give real work proof & certs — not guaranteed paid employment.',
  'Check whether a training-linked internship (e.g., SkillDzire, SmartInternz, TCS iON) is on a free cohort or paid-fee track before enrolling.',
  'On global freelance sites (Upwork, Outlier, Fiverr), never move payments off-platform until you have built trust and signed clear milestones.',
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

export type ResourceType = 'Video' | 'Notes' | 'Interactive' | 'Lab' | 'PYQ' | 'Roadmap' | 'Course';

export interface ResourceItem {
  subject: string;
  title: string;
  source: string;
  type: ResourceType;
  branches: (BranchKey | 'All')[];
  keywords: string[];
  url: string;
}

export const RESOURCE_LINKS: ResourceItem[] = [
  /* --- DSA & Coding --- */
  { subject: 'DSA & Coding', title: 'NPTEL Design & Analysis of Algorithms', source: 'NPTEL', type: 'Video', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['dsa', 'data structures', 'algorithm', 'algorithms', 'complexity'], url: 'https://nptel.ac.in/' },
  { subject: 'DSA & Coding', title: 'CP-Algorithms Handbook', source: 'CP-Algorithms', type: 'Notes', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['dsa', 'data structures', 'algorithm', 'graphs', 'dp', 'trees'], url: 'https://cp-algorithms.com/' },
  { subject: 'DSA & Coding', title: 'LearnCpp Modern C++ Tutorial', source: 'LearnCPP', type: 'Notes', branches: ['CSE', 'IT', 'ECE', 'EEE', 'ME'], keywords: ['c++', 'cpp', 'oops', 'oop', 'programming', 'c'], url: 'https://www.learncpp.com/' },
  { subject: 'DSA & Coding', title: 'Harvard CS50x OpenCourseWare', source: 'Harvard CS50', type: 'Course', branches: ['All'], keywords: ['programming', 'c', 'python', 'sql', 'dsa', 'software'], url: 'https://cs50.harvard.edu/x/' },
  { subject: 'DSA & Coding', title: 'MIT OCW 6.006 Intro to Algorithms', source: 'MIT OCW', type: 'Video', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['dsa', 'algorithms', 'data structures', 'discrete'], url: 'https://ocw.mit.edu/' },

  /* --- Core CS (OS, DBMS, CN, OOPs, SE, Compiler) --- */
  { subject: 'Core CS', title: 'NPTEL Operating Systems Lectures', source: 'NPTEL', type: 'Video', branches: ['CSE', 'IT'], keywords: ['operating', 'os', 'deadlock', 'process', 'scheduling', 'memory'], url: 'https://onlinecourses.nptel.ac.in/' },
  { subject: 'Core CS', title: 'SQLBolt Interactive SQL Lessons', source: 'SQLBolt', type: 'Interactive', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['dbms', 'sql', 'database', 'normalization', 'query'], url: 'https://sqlbolt.com/' },
  { subject: 'Core CS', title: 'Neso Academy CS & Core Lectures', source: 'Neso Academy', type: 'Video', branches: ['CSE', 'IT', 'ECE', 'EEE'], keywords: ['os', 'operating', 'dbms', 'networks', 'cn', 'compiler', 'digital', 'signals', 'theory'], url: 'https://www.nesoacademy.org/' },
  { subject: 'Core CS', title: 'GATE Overflow CS Archive & PYQs', source: 'GATE Overflow', type: 'PYQ', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['os', 'dbms', 'cn', 'networks', 'compiler', 'discrete', 'dsa', 'gate', 'software'], url: 'https://www.gatecse.in/' },
  { subject: 'Core CS', title: 'SWAYAM Software Engg & Cloud', source: 'SWAYAM', type: 'Notes', branches: ['CSE', 'IT'], keywords: ['software', 'cloud', 'information security', 'se', 'compiler'], url: 'https://swayam.gov.in/' },

  /* --- Web & Full-Stack --- */
  { subject: 'Web & Cloud', title: 'freeCodeCamp Full-Stack Curriculum', source: 'freeCodeCamp', type: 'Course', branches: ['CSE', 'IT', 'Other'], keywords: ['web', 'html', 'css', 'javascript', 'react', 'node', 'backend', 'api'], url: 'https://www.freecodecamp.org/' },
  { subject: 'Web & Cloud', title: 'The Odin Project Full-Stack Path', source: 'The Odin Project', type: 'Interactive', branches: ['CSE', 'IT'], keywords: ['web', 'javascript', 'react', 'node', 'git', 'html'], url: 'https://www.theodinproject.com/' },
  { subject: 'Web & Cloud', title: 'Full Stack Open (React/TS/Node)', source: 'Univ. of Helsinki', type: 'Course', branches: ['CSE', 'IT'], keywords: ['web', 'react', 'typescript', 'node', 'mongodb', 'cloud'], url: 'https://fullstackopen.com/' },
  { subject: 'Web & Cloud', title: 'Roadmap.sh Developer Roadmaps', source: 'Roadmap.sh', type: 'Roadmap', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['web', 'cloud', 'backend', 'frontend', 'devops', 'security', 'roadmap'], url: 'https://roadmap.sh/' },
  { subject: 'Web & Cloud', title: 'Microsoft Learn Azure & Dev Paths', source: 'Microsoft Learn', type: 'Interactive', branches: ['CSE', 'IT', 'AI/ML'], keywords: ['cloud', 'azure', 'devops', 'security', 'web'], url: 'https://learn.microsoft.com/' },

  /* --- AI / ML & Data --- */
  { subject: 'AI / ML & Data', title: 'Kaggle Learn Bite-Sized Courses', source: 'Kaggle', type: 'Interactive', branches: ['AI/ML', 'CSE', 'IT'], keywords: ['python', 'pandas', 'machine learning', 'ml', 'deep learning', 'data', 'sql'], url: 'https://www.kaggle.com/learn' },
  { subject: 'AI / ML & Data', title: 'Hugging Face NLP, LLMs & Agents', source: 'Hugging Face', type: 'Course', branches: ['AI/ML', 'CSE', 'IT'], keywords: ['nlp', 'llm', 'ai', 'deep learning', 'transformers', 'agents', 'machine learning'], url: 'https://huggingface.co/learn' },
  { subject: 'AI / ML & Data', title: 'DeepLearning.AI Short Courses', source: 'DeepLearning.AI', type: 'Course', branches: ['AI/ML', 'CSE', 'IT'], keywords: ['ai', 'ml', 'machine learning', 'rag', 'llm', 'deep learning', 'nlp'], url: 'https://www.deeplearning.ai/' },
  { subject: 'AI / ML & Data', title: 'MIT OCW Linear Algebra & ML', source: 'MIT OCW', type: 'Video', branches: ['AI/ML', 'CSE', 'Other'], keywords: ['linear algebra', 'probability', 'statistics', 'machine learning', 'maths'], url: 'https://ocw.mit.edu/' },

  /* --- ECE / Embedded --- */
  { subject: 'ECE Core', title: 'All About Circuits Textbook & Guides', source: 'All About Circuits', type: 'Notes', branches: ['ECE', 'EEE'], keywords: ['analog', 'circuit', 'circuits', 'digital', 'electronics', 'vlsi', 'semiconductor'], url: 'https://www.allaboutcircuits.com/' },
  { subject: 'ECE Core', title: 'NPTEL Digital, Signals & VLSI', source: 'NPTEL', type: 'Video', branches: ['ECE', 'EEE'], keywords: ['digital', 'signals', 'systems', 'vlsi', 'communication', 'microprocessor', 'analog'], url: 'https://nptel.ac.in/' },
  { subject: 'ECE Core', title: 'Virtual Labs India — ECE & Embedded', source: 'Govt of India', type: 'Lab', branches: ['ECE', 'EEE'], keywords: ['digital', 'microprocessor', 'analog', 'signals', 'embedded', 'vlsi', 'lab', 'communication'], url: 'https://www.vlab.co.in/' },
  { subject: 'ECE Core', title: 'MathWorks Signal Processing Onramp', source: 'MathWorks', type: 'Interactive', branches: ['ECE', 'EEE', 'AI/ML'], keywords: ['signals', 'systems', 'dsp', 'matlab', 'communication'], url: 'https://matlabacademy.mathworks.com/' },

  /* --- EEE / Power & Control --- */
  { subject: 'EEE Core', title: 'NPTEL Machines, Power & Control', source: 'NPTEL', type: 'Video', branches: ['EEE', 'ECE'], keywords: ['electrical', 'machines', 'power', 'systems', 'control', 'circuit', 'measurements', 'electronics'], url: 'https://nptel.ac.in/' },
  { subject: 'EEE Core', title: 'Virtual Labs India — Electrical Labs', source: 'Govt of India', type: 'Lab', branches: ['EEE'], keywords: ['electrical', 'machines', 'power', 'control', 'circuit', 'measurements', 'lab'], url: 'https://www.vlab.co.in/' },
  { subject: 'EEE Core', title: 'MathWorks Control & Simulink Onramp', source: 'MathWorks', type: 'Interactive', branches: ['EEE', 'ECE', 'ME'], keywords: ['control', 'systems', 'simulink', 'matlab', 'power'], url: 'https://matlabacademy.mathworks.com/' },
  { subject: 'EEE Core', title: 'MIT OCW Circuits & Electronics', source: 'MIT OCW', type: 'Video', branches: ['EEE', 'ECE'], keywords: ['circuit', 'theory', 'electronics', 'power', 'measurements'], url: 'https://ocw.mit.edu/' },

  /* --- ME / CAD & Thermo --- */
  { subject: 'ME Core', title: 'NPTEL Thermodynamics, SOM & Fluids', source: 'NPTEL', type: 'Video', branches: ['ME', 'CE'], keywords: ['thermodynamics', 'thermo', 'strength', 'materials', 'som', 'fluid', 'mechanics', 'heat transfer', 'machine design'], url: 'https://nptel.ac.in/' },
  { subject: 'ME Core', title: 'Virtual Labs India — Mechanical Labs', source: 'Govt of India', type: 'Lab', branches: ['ME'], keywords: ['thermodynamics', 'fluid', 'strength', 'manufacturing', 'machine', 'heat', 'lab'], url: 'https://www.vlab.co.in/' },
  { subject: 'ME Core', title: 'Autodesk CAD / Fusion 360 Learning', source: 'Autodesk', type: 'Interactive', branches: ['ME', 'CE'], keywords: ['cad', 'cam', 'autocad', 'fusion', 'design', 'manufacturing'], url: 'https://www.autodesk.com/education/edu-software/overview' },
  { subject: 'ME Core', title: 'MIT OCW Mechanical Engg Lectures', source: 'MIT OCW', type: 'Video', branches: ['ME'], keywords: ['thermodynamics', 'fluid', 'strength', 'heat', 'design', 'manufacturing'], url: 'https://ocw.mit.edu/' },

  /* --- CE / Structural & Geo --- */
  { subject: 'CE Core', title: 'NPTEL Structural, Geo & Concrete', source: 'NPTEL', type: 'Video', branches: ['CE'], keywords: ['structural', 'geotechnical', 'concrete', 'surveying', 'environmental', 'transportation', 'fluid'], url: 'https://nptel.ac.in/' },
  { subject: 'CE Core', title: 'SWAYAM Civil Engg & Surveying Notes', source: 'SWAYAM', type: 'Notes', branches: ['CE'], keywords: ['structural', 'geotechnical', 'concrete', 'surveying', 'transportation', 'environmental'], url: 'https://swayam.gov.in/' },
  { subject: 'CE Core', title: 'Virtual Labs India — Civil Engg Labs', source: 'Govt of India', type: 'Lab', branches: ['CE'], keywords: ['structural', 'geotechnical', 'concrete', 'surveying', 'fluid', 'environmental', 'lab'], url: 'https://www.vlab.co.in/' },

  /* --- Maths, Physics & Foundations --- */
  { subject: 'Maths & Science', title: 'Paul’s Online Math Notes', source: 'Lamar Univ.', type: 'Notes', branches: ['All'], keywords: ['math', 'maths', 'calculus', 'differential', 'algebra', 'linear', 'discrete', 'engineering mathematics'], url: 'https://tutorial.math.lamar.edu/' },
  { subject: 'Maths & Science', title: 'Khan Academy India Maths & Science', source: 'Khan Academy', type: 'Interactive', branches: ['All'], keywords: ['math', 'maths', 'physics', 'probability', 'statistics', 'linear', 'calculus', 'core'], url: 'https://india.khanacademy.org/' },
  { subject: 'Maths & Science', title: 'National Digital Library of India', source: 'NDLI (Govt)', type: 'PYQ', branches: ['All'], keywords: ['notes', 'textbook', 'pyq', 'physics', 'math', 'management', 'communication', 'lab'], url: 'https://ndl.education.gov.in/' },

  /* --- Aptitude, GATE & Career --- */
  { subject: 'Aptitude & GATE', title: 'GATE Official Papers & Answer Keys', source: 'GATE Official', type: 'PYQ', branches: ['All'], keywords: ['gate', 'pyq', 'aptitude', 'exam', 'psu'], url: 'https://gate2025.iitr.ac.in/' },
  { subject: 'Aptitude & GATE', title: 'TCS iON Free Prep & Aptitude Hub', source: 'TCS iON', type: 'Course', branches: ['All'], keywords: ['aptitude', 'communication', 'nqt', 'reasoning', 'interview', 'project management'], url: 'https://learning.tcsionhub.in/' },
  { subject: 'Aptitude & GATE', title: 'NPTEL Soft Skills & Communication', source: 'NPTEL', type: 'Video', branches: ['All'], keywords: ['communication', 'project management', 'soft skills', 'hr'], url: 'https://nptel.ac.in/' },
];

/** Match any subject title & branch to relevant free study resources and a related quiz. */
export function getResourcesForSubject(
  subjectName: string,
  branch: BranchKey
): { resources: ResourceItem[]; quizId: string } {
  const lower = subjectName.toLowerCase();
  const tokens = lower.split(/[^a-z0-9+]+/).filter((t) => t.length >= 2);

  const scored = RESOURCE_LINKS.map((r) => {
    let score = 0;
    for (const kw of r.keywords) {
      if (lower.includes(kw)) score += 4;
      else if (tokens.some((t) => kw.startsWith(t) && t.length >= 3)) score += 2;
    }
    if (r.branches.includes(branch)) score += 2;
    else if (r.branches.includes('All')) score += 1;
    return { r, score };
  })
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.r);

  const fallback =
    scored.length > 0
      ? scored
      : RESOURCE_LINKS.filter((r) => r.branches.includes(branch) || r.branches.includes('All')).slice(0, 3);

  let quizId = 'skill-cs';
  if (/dsa|algorithm|data structure|tree|graph/.test(lower)) quizId = 'skill-dsa';
  else if (/web|react|javascript|html|node|typescript|security/.test(lower)) quizId = 'skill-web';
  else if (/ai|ml|machine|deep|nlp|python|data|stat|probab|linear/.test(lower)) quizId = 'skill-python-ai';
  else if (/digital|signal|micro|vlsi|circuit|machine|power|control|thermo|fluid|strength|struct|geo|concrete|cad|cam|heat|survey/.test(lower))
    quizId = 'skill-core';
  else if (/aptitude|math|discrete|communication|management/.test(lower)) quizId = 'apt-quant';

  return { resources: fallback, quizId };
}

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

/* ---------------- Unlocked Roadmaps, Interview Links & Free Courses/Certs ---------------- */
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

export const ROADMAP_RESOURCES: Record<string, { quizId: string; links: { label: string; source: string; url: string }[] }> = {
  'SDE / Full-Stack (12 wks)': {
    quizId: 'drive-product',
    links: [
      { label: 'CP-Algorithms Handbook', source: 'DSA Notes', url: 'https://cp-algorithms.com/' },
      { label: 'Full Stack Open (React/TS/Node)', source: 'Free Course', url: 'https://fullstackopen.com/' },
      { label: 'SQLBolt Interactive Practice', source: 'SQL Labs', url: 'https://sqlbolt.com/' },
      { label: 'freeCodeCamp Certifications', source: 'Free Cert', url: 'https://www.freecodecamp.org/' },
    ],
  },
  'Data / AI Engineer (12 wks)': {
    quizId: 'skill-python-ai',
    links: [
      { label: 'Kaggle Learn Python, Pandas & ML', source: 'Free Cert', url: 'https://www.kaggle.com/learn' },
      { label: 'Hugging Face NLP, LLM & Agents', source: 'Free Cert', url: 'https://huggingface.co/learn' },
      { label: 'DeepLearning.AI Short Courses', source: 'Free Course', url: 'https://www.deeplearning.ai/' },
      { label: 'Paul’s Online Math Notes', source: 'Math Notes', url: 'https://tutorial.math.lamar.edu/' },
    ],
  },
  'Core ECE / Embedded (12 wks)': {
    quizId: 'drive-core',
    links: [
      { label: 'All About Circuits Textbook', source: 'Core Notes', url: 'https://www.allaboutcircuits.com/' },
      { label: 'Virtual Labs India (ECE/EEE)', source: 'Online Lab', url: 'https://www.vlab.co.in/' },
      { label: 'Neso Academy Digital & Signals', source: 'Video', url: 'https://www.nesoacademy.org/' },
      { label: 'MATLAB & Simulink Onramp', source: 'Free Cert', url: 'https://matlabacademy.mathworks.com/' },
    ],
  },
  'GATE / PSU Backup (12 wks)': {
    quizId: 'apt-quant',
    links: [
      { label: 'GATE Official PYQ Papers', source: 'PYQ', url: 'https://gate2025.iitr.ac.in/' },
      { label: 'GATE Overflow Solutions', source: 'CS Archive', url: 'https://www.gatecse.in/' },
      { label: 'NPTEL Core Engineering Courses', source: 'Video', url: 'https://nptel.ac.in/' },
      { label: 'National Digital Library (NDLI)', source: 'Textbooks', url: 'https://ndl.education.gov.in/' },
    ],
  },
};

export const INTERVIEW_RESOURCES: Record<string, { label: string; source: string; url: string }> = {
  HR: { label: 'TCS iON Career Edge (Communication & HR)', source: 'Free Cert', url: 'https://learning.tcsionhub.in/' },
  SQL: { label: 'SQLBolt Interactive Queries', source: 'Interactive', url: 'https://sqlbolt.com/' },
  OOP: { label: 'LearnCpp Modern OOP Guide', source: 'Notes', url: 'https://www.learncpp.com/' },
  DSA: { label: 'CP-Algorithms Reference', source: 'Notes', url: 'https://cp-algorithms.com/' },
  OS: { label: 'Neso Academy Operating Systems', source: 'Video', url: 'https://www.nesoacademy.org/' },
  CN: { label: 'Cisco NetAcad Networking Basics', source: 'Free Cert', url: 'https://www.netacad.com/' },
  DBMS: { label: 'GATE Overflow DBMS Archive', source: 'PYQ', url: 'https://www.gatecse.in/' },
  Core: { label: 'All About Circuits & NPTEL Core', source: 'Notes', url: 'https://www.allaboutcircuits.com/' },
};

export type CourseCategory =
  | 'CS & DSA'
  | 'Web & Full-Stack'
  | 'AI / ML & GenAI'
  | 'Cloud & DevOps'
  | 'Data & SQL'
  | 'Cybersecurity'
  | 'Core Engg'
  | 'Aptitude & Career';

export type CertType = 'Free Certificate' | 'Free Badge' | 'Free Course' | 'Financial Aid';

export const COURSE_CATEGORIES: CourseCategory[] = [
  'CS & DSA',
  'Web & Full-Stack',
  'AI / ML & GenAI',
  'Cloud & DevOps',
  'Data & SQL',
  'Cybersecurity',
  'Core Engg',
  'Aptitude & Career',
];

export interface CourseCertItem {
  id: string;
  title: string;
  platform: string;
  category: CourseCategory;
  certType: CertType;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  duration: string;
  branch: string;
  note: string;
  url: string;
}

export const FREE_COURSES_AND_CERTS: CourseCertItem[] = [
  /* --- CS & DSA --- */
  { id: 'cc-cs50', title: 'CS50x: Intro to Computer Science', platform: 'Harvard OpenCourseWare', category: 'CS & DSA', certType: 'Free Certificate', level: 'Beginner', duration: '11 wks', branch: 'All', note: 'Submit problem sets via Harvard’s direct portal for a free signed PDF cert (paid only on edX).', url: 'https://cs50.harvard.edu/x/' },
  { id: 'cc-cs50p', title: 'CS50P: Programming with Python', platform: 'Harvard OpenCourseWare', category: 'CS & DSA', certType: 'Free Certificate', level: 'Beginner', duration: '9 wks', branch: 'All', note: 'Hands-on Python, unit tests, OOP & file I/O with free Harvard portal cert.', url: 'https://cs50.harvard.edu/python/' },
  { id: 'cc-nptel-dsa', title: 'Programming, DSA & Algorithms (Python/C)', platform: 'NPTEL / IITs', category: 'CS & DSA', certType: 'Free Course', level: 'Intermediate', duration: '8–12 wks', branch: 'CSE / IT', note: '100% free video lectures & assignments; optional proctored exam cert carries nominal fee (waivers for SC/ST).', url: 'https://nptel.ac.in/' },
  { id: 'cc-gl-dsa', title: 'Data Structures & Java/C++ Foundations', platform: 'Great Learning Academy', category: 'CS & DSA', certType: 'Free Certificate', level: 'Beginner', duration: '2–4 hrs', branch: 'All', note: 'Short beginner refreshers with instant free completion certificate.', url: 'https://www.mygreatlearning.com/academy' },

  /* --- Web & Full-Stack --- */
  { id: 'cc-fcc-rwd', title: 'Responsive Web Design Certification', platform: 'freeCodeCamp', category: 'Web & Full-Stack', certType: 'Free Certificate', level: 'Beginner', duration: 'Self-paced', branch: 'All', note: 'Build 5 real HTML/CSS projects to unlock a verifiable developer certificate.', url: 'https://www.freecodecamp.org/' },
  { id: 'cc-fcc-js', title: 'JavaScript Algorithms & Front-End Certs', platform: 'freeCodeCamp', category: 'Web & Full-Stack', certType: 'Free Certificate', level: 'Intermediate', duration: 'Self-paced', branch: 'CSE / IT', note: 'Includes React, APIs, Back-End & Node certifications — completely free.', url: 'https://www.freecodecamp.org/' },
  { id: 'cc-fso', title: 'Full Stack Open (React, TS, Node, GraphQL)', platform: 'University of Helsinki', category: 'Web & Full-Stack', certType: 'Free Certificate', level: 'Intermediate', duration: 'Self-paced', branch: 'CSE / IT', note: 'Modern production web dev curriculum with free completion certificate.', url: 'https://fullstackopen.com/' },
  { id: 'cc-odin', title: 'The Odin Project (Full-Stack JS)', platform: 'The Odin Project', category: 'Web & Full-Stack', certType: 'Free Course', level: 'Beginner', duration: 'Self-paced', branch: 'CSE / IT', note: 'No cert, but builds one of the strongest open-source GitHub portfolios.', url: 'https://www.theodinproject.com/' },
  { id: 'cc-postman', title: 'Postman API Fundamentals Student Expert', platform: 'Postman Academy', category: 'Web & Full-Stack', certType: 'Free Badge', level: 'Beginner', duration: '3–4 hrs', branch: 'CSE / IT', note: 'Resume-ready digital badge teaching REST APIs, auth, testing & JSON.', url: 'https://www.postman.com/student-program/' },

  /* --- AI / ML & GenAI --- */
  { id: 'cc-hf-llm', title: 'Hugging Face LLM, NLP & AI Agents Courses', platform: 'Hugging Face Learn', category: 'AI / ML & GenAI', certType: 'Free Certificate', level: 'Intermediate', duration: 'Self-paced', branch: 'AI/ML / CSE', note: 'Practical open-source transformers, RAG, fine-tuning & agents with free cert.', url: 'https://huggingface.co/learn' },
  { id: 'cc-kaggle-ml', title: 'Intro to ML, Deep Learning & AI Agents', platform: 'Kaggle Learn', category: 'AI / ML & GenAI', certType: 'Free Certificate', level: 'Beginner', duration: '3–5 hrs each', branch: 'AI/ML / CSE', note: 'Instant free personalized certificate after finishing browser notebooks.', url: 'https://www.kaggle.com/learn' },
  { id: 'cc-dlai', title: 'Generative AI, RAG & Agentic Short Courses', platform: 'DeepLearning.AI', category: 'AI / ML & GenAI', certType: 'Free Course', level: 'All Levels', duration: '1–2 hrs each', branch: 'AI/ML / CSE', note: 'Taught with OpenAI/Google/LangChain teams — free to audit & learn hands-on.', url: 'https://www.deeplearning.ai/' },
  { id: 'cc-ibm-ai', title: 'AI Fundamentals & Generative AI Essentials', platform: 'IBM SkillsBuild', category: 'AI / ML & GenAI', certType: 'Free Badge', level: 'Beginner', duration: '6–10 hrs', branch: 'All', note: 'Free Credly digital badge widely shareable on LinkedIn.', url: 'https://skillsbuild.org/' },
  { id: 'cc-infy-ai', title: 'Infosys Springboard Python, AI & GenAI', platform: 'Infosys Springboard', category: 'AI / ML & GenAI', certType: 'Free Certificate', level: 'Beginner', duration: 'Self-paced', branch: 'All', note: 'Free industry-aligned Indian platform with completion certificates.', url: 'https://www.infyspringboard.onwingspan.com/' },
  { id: 'cc-coursera-ml', title: 'Machine Learning Specialization (Andrew Ng)', platform: 'Coursera', category: 'AI / ML & GenAI', certType: 'Financial Aid', level: 'Intermediate', duration: '3 months', branch: 'AI/ML / CSE', note: 'Audit free; apply for Coursera Financial Aid for steep certificate discount/waiver.', url: 'https://www.coursera.org/' },

  /* --- Cloud & DevOps --- */
  { id: 'cc-aws-sb', title: 'AWS Cloud Essentials & AI Practitioner Prep', platform: 'AWS Skill Builder', category: 'Cloud & DevOps', certType: 'Free Badge', level: 'Beginner', duration: 'Self-paced', branch: 'All', note: '1,000+ free digital courses plus free AWS Educate badges (no credit card).', url: 'https://aws.amazon.com/education/awseducate/' },
  { id: 'cc-ms-learn', title: 'Microsoft Learn Azure & AI Paths', platform: 'Microsoft Learn', category: 'Cloud & DevOps', certType: 'Free Badge', level: 'All Levels', duration: 'Self-paced', branch: 'All', note: 'Free guided sandboxes, practice tests & trophy badges (official exams are paid).', url: 'https://learn.microsoft.com/' },
  { id: 'cc-oracle-oci', title: 'OCI Foundations & AI Foundations Learning', platform: 'Oracle MyLearn', category: 'Cloud & DevOps', certType: 'Free Certificate', level: 'Beginner', duration: 'Self-paced', branch: 'CSE / IT', note: 'Oracle frequently offers free Foundations training & promo cert exams.', url: 'https://mylearn.oracle.com/' },
  { id: 'cc-swayam-cloud', title: 'Cloud Computing & DevOps Essentials', platform: 'SWAYAM (Govt)', category: 'Cloud & DevOps', certType: 'Free Course', level: 'Intermediate', duration: '8–12 wks', branch: 'CSE / IT', note: 'Free MOOCs eligible for optional college credit transfer.', url: 'https://swayam.gov.in/' },

  /* --- Data & SQL --- */
  { id: 'cc-mongo-u', title: 'MongoDB Developer & Atlas Learning Paths', platform: 'MongoDB University', category: 'Data & SQL', certType: 'Free Badge', level: 'Beginner', duration: 'Self-paced', branch: 'CSE / IT', note: 'Free official courses; GitHub Student Pack adds free certification voucher.', url: 'https://learn.mongodb.com/' },
  { id: 'cc-kaggle-sql', title: 'Python, Pandas, SQL & Data Visualization', platform: 'Kaggle Learn', category: 'Data & SQL', certType: 'Free Certificate', level: 'Beginner', duration: '3–4 hrs each', branch: 'All', note: 'Fastest way to pick up analytics skills with verifiable free certs.', url: 'https://www.kaggle.com/learn' },
  { id: 'cc-fcc-rdb', title: 'Relational Database & Data Analysis Certs', platform: 'freeCodeCamp', category: 'Data & SQL', certType: 'Free Certificate', level: 'Intermediate', duration: 'Self-paced', branch: 'CSE / IT', note: 'Covers PostgreSQL, Bash, Git, NumPy, Pandas & Matplotlib.', url: 'https://www.freecodecamp.org/' },

  /* --- Cybersecurity --- */
  { id: 'cc-cisco-cyber', title: 'Introduction to Cybersecurity & Networking', platform: 'Cisco NetAcad', category: 'Cybersecurity', certType: 'Free Badge', level: 'Beginner', duration: '6–15 hrs', branch: 'All', note: 'Globally recognized Cisco digital badge & completion certificate free.', url: 'https://www.netacad.com/' },
  { id: 'cc-ibm-cyber', title: 'Cybersecurity Fundamentals (Credly Badge)', platform: 'IBM SkillsBuild', category: 'Cybersecurity', certType: 'Free Badge', level: 'Beginner', duration: '10 hrs', branch: 'CSE / IT', note: 'Covers threats, SOC basics, cryptography & incident response.', url: 'https://skillsbuild.org/' },

  /* --- Core Engg (ECE / EEE / ME / CE) --- */
  { id: 'cc-matlab', title: 'MATLAB, Simulink & Control Systems Onramp', platform: 'MathWorks Academy', category: 'Core Engg', certType: 'Free Certificate', level: 'Beginner', duration: '2 hrs each', branch: 'ECE / EEE / ME', note: 'Official shareable completion certificate right inside your browser.', url: 'https://matlabacademy.mathworks.com/' },
  { id: 'cc-cisco-iot', title: 'Introduction to IoT & Digital Transformation', platform: 'Cisco NetAcad', category: 'Core Engg', certType: 'Free Badge', level: 'Beginner', duration: '20 hrs', branch: 'ECE / EEE / ME', note: 'Great starter cert for embedded & smart-systems roles.', url: 'https://www.netacad.com/' },
  { id: 'cc-nptel-core', title: 'Embedded, Power, CAD & Structural Courses', platform: 'NPTEL / IITs', category: 'Core Engg', certType: 'Free Course', level: 'All Levels', duration: '8–12 wks', branch: 'ECE / EEE / ME / CE', note: 'Free IIT professor lectures for every core BTech branch.', url: 'https://onlinecourses.nptel.ac.in/' },

  /* --- Aptitude & Career --- */
  { id: 'cc-tcs-edge', title: 'TCS iON Career Edge — Young Professional', platform: 'TCS iON', category: 'Aptitude & Career', certType: 'Free Certificate', level: 'Beginner', duration: '15 days', branch: 'All', note: 'Very popular free Indian cert covering communication, resume, IT basics & soft skills.', url: 'https://learning.tcsionhub.in/' },
  { id: 'cc-tcs-ai', title: 'TCS iON AI & GenAI Foundation', platform: 'TCS iON', category: 'Aptitude & Career', certType: 'Free Certificate', level: 'Beginner', duration: 'Self-paced', branch: 'All', note: 'Free assessment-based certificate for IT & non-IT BTech graduates.', url: 'https://learning.tcsionhub.in/' },
  { id: 'cc-forage', title: 'Virtual Job Simulations (Tech & Consulting)', platform: 'Forage', category: 'Aptitude & Career', certType: 'Free Certificate', level: 'All Levels', duration: '3–6 hrs', branch: 'All', note: 'Resume-ready completion certificate simulating real company tasks.', url: 'https://www.theforage.com/' },
];

export const CURATED_COURSES = FREE_COURSES_AND_CERTS;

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

/* ---------------- Ready-to-Copy Student Templates ---------------- */
export interface StudentTemplate {
  id: string;
  title: string;
  category: 'Placements' | 'College Letters' | 'Projects & Interviews';
  useCase: string;
  body: string;
}

export const STUDENT_TEMPLATES: StudentTemplate[] = [
  {
    id: 'tpl-cold-email',
    title: 'Cold Email for Internship / Referral',
    category: 'Placements',
    useCase: 'Emailing engineers, founders, or recruiters',
    body: `Subject: B.Tech {{BRANCH}} Student — Interested in {{ROLE}} at {{COMPANY}}

Hi {{RECIPIENT}},

I'm {{NAME}}, a {{YEAR}} B.Tech ({{BRANCH}}) student. I came across {{COMPANY}}'s work on [mention one specific product/feature] and would love to be considered for a {{ROLE}} internship/fresher role.

A quick snapshot of my work:
• Project 1: [Name] — [1-line impact + live/GitHub link]
• Core skills: [Top 4–5 skills matching the role]

I've attached my 1-page resume. If you have 5 minutes to share guidance or refer me for the opening, I'd really appreciate it.

Best regards,
{{NAME}}
[Phone] · [LinkedIn] · [GitHub]`,
  },
  {
    id: 'tpl-linkedin-dm',
    title: 'LinkedIn Alumni Referral Message',
    category: 'Placements',
    useCase: 'Short DM to seniors/alumni working at your target company',
    body: `Hi {{RECIPIENT}}, I'm {{NAME}}, a {{YEAR}} {{BRANCH}} student from [Your College]. Saw your journey at {{COMPANY}} — really inspiring! I'm applying for {{ROLE}} ([Job ID/Link]) and have built projects in [skills]. Would you be comfortable referring me or sharing one tip for the interview? Happy to send my 1-page resume. Thanks!`,
  },
  {
    id: 'tpl-followup',
    title: 'Post-Interview Thank You Email',
    category: 'Placements',
    useCase: 'Send within 24 hours after an interview round',
    body: `Subject: Thank you — {{ROLE}} Interview ({{NAME}})

Hi {{RECIPIENT}},

Thank you for taking the time to speak with me today about the {{ROLE}} role at {{COMPANY}}. I really enjoyed discussing [specific question or project discussed].

Our conversation reinforced my excitement to contribute using my background in [key skill]. Please let me know if I can share any additional details or code samples.

Best regards,
{{NAME}}`,
  },
  {
    id: 'tpl-self-intro',
    title: '60-Second Self-Introduction Script',
    category: 'Projects & Interviews',
    useCase: '"Tell me about yourself" in HR & technical rounds',
    body: `Hi, I'm {{NAME}}, currently in {{YEAR}} of B.Tech in {{BRANCH}} at [College Name].
I enjoy solving practical problems with [core stack, e.g. React, SQL & DSA / embedded C & IoT].
Recently, I built [Project Name], where I [what you built + measurable result or tech highlight].
I also [internship/hackathon/coding streak achievement].
Right now I'm looking for a {{ROLE}} opportunity where I can learn fast from a strong team and ship reliable work.`,
  },
  {
    id: 'tpl-bonafide',
    title: 'Bonafide / Student Concession Request Letter',
    category: 'College Letters',
    useCase: 'For Indian Railways MST/concession, GitHub Pack, scholarships or bank loans',
    body: `To,
The Principal / Head of Department ({{BRANCH}}),
[College Name]

Date: [DD/MM/YYYY]

Subject: Request for Bonafide Certificate / Student Concession Form

Respected Sir/Madam,

I am {{NAME}} (Roll No: [Your Roll No]), a regular {{YEAR}} student of B.Tech ({{BRANCH}}). I kindly request a signed Bonafide Certificate / stamped Student Concession Form for [Indian Railways Concession / Scholarship / Education Loan / Student Software Verification].

I have attached a copy of my college ID card and latest fee receipt for verification.

Thank you for your kind consideration.

Yours sincerely,
{{NAME}}
Roll No: [Your Roll No] · Phone: [Phone]`,
  },
  {
    id: 'tpl-leave',
    title: 'Leave / Medical / Re-test Application',
    category: 'College Letters',
    useCase: 'Attendance condonation, hackathon OD, or missed lab/internal',
    body: `To,
The Head of Department ({{BRANCH}}),
[College Name]

Date: [DD/MM/YYYY]

Subject: Request for [On-Duty Leave / Medical Leave / Re-test]

Respected Sir/Madam,

I, {{NAME}} (Roll No: [Your Roll No], {{YEAR}} {{BRANCH}}), respectfully request [leave / OD / permission for a re-test] from [Start Date] to [End Date] due to [reason — e.g., Smart India Hackathon / medical recovery].

Supporting proof ([prescription / event invite]) is attached. I will complete all missed notes and lab work promptly.

Yours sincerely,
{{NAME}} · [Phone]`,
  },
  {
    id: 'tpl-readme',
    title: 'Clean GitHub Project README Template',
    category: 'Projects & Interviews',
    useCase: 'Make pinned repos look placement-ready',
    body: `# [Project Name]

One crisp sentence explaining what problem it solves and who uses it.

**Live Demo:** [https://...]  |  **Author:** {{NAME}} ({{BRANCH}})

## Features
- Feature 1 (user benefit)
- Feature 2 (technical highlight)

## Tech Stack
- Frontend / Hardware: [...]
- Backend / Database: [...]

## Run Locally
\`\`\`bash
git clone https://github.com/you/repo.git
cd repo
npm install
npm run dev
\`\`\`

## What I Learned
1–2 lines on a real bug, tradeoff, or performance improvement you solved.`,
  },
  {
    id: 'tpl-sop',
    title: 'Scholarship / Hackathon Pitch Starter',
    category: 'Projects & Interviews',
    useCase: 'Short motivation statement for scholarships or SIH ideas',
    body: `I am {{NAME}}, a {{YEAR}} B.Tech ({{BRANCH}}) student driven by [problem you care about].
Through [project/lab/community work], I saw firsthand that [specific pain point in India/campus].
My goal with [scholarship / solution] is to [concrete outcome you will build or achieve in the next 12 months].
Financial/program support will let me focus on [learning, hardware/cloud access, or scaling the prototype] and give back to my campus community.`,
  },
];

/* ---------------- Official Indian Govt Portals, IDs & Engineering Exams ---------------- */
export interface GovtResourceItem {
  id: string;
  name: string;
  category: 'IDs & Jobs' | 'Govt Exams' | 'Free Learning';
  who: string;
  window: string;
  url: string;
}

export const GOVT_PORTALS_AND_EXAMS: GovtResourceItem[] = [
  /* --- IDs & Jobs --- */
  { id: 'gv-digilocker', name: 'DigiLocker', category: 'IDs & Jobs', who: 'Free official cloud wallet for marksheets, degree, Aadhaar & PAN.', window: 'Year-round', url: 'https://www.digilocker.gov.in/' },
  { id: 'gv-apaar', name: 'APAAR ID (One Nation, One Student ID)', category: 'IDs & Jobs', who: 'Academic ID accepted across DigiLocker, scholarships & student fares.', window: 'Year-round', url: 'https://www.apaar.gov.in/' },
  { id: 'gv-abc', name: 'Academic Bank of Credits (ABC ID)', category: 'IDs & Jobs', who: 'Required by Indian universities to store & transfer SWAYAM/degree credits.', window: 'Year-round', url: 'https://www.abc.gov.in/' },
  { id: 'gv-ncs', name: 'National Career Service (NCS)', category: 'IDs & Jobs', who: 'Free Ministry of Labour job portal, career counselling & fresher fairs.', window: 'Year-round', url: 'https://www.ncs.gov.in/' },
  { id: 'gv-aicte-int', name: 'AICTE Internship Portal', category: 'IDs & Jobs', who: 'Govt-verified engineering internships (stipend & unpaid civic tech).', window: 'Rolling', url: 'https://internship.aicte-india.org/' },
  { id: 'gv-vidyalaxmi', name: 'PM-Vidyalaxmi Education Loans', category: 'IDs & Jobs', who: 'Unified Govt portal for merit education loans & subsidy details.', window: 'Year-round', url: 'https://pmvidyalaxmi.co.in/' },
  { id: 'gv-nsp', name: 'National Scholarship Portal (NSP)', category: 'IDs & Jobs', who: 'Central & state scholarships including AICTE Pragati, Saksham & merit.', window: 'Check annual window', url: 'https://scholarships.gov.in/' },

  /* --- Govt Exams & PSU Careers --- */
  { id: 'gv-gate', name: 'GATE (IITs / IISc)', category: 'Govt Exams', who: 'M.Tech admissions (IITs/NITs) + PSU recruitment (ONGC, NTPC, IOCL, BHEL).', window: 'Usually Aug–Oct reg · Feb exam', url: 'https://gate2025.iitr.ac.in/' },
  { id: 'gv-isro', name: 'ISRO Scientist / Engineer Careers', category: 'Govt Exams', who: 'Direct recruitment & internships for CS, ECE, ME, EE & Civil engineers.', window: 'Notification-based', url: 'https://www.isro.gov.in/Careers.html' },
  { id: 'gv-drdo', name: 'DRDO RAC Recruitment', category: 'Govt Exams', who: 'Scientist B roles (often GATE-based) & defense R&D fellowships.', window: 'Notification-based', url: 'https://rac.gov.in/' },
  { id: 'gv-barc', name: 'BARC OCES / DGFS', category: 'Govt Exams', who: 'Scientific Officer entry via BARC online exam or GATE score.', window: 'Usually Jan–Feb reg', url: 'https://barcocesexam.in/' },
  { id: 'gv-ese', name: 'UPSC ESE (Engineering Services)', category: 'Govt Exams', who: 'Group-A central engineering services (Civil, Mech, Elec, E&T).', window: 'Annual UPSC calendar', url: 'https://www.upsc.gov.in/' },
  { id: 'gv-sscje', name: 'SSC JE (Junior Engineer)', category: 'Govt Exams', who: 'CPWD, MES & central dept JE posts (Civil, Electrical, Mechanical).', window: 'Annual SSC calendar', url: 'https://ssc.gov.in/' },
  { id: 'gv-rrbje', name: 'RRB JE (Indian Railways)', category: 'Govt Exams', who: 'Railway Junior Engineer & technical posts across regional RRBs.', window: 'Notification-based', url: 'https://rrb.indianrailways.gov.in/' },

  /* --- Free Govt Learning --- */
  { id: 'gv-sidh', name: 'Skill India Digital Hub (SIDH)', category: 'Free Learning', who: 'Free government skill courses, certificates & apprenticeship listings.', window: 'Year-round', url: 'https://www.skillindiadigital.gov.in/' },
  { id: 'gv-nptel', name: 'NPTEL & SWAYAM', category: 'Free Learning', who: 'Free IIT/IISc BTech lectures across every branch with credit transfer.', window: 'Jan & Jul semesters', url: 'https://swayam.gov.in/' },
  { id: 'gv-vlab', name: 'Virtual Labs India (MoE)', category: 'Free Learning', who: 'Free browser-based simulation labs for CSE, ECE, EEE, ME & CE.', window: 'Year-round', url: 'https://www.vlab.co.in/' },
  { id: 'gv-ndli', name: 'National Digital Library of India', category: 'Free Learning', who: 'Free engineering textbooks, university papers, GATE PYQs & theses.', window: 'Year-round', url: 'https://ndl.education.gov.in/' },
];

