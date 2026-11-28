import type { FlashcardItem, QuizQuestion, StudyNote } from '../types';

export const MOCK_STUDY_NOTES: StudyNote[] = [
  {
    id: 'note-1',
    topicId: 'topic-oop-classes',
    subject: 'Object-Oriented Programming',
    category: 'definition',
    title: 'Class vs. Object',
    content: {
      en: 'A Class is a logical blueprint describing attributes and methods. An Object is a runtime instance created in memory from that blueprint.',
      urRoman:
        'Class ek logical blueprint hai jo attributes aur methods batati hai. Object us blueprint se memory mein bana hua ek asli runtime instance hai.',
    },
    quickExplanation: {
      en: 'Think of a class as the architectural drawing of a house and each object as an actual house built from that drawing—changing the wall paint of one house does not alter the blueprint or other houses.',
      urRoman:
        'Class ko ghar ka naqsha samjhein aur object ko us naqshe par bana hua asli ghar. Ek ghar ka rang badalne se doosre ghar par koi farq nahi parta.',
    },
    extraExample: {
      en: 'In an e-commerce app, Product is the Class, while "Wireless Headphones ($79)" and "Braille Keyboard ($199)" are two separate Product Objects.',
      urRoman:
        'E-commerce app mein Product ek Class hai, jabke "Wireless Headphones" aur "Braille Keyboard" do alag Product Objects hain.',
    },
    sourceReference: 'CS204 OOP Notes · Page 4',
  },
  {
    id: 'note-2',
    topicId: 'topic-oop-classes',
    subject: 'Object-Oriented Programming',
    category: 'key-concept',
    title: 'Encapsulation & Data Hiding',
    content: {
      en: 'Encapsulation bundles data and the methods that operate on it inside one class while hiding internal fields behind controlled getters and setters.',
      urRoman:
        'Encapsulation data aur us par kaam karne wale methods ko ek class mein band karta hai aur andarooni fields ko getters/setters ke peeche mehfooz rakhta hai.',
    },
    quickExplanation: {
      en: 'By restricting direct write access to variables like accountBalance or gpa, the class guarantees that invalid values such as negative balances can never sneak in.',
      urRoman:
        'Direct access band karne se class yaqeen dehani karti hai ke koi ghalat value (jaise negative balance ya 5.0 GPA) data ko kharab na kare.',
    },
    extraExample: {
      en: 'A bank ATM lets you deposit or withdraw through verified buttons instead of letting you reach inside the vault directly.',
      urRoman:
        'Bank ATM aapko verified buttons ke zariye paise nikalne deta hai, seedha locker kholne ki ijazat nahi deta.',
    },
    sourceReference: 'CS204 OOP Notes · Page 9',
  },
  {
    id: 'note-3',
    topicId: 'topic-oop-inheritance',
    subject: 'Object-Oriented Programming',
    category: 'exam-point',
    title: 'Method Overriding vs. Method Overloading',
    content: {
      en: 'Overriding occurs across parent-child classes with identical signatures (runtime polymorphism). Overloading occurs in the same class with different parameter lists (compile-time polymorphism).',
      urRoman:
        'Overriding parent aur child classes mein same signature ke sath hoti hai (runtime polymorphism). Overloading ek hi class mein mukhtalif parameters ke sath hoti hai (compile-time polymorphism).',
    },
    quickExplanation: {
      en: 'Remember the shortcut: Over-RIDING rides down the inheritance hierarchy; Over-LOADING loads one method name with extra parameter variations inside the same class.',
      urRoman:
        'Yaad rakhne ka aasan formula: Overriding parent se child mein jati hai, jabke Overloading ek hi class mein mukhtalif parameters ke sath hoti hai.',
    },
    extraExample: {
      en: 'Student overriding Person.describeRole() is Overriding. Having print(text) and print(text, copies) inside Printer is Overloading.',
      urRoman:
        'Student ka Person.describeRole() badalna Overriding hai. Printer class mein print(text) aur print(text, copies) rakhna Overloading hai.',
    },
    sourceReference: 'CS204 OOP Notes · Page 29',
  },
  {
    id: 'note-4',
    topicId: 'topic-os-scheduling',
    subject: 'Operating Systems',
    category: 'formula',
    title: 'Turnaround Time & Waiting Time',
    content: {
      en: 'Turnaround Time measures total lifespan from arrival to completion; Waiting Time removes actual CPU execution (Burst Time) from Turnaround Time.',
      urRoman:
        'Turnaround Time aane se mukammal hone tak ka kul waqt hai; is mein se Burst Time minus karne par Waiting Time milta hai.',
    },
    formulaCode: 'TAT = Completion - Arrival  |  WT = TAT - Burst',
    quickExplanation: {
      en: 'Always compute Completion Time from the Gantt chart first, then subtract Arrival Time for TAT, and finally subtract Burst Time for WT.',
      urRoman:
        'Hamesha pehle Gantt chart se Completion Time nikalein, phir Arrival minus kar ke TAT, aur aakhir mein Burst minus kar ke WT maloom karein.',
    },
    extraExample: {
      en: 'If Process P1 arrives at 0 ms, needs 6 ms burst, and finishes at 10 ms, then TAT = 10 ms and WT = 10 - 6 = 4 ms.',
      urRoman:
        'Agar Process P1 0 ms par aaye, 6 ms kaam kare, aur 10 ms par khatam ho, toh TAT = 10 ms aur WT = 4 ms hoga.',
    },
    sourceReference: 'OS Chapter 3 · Slide 22',
  },
  {
    id: 'note-5',
    topicId: 'topic-os-scheduling',
    subject: 'Operating Systems',
    category: 'terminology',
    title: 'Preemptive Context Switching',
    content: {
      en: 'Saving the CPU registers and state of a currently running process into its Process Control Block (PCB) so the CPU can immediately resume another Ready process.',
      urRoman:
        'Chalte hue process ke CPU registers aur state ko us ke PCB mein save karna taake CPU foran kisi doosre Ready process ko chala sake.',
    },
    quickExplanation: {
      en: 'Context switching is pure overhead—the CPU does no user work during the switch—which is why Round-Robin time quantums must not be too tiny.',
      urRoman:
        'Context switching ke dauran CPU asli user kaam nahi karta, is liye time quantum bahut chhota rakhne se system sust par jata hai.',
    },
    extraExample: {
      en: 'Like placing a bookmark in one textbook, closing it, and opening a second textbook to the exact page you left off.',
      urRoman:
        'Bilkul waise jaise ek kitab mein bookmark rakh kar band karein aur doosri kitab usi safhe se khol kar parhein.',
    },
    sourceReference: 'OS Chapter 3 · Slide 12',
  },
  {
    id: 'note-6',
    topicId: 'topic-math-derivatives',
    subject: 'Mathematics',
    category: 'formula',
    title: 'The Power Rule of Differentiation',
    content: {
      en: 'For any real exponent n, the derivative of xⁿ is n multiplied by x raised to the power of n minus 1.',
      urRoman:
        'Kisi bhi real exponent n ke liye xⁿ ka derivative n ko aage multiply kar ke aur power mein se 1 kam kar ke nikala jata hai.',
    },
    formulaCode: 'd/dx (xⁿ) = n · xⁿ⁻¹   |   d/dx (c) = 0',
    quickExplanation: {
      en: 'Multiply by the old exponent, then lower the exponent by 1. Works for positive integers, negative exponents, and fractional roots alike.',
      urRoman:
        'Purani power se zarb dein aur power mein 1 ghatayein. Yeh rule positive, negative, aur fractional sab powers par chalta hai.',
    },
    extraExample: {
      en: 'For f(x) = 5x³, bring 3 down to multiply 5 (giving 15) and reduce 3 to 2, producing f′(x) = 15x².',
      urRoman:
        'f(x) = 5x³ mein 3 ko neeche la kar 5 se zarb dein (15) aur power 3 se 2 kar dein, jawab f′(x) = 15x² aayega.',
    },
    sourceReference: 'MATH110 Handout · Page 5',
  },
  {
    id: 'note-7',
    topicId: 'topic-math-derivatives',
    subject: 'Mathematics',
    category: 'example',
    title: 'Speedometer Analogy for Instantaneous Rate',
    content: {
      en: 'Average velocity compares total distance over total hours, whereas the derivative of position gives your instantaneous velocity at one precise second.',
      urRoman:
        'Average velocity poore safar ka hisab deti hai, jabke position ka derivative ek khaas second par aap ki asli raftar (instantaneous velocity) batata hai.',
    },
    quickExplanation: {
      en: 'As the time interval h shrinks toward zero, the average speed over [t, t+h] converges to the exact speedometer reading at time t.',
      urRoman:
        'Jaise jaise waqt ka waqfa h zero ke qareeb hota hai, average raftar usi lamhe ki exact speedometer reading ban jati hai.',
    },
    extraExample: {
      en: 'If distance s(t) = 4t² meters, then instantaneous speed is v(t) = s′(t) = 8t m/s. At t = 3 seconds, speed is 24 m/s.',
      urRoman:
        'Agar fasla s(t) = 4t² meter ho, toh raftar v(t) = 8t m/s hogi. t = 3 seconds par raftar 24 m/s hogi.',
    },
    sourceReference: 'MATH110 Handout · Page 3',
  },
];

export const MOCK_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    topicId: 'topic-oop-classes',
    subject: 'Object-Oriented Programming',
    front: 'When is memory allocated for an object’s instance attributes?',
    hint: 'Think about defining a class vs. calling its constructor.',
    back: {
      en: 'Memory is allocated at runtime when the class is instantiated into an object via its constructor—not when the class blueprint is declared.',
      urRoman:
        'Memory runtime par tab allocate hoti hai jab constructor call kar ke class se object banaya jata hai, class likhne par nahi.',
    },
  },
  {
    id: 'fc-2',
    topicId: 'topic-oop-inheritance',
    subject: 'Object-Oriented Programming',
    front: 'Which relationship test confirms whether Inheritance is appropriate?',
    hint: 'Compare "is-a" versus "has-a".',
    back: {
      en: 'The "is-a" test (e.g., a Student is-a Person). If two classes only share a "has-a" relationship, prefer composition instead.',
      urRoman:
        '"is-a" test (jaise Student ek Person hai). Agar sirf "has-a" rishta ho toh inheritance ke bajaye composition behtar hoti hai.',
    },
  },
  {
    id: 'fc-3',
    topicId: 'topic-os-scheduling',
    subject: 'Operating Systems',
    front: 'After an I/O operation finishes, which state does a Waiting process enter next?',
    hint: 'Can it jump straight onto the CPU?',
    back: {
      en: 'It moves to the Ready state and joins the Ready queue until the short-term CPU scheduler dispatches it to Running.',
      urRoman:
        'Woh pehle Ready state mein jata hai aur Ready queue mein intezar karta hai jab tak scheduler use Running mein na bheje.',
    },
  },
  {
    id: 'fc-4',
    topicId: 'topic-math-derivatives',
    subject: 'Mathematics',
    front: 'What is the derivative of f(x) = 4x³ - 9x + 11?',
    hint: 'Apply the Power Rule term by term, and recall the constant rule.',
    back: {
      en: 'f′(x) = 12x² - 9. The constant +11 differentiates to 0.',
      urRoman: 'f′(x) = 12x² - 9. Aakhir mein constant +11 ka derivative 0 ho jata hai.',
    },
  },
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    topicId: 'topic-oop-classes',
    subject: 'Object-Oriented Programming',
    type: 'mcq',
    prompt: 'Which statement best describes the relationship between a Class and an Object?',
    romanUrduHint: 'Class aur Object ke darmiyan sab se durust rishta kaunsa hai?',
    options: [
      'A class is an instance created from an object in memory.',
      'A class is a reusable blueprint, and an object is a concrete instance created from it.',
      'Classes can only hold functions, while objects can only hold numbers.',
      'Every class in a program can only create one single object.',
    ],
    correctAnswer:
      'A class is a reusable blueprint, and an object is a concrete instance created from it.',
    explanation: {
      en: 'A class defines the structure (attributes and methods) once, and any number of independent objects can be instantiated from that blueprint.',
      urRoman:
        'Class ek dafa blueprint (attributes aur methods) define karti hai, aur us se jitne chahein alag objects banaye ja sakte hain.',
    },
  },
  {
    id: 'q-2',
    topicId: 'topic-oop-inheritance',
    subject: 'Object-Oriented Programming',
    type: 'true-false',
    prompt:
      'True or False: Method Overriding requires the child class to define a method with the exact same name and parameter signature as the parent class.',
    romanUrduHint:
      'Sahi ya Ghalat: Method Overriding mein child class ko parent jaisa hi method name aur parameters rakhne parte hain.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: {
      en: 'True. Method overriding replaces the parent’s implementation while preserving the same method signature so runtime polymorphism works cleanly.',
      urRoman:
        'Bilkul sahi. Method overriding mein signature wahi rehta hai taake runtime polymorphism sahi tareeqe se kaam kare.',
    },
  },
  {
    id: 'q-3',
    topicId: 'topic-os-scheduling',
    subject: 'Operating Systems',
    type: 'mcq',
    prompt:
      'In the five-state OS process model, what happens when a Running process requests data from a slow disk drive?',
    romanUrduHint: 'Jab Running process disk se data mangta hai toh woh kis state mein jata hai?',
    options: [
      'It immediately enters the Terminated state.',
      'It stays in Running while blocking all other programs.',
      'It transitions to the Waiting (Blocked) state until I/O finishes.',
      'It returns to the New state to be recompiled.',
    ],
    correctAnswer: 'It transitions to the Waiting (Blocked) state until I/O finishes.',
    explanation: {
      en: 'The OS moves the process to Waiting so the CPU is not wasted idling; another Ready process is dispatched immediately.',
      urRoman:
        'OS process ko Waiting state mein bhej deta hai taake CPU farigh na baithe aur kisi doosre Ready process ko chala sake.',
    },
  },
  {
    id: 'q-4',
    topicId: 'topic-math-derivatives',
    subject: 'Mathematics',
    type: 'mcq',
    prompt: 'Using the Power Rule, what is the derivative of f(x) = 3x⁴ + 7?',
    romanUrduHint: 'Power Rule ke zariye f(x) = 3x⁴ + 7 ka derivative kya hoga?',
    options: ['12x³ + 7', '12x³', '3x³', '4x³ + 7'],
    correctAnswer: '12x³',
    explanation: {
      en: 'Multiplying 3 by exponent 4 gives 12 and reducing the exponent by 1 gives x³. The derivative of constant 7 is 0.',
      urRoman:
        '3 ko power 4 se multiply karne par 12 aur power kam kar ke x³ aata hai. Constant 7 ka derivative 0 hota hai.',
    },
  },
  {
    id: 'q-5',
    topicId: 'topic-oop-classes',
    subject: 'Object-Oriented Programming',
    type: 'short-answer',
    prompt:
      'In one or two sentences, explain why Encapsulation uses private attributes with public getter/setter methods.',
    romanUrduHint:
      'Mukhtasaran batayein ke Encapsulation mein private attributes ke sath public getter/setter kyun istemal kiye jate hain?',
    correctAnswer:
      'Encapsulation protects internal object state from invalid or accidental changes by forcing updates through validated public methods.',
    acceptedKeywords: ['protect', 'valid', 'hide', 'control', 'safe', 'private', 'invalid', 'access'],
    explanation: {
      en: 'Good answers mention data protection, hiding internal implementation details, and validating inputs inside setter methods before updating state.',
      urRoman:
        'Behtareen jawab mein data ki hifazat (protection), internal details ko chhupana, aur setter methods mein validation ka zikr shamil hota hai.',
    },
  },
  {
    id: 'q-6',
    topicId: 'topic-os-scheduling',
    subject: 'Operating Systems',
    type: 'short-answer',
    prompt:
      'What problem happens in Round-Robin CPU scheduling if the time quantum is chosen to be extremely small?',
    romanUrduHint:
      'Round-Robin scheduling mein agar time quantum bahut zyada chhota rakh diya jaye toh kya masla hota hai?',
    correctAnswer:
      'Too many context switches occur, increasing CPU overhead and lowering overall efficiency.',
    acceptedKeywords: ['context', 'switch', 'overhead', 'slow', 'waste', 'efficiency', 'frequent'],
    explanation: {
      en: 'When the time quantum is tiny, the OS spends an excessive share of CPU time saving and restoring process states (context-switch overhead) instead of running user code.',
      urRoman:
        'Bahut chhota time quantum hone par OS zyada waqt context switching (overhead) mein zaya kar deta hai aur asli kaam sust ho jata hai.',
    },
  },
];
