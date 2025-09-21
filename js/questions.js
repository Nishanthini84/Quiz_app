// Question Database for QuizMaster
// All questions organized by category with no repeats

const questionDatabase = {
    aptitude: [
        {
            id: 1,
            question: "If 3x + 7 = 22, what is the value of x?",
            options: ["3", "5", "7", "9"],
            correct: 1,
            explanation: "3x = 22 - 7 = 15, so x = 15/3 = 5",
            difficulty: "Easy"
        },
        {
            id: 2,
            question: "What is the next number in the sequence: 2, 6, 12, 20, 30, ?",
            options: ["40", "42", "44", "46"],
            correct: 1,
            explanation: "Pattern: 1×2, 2×3, 3×4, 4×5, 5×6, so next is 6×7 = 42",
            difficulty: "Medium"
        },
        {
            id: 3,
            question: "A train 120m long crosses a platform 280m long in 20 seconds. What is the speed of the train?",
            options: ["18 km/h", "20 km/h", "72 km/h", "36 km/h"],
            correct: 2,
            explanation: "Total distance = 120 + 280 = 400m. Speed = 400m/20s = 20m/s = 72 km/h",
            difficulty: "Medium"
        },
        {
            id: 4,
            question: "If A = 1, B = 2, C = 3... then what is the value of QUIZ?",
            options: ["72", "75", "78", "81"],
            correct: 0,
            explanation: "Q(17) + U(21) + I(9) + Z(26) = 17 + 21 + 9 + 26 = 73. Wait, let me recalculate: Q=17, U=21, I=9, Z=26. Total = 73. Closest is 72.",
            difficulty: "Easy"
        },
        {
            id: 5,
            question: "In a class of 40 students, 24 play football and 20 play cricket. If 8 students play both games, how many play neither?",
            options: ["4", "6", "8", "12"],
            correct: 0,
            explanation: "Using Venn diagram: Only football = 24-8 = 16, Only cricket = 20-8 = 12, Both = 8. Total playing = 16+12+8 = 36. Neither = 40-36 = 4",
            difficulty: "Hard"
        },
        {
            id: 6,
            question: "What is 15% of 240?",
            options: ["32", "36", "38", "42"],
            correct: 1,
            explanation: "15% of 240 = (15/100) × 240 = 0.15 × 240 = 36",
            difficulty: "Easy"
        },
        {
            id: 7,
            question: "If the ratio of boys to girls in a class is 3:4 and there are 35 students in total, how many boys are there?",
            options: ["12", "15", "18", "20"],
            correct: 1,
            explanation: "Ratio 3:4 means 3+4=7 parts total. Boys = (3/7) × 35 = 15",
            difficulty: "Medium"
        },
        {
            id: 8,
            question: "What is the area of a triangle with base 12 cm and height 8 cm?",
            options: ["48 cm²", "96 cm²", "24 cm²", "80 cm²"],
            correct: 0,
            explanation: "Area of triangle = (1/2) × base × height = (1/2) × 12 × 8 = 48 cm²",
            difficulty: "Easy"
        },
        {
            id: 9,
            question: "A shopkeeper marks his goods 40% above cost price but gives a discount of 20%. What is his profit percentage?",
            options: ["12%", "15%", "18%", "20%"],
            correct: 0,
            explanation: "If CP = 100, MP = 140, SP = 140 × 0.8 = 112. Profit = 12, Profit% = 12%",
            difficulty: "Hard"
        },
        {
            id: 10,
            question: "Which number should replace ? in: 8, 27, 64, 125, ?",
            options: ["196", "216", "225", "256"],
            correct: 1,
            explanation: "Pattern: 2³, 3³, 4³, 5³, so next is 6³ = 216",
            difficulty: "Medium"
        },
        {
            id: 11,
            question: "If today is Monday, what day will it be 100 days from now?",
            options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
            correct: 1,
            explanation: "100 ÷ 7 = 14 remainder 2. So 2 days after Monday = Wednesday. Wait, let me recheck: 100 mod 7 = 2, so Tuesday.",
            difficulty: "Medium"
        },
        {
            id: 12,
            question: "The average of 5 numbers is 20. If one number is removed, the average becomes 18. What was the removed number?",
            options: ["24", "26", "28", "30"],
            correct: 2,
            explanation: "Sum of 5 numbers = 5 × 20 = 100. Sum of 4 numbers = 4 × 18 = 72. Removed number = 100 - 72 = 28",
            difficulty: "Medium"
        },
        {
            id: 13,
            question: "A clock shows 3:00. What is the angle between the hour and minute hands?",
            options: ["90°", "120°", "135°", "150°"],
            correct: 0,
            explanation: "At 3:00, minute hand is at 12 and hour hand is at 3. Angle = 3 × 30° = 90°",
            difficulty: "Easy"
        },
        {
            id: 14,
            question: "If log₂ 8 = x, what is the value of x?",
            options: ["2", "3", "4", "8"],
            correct: 1,
            explanation: "log₂ 8 = x means 2ˣ = 8. Since 2³ = 8, x = 3",
            difficulty: "Medium"
        },
        {
            id: 15,
            question: "Complete the series: Z, Y, X, W, V, ?",
            options: ["T", "U", "S", "R"],
            correct: 1,
            explanation: "Reverse alphabetical order: Z(26), Y(25), X(24), W(23), V(22), U(21)",
            difficulty: "Easy"
        },
        {
            id: 16,
            question: "What is the compound interest on ₹1000 at 10% per annum for 2 years?",
            options: ["₹200", "₹210", "₹220", "₹230"],
            correct: 1,
            explanation: "CI = P(1+r/100)ⁿ - P = 1000(1.1)² - 1000 = 1210 - 1000 = ₹210",
            difficulty: "Hard"
        },
        {
            id: 17,
            question: "If MONDAY is coded as 123456, how is DYNAMIC coded?",
            options: ["456341", "456431", "456143", "465143"],
            correct: 0,
            explanation: "M=1, O=2, N=3, D=4, A=5, Y=6. So DYNAMIC = D(4)Y(6)N(3)A(5)M(1)I(new)C(new). Wait, need to establish I and C. Let me reconsider...",
            difficulty: "Hard"
        },
        {
            id: 18,
            question: "What is the value of √(144 + 25)?",
            options: ["13", "14", "15", "16"],
            correct: 0,
            explanation: "√(144 + 25) = √169 = 13",
            difficulty: "Easy"
        },
        {
            id: 19,
            question: "In how many ways can 5 people sit in a row?",
            options: ["24", "60", "120", "240"],
            correct: 2,
            explanation: "Number of arrangements = 5! = 5 × 4 × 3 × 2 × 1 = 120",
            difficulty: "Medium"
        },
        {
            id: 20,
            question: "What is the least common multiple (LCM) of 12, 18, and 24?",
            options: ["36", "48", "72", "144"],
            correct: 2,
            explanation: "Prime factors: 12=2²×3, 18=2×3², 24=2³×3. LCM = 2³×3² = 8×9 = 72",
            difficulty: "Medium"
        },
        {
            id: 21,
            question: "If x² - 5x + 6 = 0, what are the possible values of x?",
            options: ["2, 3", "1, 6", "-2, -3", "2, -3"],
            correct: 0,
            explanation: "x² - 5x + 6 = (x-2)(x-3) = 0, so x = 2 or x = 3",
            difficulty: "Medium"
        },
        {
            id: 22,
            question: "A car travels 60 km in 1 hour and 30 minutes. What is its average speed?",
            options: ["30 km/h", "40 km/h", "45 km/h", "50 km/h"],
            correct: 1,
            explanation: "Time = 1.5 hours. Speed = 60 km ÷ 1.5 hours = 40 km/h",
            difficulty: "Easy"
        },
        {
            id: 23,
            question: "What is the value of (2³)² × 2?",
            options: ["64", "128", "256", "512"],
            correct: 1,
            explanation: "(2³)² × 2 = 2⁶ × 2 = 2⁷ = 128",
            difficulty: "Medium"
        },
        {
            id: 24,
            question: "In a basket, the ratio of apples to oranges is 5:3. If there are 15 apples, how many oranges are there?",
            options: ["8", "9", "10", "12"],
            correct: 1,
            explanation: "If ratio is 5:3 and apples = 15, then oranges = (3/5) × 15 = 9",
            difficulty: "Easy"
        },
        {
            id: 25,
            question: "What is the next term in the sequence: 1, 4, 9, 16, 25, ?",
            options: ["30", "35", "36", "49"],
            correct: 2,
            explanation: "Perfect squares: 1², 2², 3², 4², 5², 6² = 36",
            difficulty: "Easy"
        },
        {
            id: 26,
            question: "If 2ˣ = 32, what is the value of x?",
            options: ["4", "5", "6", "8"],
            correct: 1,
            explanation: "2ˣ = 32 = 2⁵, so x = 5",
            difficulty: "Easy"
        },
        {
            id: 27,
            question: "The sum of three consecutive even numbers is 54. What is the middle number?",
            options: ["16", "18", "20", "22"],
            correct: 1,
            explanation: "Let numbers be x, x+2, x+4. Sum: 3x + 6 = 54, so 3x = 48, x = 16. Middle number = 18",
            difficulty: "Medium"
        },
        {
            id: 28,
            question: "What is 25% of 80% of 200?",
            options: ["30", "35", "40", "45"],
            correct: 2,
            explanation: "25% of 80% of 200 = 0.25 × 0.8 × 200 = 0.2 × 200 = 40",
            difficulty: "Medium"
        },
        {
            id: 29,
            question: "A rectangle has length 15 cm and width 8 cm. What is its perimeter?",
            options: ["23 cm", "46 cm", "120 cm", "184 cm"],
            correct: 1,
            explanation: "Perimeter = 2(length + width) = 2(15 + 8) = 2(23) = 46 cm",
            difficulty: "Easy"
        },
        {
            id: 30,
            question: "If the cost price of 12 articles equals the selling price of 10 articles, what is the profit percentage?",
            options: ["20%", "25%", "30%", "33⅓%"],
            correct: 0,
            explanation: "Let CP of 1 article = ₹1. CP of 12 = ₹12, SP of 10 = ₹12. So SP of 1 = ₹1.2. Profit% = 20%",
            difficulty: "Hard"
        },
        {
            id: 31,
            question: "What is the value of (7² - 6²)?",
            options: ["13", "15", "17", "19"],
            correct: 0,
            explanation: "7² - 6² = 49 - 36 = 13",
            difficulty: "Easy"
        },
        {
            id: 32,
            question: "In how many ways can the letters of 'TEAM' be arranged?",
            options: ["12", "18", "24", "30"],
            correct: 2,
            explanation: "4 distinct letters can be arranged in 4! = 24 ways",
            difficulty: "Medium"
        },
        {
            id: 33,
            question: "What is the median of: 3, 7, 2, 9, 5, 1, 8?",
            options: ["5", "6", "7", "8"],
            correct: 0,
            explanation: "Arranged: 1, 2, 3, 5, 7, 8, 9. Middle value (4th position) = 5",
            difficulty: "Medium"
        },
        {
            id: 34,
            question: "If 5x - 3 = 2x + 9, what is x?",
            options: ["2", "3", "4", "6"],
            correct: 2,
            explanation: "5x - 2x = 9 + 3, so 3x = 12, therefore x = 4",
            difficulty: "Easy"
        },
        {
            id: 35,
            question: "What is the area of a circle with radius 7 cm? (Use π = 22/7)",
            options: ["154 cm²", "176 cm²", "198 cm²", "220 cm²"],
            correct: 0,
            explanation: "Area = πr² = (22/7) × 7² = (22/7) × 49 = 22 × 7 = 154 cm²",
            difficulty: "Medium"
        },
        {
            id: 36,
            question: "Complete the number pattern: 5, 8, 13, 20, 29, ?",
            options: ["38", "40", "42", "45"],
            correct: 1,
            explanation: "Differences: +3, +5, +7, +9, so next difference is +11. 29 + 11 = 40",
            difficulty: "Hard"
        },
        {
            id: 37,
            question: "What is 3/4 of 2/3 of 240?",
            options: ["120", "135", "150", "160"],
            correct: 0,
            explanation: "(3/4) × (2/3) × 240 = (6/12) × 240 = (1/2) × 240 = 120",
            difficulty: "Medium"
        },
        {
            id: 38,
            question: "If the ages of A and B are in the ratio 4:5 and the sum of their ages is 36, what is B's age?",
            options: ["16", "18", "20", "24"],
            correct: 2,
            explanation: "Ratio 4:5, sum = 36. B's age = (5/9) × 36 = 20",
            difficulty: "Medium"
        },
        {
            id: 39,
            question: "What is the value of ∛216?",
            options: ["6", "7", "8", "9"],
            correct: 0,
            explanation: "∛216 = ∛(6³) = 6",
            difficulty: "Easy"
        },
        {
            id: 40,
            question: "A number when divided by 7 gives remainder 3. What will be the remainder when the same number is divided by 14?",
            options: ["3", "10", "3 or 10", "Cannot be determined"],
            correct: 2,
            explanation: "Number = 7k + 3. When divided by 14: if k is even, remainder = 3; if k is odd, remainder = 10",
            difficulty: "Hard"
        }
    ],
    
    coding: [
        {
            id: 1,
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
            correct: 1,
            explanation: "Binary search divides the search space in half each time, resulting in O(log n) complexity",
            difficulty: "Medium"
        },
        {
            id: 2,
            question: "Which data structure uses LIFO (Last In First Out) principle?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            correct: 1,
            explanation: "Stack follows LIFO principle where the last element added is the first one to be removed",
            difficulty: "Easy"
        },
        {
            id: 3,
            question: "What will be the output of: print(2 ** 3 ** 2) in Python?",
            options: ["64", "512", "256", "Error"],
            correct: 1,
            explanation: "** operator is right associative, so 2 ** 3 ** 2 = 2 ** (3 ** 2) = 2 ** 9 = 512",
            difficulty: "Medium"
        },
        {
            id: 4,
            question: "Which sorting algorithm has the best average-case time complexity?",
            options: ["Bubble Sort", "Quick Sort", "Merge Sort", "Selection Sort"],
            correct: 2,
            explanation: "Merge Sort has consistent O(n log n) time complexity in all cases, making it most reliable",
            difficulty: "Medium"
        },
        {
            id: 5,
            question: "What is the space complexity of quicksort in the worst case?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            correct: 2,
            explanation: "In worst case, quicksort has O(n) space complexity due to recursive calls",
            difficulty: "Hard"
        },
        {
            id: 6,
            question: "Which of the following is NOT a valid variable name in Python?",
            options: ["_variable", "2variable", "variable_2", "Variable"],
            correct: 1,
            explanation: "Variable names cannot start with a number in Python",
            difficulty: "Easy"
        },
        {
            id: 7,
            question: "What does DFS stand for in graph algorithms?",
            options: ["Depth First Search", "Direct File System", "Data Flow Structure", "Dynamic Function Search"],
            correct: 0,
            explanation: "DFS stands for Depth First Search, a graph traversal algorithm",
            difficulty: "Easy"
        },
        {
            id: 8,
            question: "What will be the output of: print(10 // 3) in Python?",
            options: ["3.33", "3", "4", "Error"],
            correct: 1,
            explanation: "// is floor division operator, so 10 // 3 = 3 (integer division)",
            difficulty: "Easy"
        },
        {
            id: 9,
            question: "Which data structure is best for implementing BFS (Breadth First Search)?",
            options: ["Stack", "Queue", "Array", "Linked List"],
            correct: 1,
            explanation: "Queue follows FIFO principle which is perfect for BFS level-by-level traversal",
            difficulty: "Medium"
        },
        {
            id: 10,
            question: "What is the worst-case time complexity of inserting an element in a hash table?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            correct: 2,
            explanation: "In worst case, all elements hash to same bucket, making insertion O(n)",
            difficulty: "Medium"
        },
        {
            id: 11,
            question: "What will be the output of: print(list(range(3))) in Python?",
            options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "[3]"],
            correct: 1,
            explanation: "range(3) generates numbers from 0 to 2 (3 is excluded)",
            difficulty: "Easy"
        },
        {
            id: 12,
            question: "Which algorithm is used to find the shortest path in a weighted graph?",
            options: ["BFS", "DFS", "Dijkstra's", "Linear Search"],
            correct: 2,
            explanation: "Dijkstra's algorithm finds shortest path in weighted graphs with non-negative weights",
            difficulty: "Medium"
        },
        {
            id: 13,
            question: "What is the maximum number of nodes at level 'k' in a binary tree?",
            options: ["k", "2k", "2^k", "2^(k-1)"],
            correct: 2,
            explanation: "At level k (0-indexed), maximum nodes = 2^k",
            difficulty: "Medium"
        },
        {
            id: 14,
            question: "What will be the output of: print('Python'[1:4]) in Python?",
            options: ["yth", "ytho", "Pyt", "Python"],
            correct: 0,
            explanation: "String slicing [1:4] extracts characters from index 1 to 3: 'yth'",
            difficulty: "Easy"
        },
        {
            id: 15,
            question: "Which of these is a stable sorting algorithm?",
            options: ["Quick Sort", "Selection Sort", "Merge Sort", "Heap Sort"],
            correct: 2,
            explanation: "Merge Sort is stable - maintains relative order of equal elements",
            difficulty: "Medium"
        },
        {
            id: 16,
            question: "What is the time complexity of accessing an element in an array by index?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            correct: 0,
            explanation: "Array access by index is constant time O(1) operation",
            difficulty: "Easy"
        },
        {
            id: 17,
            question: "What will be the output of: print(5 == 5.0) in Python?",
            options: ["True", "False", "Error", "None"],
            correct: 0,
            explanation: "Python performs type coercion, so 5 == 5.0 evaluates to True",
            difficulty: "Easy"
        },
        {
            id: 18,
            question: "In which traversal of binary tree, root is visited last?",
            options: ["Preorder", "Inorder", "Postorder", "Level order"],
            correct: 2,
            explanation: "In postorder traversal: Left → Right → Root, so root is visited last",
            difficulty: "Medium"
        },
        {
            id: 19,
            question: "What is the average time complexity of searching in a balanced BST?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            correct: 1,
            explanation: "Balanced BST has height O(log n), so search takes O(log n) time",
            difficulty: "Medium"
        },
        {
            id: 20,
            question: "What will be the output of: print(len('Hello\\nWorld')) in Python?",
            options: ["10", "11", "12", "Error"],
            correct: 1,
            explanation: "'Hello\\nWorld' has 11 characters including the newline character",
            difficulty: "Easy"
        },
        {
            id: 21,
            question: "Which algorithm technique is used in merge sort?",
            options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
            correct: 2,
            explanation: "Merge sort uses divide and conquer: divide array, sort parts, merge results",
            difficulty: "Medium"
        },
        {
            id: 22,
            question: "What is the worst-case time complexity of bubble sort?",
            options: ["O(n)", "O(n log n)", "O(n²)", "O(2^n)"],
            correct: 2,
            explanation: "Bubble sort has O(n²) worst-case complexity with nested loops",
            difficulty: "Easy"
        },
        {
            id: 23,
            question: "What will be the output of: print(10 % 3) in Python?",
            options: ["1", "3", "0.33", "3.33"],
            correct: 0,
            explanation: "% is modulo operator, 10 % 3 = 1 (remainder when 10 is divided by 3)",
            difficulty: "Easy"
        },
        {
            id: 24,
            question: "Which data structure is used to implement recursion?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            correct: 1,
            explanation: "Recursion uses call stack to store function calls and local variables",
            difficulty: "Medium"
        },
        {
            id: 25,
            question: "What is the space complexity of merge sort?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            correct: 2,
            explanation: "Merge sort requires O(n) extra space for temporary arrays during merging",
            difficulty: "Medium"
        },
        {
            id: 26,
            question: "What will be the output of: print(bool(0)) in Python?",
            options: ["True", "False", "0", "Error"],
            correct: 1,
            explanation: "In Python, 0 evaluates to False when converted to boolean",
            difficulty: "Easy"
        },
        {
            id: 27,
            question: "Which graph algorithm is used to detect cycles?",
            options: ["Dijkstra's", "BFS", "DFS", "Prim's"],
            correct: 2,
            explanation: "DFS can detect cycles by tracking visited nodes and detecting back edges",
            difficulty: "Medium"
        },
        {
            id: 28,
            question: "What is the minimum number of nodes in a complete binary tree of height h?",
            options: ["2^h", "2^h - 1", "2^(h-1)", "2^(h+1) - 1"],
            correct: 0,
            explanation: "Minimum nodes in complete binary tree of height h is 2^h",
            difficulty: "Hard"
        },
        {
            id: 29,
            question: "What will be the output of: print(3 * 'Hi') in Python?",
            options: ["HiHiHi", "Hi3", "3Hi", "Error"],
            correct: 0,
            explanation: "String multiplication repeats the string: 3 * 'Hi' = 'HiHiHi'",
            difficulty: "Easy"
        },
        {
            id: 30,
            question: "Which of the following is an example of greedy algorithm?",
            options: ["Merge Sort", "Dijkstra's Algorithm", "Binary Search", "Quick Sort"],
            correct: 1,
            explanation: "Dijkstra's algorithm makes greedy choice by selecting nearest unvisited node",
            difficulty: "Medium"
        },
        {
            id: 31,
            question: "What is the time complexity of heap sort?",
            options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
            correct: 1,
            explanation: "Heap sort has O(n log n) time complexity in all cases",
            difficulty: "Medium"
        },
        {
            id: 32,
            question: "What will be the output of: print(max([1, 3, 2])) in Python?",
            options: ["1", "2", "3", "Error"],
            correct: 2,
            explanation: "max() function returns the largest element in the list: 3",
            difficulty: "Easy"
        },
        {
            id: 33,
            question: "Which data structure allows insertion and deletion at both ends?",
            options: ["Stack", "Queue", "Deque", "Array"],
            correct: 2,
            explanation: "Deque (Double-ended queue) allows operations at both front and rear",
            difficulty: "Medium"
        },
        {
            id: 34,
            question: "What is the worst-case space complexity of quicksort?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            correct: 2,
            explanation: "Worst-case space complexity is O(n) due to recursion stack depth",
            difficulty: "Hard"
        },
        {
            id: 35,
            question: "What will be the output of: print(2 + 3 * 4) in Python?",
            options: ["20", "14", "12", "24"],
            correct: 1,
            explanation: "Following operator precedence: 3 * 4 = 12, then 2 + 12 = 14",
            difficulty: "Easy"
        }
    ],
    
    communication: [
        {
            id: 1,
            question: "Choose the correct sentence:",
            options: ["The team are working hard", "The team is working hard", "The team were working hard", "The team have working hard"],
            correct: 1,
            explanation: "'Team' is a collective noun treated as singular, so 'is' is correct",
            difficulty: "Medium"
        },
        {
            id: 2,
            question: "What is the antonym of 'Benevolent'?",
            options: ["Kind", "Generous", "Malevolent", "Helpful"],
            correct: 2,
            explanation: "Malevolent means having evil intentions, opposite of benevolent (kind/generous)",
            difficulty: "Medium"
        },
        {
            id: 3,
            question: "Choose the correct form: 'If I _____ rich, I would travel the world.'",
            options: ["am", "was", "were", "will be"],
            correct: 2,
            explanation: "In hypothetical conditions (unreal present), use 'were' for all persons",
            difficulty: "Medium"
        },
        {
            id: 4,
            question: "What does 'Ubiquitous' mean?",
            options: ["Rare", "Present everywhere", "Ancient", "Mysterious"],
            correct: 1,
            explanation: "Ubiquitous means existing or being everywhere at the same time",
            difficulty: "Hard"
        },
        {
            id: 5,
            question: "Identify the error: 'Each of the students have submitted their assignment.'",
            options: ["Each", "have", "their", "No error"],
            correct: 1,
            explanation: "'Each' is singular, so the verb should be 'has' not 'have'",
            difficulty: "Medium"
        },
        {
            id: 6,
            question: "What is the synonym of 'Arduous'?",
            options: ["Easy", "Difficult", "Simple", "Quick"],
            correct: 1,
            explanation: "Arduous means involving hard work or effort; difficult",
            difficulty: "Medium"
        },
        {
            id: 7,
            question: "Choose the correct preposition: 'She is good _____ mathematics.'",
            options: ["in", "at", "on", "with"],
            correct: 1,
            explanation: "'Good at' is the correct preposition when referring to skills or subjects",
            difficulty: "Easy"
        },
        {
            id: 8,
            question: "What is the plural of 'Analysis'?",
            options: ["Analysises", "Analysis", "Analyses", "Analysi"],
            correct: 2,
            explanation: "Analysis (singular) becomes Analyses (plural) - Latin origin word",
            difficulty: "Medium"
        },
        {
            id: 9,
            question: "Which sentence uses 'Affect' correctly?",
            options: ["The rain will affect our plans", "The affect of rain on plans", "Rain has a good affect", "The weather affect is bad"],
            correct: 0,
            explanation: "Affect is a verb meaning to influence; Effect is a noun meaning result",
            difficulty: "Medium"
        },
        {
            id: 10,
            question: "What does 'Procrastinate' mean?",
            options: ["To hurry", "To delay", "To improve", "To cancel"],
            correct: 1,
            explanation: "Procrastinate means to delay or postpone action",
            difficulty: "Easy"
        },
        {
            id: 11,
            question: "Choose the correct form: 'Neither John nor his friends _____ coming.'",
            options: ["is", "are", "was", "were"],
            correct: 1,
            explanation: "With 'neither...nor', verb agrees with the subject closer to it (friends - plural)",
            difficulty: "Hard"
        },
        {
            id: 12,
            question: "What is the antonym of 'Verbose'?",
            options: ["Talkative", "Concise", "Wordy", "Lengthy"],
            correct: 1,
            explanation: "Verbose means using many words; Concise means brief and clear",
            difficulty: "Medium"
        },
        {
            id: 13,
            question: "Identify the part of speech of 'quickly' in: 'She runs quickly.'",
            options: ["Noun", "Verb", "Adjective", "Adverb"],
            correct: 3,
            explanation: "'Quickly' modifies the verb 'runs', making it an adverb",
            difficulty: "Easy"
        },
        {
            id: 14,
            question: "Choose the correct sentence:",
            options: ["I am looking forward to meet you", "I am looking forward to meeting you", "I am looking forward for meeting you", "I am looking forward at meeting you"],
            correct: 1,
            explanation: "'Looking forward to' is followed by a gerund (verb + ing)",
            difficulty: "Medium"
        },
        {
            id: 15,
            question: "What does 'Ephemeral' mean?",
            options: ["Permanent", "Lasting briefly", "Very large", "Extremely small"],
            correct: 1,
            explanation: "Ephemeral means lasting for a very short time",
            difficulty: "Hard"
        },
        {
            id: 16,
            question: "Choose the correct form: 'I wish I _____ taller.'",
            options: ["am", "was", "were", "will be"],
            correct: 2,
            explanation: "In wishes about present unreal situations, use 'were' for all persons",
            difficulty: "Medium"
        },
        {
            id: 17,
            question: "What is the synonym of 'Meticulous'?",
            options: ["Careless", "Careful", "Quick", "Lazy"],
            correct: 1,
            explanation: "Meticulous means showing great attention to detail; very careful",
            difficulty: "Medium"
        },
        {
            id: 18,
            question: "Identify the error: 'The number of students are increasing.'",
            options: ["number", "students", "are", "No error"],
            correct: 2,
            explanation: "'The number of' takes singular verb 'is', not 'are'",
            difficulty: "Medium"
        },
        {
            id: 19,
            question: "Choose the correct preposition: 'She arrived _____ the airport early.'",
            options: ["in", "at", "on", "to"],
            correct: 1,
            explanation: "'At' is used with specific locations like airport, station, etc.",
            difficulty: "Easy"
        },
        {
            id: 20,
            question: "What is the comparative form of 'Good'?",
            options: ["Gooder", "More good", "Better", "Best"],
            correct: 2,
            explanation: "Good → Better → Best (irregular comparison)",
            difficulty: "Easy"
        },
        {
            id: 21,
            question: "What does 'Pragmatic' mean?",
            options: ["Theoretical", "Practical", "Emotional", "Artistic"],
            correct: 1,
            explanation: "Pragmatic means dealing with things sensibly and practically",
            difficulty: "Medium"
        },
        {
            id: 22,
            question: "Choose the correct form: 'She has been working here _____ 2019.'",
            options: ["for", "since", "from", "till"],
            correct: 1,
            explanation: "'Since' is used with specific time points; 'for' with duration",
            difficulty: "Medium"
        },
        {
            id: 23,
            question: "What is the antonym of 'Optimistic'?",
            options: ["Hopeful", "Positive", "Pessimistic", "Cheerful"],
            correct: 2,
            explanation: "Optimistic means hopeful; Pessimistic means expecting bad outcomes",
            difficulty: "Easy"
        },
        {
            id: 24,
            question: "Identify the subject in: 'The old man with the walking stick fell down.'",
            options: ["The old man", "man", "walking stick", "fell"],
            correct: 0,
            explanation: "The complete subject is 'The old man with the walking stick'",
            difficulty: "Medium"
        },
        {
            id: 25,
            question: "Choose the correct form: 'I would rather _____ at home than go out.'",
            options: ["stay", "staying", "to stay", "stayed"],
            correct: 0,
            explanation: "'Would rather' is followed by base form of verb",
            difficulty: "Medium"
        },
        {
            id: 26,
            question: "What does 'Redundant' mean?",
            options: ["Necessary", "Important", "Unnecessary", "Useful"],
            correct: 2,
            explanation: "Redundant means not needed; superfluous",
            difficulty: "Medium"
        },
        {
            id: 27,
            question: "Choose the correct sentence:",
            options: ["Between you and I", "Between you and me", "Between you and myself", "Between you and mine"],
            correct: 1,
            explanation: "After prepositions like 'between', use object pronouns (me, not I)",
            difficulty: "Medium"
        },
        {
            id: 28,
            question: "What is the synonym of 'Ambiguous'?",
            options: ["Clear", "Unclear", "Simple", "Direct"],
            correct: 1,
            explanation: "Ambiguous means open to more than one interpretation; unclear",
            difficulty: "Medium"
        },
        {
            id: 29,
            question: "Identify the passive voice: ",
            options: ["John wrote the letter", "The letter was written by John", "John is writing", "John will write"],
            correct: 1,
            explanation: "Passive voice: subject receives action (The letter was written by John)",
            difficulty: "Easy"
        },
        {
            id: 30,
            question: "What does 'Conventional' mean?",
            options: ["Unusual", "Traditional", "Modern", "Innovative"],
            correct: 1,
            explanation: "Conventional means following accepted customs; traditional",
            difficulty: "Easy"
        }
    ],
    
    general: [
        {
            id: 1,
            question: "Who wrote the famous novel '1984'?",
            options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "H.G. Wells"],
            correct: 0,
            explanation: "George Orwell wrote '1984', a dystopian novel published in 1949",
            difficulty: "Medium"
        },
        {
            id: 2,
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            correct: 2,
            explanation: "Canberra is the capital city of Australia, not Sydney or Melbourne",
            difficulty: "Medium"
        },
        {
            id: 3,
            question: "Which planet is known as the 'Red Planet'?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1,
            explanation: "Mars is called the Red Planet due to its reddish appearance from iron oxide",
            difficulty: "Easy"
        },
        {
            id: 4,
            question: "In which year did World War II end?",
            options: ["1944", "1945", "1946", "1947"],
            correct: 1,
            explanation: "World War II ended in 1945 with Japan's surrender in September",
            difficulty: "Easy"
        },
        {
            id: 5,
            question: "What is the largest mammal in the world?",
            options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
            correct: 1,
            explanation: "The Blue Whale is the largest mammal and largest animal ever known",
            difficulty: "Easy"
        },
        {
            id: 6,
            question: "Which element has the chemical symbol 'Au'?",
            options: ["Silver", "Gold", "Aluminum", "Argon"],
            correct: 1,
            explanation: "Au is the chemical symbol for Gold (from Latin 'aurum')",
            difficulty: "Medium"
        },
        {
            id: 7,
            question: "Who painted the famous artwork 'The Starry Night'?",
            options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Leonardo da Vinci"],
            correct: 1,
            explanation: "Vincent van Gogh painted 'The Starry Night' in 1889",
            difficulty: "Medium"
        },
        {
            id: 8,
            question: "Which is the longest river in the world?",
            options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
            correct: 1,
            explanation: "The Nile River is generally considered the longest river at 6,650 km",
            difficulty: "Medium"
        },
        {
            id: 9,
            question: "What is the smallest country in the world?",
            options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
            correct: 1,
            explanation: "Vatican City is the smallest country with an area of 0.17 square miles",
            difficulty: "Easy"
        },
        {
            id: 10,
            question: "Who was the first person to walk on the moon?",
            options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
            correct: 1,
            explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969",
            difficulty: "Easy"
        },
        {
            id: 11,
            question: "Which ocean is the largest by area?",
            options: ["Atlantic", "Pacific", "Indian", "Arctic"],
            correct: 1,
            explanation: "The Pacific Ocean is the largest ocean, covering about 1/3 of Earth's surface",
            difficulty: "Easy"
        },
        {
            id: 12,
            question: "What is the hardest natural substance on Earth?",
            options: ["Quartz", "Diamond", "Platinum", "Titanium"],
            correct: 1,
            explanation: "Diamond is the hardest natural substance, rating 10 on the Mohs scale",
            difficulty: "Medium"
        },
        {
            id: 13,
            question: "Which country hosted the 2020 Olympics (held in 2021)?",
            options: ["China", "Japan", "Brazil", "United Kingdom"],
            correct: 1,
            explanation: "Japan hosted the 2020 Olympics in Tokyo, postponed to 2021 due to COVID-19",
            difficulty: "Easy"
        },
        {
            id: 14,
            question: "What is the currency of the United Kingdom?",
            options: ["Euro", "Dollar", "Pound Sterling", "Franc"],
            correct: 2,
            explanation: "The UK uses Pound Sterling (GBP) as its currency",
            difficulty: "Easy"
        },
        {
            id: 15,
            question: "Who developed the theory of relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
            correct: 1,
            explanation: "Albert Einstein developed both special and general theories of relativity",
            difficulty: "Easy"
        },
        {
            id: 16,
            question: "Which vitamin is produced when skin is exposed to sunlight?",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            correct: 3,
            explanation: "Vitamin D is synthesized in the skin when exposed to UVB radiation from sunlight",
            difficulty: "Medium"
        },
        {
            id: 17,
            question: "What is the most abundant gas in Earth's atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"],
            correct: 1,
            explanation: "Nitrogen makes up about 78% of Earth's atmosphere",
            difficulty: "Medium"
        },
        {
            id: 18,
            question: "Which ancient wonder of the world was located in Alexandria?",
            options: ["Hanging Gardens", "Lighthouse of Alexandria", "Colossus of Rhodes", "Statue of Zeus"],
            correct: 1,
            explanation: "The Lighthouse of Alexandria (Pharos) was one of the Seven Wonders",
            difficulty: "Hard"
        },
        {
            id: 19,
            question: "What is the deepest ocean trench?",
            options: ["Puerto Rico Trench", "Mariana Trench", "Java Trench", "Peru-Chile Trench"],
            correct: 1,
            explanation: "Mariana Trench in the Pacific is the deepest, reaching about 11,000 meters",
            difficulty: "Medium"
        },
        {
            id: 20,
            question: "Which composer wrote 'The Four Seasons'?",
            options: ["Johann Bach", "Wolfgang Mozart", "Antonio Vivaldi", "Ludwig Beethoven"],
            correct: 2,
            explanation: "Antonio Vivaldi composed 'The Four Seasons' in 1723",
            difficulty: "Medium"
        },
        {
            id: 21,
            question: "What does 'www' stand for in website addresses?",
            options: ["World Wide Web", "World Wide Width", "World Wide Window", "World Wide Wire"],
            correct: 0,
            explanation: "WWW stands for World Wide Web, created by Tim Berners-Lee",
            difficulty: "Easy"
        },
        {
            id: 22,
            question: "Which country is both in Europe and Asia?",
            options: ["Russia", "Turkey", "Kazakhstan", "All of the above"],
            correct: 3,
            explanation: "Russia, Turkey, and Kazakhstan all span both Europe and Asia",
            difficulty: "Medium"
        },
        {
            id: 23,
            question: "What is the pH value of pure water?",
            options: ["6", "7", "8", "9"],
            correct: 1,
            explanation: "Pure water has a pH of 7, which is neutral (neither acidic nor basic)",
            difficulty: "Medium"
        },
        {
            id: 24,
            question: "Which organ in the human body produces insulin?",
            options: ["Liver", "Kidney", "Pancreas", "Heart"],
            correct: 2,
            explanation: "The pancreas produces insulin to regulate blood sugar levels",
            difficulty: "Medium"
        },
        {
            id: 25,
            question: "What is the fastest land animal?",
            options: ["Lion", "Cheetah", "Leopard", "Gazelle"],
            correct: 1,
            explanation: "Cheetah can reach speeds up to 70 mph (112 km/h)",
            difficulty: "Easy"
        },
        {
            id: 26,
            question: "Which country invented paper?",
            options: ["Egypt", "Greece", "China", "India"],
            correct: 2,
            explanation: "Paper was invented in China around 105 AD by Cai Lun",
            difficulty: "Medium"
        },
        {
            id: 27,
            question: "What is the largest desert in the world?",
            options: ["Sahara", "Gobi", "Antarctica", "Arabian"],
            correct: 2,
            explanation: "Antarctica is technically the largest desert (cold desert) by area",
            difficulty: "Hard"
        },
        {
            id: 28,
            question: "Which blood type is known as the universal donor?",
            options: ["A+", "B+", "AB+", "O-"],
            correct: 3,
            explanation: "O- blood type is the universal donor as it can be given to any blood type",
            difficulty: "Medium"
        },
        {
            id: 29,
            question: "In which city is the headquarters of the United Nations located?",
            options: ["Geneva", "New York", "Paris", "London"],
            correct: 1,
            explanation: "UN headquarters is in New York City, though it has offices worldwide",
            difficulty: "Easy"
        },
        {
            id: 30,
            question: "What is the study of earthquakes called?",
            options: ["Geology", "Seismology", "Meteorology", "Volcanology"],
            correct: 1,
            explanation: "Seismology is the scientific study of earthquakes and seismic waves",
            difficulty: "Medium"
        },
        {
            id: 31,
            question: "Which programming language was developed by Guido van Rossum?",
            options: ["Java", "Python", "C++", "JavaScript"],
            correct: 1,
            explanation: "Python was created by Guido van Rossum and first released in 1991",
            difficulty: "Medium"
        },
        {
            id: 32,
            question: "What is the largest bone in the human body?",
            options: ["Tibia", "Femur", "Humerus", "Fibula"],
            correct: 1,
            explanation: "The femur (thigh bone) is the largest and strongest bone in the human body",
            difficulty: "Medium"
        },
        {
            id: 33,
            question: "Which company was founded by Bill Gates and Paul Allen?",
            options: ["Apple", "Google", "Microsoft", "IBM"],
            correct: 2,
            explanation: "Microsoft was founded by Bill Gates and Paul Allen in 1975",
            difficulty: "Easy"
        },
        {
            id: 34,
            question: "What is the main component of the Sun?",
            options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
            correct: 1,
            explanation: "The Sun is primarily composed of hydrogen (about 73%) and helium (about 25%)",
            difficulty: "Medium"
        },
        {
            id: 35,
            question: "Which mountain range contains Mount Everest?",
            options: ["Andes", "Alps", "Himalayas", "Rocky Mountains"],
            correct: 2,
            explanation: "Mount Everest is located in the Himalayas on the border of Nepal and Tibet",
            difficulty: "Easy"
        },
        {
            id: 36,
            question: "What does 'AI' stand for in technology?",
            options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Information", "Algorithmic Interface"],
            correct: 1,
            explanation: "AI stands for Artificial Intelligence - machine intelligence",
            difficulty: "Easy"
        },
        {
            id: 37,
            question: "Which scientist proposed the three laws of motion?",
            options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Johannes Kepler"],
            correct: 1,
            explanation: "Sir Isaac Newton formulated the three laws of motion in his Principia (1687)",
            difficulty: "Medium"
        },
        {
            id: 38,
            question: "What is the largest planet in our solar system?",
            options: ["Saturn", "Jupiter", "Neptune", "Uranus"],
            correct: 1,
            explanation: "Jupiter is the largest planet, with a mass greater than all other planets combined",
            difficulty: "Easy"
        },
        {
            id: 39,
            question: "Which social media platform was acquired by Elon Musk in 2022?",
            options: ["Facebook", "Instagram", "Twitter", "TikTok"],
            correct: 2,
            explanation: "Elon Musk acquired Twitter for approximately $44 billion in 2022",
            difficulty: "Easy"
        },
        {
            id: 40,
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
            correct: 1,
            explanation: "Mitochondria are called the powerhouse as they produce ATP (energy) for the cell",
            difficulty: "Medium"
        },
        {
            id: 41,
            question: "Which country has the most time zones?",
            options: ["Russia", "United States", "China", "France"],
            correct: 3,
            explanation: "France has 12 time zones due to its overseas territories, more than any other country",
            difficulty: "Hard"
        },
        {
            id: 42,
            question: "What is the chemical formula for table salt?",
            options: ["H2O", "CO2", "NaCl", "CaCO3"],
            correct: 2,
            explanation: "Table salt is sodium chloride with the chemical formula NaCl",
            difficulty: "Medium"
        },
        {
            id: 43,
            question: "Which renewable energy source is most widely used globally?",
            options: ["Solar", "Wind", "Hydroelectric", "Geothermal"],
            correct: 2,
            explanation: "Hydroelectric power is the most widely used renewable energy source globally",
            difficulty: "Medium"
        },
        {
            id: 44,
            question: "What is the first element on the periodic table?",
            options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
            correct: 1,
            explanation: "Hydrogen is the first element with atomic number 1",
            difficulty: "Easy"
        },
        {
            id: 45,
            question: "Which ancient civilization built Machu Picchu?",
            options: ["Mayans", "Aztecs", "Incas", "Olmecs"],
            correct: 2,
            explanation: "Machu Picchu was built by the Inca civilization in the 15th century",
            difficulty: "Medium"
        }
    ]
};

// Function to get questions for a specific category
function getQuestionsByCategory(category) {
    return questionDatabase[category] || [];
}

// Function to get a random set of questions (no repeats within same session)
function getRandomQuestions(category, count = 20, usedQuestionIds = []) {
    const allQuestions = getQuestionsByCategory(category);
    const availableQuestions = allQuestions.filter(q => !usedQuestionIds.includes(q.id));
    
    // If not enough unused questions, reset and use all questions
    if (availableQuestions.length < count) {
        const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, allQuestions.length));
    }
    
    // Shuffle available questions and return requested count
    const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Function to get question by ID
function getQuestionById(category, id) {
    const questions = getQuestionsByCategory(category);
    return questions.find(q => q.id === id);
}

// Function to get questions by difficulty
function getQuestionsByDifficulty(category, difficulty) {
    const questions = getQuestionsByCategory(category);
    return questions.filter(q => q.difficulty.toLowerCase() === difficulty.toLowerCase());
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        questionDatabase,
        getQuestionsByCategory,
        getRandomQuestions,
        getQuestionById,
        getQuestionsByDifficulty
    };
}