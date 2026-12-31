export type DsaTopic =
  | 'Arrays & Hashing'
  | 'Two Pointers & Window'
  | 'Stack & Queue'
  | 'Binary Search'
  | 'Linked List'
  | 'Trees & Graphs'
  | 'Dynamic Programming'
  | 'SQL Patterns';

export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface DsaProblem {
  id: string;
  topic: DsaTopic;
  title: string;
  difficulty: DsaDifficulty;
  pattern: string;
  url: string;
}

export const DSA_TOPICS: DsaTopic[] = [
  'Arrays & Hashing',
  'Two Pointers & Window',
  'Stack & Queue',
  'Binary Search',
  'Linked List',
  'Trees & Graphs',
  'Dynamic Programming',
  'SQL Patterns',
];

export const DSA_PROBLEMS: DsaProblem[] = [
  /* Arrays & Hashing */
  { id: 'dsa-1', topic: 'Arrays & Hashing', title: 'Two Sum', difficulty: 'Easy', pattern: 'HashMap complement lookup', url: 'https://leetcode.com/problems/two-sum/' },
  { id: 'dsa-2', topic: 'Arrays & Hashing', title: 'Valid Anagram', difficulty: 'Easy', pattern: 'Frequency counter array', url: 'https://leetcode.com/problems/valid-anagram/' },
  { id: 'dsa-3', topic: 'Arrays & Hashing', title: 'Group Anagrams', difficulty: 'Medium', pattern: 'Sorted/count key bucketing', url: 'https://leetcode.com/problems/group-anagrams/' },
  { id: 'dsa-4', topic: 'Arrays & Hashing', title: 'Product of Array Except Self', difficulty: 'Medium', pattern: 'Prefix & suffix products', url: 'https://leetcode.com/problems/product-of-array-except-self/' },

  /* Two Pointers & Window */
  { id: 'dsa-5', topic: 'Two Pointers & Window', title: 'Valid Palindrome', difficulty: 'Easy', pattern: 'Converging left/right pointers', url: 'https://leetcode.com/problems/valid-palindrome/' },
  { id: 'dsa-6', topic: 'Two Pointers & Window', title: '3Sum', difficulty: 'Medium', pattern: 'Sort + fixed element two pointers', url: 'https://leetcode.com/problems/3sum/' },
  { id: 'dsa-7', topic: 'Two Pointers & Window', title: 'Best Time to Buy & Sell Stock', difficulty: 'Easy', pattern: 'Track running min price', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
  { id: 'dsa-8', topic: 'Two Pointers & Window', title: 'Longest Substring Without Repeating Chars', difficulty: 'Medium', pattern: 'Variable sliding window + Set', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },

  /* Stack & Queue */
  { id: 'dsa-9', topic: 'Stack & Queue', title: 'Valid Parentheses', difficulty: 'Easy', pattern: 'Bracket matching stack', url: 'https://leetcode.com/problems/valid-parentheses/' },
  { id: 'dsa-10', topic: 'Stack & Queue', title: 'Min Stack', difficulty: 'Medium', pattern: 'Auxiliary min tracking', url: 'https://leetcode.com/problems/min-stack/' },
  { id: 'dsa-11', topic: 'Stack & Queue', title: 'Daily Temperatures', difficulty: 'Medium', pattern: 'Monotonic decreasing stack', url: 'https://leetcode.com/problems/daily-temperatures/' },
  { id: 'dsa-12', topic: 'Stack & Queue', title: 'Implement Queue Using Stacks', difficulty: 'Easy', pattern: 'Amortized two-stack reversal', url: 'https://leetcode.com/problems/implement-queue-using-stacks/' },

  /* Binary Search */
  { id: 'dsa-13', topic: 'Binary Search', title: 'Binary Search', difficulty: 'Easy', pattern: 'Classic half-interval search', url: 'https://leetcode.com/problems/binary-search/' },
  { id: 'dsa-14', topic: 'Binary Search', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', pattern: 'Identify sorted half first', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
  { id: 'dsa-15', topic: 'Binary Search', title: 'Koko Eating Bananas', difficulty: 'Medium', pattern: 'Binary search on answer space', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
  { id: 'dsa-16', topic: 'Binary Search', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', pattern: 'Pivot boundary shrink', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },

  /* Linked List */
  { id: 'dsa-17', topic: 'Linked List', title: 'Reverse Linked List', difficulty: 'Easy', pattern: 'Iterative prev/curr/next', url: 'https://leetcode.com/problems/reverse-linked-list/' },
  { id: 'dsa-18', topic: 'Linked List', title: 'Linked List Cycle', difficulty: 'Easy', pattern: 'Floyd fast & slow pointers', url: 'https://leetcode.com/problems/linked-list-cycle/' },
  { id: 'dsa-19', topic: 'Linked List', title: 'Merge Two Sorted Lists', difficulty: 'Easy', pattern: 'Dummy head pointer splice', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
  { id: 'dsa-20', topic: 'Linked List', title: 'LRU Cache', difficulty: 'Medium', pattern: 'HashMap + doubly linked list', url: 'https://leetcode.com/problems/lru-cache/' },

  /* Trees & Graphs */
  { id: 'dsa-21', topic: 'Trees & Graphs', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', pattern: 'Recursive DFS / BFS level count', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
  { id: 'dsa-22', topic: 'Trees & Graphs', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', pattern: 'Queue-based BFS by layer', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
  { id: 'dsa-23', topic: 'Trees & Graphs', title: 'Validate Binary Search Tree', difficulty: 'Medium', pattern: 'Min/max bounds DFS', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
  { id: 'dsa-24', topic: 'Trees & Graphs', title: 'Number of Islands', difficulty: 'Medium', pattern: 'Grid flood-fill DFS/BFS', url: 'https://leetcode.com/problems/number-of-islands/' },

  /* Dynamic Programming */
  { id: 'dsa-25', topic: 'Dynamic Programming', title: 'Climbing Stairs', difficulty: 'Easy', pattern: '1D Fibonacci transition', url: 'https://leetcode.com/problems/climbing-stairs/' },
  { id: 'dsa-26', topic: 'Dynamic Programming', title: 'House Robber', difficulty: 'Medium', pattern: 'Pick / skip state transition', url: 'https://leetcode.com/problems/house-robber/' },
  { id: 'dsa-27', topic: 'Dynamic Programming', title: 'Coin Change', difficulty: 'Medium', pattern: 'Unbounded knapsack bottom-up', url: 'https://leetcode.com/problems/coin-change/' },
  { id: 'dsa-28', topic: 'Dynamic Programming', title: 'Longest Common Subsequence', difficulty: 'Medium', pattern: '2D grid match / skip DP', url: 'https://leetcode.com/problems/longest-common-subsequence/' },

  /* SQL Patterns */
  { id: 'dsa-29', topic: 'SQL Patterns', title: 'Combine Two Tables (LEFT JOIN)', difficulty: 'Easy', pattern: 'Outer join preserving left rows', url: 'https://leetcode.com/problems/combine-two-tables/' },
  { id: 'dsa-30', topic: 'SQL Patterns', title: 'Second Highest Salary', difficulty: 'Medium', pattern: 'Subquery / DENSE_RANK / LIMIT', url: 'https://leetcode.com/problems/second-highest-salary/' },
  { id: 'dsa-31', topic: 'SQL Patterns', title: 'Duplicate Emails (GROUP BY + HAVING)', difficulty: 'Easy', pattern: 'Aggregate filter with HAVING', url: 'https://leetcode.com/problems/duplicate-emails/' },
  { id: 'dsa-32', topic: 'SQL Patterns', title: 'SQLBolt Complete Interactive Drills', difficulty: 'Easy', pattern: 'JOINs, aggregations & updates', url: 'https://sqlbolt.com/' },
];

export type FlashcardDeck =
  | 'Aptitude & Formulas'
  | 'DSA & Big-O'
  | 'DBMS & SQL'
  | 'OS & Networks'
  | 'Core Engg';

export interface FlashcardItem {
  id: string;
  deck: FlashcardDeck;
  front: string;
  back: string;
}

export const FLASHCARD_DECKS: FlashcardDeck[] = [
  'Aptitude & Formulas',
  'DSA & Big-O',
  'DBMS & SQL',
  'OS & Networks',
  'Core Engg',
];

export const FLASHCARDS: FlashcardItem[] = [
  /* Aptitude & Formulas */
  { id: 'fc-apt-1', deck: 'Aptitude & Formulas', front: 'Convert speed from m/s to km/h (and vice versa)?', back: 'm/s × 18/5 = km/h. km/h × 5/18 = m/s.' },
  { id: 'fc-apt-2', deck: 'Aptitude & Formulas', front: 'Average speed for equal distances at speeds x and y?', back: 'Harmonic mean: (2xy) / (x + y).' },
  { id: 'fc-apt-3', deck: 'Aptitude & Formulas', front: 'Compound Interest formula (compounded annually)?', back: 'A = P(1 + R/100)^n, and CI = A − P.' },
  { id: 'fc-apt-4', deck: 'Aptitude & Formulas', front: 'Sum of first n natural numbers & squares?', back: 'Σn = n(n+1)/2 · Σn² = n(n+1)(2n+1)/6.' },
  { id: 'fc-apt-5', deck: 'Aptitude & Formulas', front: 'Permutations nPr vs Combinations nCr?', back: 'nPr = n! / (n−r)! (order matters). nCr = n! / (r!(n−r)!) (order ignored).' },
  { id: 'fc-apt-6', deck: 'Aptitude & Formulas', front: 'Net % change after +a% then −a%?', back: 'Always a net decrease of (a² / 100)%.' },
  { id: 'fc-apt-7', deck: 'Aptitude & Formulas', front: 'Profit % & Discount % base values?', back: 'Profit % is always on Cost Price (CP). Discount % is always on Marked Price (MP).' },
  { id: 'fc-apt-8', deck: 'Aptitude & Formulas', front: 'Bayes’ Theorem formula?', back: 'P(A|B) = [P(B|A) · P(A)] / P(B).' },

  /* DSA & Big-O */
  { id: 'fc-dsa-1', deck: 'DSA & Big-O', front: 'Time complexity of Merge Sort vs Quick Sort (worst case)?', back: 'Merge Sort: always O(n log n), O(n) space. Quick Sort: avg O(n log n), worst O(n²).' },
  { id: 'fc-dsa-2', deck: 'DSA & Big-O', front: 'When should you use a Min/Max Heap (Priority Queue)?', back: 'Top-K elements, merging K sorted lists, Dijkstra shortest path, or median stream. Insert/Pop = O(log n).' },
  { id: 'fc-dsa-3', deck: 'DSA & Big-O', front: 'BFS vs DFS: which guarantees shortest path in unweighted graphs?', back: 'BFS (uses a Queue) always finds the shortest edge-count path.' },
  { id: 'fc-dsa-4', deck: 'DSA & Big-O', front: 'How to detect a cycle in a directed graph?', back: 'DFS with 3 states (unvisited, visiting/recursion stack, done) OR Kahn’s Topological Sort (BFS indegree).' },
  { id: 'fc-dsa-5', deck: 'DSA & Big-O', front: 'Binary Search safe midpoint calculation?', back: 'mid = low + Math.floor((high − low) / 2) — prevents integer overflow in C++/Java.' },
  { id: 'fc-dsa-6', deck: 'DSA & Big-O', front: 'Two conditions required for Dynamic Programming?', back: '1) Overlapping subproblems, 2) Optimal substructure.' },
  { id: 'fc-dsa-7', deck: 'DSA & Big-O', front: 'Amortized time complexity of appending to a dynamic array?', back: 'O(1) amortized (resizing by 2× copies n elements only occasionally).' },
  { id: 'fc-dsa-8', deck: 'DSA & Big-O', front: 'Disjoint Set Union (Union-Find) complexity with path compression?', back: 'Near constant: O(α(n)) per union/find, where α is the inverse Ackermann function.' },

  /* DBMS & SQL */
  { id: 'fc-db-1', deck: 'DBMS & SQL', front: 'SQL logical execution order of clauses?', back: 'FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.' },
  { id: 'fc-db-2', deck: 'DBMS & SQL', front: 'DELETE vs TRUNCATE vs DROP?', back: 'DELETE removes filtered rows (rollbackable). TRUNCATE empties all rows fast (keeps schema). DROP removes the table itself.' },
  { id: 'fc-db-3', deck: 'DBMS & SQL', front: 'Difference between 2NF, 3NF, and BCNF?', back: '2NF: no partial dependencies. 3NF: no transitive dependencies. BCNF: every determinant X→Y must have X as a superkey.' },
  { id: 'fc-db-4', deck: 'DBMS & SQL', front: 'Explain ACID properties in one line each.', back: 'Atomicity (all-or-nothing), Consistency (valid state), Isolation (concurrent safety), Durability (survives crash).' },
  { id: 'fc-db-5', deck: 'DBMS & SQL', front: 'RANK() vs DENSE_RANK() vs ROW_NUMBER()?', back: 'Tie scores (100,100,90): ROW_NUMBER = 1,2,3 · RANK = 1,1,3 · DENSE_RANK = 1,1,2.' },
  { id: 'fc-db-6', deck: 'DBMS & SQL', front: 'Why do databases prefer B+ Trees over Hash Indexes?', back: 'B+ Trees store all data in linked leaf nodes, enabling fast range queries (BETWEEN, ORDER BY) as well as point lookups.' },
  { id: 'fc-db-7', deck: 'DBMS & SQL', front: 'Clustered vs Non-Clustered Index?', back: 'Clustered sorts actual table rows (max 1 per table). Non-clustered holds separate key→row pointers (many allowed).' },
  { id: 'fc-db-8', deck: 'DBMS & SQL', front: 'What is a Dirty Read vs Phantom Read?', back: 'Dirty Read: reading uncommitted changes. Phantom Read: re-running a range query returns newly inserted rows.' },

  /* OS & Networks */
  { id: 'fc-os-1', deck: 'OS & Networks', front: 'Process vs Thread: what is shared?', back: 'Threads of the same process share code, heap & open files, but keep separate stacks, registers & program counters.' },
  { id: 'fc-os-2', deck: 'OS & Networks', front: 'The 4 Coffman conditions required for Deadlock?', back: 'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. Break any one to prevent deadlock.' },
  { id: 'fc-os-3', deck: 'OS & Networks', front: 'What causes Thrashing in virtual memory?', back: 'Excessive page faults when active working sets exceed physical RAM—CPU spends more time swapping than executing.' },
  { id: 'fc-os-4', deck: 'OS & Networks', front: 'Purpose of a TLB (Translation Lookaside Buffer)?', back: 'Fast hardware cache storing recent virtual-to-physical page translations to speed up paging.' },
  { id: 'fc-os-5', deck: 'OS & Networks', front: 'TCP 3-Way Handshake sequence?', back: 'Client sends SYN → Server replies SYN-ACK → Client sends ACK. Connection established!' },
  { id: 'fc-os-6', deck: 'OS & Networks', front: 'Key differences between TCP and UDP?', back: 'TCP is connection-oriented, reliable & ordered (HTTP, SSH). UDP is connectionless, faster & low overhead (DNS, streaming).' },
  { id: 'fc-os-7', deck: 'OS & Networks', front: 'HTTP status codes: 200, 301, 401, 403, 404, 500?', back: '200 OK · 301 Moved · 401 Unauthenticated · 403 Forbidden · 404 Not Found · 500 Server Error.' },
  { id: 'fc-os-8', deck: 'OS & Networks', front: 'What happens when you type a URL in the browser?', back: 'DNS lookup → TCP/TLS handshake → HTTP request → server response → HTML/CSS/JS parse, layout & paint.' },

  /* Core Engg */
  { id: 'fc-core-1', deck: 'Core Engg', front: 'SPI vs I2C vs UART wire count & speed?', back: 'UART: 2 wires (async, 1-to-1). I2C: 2 wires SDA/SCL (multi-device, addressed). SPI: 4 wires (fastest, full-duplex).' },
  { id: 'fc-core-2', deck: 'Core Engg', front: 'Setup Time vs Hold Time in VLSI / Digital Logic?', back: 'Setup: data stable BEFORE clock edge. Hold: data stable AFTER clock edge. Violations cause metastability.' },
  { id: 'fc-core-3', deck: 'Core Engg', front: 'Volatile keyword in Embedded C — why use it?', back: 'Stops the compiler from caching/optimizing away reads/writes to hardware registers or ISR-shared variables.' },
  { id: 'fc-core-4', deck: 'Core Engg', front: 'Star (Y) vs Delta (Δ) 3-phase voltage & current?', back: 'Star: V_L = √3·V_ph, I_L = I_ph. Delta: V_L = V_ph, I_L = √3·I_ph.' },
  { id: 'fc-core-5', deck: 'Core Engg', front: 'PID controller roles (P, I, D)?', back: 'P reacts to present error · I eliminates steady-state error · D dampens overshoot & predicts trend.' },
  { id: 'fc-core-6', deck: 'Core Engg', front: '1st & 2nd Laws of Thermodynamics in one line?', back: '1st: Energy is conserved (ΔU = Q − W). 2nd: Entropy of an isolated system never decreases.' },
  { id: 'fc-core-7', deck: 'Core Engg', front: 'Bernoulli’s equation assumptions?', back: 'Steady, incompressible, inviscid (frictionless) flow along a single streamline.' },
  { id: 'fc-core-8', deck: 'Core Engg', front: 'Factor of Safety (FoS) formula?', back: 'Ductile: Yield Stress / Working Stress. Brittle: Ultimate Stress / Working Stress.' },
];
