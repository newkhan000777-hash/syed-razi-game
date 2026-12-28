// Syed Razi — Class 6 Math (All 14 Chapters, 10 Levels) + Complete Tenses Arena
// Naya level add karna bohat aasan hai: kisi arena ke levels array mein naya object add karein!

window.GAME_DATA = {
  trophies: [
    { id: 'first_win', icon: '🌟', name: 'First Spark', desc: 'Complete your first level' },
    { id: 'perfect', icon: '💯', name: 'Perfect 100%', desc: 'Get 100% accuracy in any level' },
    { id: 'streak5', icon: '🔥', name: 'Streak Master', desc: 'Get 5 right answers in a row' },
    { id: 'sets_pro', icon: '⭕', name: 'Number Architect', desc: 'Complete Math Levels 1–4' },
    { id: 'ratio_pro', icon: '📊', name: 'Arithmetic Ace', desc: 'Complete Math Levels 5–6' },
    { id: 'algebra_pro', icon: '⚖️', name: 'Algebra Wizard', desc: 'Complete Math Levels 7–8' },
    { id: 'geo_pro', icon: '📐', name: 'Geometry Master', desc: 'Complete Math Levels 9–10' },
    { id: 'math_king', icon: '🧮', name: 'Math Champion', desc: 'Complete ALL 10 Math levels' },
    { id: 'tense_king', icon: '⏳', name: 'Tenses Master', desc: 'Complete ALL 4 Tenses levels' },
    { id: 'grand_champ', icon: '👑', name: 'Grand Genius', desc: 'Earn 32 or more total Stars' }
  ],

  subjects: [
    {
      id: 'math', name: 'Math Pro Arena', icon: '🧮', actor: '🚀', color: '#00f59b',
      modeTag: '🧮 MATH PRO • 14 CHAPTERS',
      desc: '10 Deep Levels • Sets, Integers, HCF/LCM, Ratio, %, Algebra, Geometry & Data',
      levels: [
        {
          id: 'math1', title: 'Level 1: Sets & Venn Diagrams', sub: 'Chapter 1 • Notation, Types & Operations',
          questions: [
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'A = {1,2,3}  B = {2,3,4}', left: '1', mid: '2,3', right: '4' }, q: 'Find A ∩ B (intersection) if A = {1, 2, 3} and B = {2, 3, 4}:', ur: 'Dono sets mein jo elements COMMON hon woh chunein.', opts: ['{1, 4}', '{2, 3}', '{1, 2, 3, 4}', '∅'], a: 1, fact: 'Intersection (∩) mein sirf woh elements aate hain jo dono sets mein mojood hon: {2, 3}.' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'A ∪ B = Union', left: 'a', mid: 'b', right: 'c' }, q: 'Find A ∪ B (union) if A = {a, b} and B = {b, c}:', ur: 'Union mein dono sets ke sab elements ek dafa likhte hain.', opts: ['{a, b, c}', '{b}', '{a, c}', '{a, b, b, c}'], a: 0, fact: 'Set mein element repeat nahi hota: A ∪ B = {a, b, c}.' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'Empty / Null Set', left: ' ', mid: '∅', right: ' ' }, q: 'Which symbol represents an Empty (Null) Set?', ur: 'Khaali set (jismein koi element na ho) ka symbol?', opts: ['{0}', 'U', '∅', '∩'], a: 2, fact: 'Empty set ko ∅ ya { } likhte hain. {0} empty nahi hai kyunke usmein 0 hai!' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'Cardinality n(A)' }, q: 'If A = {2, 4, 6, 8}, what is the cardinal number n(A)?', ur: 'Set A mein total kitne elements hain?', opts: ['2', '4', '8', '20'], a: 1, fact: 'Cardinal number n(A) set ke total elements ki tadad hota hai: 4.' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'No Common Elements' }, q: 'Two sets with NO common elements are called:', ur: 'Jin do sets ka koi element common na ho?', opts: ['Equal sets', 'Subsets', 'Disjoint sets', 'Infinite sets'], a: 2, fact: 'Disjoint sets mein A ∩ B = ∅ hota hai.' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'A ⊆ B' }, q: 'If A = {2, 4, 6} and B = {1, 2, 3, 4, 5, 6}, then A is a ___ of B.', ur: 'Agar A ke saare elements B mein mojood hon to A kya kehlata hai?', opts: ['Subset', 'Null set', 'Disjoint set', 'Universal set'], a: 0, fact: 'Har element of A agar B mein ho, to A subset (⊆) of B hota hai.' },
            { ch: 'Ch 1: Sets', v: 'venn-set', vm: { label: 'Singleton Set' }, q: 'What is the set of all even prime numbers?', ur: 'Even aur Prime dono hone wala number kaunsa hai?', opts: ['∅', '{2, 4}', '{0, 2}', '{2}'], a: 3, fact: 'Sirf 2 even prime number hai, isliye ye singleton set {2} hai.' }
          ]
        },
        {
          id: 'math2', title: 'Level 2: Integers & Squares', sub: 'Chapter 2 • Operations, |x| & Perfect Squares',
          questions: [
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: 'Absolute Value |-14|' }, q: 'What is the absolute value |-14|?', ur: 'Zero se distance hamesha positive hota hai.', opts: ['-14', '0', '14', '28'], a: 2, fact: 'Absolute value |x| hamesha non-negative hoti hai: |-14| = 14.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '(-8) + (+13) = ?' }, q: 'Evaluate: (-8) + (+13) =', ur: 'Mukhtalif signs: bara − chota, aur baray number ka sign!', opts: ['-5', '+5', '+21', '-21'], a: 1, fact: '13 − 8 = 5, aur bara number +13 hai, isliye answer +5.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '(-6) - (-10) = ?' }, q: 'Evaluate: (-6) - (-10) =', ur: 'Minus × Minus = Plus! Yaani -6 + 10.', opts: ['+4', '-4', '+16', '-16'], a: 0, fact: '(-6) − (-10) = -6 + 10 = +4.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '(-4) × (-7) = ?' }, q: 'Multiply: (-4) × (-7) =', ur: 'Do negative numbers ko multiply karein to sign kya hota hai?', opts: ['-28', '-11', '+11', '+28'], a: 3, fact: 'Negative × Negative = Positive: (-4) × (-7) = +28.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '(-36) ÷ (+9) = ?' }, q: 'Divide: (-36) ÷ (+9) =', ur: 'Negative ÷ Positive = Negative.', opts: ['+4', '-4', '-6', '+6'], a: 1, fact: '36 ÷ 9 = 4 aur ek negative sign hai, so answer = -4.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '12² = ?' }, q: 'What is the perfect square 12²?', ur: '12 × 12 =', opts: ['24', '124', '144', '169'], a: 2, fact: '12² = 12 × 12 = 144.' },
            { ch: 'Ch 2: Integers', v: 'integers', vm: { label: '(-15) + (+9) - (-6)' }, q: 'Simplify: (-15) + (+9) - (-6) =', ur: 'Step by step: pehle -15 + 9, phir +6 add karein!', opts: ['0', '-12', '+6', '-6'], a: 0, fact: '-15 + 9 = -6, phir -6 − (-6) = -6 + 6 = 0.' }
          ]
        },
        {
          id: 'math3', title: 'Level 3: Factors & Divisibility', sub: 'Chapter 3 • Divisibility Tests & Primes',
          questions: [
            { ch: 'Ch 3: Divisibility', v: 'factors', vm: { label: 'Divisible by 3?' }, q: 'Which number is divisible by 3?', ur: 'Rule: Digits ka sum 3 par divide ho!', opts: ['124', '234', '215', '311'], a: 1, fact: '2 + 3 + 4 = 9 (3 se divide hota hai!), isliye 234 divisible by 3 hai.' },
            { ch: 'Ch 3: Divisibility', v: 'factors', vm: { label: 'Divisible by 9?' }, q: 'Which number is divisible by 9?', ur: 'Rule: Digits ka total 9 par poora divide ho!', opts: ['145', '312', '729', '514'], a: 2, fact: '7 + 2 + 9 = 18, aur 18 ÷ 9 = 2 — so 729 divisible by 9 hai.' },
            { ch: 'Ch 3: Primes', v: 'factors', vm: { label: 'Even Prime?' }, q: 'Which is the ONLY even prime number?', ur: 'Akelay even prime number ka naam?', opts: ['2', '4', '6', '8'], a: 0, fact: '2 ke ilawa har even number 2 se divide ho jata hai, isliye sirf 2 even prime hai.' },
            { ch: 'Ch 3: Primes', v: 'factors', vm: { label: 'What is 1?' }, q: 'The number 1 is classified as:', ur: 'Number 1 prime hai ya composite?', opts: ['Prime', 'Composite', 'Even', 'Neither prime nor composite'], a: 3, fact: '1 ka sirf 1 factor hota hai — isliye woh na prime hai na composite.' },
            { ch: 'Ch 3: Factors', v: 'factors', vm: { label: 'Factors of 12' }, q: 'How many total factors does 12 have?', ur: '12 kin-kin numbers se poora divide hota hai? (Gino!)', opts: ['4', '5', '6', '8'], a: 2, fact: 'Factors of 12: 1, 2, 3, 4, 6, 12 — total 6 factors!' },
            { ch: 'Ch 3: Divisibility', v: 'factors', vm: { label: 'Divisible by 4?' }, q: 'Which number is divisible by 4?', ur: 'Rule: Aakhri 2 digits 4 par divide hon!', opts: ['1,318', '1,324', '1,326', '1,315'], a: 1, fact: '1,324 ke aakhri 2 digits 24 hain (24 ÷ 4 = 6) — so exact divisible!' },
            { ch: 'Ch 3: Multiples', v: 'factors', vm: { label: '6th Multiple of 7' }, q: 'What is the 6th multiple of 7?', ur: '7 × 6 =', opts: ['35', '40', '42', '49'], a: 2, fact: 'Multiples of 7: 7, 14, 21, 28, 35, 42!' }
          ]
        },
        {
          id: 'math4', title: 'Level 4: HCF & LCM Mastery', sub: 'Chapter 4 • Prime Factorisation',
          questions: [
            { ch: 'Ch 4: Factorisation', v: 'hcf-lcm', vm: { top: '36', l: '4', r: '9', label: 'Prime Factors of 36' }, q: 'What is the prime factorisation of 36?', ur: '36 ko prime numbers ke multiply mein likhein:', opts: ['2 × 3²', '2² × 3²', '2³ × 3', '4 × 9'], a: 1, fact: '36 = 2 × 2 × 3 × 3 = 2² × 3².' },
            { ch: 'Ch 4: HCF', v: 'hcf-lcm', vm: { top: 'HCF', l: '18', r: '24', label: 'HCF(18, 24) = ?' }, q: 'Find the HCF of 18 and 24:', ur: '18 aur 24 ko divide karne wala sab se bara number?', opts: ['3', '4', '6', '12'], a: 2, fact: '18 = 6×3 aur 24 = 6×4, so HCF = 6.' },
            { ch: 'Ch 4: LCM', v: 'hcf-lcm', vm: { top: 'LCM', l: '8', r: '12', label: 'LCM(8, 12) = ?' }, q: 'Find the LCM of 8 and 12:', ur: '8 aur 12 ke multiples mein sab se pehla common?', opts: ['16', '24', '36', '96'], a: 1, fact: 'Multiples of 8: 8,16,24... Multiples of 12: 12,24... LCM = 24.' },
            { ch: 'Ch 4: HCF', v: 'hcf-lcm', vm: { top: 'HCF', l: '5', r: '11', label: 'Two Prime Numbers' }, q: 'What is the HCF of 5 and 11?', ur: 'Do alag prime numbers ka HCF hamesha?', opts: ['1', '5', '11', '55'], a: 0, fact: 'Kisi bhi 2 distinct prime numbers ka HCF hamesha 1 hota hai.' },
            { ch: 'Ch 4: LCM', v: 'hcf-lcm', vm: { top: 'LCM', l: '6', r: '9', label: 'LCM(6, 9) = ?' }, q: 'Find the LCM of 6 and 9:', ur: '6 aur 9 ka chota common multiple:', opts: ['12', '15', '18', '54'], a: 2, fact: '6 = 2×3, 9 = 3² → LCM = 2 × 3² = 18.' },
            { ch: 'Ch 4: Word Problem', v: 'hcf-lcm', vm: { top: 'BELLS', l: '4m', r: '6m', label: 'Ring Together Again!' }, q: 'Two bells ring every 4 min and 6 min. Together again after?', ur: '"Together again" ke liye LCM nikalte hain!', opts: ['10 min', '12 min', '18 min', '24 min'], a: 1, fact: 'LCM(4, 6) = 12 minutes!' },
            { ch: 'Ch 4: Formula', v: 'hcf-lcm', vm: { top: 'a×b', l: 'HCF', r: 'LCM', label: 'HCF × LCM = a × b' }, q: 'HCF = 4, LCM = 24, first number = 8. Find the second number:', ur: 'Formula: Second = (HCF × LCM) ÷ First', opts: ['6', '8', '10', '12'], a: 3, fact: '(4 × 24) ÷ 8 = 96 ÷ 8 = 12!' }
          ]
        },
        {
          id: 'math5', title: 'Level 5: Ratio & Rate', sub: 'Chapter 5 • Comparing, Continued Ratio & Speed',
          questions: [
            { ch: 'Ch 5: Ratio', v: 'ratio-bar', vm: { a: 3, b: 4, label: 'Simplify 18 : 24' }, q: 'Write 18 : 24 in its simplest form:', ur: 'Dono ko HCF (6) se divide karein.', opts: ['2 : 3', '3 : 4', '6 : 8', '9 : 12'], a: 1, fact: '18÷6 = 3 aur 24÷6 = 4 → 3 : 4.' },
            { ch: 'Ch 5: Ratio', v: 'ratio-bar', vm: { a: 2, b: 3, label: 'Rs 500 in 2 : 3' }, q: 'Divide Rs 500 in the ratio 2 : 3. What is the larger share?', ur: 'Total parts = 2 + 3 = 5. Har part = Rs 100!', opts: ['Rs 200', 'Rs 250', 'Rs 300', 'Rs 350'], a: 2, fact: '1 part = 500÷5 = 100. Larger share (3 parts) = Rs 300.' },
            { ch: 'Ch 5: Ratio', v: 'ratio-bar', vm: { a: 3, b: 5, label: '3 : 5 = 9 : x' }, q: 'If 3 : 5 = 9 : x, find x:', ur: '3 × 3 = 9, to 5 × 3 = ?', opts: ['10', '12', '15', '20'], a: 2, fact: 'Dono taraf 3 se multiply hua: 5 × 3 = 15.' },
            { ch: 'Ch 5: Rate', v: 'ratio-bar', vm: { a: 2, b: 4, label: '240 km in 4 hours' }, q: 'A car travels 240 km in 4 hours. What is its speed (rate)?', ur: 'Speed = Distance ÷ Time', opts: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'], a: 1, fact: '240 ÷ 4 = 60 km/h.' },
            { ch: 'Ch 5: Rate', v: 'ratio-bar', vm: { a: 5, b: 3, label: '5 pens = Rs 125' }, q: 'If 5 pens cost Rs 125, what is the cost of 8 pens?', ur: 'Pehle 1 pen ki qeemat (125 ÷ 5) nikal kar × 8 karein!', opts: ['Rs 175', 'Rs 185', 'Rs 200', 'Rs 225'], a: 2, fact: '1 pen = Rs 25, isliye 8 pens = 25 × 8 = Rs 200.' },
            { ch: 'Ch 5: Equivalent', v: 'ratio-bar', vm: { a: 4, b: 7, label: 'Equivalent to 4 : 7' }, q: 'Which ratio is equivalent to 4 : 7?', ur: 'Dono terms ko same number se multiply karein!', opts: ['12 : 21', '8 : 15', '16 : 25', '6 : 10'], a: 0, fact: '4×3 = 12 aur 7×3 = 21 → 12 : 21.' },
            { ch: 'Ch 5: Continued', v: 'ratio-bar', vm: { a: 1, b: 5, label: 'a:b = 1:2, b:c = 2:5' }, q: 'If a : b = 1 : 2 and b : c = 2 : 5, find a : b : c:', ur: 'Dono mein b = 2 barabar hai — seedha jor dein!', opts: ['1 : 2 : 3', '1 : 2 : 5', '2 : 4 : 5', '1 : 4 : 10'], a: 1, fact: 'Common term b = 2 same hai, so a : b : c = 1 : 2 : 5.' }
          ]
        },
        {
          id: 'math6', title: 'Level 6: Percentage & Finance', sub: 'Chapter 6 • Conversions, % Increase & Decrease',
          questions: [
            { ch: 'Ch 6: %', v: 'percent-bar', vm: { pct: 60, label: '3 / 5 = ? %' }, q: 'Convert the fraction 3/5 into a percentage:', ur: 'Fraction ko 100% se multiply karein.', opts: ['35%', '50%', '60%', '75%'], a: 2, fact: '(3 ÷ 5) × 100 = 60%.' },
            { ch: 'Ch 6: %', v: 'percent-bar', vm: { pct: 35, label: '35% as Fraction' }, q: 'Write 35% as a fraction in simplest form:', ur: '35/100 ko 5 se divide karein.', opts: ['7/10', '7/20', '3/5', '7/25'], a: 1, fact: '35/100 = (35÷5)/(100÷5) = 7/20.' },
            { ch: 'Ch 6: %', v: 'percent-bar', vm: { pct: 25, label: '25% of 320' }, q: 'Find 25% of 320:', ur: '25% matlab chotha hissa (÷ 4)!', opts: ['80', '64', '75', '120'], a: 0, fact: '25% = 1/4, so 320 ÷ 4 = 80.' },
            { ch: 'Ch 6: %', v: 'percent-bar', vm: { pct: 25, label: '15 out of 60' }, q: 'Express 15 as a percentage of 60:', ur: '(15 ÷ 60) × 100 =', opts: ['15%', '25%', '30%', '40%'], a: 1, fact: '15/60 = 1/4 = 25%.' },
            { ch: 'Ch 6: %', v: 'percent-bar', vm: { pct: 84, label: '42 / 50 Marks' }, q: 'A student scores 42 out of 50. What percentage is that?', ur: '50 ko double karein to 100 ban jata hai!', opts: ['78%', '82%', '84%', '88%'], a: 2, fact: '(42 ÷ 50) × 100 = 42 × 2 = 84%.' },
            { ch: 'Ch 6: Increase', v: 'percent-bar', vm: { pct: 15, label: 'Rs 200 + 15%' }, q: 'A price of Rs 200 increases by 15%. What is the new price?', ur: '15% of 200 = Rs 30. Ab add karein!', opts: ['Rs 215', 'Rs 230', 'Rs 240', 'Rs 250'], a: 1, fact: 'Increase = (15/100)×200 = 30 → New price = 200 + 30 = Rs 230.' },
            { ch: 'Ch 6: Decrease', v: 'percent-bar', vm: { pct: 80, label: 'Rs 400 − 20%' }, q: 'A jacket of Rs 400 gets a 20% discount. New price?', ur: '20% of 400 = Rs 80. Ab subtract karein!', opts: ['Rs 320', 'Rs 300', 'Rs 340', 'Rs 380'], a: 0, fact: 'Discount = (20/100)×400 = 80 → New price = 400 − 80 = Rs 320.' }
          ]
        },
        {
          id: 'math7', title: 'Level 7: Algebra & Sequences', sub: 'Chapter 7 • Expressions, Simplify & Patterns',
          questions: [
            { ch: 'Ch 7: Algebra', v: 'algebra', vm: { label: '7x + 4' }, q: 'What is the coefficient of x in 7x + 4?', ur: 'Variable (x) ke saath multiply hone wala number?', opts: ['x', '4', '7', '11'], a: 2, fact: 'Coefficient = 7, Variable = x, Constant = 4.' },
            { ch: 'Ch 7: Evaluate', v: 'algebra', vm: { label: '3x + 5  (x = 4)' }, q: 'Evaluate 3x + 5 when x = 4:', ur: 'x ki jagah 4 rakh kar calculate karein!', opts: ['12', '17', '19', '20'], a: 1, fact: '3(4) + 5 = 12 + 5 = 17.' },
            { ch: 'Ch 7: Add', v: 'algebra', vm: { label: '(3x+2y)+(5x-y)' }, q: 'Add: (3x + 2y) + (5x − y) =', ur: 'Like terms ko saath add karein (x with x, y with y)!', opts: ['8x + y', '8x + 3y', '2x + y', '8xy'], a: 0, fact: '(3+5)x + (2−1)y = 8x + y.' },
            { ch: 'Ch 7: Subtract', v: 'algebra', vm: { label: '(9a+5)-(4a+2)' }, q: 'Subtract: (9a + 5) − (4a + 2) =', ur: 'Sign change hota hai: 9a − 4a aur 5 − 2!', opts: ['5a + 7', '13a + 7', '5a + 3', '5a − 3'], a: 2, fact: '(9−4)a + (5−2) = 5a + 3.' },
            { ch: 'Ch 7: Simplify', v: 'algebra', vm: { label: '4m + 3n − 2m + n' }, q: 'Simplify: 4m + 3n − 2m + n =', ur: 'm aur n wali terms alag alag jama karein.', opts: ['2m + 2n', '2m + 4n', '6m + 4n', '6m + 2n'], a: 1, fact: '(4m − 2m) + (3n + n) = 2m + 4n.' },
            { ch: 'Ch 7: Sequence', v: 'algebra', vm: { label: '3, 7, 11, 15, ?' }, q: 'Find the next number in the sequence: 3, 7, 11, 15, ___', ur: 'Har baar kitna add ho raha hai?', opts: ['17', '18', '20', '19'], a: 3, fact: 'Pattern: +4 har step par! 15 + 4 = 19.' },
            { ch: 'Ch 7: nth Term', v: 'algebra', vm: { label: '2, 5, 8, 11, ...' }, q: 'What is the nth term rule for 2, 5, 8, 11, ...?', ur: 'n = 1, 2, 3 daal kar check karein kaunsa formula sahi hai!', opts: ['2n + 1', '3n − 1', '3n + 1', 'n + 2'], a: 1, fact: 'n=1 → 3(1)−1=2, n=2 → 3(2)−1=5, n=3 → 3(3)−1=8!' }
          ]
        },
        {
          id: 'math8', title: 'Level 8: Linear Equations', sub: 'Chapter 8 • Solve for x Like a Pro',
          questions: [
            { ch: 'Ch 8: Equations', v: 'equation', vm: { lhs: 'x + 9', rhs: '17', label: 'Find x' }, q: 'Solve: x + 9 = 17', ur: '9 doosri taraf ja kar minus ho jayega!', opts: ['7', '8', '9', '26'], a: 1, fact: 'x = 17 − 9 = 8.' },
            { ch: 'Ch 8: Equations', v: 'equation', vm: { lhs: 'y − 6', rhs: '14', label: 'Find y' }, q: 'Solve: y − 6 = 14', ur: '−6 doosri taraf ja kar +6 ban jata hai!', opts: ['8', '18', '20', '22'], a: 2, fact: 'y = 14 + 6 = 20.' },
            { ch: 'Ch 8: Equations', v: 'equation', vm: { lhs: '4x', rhs: '36', label: 'Find x' }, q: 'Solve: 4x = 36', ur: 'Dono sides ko 4 se divide karein.', opts: ['8', '9', '12', '32'], a: 1, fact: 'x = 36 ÷ 4 = 9.' },
            { ch: 'Ch 8: Two-Step', v: 'equation', vm: { lhs: '2x + 3', rhs: '13', label: '2-Step Balance!' }, q: 'Solve: 2x + 3 = 13', ur: 'Pehle 3 subtract karein, phir 2 se divide karein!', opts: ['5', '6', '8', '10'], a: 0, fact: '2x = 13 − 3 = 10 → x = 10 ÷ 2 = 5.' },
            { ch: 'Ch 8: Two-Step', v: 'equation', vm: { lhs: '3x − 5', rhs: '16', label: '2-Step Balance!' }, q: 'Solve: 3x − 5 = 16', ur: 'Pehle +5 dono sides add karein, phir ÷ 3!', opts: ['5', '6', '7', '9'], a: 2, fact: '3x = 16 + 5 = 21 → x = 21 ÷ 3 = 7.' },
            { ch: 'Ch 8: Fraction Eq', v: 'equation', vm: { lhs: 'x / 4', rhs: '6', label: 'Find x' }, q: 'Solve: x / 4 = 6', ur: 'Division doosri taraf multiply ban jati hai!', opts: ['1.5', '10', '18', '24'], a: 3, fact: 'x = 6 × 4 = 24.' },
            { ch: 'Ch 8: Word Eq', v: 'equation', vm: { lhs: '2x + 4', rhs: '18', label: 'Word Problem!' }, q: 'Twice a number plus 4 equals 18. What is the number?', ur: 'Equation banayein: 2x + 4 = 18.', opts: ['6', '7', '8', '9'], a: 1, fact: '2x = 14 → x = 7. Check: 2(7) + 4 = 18!' }
          ]
        },
        {
          id: 'math9', title: 'Level 9: Geometry & Triangles', sub: 'Chapters 9, 10 & 11 • Angles, Lines & Bisection',
          questions: [
            { ch: 'Ch 9: Angles', v: 'angles', vm: { label: '135° Angle Type?' }, q: 'An angle measuring 135° is called:', ur: '90° se bara aur 180° se chota angle?', opts: ['Acute', 'Right', 'Obtuse', 'Reflex'], a: 2, fact: 'Acute <90°, Right=90°, Obtuse (90°–180°), Reflex >180°.' },
            { ch: 'Ch 9: Pairs', v: 'angles', vm: { label: 'Complementary = 90°' }, q: 'Find the complement of 38°:', ur: 'Complementary angles ka total 90° hota hai!', opts: ['42°', '52°', '62°', '142°'], a: 1, fact: '90° − 38° = 52°.' },
            { ch: 'Ch 9: Pairs', v: 'angles', vm: { label: 'Supplementary = 180°' }, q: 'Find the supplement of 115°:', ur: 'Supplementary angles ka total 180° hota hai!', opts: ['65°', '75°', '85°', '55°'], a: 0, fact: '180° − 115° = 65°.' },
            { ch: 'Ch 9: Lines', v: 'angles', vm: { label: 'Meet at 90°' }, q: 'Two lines that intersect at a 90° angle are called:', ur: '90° par milne wali lines?', opts: ['Parallel lines', 'Curved lines', 'Perpendicular lines', 'Diagonal lines'], a: 2, fact: 'Perpendicular lines (⊥) hamesha 90° right angle banati hain.' },
            { ch: 'Ch 10: Practical', v: 'angles', vm: { label: 'Bisect 80°' }, q: 'If you bisect an 80° angle, each smaller angle is:', ur: 'Bisection ka matlab angle ko 2 barabar hisson mein taqseem karna.', opts: ['20°', '40°', '45°', '160°'], a: 1, fact: '80° ÷ 2 = 40° each!' },
            { ch: 'Ch 11: Triangles', v: 'triangle', vm: { label: '45° + 65° + x = 180°' }, q: 'Two angles of a triangle are 45° and 65°. Find the third angle:', ur: 'Total = 180°. Pehle 45 + 65 = 110°.', opts: ['60°', '65°', '70°', '80°'], a: 2, fact: '180° − (45° + 65°) = 180° − 110° = 70°.' },
            { ch: 'Ch 11: Isosceles', v: 'triangle', vm: { label: 'Vertex = 50°' }, q: 'An isosceles triangle has vertex angle 50°. Each base angle is:', ur: 'Isosceles mein dono base angles barabar hote hain!', opts: ['50°', '65°', '70°', '130°'], a: 1, fact: '(180° − 50°) ÷ 2 = 130° ÷ 2 = 65° each.' }
          ]
        },
        {
          id: 'math10', title: 'Level 10: Mensuration & Data', sub: 'Chapters 12, 13 & 14 • Area, 3D Volume & Stats',
          questions: [
            { ch: 'Ch 12: Perimeter', v: 'area', vm: { top: 'L = 9 cm', side: 'W = 4 cm', label: 'Perimeter = ?' }, q: 'Find the perimeter of a rectangle (L = 9 cm, W = 4 cm):', ur: 'Perimeter = 2(L + W).', opts: ['13 cm', '22 cm', '26 cm', '36 cm'], a: 2, fact: '2 × (9 + 4) = 2 × 13 = 26 cm.' },
            { ch: 'Ch 12: Area', v: 'area', vm: { top: '11 m', side: '11 m', label: 'Square Area = ?' }, q: 'Find the area of a square with side 11 m:', ur: 'Area = side × side.', opts: ['44 m²', '121 m²', '111 m²', '22 m²'], a: 1, fact: '11 × 11 = 121 m².' },
            { ch: 'Ch 13: Volume', v: 'volume3d', vm: { label: '5 cm × 4 cm × 3 cm' }, q: 'Find the volume of a cuboid (5 cm × 4 cm × 3 cm):', ur: 'Volume = L × W × H.', opts: ['60 cm³', '12 cm³', '47 cm³', '94 cm³'], a: 0, fact: '5 × 4 × 3 = 60 cm³.' },
            { ch: 'Ch 13: Surface Area', v: 'volume3d', vm: { label: 'Cube edge = 4 cm' }, q: 'Find the surface area of a cube with edge 4 cm:', ur: 'Cube ke 6 square faces hote hain: 6 × a².', opts: ['64 cm²', '48 cm²', '96 cm²', '24 cm²'], a: 2, fact: '6 × 4² = 6 × 16 = 96 cm².' },
            { ch: 'Ch 14: Mean', v: 'data-bar', vm: { label: 'Mean of 6, 8, 10, 12, 14' }, q: 'Find the Mean (average) of: 6, 8, 10, 12, 14', ur: 'Sab ko jama karke 5 se divide karein!', opts: ['9', '10', '11', '12'], a: 1, fact: '(6+8+10+12+14) ÷ 5 = 50 ÷ 5 = 10.' },
            { ch: 'Ch 14: Median', v: 'data-bar', vm: { label: 'Median: 3, 7, 9, 12, 15' }, q: 'Find the Median of: 3, 7, 9, 12, 15', ur: 'Order mein lage numbers ka bilkul beech (middle) wala number?', opts: ['7', '8', '9', '12'], a: 2, fact: '5 ordered values mein 3rd value middle hai: Median = 9.' },
            { ch: 'Ch 14: Probability', v: 'data-pie', vm: { label: 'Fair 6-Sided Die' }, q: 'Probability of rolling an EVEN number on a fair die (1–6):', ur: 'Even numbers: {2, 4, 6} = 3 out of 6.', opts: ['1/6', '1/2', '1/3', '2/3'], a: 1, fact: 'P(even) = 3/6 = 1/2 (50% chance).' }
          ]
        }
      ]
    },

    {
      id: 'tenses', name: 'Tenses Master', icon: '⏳', actor: '⚡', color: '#ffd43b',
      modeTag: '⏳ ALL 12 TENSES ARENA',
      desc: 'Present • Past • Future (Simple, Continuous, Perfect & Sentence Builder)',
      levels: [
        {
          id: 'ten1', title: 'Level 1: Present Tenses', sub: 'Simple • Continuous • Perfect • Perf. Continuous',
          questions: [
            { ch: 'Present Simple', v: 'tense-present', vm: { label: 'Present Simple: Habit / Fact' }, q: 'He ___ mathematics every evening.', ur: 'Rozana ki aadat (habit) — He ke saath s/es lagta hai!', opts: ['study', 'studies', 'studied', 'is study'], a: 1, fact: 'Present Simple (He/She/It): Subject + V1(s/es). "He studies".' },
            { ch: 'Present Continuous', v: 'tense-present', vm: { label: 'Present Continuous: Right Now' }, q: 'Look! The students ___ an experiment right now.', ur: 'Is waqt jaari kaam: is/am/are + verb-ing.', opts: ['do', 'did', 'are doing', 'have done'], a: 2, fact: 'Plural subject (students) + are + doing = Present Continuous.' },
            { ch: 'Present Perfect', v: 'tense-present', vm: { label: 'Present Perfect: Just Finished' }, q: 'She ___ already ___ her homework.', ur: 'Has/Have + Verb 3rd form!', opts: ['has / finished', 'have / finish', 'is / finished', 'was / finishing'], a: 0, fact: 'She ke saath "has + V3 (finished)" lagta hai.' },
            { ch: 'Present Perf. Cont.', v: 'tense-present', vm: { label: 'since / for + duration' }, q: 'They ___ in Islamabad since 2020.', ur: '2020 se ab tak jaari kaam (since = exact start time).', opts: ['live', 'lived', 'have been living', 'are live'], a: 2, fact: 'Present Perfect Continuous: has/have been + V-ing + since/for.' },
            { ch: 'Present Negative', v: 'tense-present', vm: { label: 'Negative Rule' }, q: 'Choose the correct negative sentence:', ur: '"Woh rozana jhoot nahi bolta."', opts: ['He do not tell lies.', 'He does not tells lies.', 'He does not tell lies.', 'He not tell lies.'], a: 2, fact: '"Does not" ke baad hamesha V1 bina -s ke lagti hai: "tell".' },
            { ch: 'Present Question', v: 'tense-present', vm: { label: 'Interrogative Rule' }, q: '___ your brother play football?', ur: 'Singular subject (your brother) ke liye helping verb?', opts: ['Do', 'Does', 'Is', 'Are'], a: 1, fact: 'He/She/Singular noun ke liye "Does" + V1 (play).' },
            { ch: 'Since vs For', v: 'tense-present', vm: { label: 'for 3 hours vs since 5 PM' }, q: 'I have been reading this book ___ two hours.', ur: 'Duration (kitni der = 2 hours) ke liye kya lagta hai?', opts: ['since', 'for', 'from', 'at'], a: 1, fact: 'Duration = FOR (two hours, 3 days); Start point = SINCE (Monday, 2020).' }
          ]
        },
        {
          id: 'ten2', title: 'Level 2: Past Tenses', sub: 'Simple • Continuous • Perfect • Perf. Continuous',
          questions: [
            { ch: 'Past Simple', v: 'tense-past', vm: { label: 'Past Simple: Yesterday' }, q: 'We ___ the science museum yesterday.', ur: '"Yesterday" = Past Simple (Verb 2nd form)!', opts: ['visit', 'visited', 'visiting', 'will visit'], a: 1, fact: 'Past Simple: Subject + V2 (visited).' },
            { ch: 'Past Negative', v: 'tense-past', vm: { label: 'did not + V1' }, q: 'She did not ___ to the park last night.', ur: '"Did not" ke baad hamesha Verb 1st form aati hai!', opts: ['went', 'gone', 'go', 'going'], a: 2, fact: 'Important rule: did not + V1 (go), kabhi "did not went" nahi!' },
            { ch: 'Past Continuous', v: 'tense-past', vm: { label: 'was / were + V-ing' }, q: 'While I ___ TV, the lights went out.', ur: 'Past mein chal raha kaam: I + was + V-ing.', opts: ['watch', 'watched', 'was watching', 'am watching'], a: 2, fact: 'Past Continuous: was/were + verb-ing.' },
            { ch: 'Past Perfect', v: 'tense-past', vm: { label: 'had + V3 (Earlier Past)' }, q: 'The train ___ left before we reached the station.', ur: 'Pehle hone wale past action ke liye had + V3!', opts: ['has', 'had', 'have', 'was'], a: 1, fact: 'Past Perfect: had + V3 (left) pehle kaam ke liye.' },
            { ch: 'Past Perf. Cont.', v: 'tense-past', vm: { label: 'had been + V-ing' }, q: 'It ___ raining for two hours when the match stopped.', ur: 'Past mein kuch der se jaari kaam!', opts: ['is', 'was', 'had been', 'will be'], a: 2, fact: 'Past Perfect Continuous: had been + V-ing.' },
            { ch: 'Past Irregular', v: 'tense-past', vm: { label: 'V2 of "buy"' }, q: 'My uncle ___ a new geometry box for me.', ur: '"Buy" (khareedna) ki past form (V2) kya hai?', opts: ['buyed', 'bought', 'buying', 'buys'], a: 1, fact: 'Buy → Bought (V2) → Bought (V3).' },
            { ch: 'Past Question', v: 'tense-past', vm: { label: 'Did + Subject + V1' }, q: '___ you complete the algebra test?', ur: 'Past simple question ke shuru mein kya lagta hai?', opts: ['Do', 'Does', 'Did', 'Were'], a: 2, fact: 'Did + Subject + V1 (complete) = Past Simple question.' }
          ]
        },
        {
          id: 'ten3', title: 'Level 3: Future Tenses', sub: 'Simple • Continuous • Perfect • Perf. Continuous',
          questions: [
            { ch: 'Future Simple', v: 'tense-future', vm: { label: 'will + V1' }, q: 'Tomorrow, we ___ start a new chapter.', ur: 'Aane wale kal (future) ke liye will + V1.', opts: ['will', 'did', 'had', 'were'], a: 0, fact: 'Future Simple: Subject + will + V1 (start).' },
            { ch: 'Future Continuous', v: 'tense-future', vm: { label: 'will be + V-ing' }, q: 'At 8 PM tonight, I ___ solving equations.', ur: 'Future mein kisi khas waqt par jaari kaam!', opts: ['will solve', 'will be', 'will have', 'am been'], a: 1, fact: 'Future Continuous: will be + V-ing ("will be solving").' },
            { ch: 'Future Perfect', v: 'tense-future', vm: { label: 'will have + V3' }, q: 'By next week, he ___ finished the whole book.', ur: 'Future mein kisi waqt tak mukammal ho chuka kaam!', opts: ['will has', 'will have', 'is have', 'had will'], a: 1, fact: 'Future Perfect: will have + V3 (finished).' },
            { ch: 'Future Perf. Cont.', v: 'tense-future', vm: { label: 'will have been + V-ing' }, q: 'By June, we ___ studying here for two years.', ur: 'Future tak jaari rehne wala muddat wala kaam!', opts: ['will be', 'will have been', 'have been', 'had been'], a: 1, fact: 'Future Perfect Continuous: will have been + V-ing.' },
            { ch: 'Future Negative', v: 'tense-future', vm: { label: 'won’t = will not' }, q: 'She ___ waste her precious study time.', ur: 'Future negative: will not + V1.', opts: ['will not', 'not will', 'do not will', 'did not will'], a: 0, fact: 'Will not (won’t) + V1: "She will not waste..."' },
            { ch: 'Future Question', v: 'tense-future', vm: { label: 'Will + Subject + V1' }, q: '___ they visit Lahore next month?', ur: 'Future question banane ke liye shuru mein?', opts: ['Will', 'Did', 'Has', 'Was'], a: 0, fact: 'Will + Subject + V1 (visit) = Future question.' },
            { ch: 'Identify Tense', v: 'tense-future', vm: { label: 'Spot the Tense!' }, q: 'Identify the tense: "They will be playing cricket."', ur: '"will be + playing" kaunsa tense hai?', opts: ['Future Simple', 'Future Continuous', 'Future Perfect', 'Past Continuous'], a: 1, fact: 'Will be + V-ing = Future Continuous Tense!' }
          ]
        },
        {
          id: 'ten4', title: 'Level 4: Tense Transformer', sub: 'Sentence Builder & Complete Tenses Challenge',
          questions: [
            { ch: 'Sentence Builder', type: 'sentence', v: 'tense-present', vm: { label: 'Present Perfect' }, q: 'Build the Present Perfect sentence:', ur: 'Roman Urdu: "Usne apna kaam mukammal kar liya hai."', words: ['He', 'has', 'completed', 'his', 'work.'], fact: 'Present Perfect = Subject + has/have + V3.' },
            { ch: 'Sentence Builder', type: 'sentence', v: 'tense-past', vm: { label: 'Past Continuous' }, q: 'Build the Past Continuous sentence:', ur: 'Roman Urdu: "Hum math ki practice kar rahe thay."', words: ['We', 'were', 'practicing', 'math', 'together.'], fact: 'Past Continuous = was/were + V-ing.' },
            { ch: 'Sentence Builder', type: 'sentence', v: 'tense-future', vm: { label: 'Future Simple' }, q: 'Build the Future Simple sentence:', ur: 'Roman Urdu: "Main kal imtehan mein acha score karoon ga."', words: ['I', 'will', 'score', 'well', 'tomorrow.'], fact: 'Future Simple = Subject + will + V1.' },
            { ch: 'Sentence Builder', type: 'sentence', v: 'tense-past', vm: { label: 'Past Perfect' }, q: 'Build the Past Perfect sentence:', ur: 'Roman Urdu: "Unhon ne pehle hi sawal hal kar liya tha."', words: ['They', 'had', 'already', 'solved', 'the', 'question.'], fact: 'Past Perfect = Subject + had + V3 (solved).' },
            { ch: 'Sentence Builder', type: 'sentence', v: 'tense-future', vm: { label: 'Future Perfect' }, q: 'Build the Future Perfect sentence:', ur: 'Roman Urdu: "Woh Monday tak project khatam kar chuki hogi."', words: ['She', 'will', 'have', 'finished', 'by', 'Monday.'], fact: 'Future Perfect = will have + V3 (finished).' },
            { ch: 'Convert Tense', v: 'tense-mix', vm: { label: 'Present ➜ Past Simple' }, q: 'Change to Past Simple: "He writes a letter."', ur: 'Present Simple ko Past Simple mein badlein!', opts: ['He wrote a letter.', 'He write a letter.', 'He will write a letter.', 'He is writing a letter.'], a: 0, fact: '"Writes" (V1) ki Past Simple form "wrote" (V2) hoti hai.' },
            { ch: 'Convert Tense', v: 'tense-mix', vm: { label: 'Past ➜ Future Continuous' }, q: 'Change to Future Continuous: "She was singing."', ur: '"was singing" ko Future Continuous mein badlein!', opts: ['She will sing.', 'She will be singing.', 'She has sung.', 'She will have sung.'], a: 1, fact: 'Future Continuous: will be + V-ing → "She will be singing."' }
          ]
        }
      ]
    }
  ]
};
