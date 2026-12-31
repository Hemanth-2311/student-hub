import type { BranchKey } from '../types';

export type ResourceType =
  | 'Textbook'
  | 'Notes'
  | 'Video'
  | 'Course'
  | 'Interactive'
  | 'Lab'
  | 'PYQ'
  | 'Roadmap';

export interface ResourceItem {
  subject: string;
  title: string;
  source: string;
  type: ResourceType;
  branches: (BranchKey | 'All')[];
  keywords: string[];
  url: string;
}

export interface SubjectResourcePack {
  key: string;
  displayName: string;
  category: string;
  branches: (BranchKey | 'All')[];
  aliases: string[];
  quizId: string;
  keyTopics: string[];
  resources: Omit<ResourceItem, 'subject' | 'branches' | 'keywords'>[];
}

export const SUBJECT_RESOURCE_PACKS: SubjectResourcePack[] = [
  /* ==================== CSE & IT ==================== */
  {
    key: 'dsa',
    displayName: 'Data Structures & Algorithms',
    category: 'DSA & Coding',
    branches: ['CSE', 'IT', 'AI/ML'],
    aliases: [
      'data structures & algorithms',
      'data structures',
      'dsa',
      'daa',
      'algorithms',
      'algorithm',
      'design and analysis of algorithms',
      'data structure',
    ],
    quizId: 'skill-dsa',
    keyTopics: [
      'Arrays, Hashing & Two Pointers',
      'Linked Lists, Stacks & Queues',
      'Trees, BST, Heaps & Tries',
      'Graphs (BFS, DFS, Dijkstra, MST)',
      'Dynamic Programming & Time Complexity',
    ],
    resources: [
      { title: 'CP-Algorithms Handbook (Complete DSA)', source: 'CP-Algorithms', type: 'Notes', url: 'https://cp-algorithms.com/' },
      { title: 'GeeksforGeeks DSA Tutorial & Practice', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/' },
      { title: 'MIT OCW 6.006 Intro to Algorithms', source: 'MIT OCW', type: 'Video', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Design & Analysis of Algorithms', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'NeetCode Free DSA Roadmap & Problems', source: 'NeetCode', type: 'Roadmap', url: 'https://neetcode.io/roadmap' },
      { title: 'GATE CS DSA Previous Year Questions', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
    ],
  },
  {
    key: 'os',
    displayName: 'Operating Systems',
    category: 'Core CS',
    branches: ['CSE', 'IT'],
    aliases: ['operating systems', 'operating system', 'os', 'system programming'],
    quizId: 'skill-cs',
    keyTopics: [
      'Processes, Threads & CPU Scheduling',
      'Synchronization, Mutex & Semaphores',
      'Deadlocks (Coffman & Banker’s Algo)',
      'Paging, Segmentation & Virtual Memory',
      'File Systems & Disk Scheduling',
    ],
    resources: [
      { title: 'OSTEP — Operating Systems: Three Easy Pieces', source: 'UW-Madison', type: 'Textbook', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
      { title: 'GeeksforGeeks Operating Systems Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/operating-systems/' },
      { title: 'Neso Academy Operating Systems Lectures', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'NPTEL Operating Systems (IIT Madras)', source: 'NPTEL / IIT', type: 'Course', url: 'https://onlinecourses.nptel.ac.in/' },
      { title: 'GATE CS OS Previous Year Papers', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
      { title: 'Sanfoundry OS MCQs & Viva Questions', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'dbms',
    displayName: 'DBMS',
    category: 'Core CS',
    branches: ['CSE', 'IT', 'AI/ML'],
    aliases: ['dbms', 'database management systems', 'database', 'databases', 'sql', 'rdbms'],
    quizId: 'skill-cs',
    keyTopics: [
      'ER Model & Relational Algebra',
      'SQL Queries, Joins, Subqueries & Window Fns',
      'Normalization (1NF, 2NF, 3NF, BCNF)',
      'ACID Transactions & Concurrency Control',
      'Indexing, B+ Trees & Query Plans',
    ],
    resources: [
      { title: 'CMU 15-445 Database Systems (Slides & Notes)', source: 'CMU', type: 'Course', url: 'https://15445.courses.cs.cmu.edu/' },
      { title: 'GeeksforGeeks DBMS Complete Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/dbms/' },
      { title: 'SQLBolt Interactive SQL Lessons', source: 'SQLBolt', type: 'Interactive', url: 'https://sqlbolt.com/' },
      { title: 'Neso Academy DBMS Playlist', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'GATE CS DBMS Previous Year Questions', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
      { title: 'Sanfoundry DBMS MCQ Question Bank', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'cn',
    displayName: 'Computer Networks',
    category: 'Core CS',
    branches: ['CSE', 'IT'],
    aliases: ['computer networks', 'networking', 'networks', 'cn', 'data communication'],
    quizId: 'skill-cs',
    keyTopics: [
      'OSI & TCP/IP Layered Architecture',
      'IPv4/IPv6 Addressing & Subnetting',
      'TCP vs UDP, Flow & Congestion Control',
      'Routing Algorithms (Dijkstra, Bellman-Ford)',
      'DNS, HTTP/HTTPS, TLS & Application Layer',
    ],
    resources: [
      { title: "Beej's Guide to Network Programming", source: 'Beej Guides', type: 'Textbook', url: 'https://beej.us/guide/bgnet/' },
      { title: 'GeeksforGeeks Computer Networks Guide', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
      { title: 'Neso Academy Computer Networks', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'Cisco NetAcad Networking Basics (Free Cert)', source: 'Cisco NetAcad', type: 'Course', url: 'https://www.netacad.com/' },
      { title: 'GATE CS Networks PYQs & Solutions', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
      { title: 'Sanfoundry Computer Networks MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'oops',
    displayName: 'OOPs',
    category: 'Core CS',
    branches: ['CSE', 'IT', 'AI/ML'],
    aliases: ['oops', 'oop', 'object oriented programming', 'object-oriented', 'java', 'c++', 'cpp'],
    quizId: 'skill-cs',
    keyTopics: [
      'Encapsulation, Abstraction, Inheritance, Polymorphism',
      'Constructors, Virtual Functions & VTable',
      'SOLID Principles & Clean Design',
      'Core Design Patterns (Factory, Singleton, Observer)',
      'Exception Handling & Memory Management',
    ],
    resources: [
      { title: 'Refactoring.Guru — Design Patterns & SOLID', source: 'Refactoring.Guru', type: 'Notes', url: 'https://refactoring.guru/design-patterns' },
      { title: 'LearnCpp Modern C++ & OOP Textbook', source: 'LearnCPP', type: 'Textbook', url: 'https://www.learncpp.com/' },
      { title: 'GeeksforGeeks Object-Oriented Programming', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/object-oriented-programming-in-cpp/' },
      { title: 'Compiler Explorer (Inspect C++/Java Assembly)', source: 'Godbolt', type: 'Interactive', url: 'https://godbolt.org/' },
      { title: 'Sanfoundry OOPs & Java/C++ MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'se',
    displayName: 'Software Engineering',
    category: 'Core CS',
    branches: ['CSE', 'IT'],
    aliases: ['software engineering', 'se', 'sdlc', 'agile', 'software testing'],
    quizId: 'skill-cs',
    keyTopics: [
      'SDLC Models (Agile, Scrum, Waterfall, Spiral)',
      'Requirements Analysis & UML Diagrams',
      'Software Testing (Unit, Integration, Black/White Box)',
      'COCOMO Estimation & Risk Management',
      'Version Control, CI/CD & Code Quality',
    ],
    resources: [
      { title: 'GeeksforGeeks Software Engineering Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/software-engineering/' },
      { title: 'Refactoring.Guru Code Smells & Refactoring', source: 'Refactoring.Guru', type: 'Notes', url: 'https://refactoring.guru/refactoring' },
      { title: 'SWAYAM Software Engineering (IIT)', source: 'SWAYAM / NPTEL', type: 'Course', url: 'https://swayam.gov.in/' },
      { title: 'Roadmap.sh Software Architect & QA Paths', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
      { title: 'Sanfoundry Software Engg MCQs & Notes', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'compiler',
    displayName: 'Compiler Design',
    category: 'Core CS',
    branches: ['CSE', 'IT'],
    aliases: ['compiler design', 'compilers', 'compiler', 'toc', 'theory of computation', 'automata'],
    quizId: 'skill-cs',
    keyTopics: [
      'Phases of a Compiler & Lexical Analysis',
      'LL(1), SLR, CLR & LALR Parsing Tables',
      'Syntax-Directed Translation (SDT)',
      'Intermediate Code Gen (3-Address Code)',
      'Code Optimization & Liveness Analysis',
    ],
    resources: [
      { title: 'Crafting Interpreters (Full Free Web Book)', source: 'Robert Nystrom', type: 'Textbook', url: 'https://craftinginterpreters.com/' },
      { title: 'GeeksforGeeks Compiler Design Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/compiler-design-tutorials/' },
      { title: 'Compiler Explorer (Live AST & Assembly)', source: 'Godbolt', type: 'Interactive', url: 'https://godbolt.org/' },
      { title: 'Neso Academy TOC & Compiler Lectures', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'GATE CS Compiler Design PYQs', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
    ],
  },
  {
    key: 'discrete-maths',
    displayName: 'Discrete Maths',
    category: 'Maths & Science',
    branches: ['CSE', 'IT', 'AI/ML'],
    aliases: ['discrete maths', 'discrete mathematics', 'discrete math', 'dm', 'graph theory', 'discrete structures'],
    quizId: 'apt-quant',
    keyTopics: [
      'Propositional & Predicate Logic',
      'Sets, Relations, Posets & Lattices',
      'Combinatorics & Pigeonhole Principle',
      'Graph Theory (Planarity, Coloring, Trees)',
      'Recurrence Relations & Group Theory',
    ],
    resources: [
      { title: 'GeeksforGeeks Discrete Mathematics Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/discrete-mathematics-tutorial/' },
      { title: 'MIT OCW 6.042J Math for Computer Science', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'Paul’s Online Math Notes (Logic & Proof)', source: 'Lamar Univ.', type: 'Notes', url: 'https://tutorial.math.lamar.edu/' },
      { title: 'Neso Academy Discrete Mathematics', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'GATE CS Discrete Maths PYQs', source: 'GATE Overflow', type: 'PYQ', url: 'https://www.gatecse.in/' },
    ],
  },
  {
    key: 'web-tech',
    displayName: 'Web Technologies',
    category: 'Web & Cloud',
    branches: ['CSE', 'IT', 'Other'],
    aliases: ['web technologies', 'web tech', 'web dev', 'web development', 'html', 'css', 'javascript', 'react', 'node', 'frontend', 'backend', 'full stack'],
    quizId: 'skill-web',
    keyTopics: [
      'Semantic HTML5, Responsive CSS & Flexbox/Grid',
      'Modern JavaScript (Closures, Promises, Async/Await)',
      'React Components, Hooks & State Management',
      'REST APIs, Node.js, Auth & CORS',
      'Web Performance, Accessibility & Deployment',
    ],
    resources: [
      { title: 'MDN Web Docs (HTML, CSS, JS, Web APIs)', source: 'MDN', type: 'Notes', url: 'https://developer.mozilla.org/en-US/docs/Web' },
      { title: 'Full Stack Open (React, TS, Node, Mongo)', source: 'Univ. of Helsinki', type: 'Course', url: 'https://fullstackopen.com/' },
      { title: 'The Modern JavaScript Tutorial', source: 'javascript.info', type: 'Textbook', url: 'https://javascript.info/' },
      { title: 'freeCodeCamp Full-Stack Curriculum', source: 'freeCodeCamp', type: 'Interactive', url: 'https://www.freecodecamp.org/' },
      { title: 'The Odin Project Full-Stack Path', source: 'Odin Project', type: 'Course', url: 'https://www.theodinproject.com/' },
      { title: 'Roadmap.sh Frontend & Backend Paths', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
    ],
  },
  {
    key: 'cloud',
    displayName: 'Cloud Computing',
    category: 'Web & Cloud',
    branches: ['CSE', 'IT', 'AI/ML'],
    aliases: ['cloud computing', 'cloud', 'aws', 'azure', 'gcp', 'devops', 'docker', 'kubernetes', 'distributed systems'],
    quizId: 'skill-web',
    keyTopics: [
      'IaaS, PaaS, SaaS & Virtualization Basics',
      'Compute, Object Storage & VPC Networking',
      'Docker Containers & Kubernetes Concepts',
      'CI/CD Pipelines, IaC & Observability',
      'IAM Security, Scaling & Cost Basics',
    ],
    resources: [
      { title: 'Microsoft Learn Azure & DevOps Paths', source: 'Microsoft Learn', type: 'Interactive', url: 'https://learn.microsoft.com/' },
      { title: 'AWS Skill Builder (Free Cloud Courses)', source: 'AWS Training', type: 'Course', url: 'https://skillbuilder.aws/' },
      { title: 'Roadmap.sh DevOps, Docker & Cloud Maps', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
      { title: 'SWAYAM Cloud Computing (IIT Kharagpur)', source: 'SWAYAM / NPTEL', type: 'Video', url: 'https://swayam.gov.in/' },
      { title: 'GeeksforGeeks Cloud Computing Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/cloud-computing/' },
    ],
  },
  {
    key: 'infosec',
    displayName: 'Information Security',
    category: 'Web & Cloud',
    branches: ['CSE', 'IT'],
    aliases: ['information security', 'cybersecurity', 'cyber security', 'infosec', 'network security', 'cryptography', 'security'],
    quizId: 'skill-web',
    keyTopics: [
      'CIA Triad, Threat Modeling & Least Privilege',
      'Symmetric/Asymmetric Crypto, RSA & Hashing',
      'OWASP Top 10 (XSS, SQLi, CSRF, SSRF)',
      'Authentication, OAuth2, JWT & TLS',
      'Firewalls, IDS/IPS & Incident Response',
    ],
    resources: [
      { title: 'PortSwigger Web Security Academy (Free Labs)', source: 'PortSwigger', type: 'Lab', url: 'https://portswigger.net/web-security' },
      { title: 'OWASP Top Ten Security Reference', source: 'OWASP', type: 'Notes', url: 'https://owasp.org/www-project-top-ten/' },
      { title: 'Cisco NetAcad Intro to Cybersecurity', source: 'Cisco NetAcad', type: 'Course', url: 'https://www.netacad.com/' },
      { title: 'GeeksforGeeks Cyber Security & Crypto', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/cyber-security-tutorial/' },
      { title: 'Roadmap.sh Cyber Security Path', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
    ],
  },

  /* ==================== ECE ==================== */
  {
    key: 'digital-elec',
    displayName: 'Digital Electronics',
    category: 'ECE Core',
    branches: ['ECE', 'EEE', 'CSE'],
    aliases: ['digital electronics', 'digital logic', 'digital design', 'switching theory', 'dld', 'boolean', 'logic gates'],
    quizId: 'skill-core',
    keyTopics: [
      'Number Systems, K-Maps & Boolean Minimization',
      'Combinational Circuits (MUX, Adder, Decoder)',
      'Flip-Flops, Counters & Shift Registers',
      'Finite State Machines (Mealy & Moore)',
      'CMOS Logic Families & Timing Parameters',
    ],
    resources: [
      { title: 'All About Circuits — Digital Volume IV', source: 'All About Circuits', type: 'Textbook', url: 'https://www.allaboutcircuits.com/textbook/digital/' },
      { title: 'Electronics-Tutorials Logic & Sequential', source: 'Electronics-Tutorials', type: 'Notes', url: 'https://www.electronics-tutorials.ws/' },
      { title: 'HDLBits Interactive Verilog & Logic Practice', source: 'HDLBits', type: 'Interactive', url: 'https://hdlbits.01xz.net/' },
      { title: 'Neso Academy Digital Electronics Playlist', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'Virtual Labs India — Digital Logic Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Digital Electronics MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'signals-systems',
    displayName: 'Signals & Systems',
    category: 'ECE Core',
    branches: ['ECE', 'EEE'],
    aliases: ['signals & systems', 'signals and systems', 'signals', 'dsp', 'digital signal processing', 'fourier', 'laplace'],
    quizId: 'skill-core',
    keyTopics: [
      'LTI Systems, Convolution & Stability',
      'Fourier Series & Fourier Transform',
      'Laplace & Z-Transforms (ROC)',
      'Sampling Theorem & Aliasing (Nyquist)',
      'Discrete-Time FFT & Filter Basics',
    ],
    resources: [
      { title: 'MathWorks Signal Processing Onramp (Free Cert)', source: 'MathWorks', type: 'Interactive', url: 'https://matlabacademy.mathworks.com/' },
      { title: 'Neso Academy Signals & Systems', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'MIT OCW 6.003 Signals and Systems', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Signals & Systems (IIT Lectures)', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Signals & DSP Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Signals & Systems MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'microprocessors',
    displayName: 'Microprocessors',
    category: 'ECE Core',
    branches: ['ECE', 'EEE', 'CSE'],
    aliases: ['microprocessors', 'microcontrollers', 'microprocessor', 'microcontroller', '8085', '8086', '8051', 'arm', 'coa', 'computer architecture'],
    quizId: 'skill-core',
    keyTopics: [
      '8085 / 8086 Architecture & Addressing Modes',
      'Instruction Cycle, Pipelining & Interrupts',
      'Memory Interfacing & Cache Hierarchy',
      '8051 / ARM Timers, GPIO & Serial I/O',
      'Assembly Programming & DMA Transfers',
    ],
    resources: [
      { title: 'Wokwi Free Microcontroller Simulator (Browser)', source: 'Wokwi', type: 'Lab', url: 'https://wokwi.com/' },
      { title: 'GeeksforGeeks Microprocessors & COA Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/computer-organization-and-architecture-tutorials/' },
      { title: 'NPTEL Microprocessors & Microcontrollers', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Microprocessor Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Microprocessors MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'analog',
    displayName: 'Analog Circuits',
    category: 'ECE Core',
    branches: ['ECE', 'EEE'],
    aliases: ['analog circuits', 'analog electronics', 'edc', 'electronic devices', 'op amp', 'bjt', 'mosfet', 'diodes'],
    quizId: 'skill-core',
    keyTopics: [
      'PN Diodes, Clippers, Clampers & Rectifiers',
      'BJT & MOSFET Biasing & Small-Signal Models',
      'Op-Amp Circuits (Inverting, Integrator, Active Filters)',
      'Feedback Amplifiers & Stability',
      'Oscillators (Wien Bridge, RC Phase Shift)',
    ],
    resources: [
      { title: 'Falstad CircuitJS (Live Analog Simulator)', source: 'Falstad', type: 'Lab', url: 'https://www.falstad.com/circuit/' },
      { title: 'All About Circuits — Semiconductors Vol III', source: 'All About Circuits', type: 'Textbook', url: 'https://www.allaboutcircuits.com/textbook/semiconductors/' },
      { title: 'Electronics-Tutorials Analog & Op-Amps', source: 'Electronics-Tutorials', type: 'Notes', url: 'https://www.electronics-tutorials.ws/' },
      { title: 'Neso Academy Analog Electronics', source: 'Neso Academy', type: 'Video', url: 'https://www.nesoacademy.org/' },
      { title: 'Virtual Labs India — Analog Circuits Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Analog Circuits MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'comm-systems',
    displayName: 'Communication Systems',
    category: 'ECE Core',
    branches: ['ECE'],
    aliases: ['communication systems', 'analog communication', 'digital communication', 'telecom', 'modulation', 'wireless'],
    quizId: 'skill-core',
    keyTopics: [
      'AM, FM & PM Modulation / Demodulation',
      'Random Processes, SNR & Noise Figure',
      'PCM, Quantization & Sampling',
      'ASK, FSK, PSK, QAM & Constellation Diagrams',
      'Information Theory, Entropy & Channel Capacity',
    ],
    resources: [
      { title: 'NPTEL Digital & Analog Communication', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'All About Circuits RF & Communication Notes', source: 'All About Circuits', type: 'Notes', url: 'https://www.allaboutcircuits.com/' },
      { title: 'Electronics-Tutorials Modulation & Signals', source: 'Electronics-Tutorials', type: 'Notes', url: 'https://www.electronics-tutorials.ws/' },
      { title: 'Virtual Labs India — Communication Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Communication Systems MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'vlsi',
    displayName: 'VLSI Design',
    category: 'ECE Core',
    branches: ['ECE'],
    aliases: ['vlsi design', 'vlsi', 'cmos', 'verilog', 'fpga', 'asic', 'rtl', 'vhdl'],
    quizId: 'skill-core',
    keyTopics: [
      'MOSFET Fabrication & CMOS Inverter Delay',
      'Stick Diagrams, Layout & Design Rules',
      'Dynamic CMOS, Elmore Delay & Power',
      'Synthesizable Verilog & FSM Coding',
      'Static Timing Analysis (Setup / Hold)',
    ],
    resources: [
      { title: 'HDLBits Interactive Verilog Practice', source: 'HDLBits', type: 'Interactive', url: 'https://hdlbits.01xz.net/' },
      { title: 'NPTEL VLSI Design & CMOS Systems', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — VLSI Design Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'All About Circuits Digital & CMOS Guides', source: 'All About Circuits', type: 'Notes', url: 'https://www.allaboutcircuits.com/' },
      { title: 'Sanfoundry VLSI Design MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'embedded-c',
    displayName: 'Embedded C',
    category: 'ECE Core',
    branches: ['ECE', 'EEE'],
    aliases: ['embedded c', 'embedded systems', 'embedded', 'iot', 'arduino', 'esp32', 'stm32', 'rtos', 'firmware'],
    quizId: 'drive-core',
    keyTopics: [
      'Pointers, Bitwise Ops & Volatile Keyword',
      'Memory-Mapped I/O & Register Masks',
      'UART, SPI, I2C & PWM Peripherals',
      'ISRs, Debouncing & Watchdog Timers',
      'FreeRTOS Tasks, Queues & Semaphores',
    ],
    resources: [
      { title: 'Wokwi ESP32, STM32 & Arduino Simulator', source: 'Wokwi', type: 'Lab', url: 'https://wokwi.com/' },
      { title: 'FreeRTOS Official Docs & RTOS Guide', source: 'FreeRTOS', type: 'Notes', url: 'https://www.freertos.org/Documentation/00-Overview' },
      { title: 'Compiler Explorer (ARM/AVR C Output)', source: 'Godbolt', type: 'Interactive', url: 'https://godbolt.org/' },
      { title: 'LearnCpp Modern C/C++ Reference', source: 'LearnCPP', type: 'Textbook', url: 'https://www.learncpp.com/' },
      { title: 'Virtual Labs India — Embedded Systems', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'All About Circuits Embedded Guides', source: 'All About Circuits', type: 'Notes', url: 'https://www.allaboutcircuits.com/' },
    ],
  },

  /* ==================== EEE ==================== */
  {
    key: 'circuit-theory',
    displayName: 'Circuit Theory',
    category: 'EEE Core',
    branches: ['EEE', 'ECE'],
    aliases: ['circuit theory', 'network theory', 'basic electrical', 'electric circuits', 'bee', 'circuits'],
    quizId: 'skill-core',
    keyTopics: [
      'KCL, KVL, Mesh & Nodal Analysis',
      'Thevenin, Norton, Superposition & Max Power',
      'RC/RL/RLC Transient Response',
      'AC Phasors, Resonance & 3-Phase Circuits',
      'Two-Port Networks (Z, Y, ABCD, h)',
    ],
    resources: [
      { title: 'Falstad CircuitJS Interactive Simulator', source: 'Falstad', type: 'Lab', url: 'https://www.falstad.com/circuit/' },
      { title: 'All About Circuits — DC & AC Textbooks', source: 'All About Circuits', type: 'Textbook', url: 'https://www.allaboutcircuits.com/textbook/' },
      { title: 'Electrical4U Circuit Theory Tutorials', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'MIT OCW 6.002 Circuits & Electronics', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'Virtual Labs India — Electrical Circuits', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Circuit Theory MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'elec-machines',
    displayName: 'Electrical Machines',
    category: 'EEE Core',
    branches: ['EEE'],
    aliases: ['electrical machines', 'electric machines', 'transformers', 'induction motor', 'dc machine', 'synchronous machine'],
    quizId: 'skill-core',
    keyTopics: [
      'Single/3-Phase Transformers & Efficiency',
      'DC Motors/Generators & Speed Control',
      '3-Phase Induction Motor Torque-Slip',
      'Synchronous Generators & Voltage Regulation',
      'Special Machines (Stepper, BLDC)',
    ],
    resources: [
      { title: 'Electrical4U Electrical Machines Guides', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'NPTEL Electrical Machines I & II', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Electrical Machines', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Electrical Machines MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
      { title: 'GATE Official EE Syllabus & Papers', source: 'GATE Official', type: 'PYQ', url: 'https://gate2027.iitm.ac.in/' },
    ],
  },
  {
    key: 'power-systems',
    displayName: 'Power Systems',
    category: 'EEE Core',
    branches: ['EEE'],
    aliases: ['power systems', 'power system', 'transmission', 'switchgear', 'protection', 'load flow'],
    quizId: 'skill-core',
    keyTopics: [
      'Transmission Line Parameters & Ferranti Effect',
      'Per-Unit System & Symmetrical Fault Analysis',
      'Load Flow Studies (Gauss-Seidel, Newton-Raphson)',
      'Power System Stability (Equal Area Criterion)',
      'Switchgear, Relays & Circuit Breakers',
    ],
    resources: [
      { title: 'Electrical4U Power Systems & Protection', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'NPTEL Power Systems Engineering', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Power Systems Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Power Systems MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
      { title: 'GATE Official EE Previous Year Papers', source: 'GATE Official', type: 'PYQ', url: 'https://gate2027.iitm.ac.in/' },
    ],
  },
  {
    key: 'control-systems',
    displayName: 'Control Systems',
    category: 'EEE Core',
    branches: ['EEE', 'ECE', 'ME'],
    aliases: ['control systems', 'control engineering', 'pid', 'bode', 'nyquist', 'root locus'],
    quizId: 'skill-core',
    keyTopics: [
      'Transfer Functions, Block Diagrams & SFG',
      'Time Response, Damping & Steady-State Error',
      'Routh-Hurwitz & Root Locus Stability',
      'Bode Plots, Nyquist & Gain/Phase Margins',
      'PID Controllers & State-Space Basics',
    ],
    resources: [
      { title: 'MathWorks Control & Simulink Onramp', source: 'MathWorks', type: 'Interactive', url: 'https://matlabacademy.mathworks.com/' },
      { title: 'Electrical4U Control Systems Notes', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'NPTEL Control Engineering (IIT)', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'MIT OCW Feedback Control Systems', source: 'MIT OCW', type: 'Video', url: 'https://ocw.mit.edu/' },
      { title: 'Virtual Labs India — Control Systems', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Control Systems MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'power-elec',
    displayName: 'Power Electronics',
    category: 'EEE Core',
    branches: ['EEE'],
    aliases: ['power electronics', 'thyristor', 'scr', 'rectifiers', 'inverters', 'choppers', 'buck', 'boost'],
    quizId: 'skill-core',
    keyTopics: [
      'Power Switches (SCR, IGBT, Power MOSFET)',
      'Phase-Controlled Rectifiers & Harmonics',
      'DC-DC Converters (Buck, Boost, Buck-Boost)',
      'Single/3-Phase Inverters & PWM',
      'Commutation & Protection Snubbers',
    ],
    resources: [
      { title: 'Falstad CircuitJS (Simulate Buck/Boost/Inverter)', source: 'Falstad', type: 'Lab', url: 'https://www.falstad.com/circuit/' },
      { title: 'Electrical4U Power Electronics Tutorials', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'Electronics-Tutorials Power Devices', source: 'Electronics-Tutorials', type: 'Notes', url: 'https://www.electronics-tutorials.ws/' },
      { title: 'NPTEL Power Electronics (IIT)', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Power Electronics', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
    ],
  },
  {
    key: 'measurements',
    displayName: 'Measurements',
    category: 'EEE Core',
    branches: ['EEE', 'ECE'],
    aliases: ['measurements', 'electrical measurements', 'instrumentation', 'sensors', 'transducers', 'bridges'],
    quizId: 'skill-core',
    keyTopics: [
      'Error Analysis, Precision & Calibration',
      'PMMC, MI & Dynamometer Instruments',
      'AC/DC Bridges (Wheatstone, Maxwell, Schering)',
      'CRO Measurements & Lissajous Figures',
      'Transducers, Strain Gauges & Thermocouples',
    ],
    resources: [
      { title: 'Electrical4U Measurements & Instrumentation', source: 'Electrical4U', type: 'Notes', url: 'https://www.electrical4u.com/' },
      { title: 'All About Circuits Test & Measurement', source: 'All About Circuits', type: 'Notes', url: 'https://www.allaboutcircuits.com/' },
      { title: 'Virtual Labs India — Instrumentation Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'NPTEL Electrical Measurements', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Sanfoundry Measurements MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },

  /* ==================== ME ==================== */
  {
    key: 'thermo',
    displayName: 'Thermodynamics',
    category: 'ME Core',
    branches: ['ME'],
    aliases: ['thermodynamics', 'thermo', 'thermal engineering', 'ic engines', 'entropy', 'rankine', 'carnot'],
    quizId: 'skill-core',
    keyTopics: [
      'Zeroth, 1st & 2nd Laws of Thermodynamics',
      'Entropy, Availability & Exergy Analysis',
      'Pure Substances, Steam Tables & Mollier Chart',
      'Air-Standard Cycles (Otto, Diesel, Brayton)',
      'Rankine Power & Refrigeration Cycles',
    ],
    resources: [
      { title: 'Engineering ToolBox — Thermo & Steam Data', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'MIT OCW Thermodynamics & Energy', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Engineering Thermodynamics', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'OpenStax University Physics Vol 2 (Thermo)', source: 'OpenStax', type: 'Textbook', url: 'https://openstax.org/subjects/science' },
      { title: 'Virtual Labs India — Thermal Labs', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Thermodynamics MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'som',
    displayName: 'Strength of Materials',
    category: 'ME Core',
    branches: ['ME', 'CE'],
    aliases: ['strength of materials', 'som', 'mechanics of solids', 'solid mechanics', 'mos', 'bending', 'torsion'],
    quizId: 'skill-core',
    keyTopics: [
      'Stress-Strain Diagrams & Elastic Constants',
      'Shear Force & Bending Moment Diagrams',
      'Bending & Shear Stress in Beams',
      'Torsion of Shafts & Thin Pressure Vessels',
      'Mohr’s Circle & Euler Column Buckling',
    ],
    resources: [
      { title: 'Engineering ToolBox — Materials & Beam Data', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'MIT OCW Mechanics of Materials', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Strength of Materials (IIT)', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Strength of Materials', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Strength of Materials MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'fluid-mech',
    displayName: 'Fluid Mechanics',
    category: 'ME Core',
    branches: ['ME', 'CE'],
    aliases: ['fluid mechanics', 'fm', 'hydraulics', 'fluid dynamics', 'bernoulli', 'turbomachinery'],
    quizId: 'skill-core',
    keyTopics: [
      'Fluid Properties, Hydrostatics & Buoyancy',
      'Continuity, Euler & Bernoulli Equations',
      'Laminar/Turbulent Pipe Flow & Moody Chart',
      'Boundary Layer & Dimensional Analysis',
      'Centrifugal Pumps & Hydraulic Turbines',
    ],
    resources: [
      { title: 'Engineering ToolBox — Fluid & Pipe Flow', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'MIT OCW Fluid Mechanics Lectures', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Fluid Mechanics & Hydraulics', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Fluid Mechanics Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Fluid Mechanics MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
      { title: 'NDLI Open Fluid Mechanics Textbooks', source: 'NDLI (Govt)', type: 'Textbook', url: 'https://ndl.education.gov.in/' },
    ],
  },
  {
    key: 'manufacturing',
    displayName: 'Manufacturing Processes',
    category: 'ME Core',
    branches: ['ME'],
    aliases: ['manufacturing processes', 'manufacturing', 'production engineering', 'casting', 'welding', 'machining', 'metal cutting'],
    quizId: 'skill-core',
    keyTopics: [
      'Casting Processes, Gating & Defects',
      'Welding (Arc, TIG, MIG, Resistance)',
      'Bulk Forming (Rolling, Forging, Extrusion)',
      'Metal Cutting, Merchant Circle & Tool Life',
      'Non-Traditional Machining & Metrology',
    ],
    resources: [
      { title: 'NPTEL Manufacturing Processes I & II', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Mechanical & Fab Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Engineering ToolBox — Materials & Tolerances', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'Autodesk Education Manufacturing Guides', source: 'Autodesk', type: 'Interactive', url: 'https://www.autodesk.com/education/edu-software/overview' },
      { title: 'Sanfoundry Manufacturing Engineering MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'cad-cam',
    displayName: 'CAD / CAM',
    category: 'ME Core',
    branches: ['ME', 'CE'],
    aliases: ['cad / cam', 'cad', 'cam', 'autocad', 'fusion 360', 'solidworks', 'engineering drawing', 'engineering graphics', 'cnc'],
    quizId: 'skill-core',
    keyTopics: [
      'Orthographic & Isometric Projections',
      'Parametric 3D Modeling & Assemblies',
      'GD&T, Fits & Surface Finish',
      'CNC G-Code / M-Code & Toolpaths',
      'FEA / Meshing Fundamentals',
    ],
    resources: [
      { title: 'Autodesk Free Student CAD & Fusion Hub', source: 'Autodesk', type: 'Interactive', url: 'https://www.autodesk.com/education/edu-software/overview' },
      { title: 'Onshape Free Browser CAD Learning Center', source: 'Onshape', type: 'Course', url: 'https://learn.onshape.com/' },
      { title: 'NPTEL Computer Aided Design & Mfg', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — CAD / Graphics Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry CAD / CAM MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'machine-design',
    displayName: 'Machine Design',
    category: 'ME Core',
    branches: ['ME'],
    aliases: ['machine design', 'design of machine elements', 'tom', 'theory of machines', 'kinematics', 'gears', 'bearings'],
    quizId: 'skill-core',
    keyTopics: [
      'Theories of Failure & Factor of Safety',
      'Fatigue Loading & Goodman/Soderberg Lines',
      'Design of Shafts, Keys, Couplings & Springs',
      'Spur/Helical Gears & Rolling Bearings',
      'Bolted/Welded Joints & Clutches/Brakes',
    ],
    resources: [
      { title: 'Engineering ToolBox — Mechanical Design Data', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'NPTEL Design of Machine Elements', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'MIT OCW Mechanical Design Courses', source: 'MIT OCW', type: 'Video', url: 'https://ocw.mit.edu/' },
      { title: 'Virtual Labs India — Mechanisms & Design', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Machine Design MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'heat-transfer',
    displayName: 'Heat Transfer',
    category: 'ME Core',
    branches: ['ME'],
    aliases: ['heat transfer', 'ht', 'conduction', 'convection', 'radiation', 'heat exchanger', 'hmt'],
    quizId: 'skill-core',
    keyTopics: [
      '1D Conduction, Fins & Critical Insulation',
      'Lumped Capacitance & Transient Conduction',
      'Forced/Free Convection & Dimensionless Numbers',
      'Radiation, View Factors & Stefan-Boltzmann',
      'LMTD / NTU Heat Exchanger Design',
    ],
    resources: [
      { title: 'Engineering ToolBox — Heat Transfer Tables', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'MIT OCW A Heat Transfer Textbook', source: 'MIT OCW', type: 'Textbook', url: 'https://ocw.mit.edu/' },
      { title: 'NPTEL Heat & Mass Transfer', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Heat Transfer Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Heat Transfer MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },

  /* ==================== CE ==================== */
  {
    key: 'structural',
    displayName: 'Structural Analysis',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['structural analysis', 'structural engineering', 'rcc', 'steel structures', 'structures', 'truss', 'beams'],
    quizId: 'skill-core',
    keyTopics: [
      'Static & Kinematic Indeterminacy',
      'Truss Analysis & Influence Line Diagrams',
      'Slope-Deflection & Moment Distribution',
      'Strain Energy & Castigliano’s Theorems',
      'Matrix Stiffness & Portal Frame Basics',
    ],
    resources: [
      { title: 'The Constructor — Structural Analysis Guides', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'Engineering ToolBox — Beam & Steel Tables', source: 'Engineering ToolBox', type: 'Notes', url: 'https://www.engineeringtoolbox.com/' },
      { title: 'NPTEL Structural Analysis I & II', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Structural Engg Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Sanfoundry Structural Analysis MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'geotech',
    displayName: 'Geotechnical Engineering',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['geotechnical engineering', 'geotech', 'soil mechanics', 'foundation engineering', 'soil'],
    quizId: 'skill-core',
    keyTopics: [
      'Soil Phase Relations & Atterberg Limits',
      'Permeability, Darcy’s Law & Seepage',
      'Consolidation, Settlement & Compaction',
      'Shear Strength (Mohr-Coulomb, Triaxial)',
      'Bearing Capacity & Pile Foundations',
    ],
    resources: [
      { title: 'The Constructor — Soil & Foundation Guides', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'NPTEL Soil Mechanics & Geotech Engg', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Geotechnical Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'SWAYAM Civil Engineering Courses', source: 'SWAYAM / NPTEL', type: 'Video', url: 'https://swayam.gov.in/' },
      { title: 'Sanfoundry Geotechnical Engg MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'surveying',
    displayName: 'Surveying',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['surveying', 'geomatics', 'total station', 'theodolite', 'levelling', 'gis'],
    quizId: 'skill-core',
    keyTopics: [
      'Chain, Compass & Local Attraction Corrections',
      'Levelling, Contours & Rise-Fall Method',
      'Theodolite Traversing & Tacheometry',
      'Horizontal & Vertical Curve Setting',
      'Total Station, GPS & Remote Sensing Basics',
    ],
    resources: [
      { title: 'The Constructor — Surveying Field Guides', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'SWAYAM Surveying & Geomatics Notes', source: 'SWAYAM / NPTEL', type: 'Course', url: 'https://swayam.gov.in/' },
      { title: 'Virtual Labs India — Surveying Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'NPTEL Modern Surveying Lectures', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Sanfoundry Surveying MCQs & Solutions', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'concrete',
    displayName: 'Concrete Technology',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['concrete technology', 'concrete', 'building materials', 'cement', 'mix design'],
    quizId: 'skill-core',
    keyTopics: [
      'Cement Chemistry, Setting Time & Tests',
      'Aggregates Grading, Bulking & Water-Cement Ratio',
      'Workability (Slump, Compaction Factor)',
      'IS 10262 Concrete Mix Design',
      'Admixtures, Durability & Non-Destructive Tests',
    ],
    resources: [
      { title: 'The Constructor — Concrete & Mix Design', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'NPTEL Concrete Technology (IIT)', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Concrete & Materials Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'SWAYAM Building Materials & Concrete', source: 'SWAYAM / NPTEL', type: 'Video', url: 'https://swayam.gov.in/' },
      { title: 'Sanfoundry Concrete Technology MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'environmental',
    displayName: 'Environmental Engg',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['environmental engg', 'environmental engineering', 'water supply', 'wastewater', 'sewage', 'air pollution'],
    quizId: 'skill-core',
    keyTopics: [
      'Water Demand & Quality Parameters (BOD/COD)',
      'Sedimentation, Coagulation & Filtration Units',
      'Activated Sludge Process & Trickling Filters',
      'Solid Waste Management & EIA Basics',
      'Air Pollution Control & Noise Standards',
    ],
    resources: [
      { title: 'The Constructor — Water & Env Guides', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'NPTEL Environmental Engineering', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Environmental Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'SWAYAM Water & Wastewater Engg', source: 'SWAYAM / NPTEL', type: 'Video', url: 'https://swayam.gov.in/' },
      { title: 'Sanfoundry Environmental Engg MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },
  {
    key: 'transportation',
    displayName: 'Transportation',
    category: 'CE Core',
    branches: ['CE'],
    aliases: ['transportation', 'transportation engineering', 'highway engineering', 'traffic engineering', 'pavements', 'railway'],
    quizId: 'skill-core',
    keyTopics: [
      'Geometric Design (Sight Distance, Superelevation)',
      'Traffic Flow, Speed-Density & Signal Timing',
      'Bitumen, Aggregate & Marshall Mix Tests',
      'Flexible vs Rigid Pavement Design (CBR)',
      'Railway Track Geometry & Airport Runways',
    ],
    resources: [
      { title: 'The Constructor — Highway & Pavement Notes', source: 'The Constructor', type: 'Notes', url: 'https://theconstructor.org/' },
      { title: 'NPTEL Transportation & Highway Engg', source: 'NPTEL / IIT', type: 'Course', url: 'https://nptel.ac.in/' },
      { title: 'Virtual Labs India — Transportation Lab', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'SWAYAM Highway Engineering Courses', source: 'SWAYAM / NPTEL', type: 'Video', url: 'https://swayam.gov.in/' },
      { title: 'Sanfoundry Transportation Engg MCQs', source: 'Sanfoundry', type: 'Interactive', url: 'https://www.sanfoundry.com/' },
    ],
  },

  /* ==================== AI / ML ==================== */
  {
    key: 'linear-algebra',
    displayName: 'Linear Algebra',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE', 'ECE', 'Other'],
    aliases: ['linear algebra', 'matrices', 'eigenvalues', 'vector spaces'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Vectors, Linear Independence & Basis',
      'Matrix Rank, Null Space & Linear Systems',
      'Determinants, Eigenvalues & Eigenvectors',
      'Orthogonality, Gram-Schmidt & Projections',
      'SVD & PCA Geometric Intuition',
    ],
    resources: [
      { title: '3Blue1Brown — Essence of Linear Algebra', source: '3Blue1Brown', type: 'Video', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
      { title: 'Paul’s Online Math Notes (Matrices & Vectors)', source: 'Lamar Univ.', type: 'Notes', url: 'https://tutorial.math.lamar.edu/' },
      { title: 'MIT OCW 18.06 Linear Algebra', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'Khan Academy India Linear Algebra', source: 'Khan Academy', type: 'Interactive', url: 'https://india.khanacademy.org/' },
      { title: 'Desmos Interactive Matrix & Graphing Lab', source: 'Desmos', type: 'Interactive', url: 'https://www.desmos.com/calculator' },
    ],
  },
  {
    key: 'prob-stats',
    displayName: 'Probability & Statistics',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE', 'IT', 'Other'],
    aliases: ['probability & statistics', 'probability', 'statistics', 'prob', 'stats', 'random variables'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Conditional Probability & Bayes Theorem',
      'Distributions (Binomial, Poisson, Normal)',
      'Expectation, Variance & Central Limit Theorem',
      'MLE, Confidence Intervals & Hypothesis Tests',
      'Correlation, Regression & p-Values',
    ],
    resources: [
      { title: 'StatQuest — Visual Statistics & Probability', source: 'StatQuest', type: 'Video', url: 'https://statquest.org/' },
      { title: 'OpenStax Introductory Statistics (Free PDF)', source: 'OpenStax', type: 'Textbook', url: 'https://openstax.org/subjects/math' },
      { title: 'Khan Academy India Prob & Stats', source: 'Khan Academy', type: 'Interactive', url: 'https://india.khanacademy.org/' },
      { title: 'MIT OCW Probability Systems Analysis', source: 'MIT OCW', type: 'Course', url: 'https://ocw.mit.edu/' },
      { title: 'Seeing Theory — Visual Probability Book', source: 'Brown Univ.', type: 'Interactive', url: 'https://seeing-theory.brown.edu/' },
    ],
  },
  {
    key: 'ml',
    displayName: 'Machine Learning',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE', 'IT'],
    aliases: ['machine learning', 'ml', 'supervised learning', 'data science', 'scikit'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Linear/Logistic Regression & Regularization',
      'Bias-Variance Tradeoff & Cross-Validation',
      'Decision Trees, Random Forests & XGBoost',
      'SVM, k-NN, k-Means & PCA',
      'Precision, Recall, F1, ROC-AUC Metrics',
    ],
    resources: [
      { title: 'Kaggle Learn — Intro & Intermediate ML', source: 'Kaggle', type: 'Interactive', url: 'https://www.kaggle.com/learn' },
      { title: 'StatQuest Machine Learning Playlist', source: 'StatQuest', type: 'Video', url: 'https://statquest.org/' },
      { title: 'scikit-learn Official User Guide', source: 'scikit-learn', type: 'Notes', url: 'https://scikit-learn.org/stable/user_guide.html' },
      { title: 'DeepLearning.AI Free Short Courses', source: 'DeepLearning.AI', type: 'Course', url: 'https://www.deeplearning.ai/' },
      { title: 'GeeksforGeeks Machine Learning Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/machine-learning/' },
      { title: 'Roadmap.sh AI & Data Scientist Path', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
    ],
  },
  {
    key: 'dl',
    displayName: 'Deep Learning',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE'],
    aliases: ['deep learning', 'dl', 'neural networks', 'cnn', 'rnn', 'pytorch', 'transformers', 'generative ai', 'genai'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Perceptrons, Backpropagation & Autograd',
      'Activations, Optimizers (Adam) & Dropout',
      'CNNs & Transfer Learning for Vision',
      'Sequence Models, Attention & Transformers',
      'PyTorch Training Loops & GPU Debugging',
    ],
    resources: [
      { title: 'Dive into Deep Learning (d2l.ai Free Book)', source: 'D2L / Amazon', type: 'Textbook', url: 'https://d2l.ai/' },
      { title: '3Blue1Brown — Neural Networks Series', source: '3Blue1Brown', type: 'Video', url: 'https://www.3blue1brown.com/topics/neural-networks' },
      { title: 'PyTorch Official Beginner Tutorials', source: 'PyTorch', type: 'Interactive', url: 'https://pytorch.org/tutorials/' },
      { title: 'Hugging Face Free Deep Learning & RL', source: 'Hugging Face', type: 'Course', url: 'https://huggingface.co/learn' },
      { title: 'Kaggle Intro to Deep Learning', source: 'Kaggle', type: 'Interactive', url: 'https://www.kaggle.com/learn' },
    ],
  },
  {
    key: 'nlp',
    displayName: 'NLP',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE', 'IT'],
    aliases: ['nlp', 'natural language processing', 'llm', 'llms', 'rag', 'agents', 'text mining'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Tokenization, BPE, TF-IDF & Word Embeddings',
      'Self-Attention & Transformer Architectures',
      'Fine-Tuning, LoRA & Instruction Tuning',
      'RAG Pipelines, Vector Search & Chunking',
      'Hallucination Evals & Prompt Safety',
    ],
    resources: [
      { title: 'Speech & Language Processing (Jurafsky 3e)', source: 'Stanford', type: 'Textbook', url: 'https://web.stanford.edu/~jurafsky/slp3/' },
      { title: 'Hugging Face NLP, LLM & Agents Course', source: 'Hugging Face', type: 'Course', url: 'https://huggingface.co/learn' },
      { title: 'DeepLearning.AI LLM & RAG Courses', source: 'DeepLearning.AI', type: 'Course', url: 'https://www.deeplearning.ai/' },
      { title: 'GeeksforGeeks NLP Complete Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/natural-language-processing-overview/' },
      { title: 'Dive into Deep Learning — Attention Ch.', source: 'D2L', type: 'Textbook', url: 'https://d2l.ai/' },
    ],
  },
  {
    key: 'python-data',
    displayName: 'Python & Data Engg',
    category: 'AI / ML & Data',
    branches: ['AI/ML', 'CSE', 'IT'],
    aliases: ['python & data engg', 'python', 'data engineering', 'pandas', 'numpy', 'analytics', 'etl'],
    quizId: 'skill-python-ai',
    keyTopics: [
      'Python Data Structures, Generators & OOP',
      'NumPy Vectorization & Pandas DataFrames',
      'Data Cleaning, EDA & Visualization',
      'SQL ETL Pipelines, Indexing & Parquet',
      'Unit Testing & Notebook-to-Script Hygiene',
    ],
    resources: [
      { title: 'Harvard CS50P — Programming with Python', source: 'Harvard CS50', type: 'Course', url: 'https://cs50.harvard.edu/python/' },
      { title: 'Kaggle Python, Pandas & Data Cleaning', source: 'Kaggle', type: 'Interactive', url: 'https://www.kaggle.com/learn' },
      { title: 'Official Python 3 Tutorial & Docs', source: 'Python.org', type: 'Notes', url: 'https://docs.python.org/3/tutorial/' },
      { title: 'SQLBolt Interactive Query Practice', source: 'SQLBolt', type: 'Interactive', url: 'https://sqlbolt.com/' },
      { title: 'GeeksforGeeks Python Programming Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/python-programming-language-tutorial/' },
      { title: 'Roadmap.sh Data Engineer Roadmap', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
    ],
  },

  /* ==================== OTHER / FOUNDATIONS ==================== */
  {
    key: 'engg-math',
    displayName: 'Engineering Mathematics',
    category: 'Maths & Science',
    branches: ['All'],
    aliases: ['engineering mathematics', 'engg math', 'maths', 'math', 'm1', 'm2', 'm3', 'calculus', 'differential equations', 'numerical methods'],
    quizId: 'apt-quant',
    keyTopics: [
      'Limits, Partial Derivatives & Multiple Integrals',
      'First & Higher-Order ODEs / PDEs',
      'Laplace & Fourier Transforms',
      'Vector Calculus (Grad, Div, Curl, Stokes)',
      'Numerical Methods & Complex Variables',
    ],
    resources: [
      { title: 'Paul’s Online Math Notes (Calculus & ODE)', source: 'Lamar Univ.', type: 'Notes', url: 'https://tutorial.math.lamar.edu/' },
      { title: 'OpenStax Calculus Volumes 1–3 (Free)', source: 'OpenStax', type: 'Textbook', url: 'https://openstax.org/subjects/math' },
      { title: 'Khan Academy India Calculus & Algebra', source: 'Khan Academy', type: 'Interactive', url: 'https://india.khanacademy.org/' },
      { title: 'Desmos Graphing Calculator', source: 'Desmos', type: 'Interactive', url: 'https://www.desmos.com/calculator' },
      { title: '3Blue1Brown Essence of Calculus', source: '3Blue1Brown', type: 'Video', url: 'https://www.3blue1brown.com/topics/calculus' },
      { title: 'GeeksforGeeks Engineering Maths Notes', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/engineering-mathematics-tutorials/' },
    ],
  },
  {
    key: 'engg-physics',
    displayName: 'Engineering Physics',
    category: 'Maths & Science',
    branches: ['All'],
    aliases: ['engineering physics', 'physics', 'optics', 'quantum', 'electromagnetism', 'semiconductor physics'],
    quizId: 'apt-quant',
    keyTopics: [
      'Wave Optics, Interference & Diffraction',
      'Lasers & Optical Fiber Communication',
      'Quantum Mechanics & Schrödinger Eq.',
      'Electromagnetism & Maxwell’s Equations',
      'Solid-State & Semiconductor Physics',
    ],
    resources: [
      { title: 'OpenStax University Physics Vols 1–3', source: 'OpenStax', type: 'Textbook', url: 'https://openstax.org/subjects/science' },
      { title: 'Khan Academy India Physics Library', source: 'Khan Academy', type: 'Interactive', url: 'https://india.khanacademy.org/' },
      { title: 'MIT OCW Classical Mechanics & E&M', source: 'MIT OCW', type: 'Video', url: 'https://ocw.mit.edu/' },
      { title: 'Virtual Labs India — Physics Experiments', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'NDLI Free Physics Textbooks & Papers', source: 'NDLI (Govt)', type: 'Textbook', url: 'https://ndl.education.gov.in/' },
    ],
  },
  {
    key: 'prog-basics',
    displayName: 'Programming Basics',
    category: 'DSA & Coding',
    branches: ['All'],
    aliases: ['programming basics', 'programming', 'c programming', 'pps', 'problem solving', 'coding', 'fundamentals of programming'],
    quizId: 'skill-dsa',
    keyTopics: [
      'Variables, Loops, Conditionals & Functions',
      'Arrays, Strings, Structs & File Handling',
      'Pointers & Dynamic Memory Allocation (C)',
      'Recursion & Basic Sorting/Searching',
      'Debugging & Git Basics',
    ],
    resources: [
      { title: 'Harvard CS50x OpenCourseWare', source: 'Harvard CS50', type: 'Course', url: 'https://cs50.harvard.edu/x/' },
      { title: 'LearnCpp Modern C/C++ Tutorial', source: 'LearnCPP', type: 'Textbook', url: 'https://www.learncpp.com/' },
      { title: 'GeeksforGeeks C Programming Tutorial', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/c-programming-language/' },
      { title: 'Official Python 3 Beginner Tutorial', source: 'Python.org', type: 'Notes', url: 'https://docs.python.org/3/tutorial/' },
      { title: 'Compiler Explorer (See C/Python Execution)', source: 'Godbolt', type: 'Interactive', url: 'https://godbolt.org/' },
      { title: 'freeCodeCamp Beginner Coding Tracks', source: 'freeCodeCamp', type: 'Interactive', url: 'https://www.freecodecamp.org/' },
    ],
  },
  {
    key: 'core-lab',
    displayName: 'Core Lab',
    category: 'Aptitude & GATE',
    branches: ['All'],
    aliases: ['core lab', 'lab', 'practical', 'viva', 'workshop', 'experiment', 'lab record'],
    quizId: 'skill-core',
    keyTopics: [
      'Pre-Lab Theory & Circuit / Setup Diagram',
      'Error Estimation, Least Count & Units',
      'Observations Table, Plots & Sample Calcs',
      'Concise LaTeX / Typed Lab Report',
      'Common Viva Voce Conceptual Questions',
    ],
    resources: [
      { title: 'Virtual Labs India (All Branches — MoE)', source: 'Govt of India', type: 'Lab', url: 'https://www.vlab.co.in/' },
      { title: 'Overleaf Free LaTeX Lab Report Guides', source: 'Overleaf', type: 'Notes', url: 'https://www.overleaf.com/learn' },
      { title: 'Falstad CircuitJS (Quick Lab Verification)', source: 'Falstad', type: 'Lab', url: 'https://www.falstad.com/circuit/' },
      { title: 'Wokwi Embedded Hardware Simulator', source: 'Wokwi', type: 'Lab', url: 'https://wokwi.com/' },
      { title: 'NDLI Lab Manuals & Reference Books', source: 'NDLI (Govt)', type: 'Textbook', url: 'https://ndl.education.gov.in/' },
    ],
  },
  {
    key: 'project-mgmt',
    displayName: 'Project Management',
    category: 'Aptitude & GATE',
    branches: ['All'],
    aliases: ['project management', 'management', 'engineering economics', 'agile', 'capstone', 'major project'],
    quizId: 'apt-reason',
    keyTopics: [
      'Project Scope, WBS & Gantt Scheduling',
      'Critical Path Method (CPM) & PERT',
      'Cost Estimation, NPV & Break-Even Analysis',
      'Agile Sprints, Retrospectives & Risk Matrix',
      'Documentation, Demos & Stakeholder Comm',
    ],
    resources: [
      { title: 'TCS iON Free Career & Project Basics', source: 'TCS iON', type: 'Course', url: 'https://learning.tcsionhub.in/' },
      { title: 'GeeksforGeeks Software Project Mgmt', source: 'GeeksforGeeks', type: 'Notes', url: 'https://www.geeksforgeeks.org/software-project-management/' },
      { title: 'Overleaf Thesis & Project Report Guide', source: 'Overleaf', type: 'Notes', url: 'https://www.overleaf.com/learn' },
      { title: 'NPTEL Project Management & Soft Skills', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Roadmap.sh Product & Tech Lead Paths', source: 'Roadmap.sh', type: 'Roadmap', url: 'https://roadmap.sh/' },
    ],
  },
  {
    key: 'comm-skills',
    displayName: 'Communication Skills',
    category: 'Aptitude & GATE',
    branches: ['All'],
    aliases: ['communication skills', 'communication', 'english', 'soft skills', 'technical writing', 'hr', 'verbal', 'presentation'],
    quizId: 'apt-reason',
    keyTopics: [
      'Crisp Email, Resume & Cover Letter Writing',
      'STAR Method for HR & Behavioral Answers',
      'Technical Presentation & Slide Clarity',
      'Group Discussion (GD) & Active Listening',
      'Reading Comprehension & Grammar Drills',
    ],
    resources: [
      { title: 'TCS iON Career Edge — Young Professional', source: 'TCS iON', type: 'Course', url: 'https://learning.tcsionhub.in/' },
      { title: 'NPTEL Developing Soft Skills & Comm', source: 'NPTEL / IIT', type: 'Video', url: 'https://nptel.ac.in/' },
      { title: 'Overleaf Resume & Technical Report Docs', source: 'Overleaf', type: 'Notes', url: 'https://www.overleaf.com/learn' },
      { title: 'Khan Academy Grammar & Writing', source: 'Khan Academy', type: 'Interactive', url: 'https://india.khanacademy.org/' },
      { title: 'NDLI Communication & Aptitude Books', source: 'NDLI (Govt)', type: 'Textbook', url: 'https://ndl.education.gov.in/' },
    ],
  },
];

/* Extra general Aptitude / GATE entries included in the full Resources directory */
const GENERAL_EXTRA_RESOURCES: ResourceItem[] = [
  {
    subject: 'Aptitude & GATE',
    title: 'GATE 2027 Official Portal & Papers (IIT Madras)',
    source: 'GATE Official',
    type: 'PYQ',
    branches: ['All'],
    keywords: ['gate', 'pyq', 'aptitude', 'exam', 'psu', 'syllabus'],
    url: 'https://gate2027.iitm.ac.in/',
  },
  {
    subject: 'Aptitude & GATE',
    title: 'GATE Overflow Complete CS Archive & Solutions',
    source: 'GATE Overflow',
    type: 'PYQ',
    branches: ['CSE', 'IT', 'AI/ML'],
    keywords: ['gate', 'pyq', 'cs', 'os', 'dbms', 'cn', 'dsa', 'compiler'],
    url: 'https://www.gatecse.in/',
  },
  {
    subject: 'Aptitude & GATE',
    title: 'National Digital Library of India (NDLI)',
    source: 'NDLI (Govt)',
    type: 'Textbook',
    branches: ['All'],
    keywords: ['ndli', 'textbook', 'books', 'pyq', 'notes', 'library'],
    url: 'https://ndl.education.gov.in/',
  },
  {
    subject: 'Aptitude & GATE',
    title: 'SWAYAM Free IIT/IISc Semester Courses',
    source: 'SWAYAM',
    type: 'Course',
    branches: ['All'],
    keywords: ['swayam', 'nptel', 'credit', 'course', 'semester'],
    url: 'https://swayam.gov.in/',
  },
];

/** Flattened, deduplicated master directory of subject-specific resources for the Study Resources modal. */
export const RESOURCE_LINKS: ResourceItem[] = (() => {
  const seen = new Set<string>();
  const out: ResourceItem[] = [];

  for (const pack of SUBJECT_RESOURCE_PACKS) {
    for (const r of pack.resources) {
      const dedupeKey = `${pack.displayName}::${r.title}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      out.push({
        subject: pack.displayName,
        title: r.title,
        source: r.source,
        type: r.type,
        branches: pack.branches,
        keywords: [...pack.aliases, pack.category.toLowerCase(), pack.displayName.toLowerCase()],
        url: r.url,
      });
    }
  }

  for (const extra of GENERAL_EXTRA_RESOURCES) {
    const dedupeKey = `${extra.subject}::${extra.title}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    out.push(extra);
  }

  return out;
})();

function toResourceItems(pack: SubjectResourcePack): ResourceItem[] {
  return pack.resources.map((r) => ({
    subject: pack.displayName,
    title: r.title,
    source: r.source,
    type: r.type,
    branches: pack.branches,
    keywords: pack.aliases,
    url: r.url,
  }));
}

/**
 * Match any subject name (preset or custom student entry) to its dedicated
 * free study resources, high-yield key topics, and closest practice quiz.
 */
export function getResourcesForSubject(
  subjectName: string,
  branch: BranchKey
): { resources: ResourceItem[]; keyTopics: string[]; quizId: string; matchedTitle: string } {
  const clean = subjectName.trim().toLowerCase();

  // 1. Exact display name or exact alias match (highest precision)
  const exact = SUBJECT_RESOURCE_PACKS.find(
    (p) =>
      p.displayName.toLowerCase() === clean ||
      p.aliases.some((a) => a === clean)
  );
  if (exact) {
    return {
      resources: toResourceItems(exact),
      keyTopics: exact.keyTopics,
      quizId: exact.quizId,
      matchedTitle: exact.displayName,
    };
  }

  // 2. Smart scored fuzzy/token match (handles custom titles like "Operating Systems Lab" or "Thermodynamics 2")
  const tokens = clean.split(/[^a-z0-9+]+/).filter((t) => t.length >= 2);
  let bestPack: SubjectResourcePack | null = null;
  let bestScore = 0;

  for (const p of SUBJECT_RESOURCE_PACKS) {
    let score = 0;
    for (const alias of p.aliases) {
      if (alias.length >= 3 && clean.includes(alias)) {
        score += 10 + alias.length; // prefer longer specific phrases over short acronyms
      } else if (alias.length === 2 && tokens.includes(alias)) {
        score += 8;
      } else if (tokens.some((t) => t.length >= 4 && (alias.includes(t) || t.includes(alias)))) {
        score += 3;
      }
    }
    if (p.branches.includes(branch)) score += 2;
    else if (p.branches.includes('All')) score += 1;

    if (score > bestScore) {
      bestScore = score;
      bestPack = p;
    }
  }

  if (bestPack && bestScore >= 6) {
    return {
      resources: toResourceItems(bestPack),
      keyTopics: bestPack.keyTopics,
      quizId: bestPack.quizId,
      matchedTitle: bestPack.displayName,
    };
  }

  // 3. Guaranteed rich branch-specific fallback (never empty!)
  const branchPacks = SUBJECT_RESOURCE_PACKS.filter(
    (p) => p.branches.includes(branch) || p.branches.includes('All')
  );
  const combined: ResourceItem[] = [];
  const seenUrls = new Set<string>();
  for (const p of branchPacks) {
    for (const r of p.resources) {
      if (seenUrls.has(r.url)) continue;
      seenUrls.add(r.url);
      combined.push({
        subject: p.displayName,
        title: r.title,
        source: r.source,
        type: r.type,
        branches: p.branches,
        keywords: p.aliases,
        url: r.url,
      });
      if (combined.length >= 5) break;
    }
    if (combined.length >= 5) break;
  }

  return {
    resources: [...combined, ...GENERAL_EXTRA_RESOURCES.slice(0, 1)].slice(0, 6),
    keyTopics: [
      'Core syllabus definitions & derivations',
      'Standard textbook solved examples',
      'Unit-wise short notes & formulas',
      'Previous 3 years university question papers',
    ],
    quizId: branch === 'ECE' || branch === 'EEE' || branch === 'ME' || branch === 'CE' ? 'skill-core' : 'skill-cs',
    matchedTitle: `${branch} Study Pack`,
  };
}
