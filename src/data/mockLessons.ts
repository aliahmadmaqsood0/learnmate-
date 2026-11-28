import type { LessonTopic } from '../types';

export const MOCK_LESSONS: LessonTopic[] = [
  {
    id: 'topic-oop-classes',
    documentId: 'doc-oop-101',
    chapterId: 'ch-oop-1',
    chapterTitle: 'Chapter 1: Classes and Objects',
    title: 'Classes, Objects, and Encapsulation',
    subject: 'Object-Oriented Programming',
    estimatedMinutes: 14,
    overview: {
      en: 'Learn how software models real-world entities using blueprints (classes) and concrete instances (objects), keeping data safe through encapsulation.',
      urRoman:
        'Seekhein ke software kis tarah real-world cheezon ko blueprint (class) aur un ke asli namoonon (objects) ke zariye model karta hai, aur encapsulation se data ko mehfooz rakhta hai.',
    },
    suggestedVoicePrompts: [
      'Explain the difference between a class and an object with a daily-life example.',
      'Explain this section in Roman Urdu.',
      'What are the most important exam points for Classes and Objects?',
      'Why do we need private attributes in encapsulation?',
    ],
    blocks: [
      {
        id: 'oop-cls-1',
        type: 'definition',
        heading: 'Core Definition: Class vs. Object',
        sourcePage: 'Page 4 · Section 1.1',
        durationSeconds: 32,
        contentByLevel: {
          simple: {
            en: 'A class is a reusable blueprint that defines what data an item holds and what actions it can perform. An object is one real item built from that blueprint in computer memory.',
            urRoman:
              'Class ek reusable blueprint ya naqsha hai jo batata hai ke kisi cheez mein kya data hoga aur woh kya kaam kar sakti hai. Object us naqshe se bani hui ek asli cheez hai jo computer memory mein jagah leti hai.',
          },
          intermediate: {
            en: 'A class encapsulates attributes (state) and methods (behavior) into a single user-defined type. Instantiating a class allocates memory on the heap to create an independent object with its own attribute values.',
            urRoman:
              'Class attributes (state) aur methods (behavior) ko ek user-defined type mein jama karti hai. Jab hum class ko instantiate karte hain, toh memory mein ek alag object banta hai jis ke apne attribute values hote hain.',
          },
          detailed: {
            en: 'In object-oriented design, a class acts as a compile-time or runtime type contract specifying member visibility, constructors, invariants, and method dispatch tables. Each instantiated object maintains isolated state while sharing method definitions from the class descriptor.',
            urRoman:
              'Object-oriented design mein class ek type contract ka kaam karti hai jo member visibility, constructors, aur method dispatch rules define karti hai. Har object apni alag state rakhta hai jabke methods class definition se share hotay hain.',
          },
        },
      },
      {
        id: 'oop-cls-2',
        type: 'step-by-step',
        heading: 'How Instantiation Works Step by Step',
        sourcePage: 'Page 6 · Section 1.2',
        durationSeconds: 38,
        contentByLevel: {
          simple: {
            en: 'Follow these three steps whenever a program creates an object from a class.',
            urRoman:
              'Jab bhi program class se naya object banata hai, toh yeh teen aasan marahil hotay hain.',
          },
          intermediate: {
            en: 'Creating an object triggers declaration, heap memory allocation, and constructor initialization in a predictable sequence.',
            urRoman:
              'Naya object banate waqt declaration, memory allocation, aur constructor initialization ek tarteeb se chaltay hain.',
          },
          detailed: {
            en: 'Object lifecycle initialization coordinates reference binding, dynamic heap allocation, default zeroing of fields, and constructor execution before returning the initialized reference.',
            urRoman:
              'Object lifecycle initialization mein reference binding, dynamic heap allocation, fields ki default setting, aur constructor execution mukammal honay ke baad object reference wapas milta hai.',
          },
        },
        steps: [
          {
            en: 'Define the class blueprint with fields (such as studentName and gpa) and methods (such as calculateGrade).',
            urRoman:
              'Pehle class blueprint define karein jis mein fields (jaise studentName aur gpa) aur methods (jaise calculateGrade) hon.',
          },
          {
            en: 'Call the constructor with initial values so memory is reserved for a brand-new object.',
            urRoman:
              'Constructor ko initial values ke sath call karein taake naye object ke liye memory reserve ho jaye.',
          },
          {
            en: 'Interact with the object through its public methods instead of mutating internal variables directly.',
            urRoman:
              'Internal variables ko seedha tabdeel karne ke bajaye object ke public methods ke zariye kaam lein.',
          },
        ],
      },
      {
        id: 'oop-cls-3',
        type: 'example',
        heading: 'Real-Life Example: University Student ID Card',
        sourcePage: 'Page 8 · Applied Analogy',
        durationSeconds: 34,
        contentByLevel: {
          simple: {
            en: 'Think of the blank Student ID Card template at the registrar office as the Class. Your printed card with your name, roll number, and department is an Object. Another student’s card is a second Object from the exact same template.',
            urRoman:
              'Registrar office ke khali Student ID Card template ko Class samjhein. Aap ka print shuda card jis par aap ka naam aur roll number likha hai, woh ek Object hai. Doosre student ka card usi template se bana doosra Object hai.',
          },
          intermediate: {
            en: 'Just like the university template defines mandatory fields (Name, Roll No, Expiry) while each physical card holds distinct data, a Student class defines schema once and lets thousands of Student objects exist independently without colliding.',
            urRoman:
              'Jis tarah university ka template zaroori fields define karta hai aur har card ka apna alag data hota hai, usi tarah Student class ek dafa structure banati hai aur hazaron independent Student objects ko support karti hai.',
          },
          detailed: {
            en: 'Extending the ID card analogy to encapsulation: a student cannot erase and rewrite their own GPA on the card directly; they must go through an authorized registrar workflow (a validated setter method) that verifies grading rules before updating state.',
            urRoman:
              'Agar encapsulation ko is misaal par lagayein: student khud apna GPA card par change nahi kar sakta; use authorized registrar method (validated setter) ke zariye guzarna parta hai jo rules verify karta hai.',
          },
        },
      },
      {
        id: 'oop-cls-4',
        type: 'formula',
        heading: 'Code Structure: Encapsulated Student Class',
        sourcePage: 'Page 10 · Listing 1.3',
        durationSeconds: 30,
        formulaLabel: 'Python Class Syntax & Encapsulation Pattern',
        formulaCode: `class Student:\n    def __init__(self, name: str, gpa: float):\n        self.name = name\n        self.__gpa = gpa  # private attribute\n\n    def update_gpa(self, new_gpa: float) -> None:\n        if 0.0 <= new_gpa <= 4.0:\n            self.__gpa = new_gpa\n\n    def get_gpa(self) -> float:\n        return self.__gpa`,
        contentByLevel: {
          simple: {
            en: 'Notice how double underscores (__gpa) keep the GPA private, and update_gpa checks that the value stays between 0.0 and 4.0.',
            urRoman:
              'Ghaur karein ke double underscore (__gpa) GPA ko private rakhta hai, aur update_gpa check karta hai ke value 0.0 aur 4.0 ke darmiyan rahe.',
          },
          intermediate: {
            en: 'Encapsulation pairs private state with controlled getter and setter methods so invalid values can never corrupt the object.',
            urRoman:
              'Encapsulation private state ko controlled getter aur setter methods ke sath jorta hai taake ghalat values object ke data ko kharab na karein.',
          },
          detailed: {
            en: 'In Python, name mangling (__gpa) discourages direct external mutation while update_gpa enforces the domain invariant [0.0, 4.0] at the mutation boundary.',
            urRoman:
              'Python mein name mangling (__gpa) direct external access ko rokti hai jabke update_gpa domain invariant [0.0, 4.0] ko enforce karta hai.',
          },
        },
      },
      {
        id: 'oop-cls-5',
        type: 'diagram',
        heading: 'Interactive Concept Map: Class Blueprint to Objects',
        sourcePage: 'Page 11 · Figure 1.2',
        durationSeconds: 30,
        diagramId: 'oop-classes-objects',
        diagramAlt:
          'Diagram showing one Student Class blueprint on the left connected by instantiation arrows to two separate Student objects on the right: Ayesha with GPA 3.8 and Bilal with GPA 3.5.',
        diagramAudioDescription: {
          en: 'On the left is a single blueprint box titled Student Class containing attributes name and gpa, plus methods update_gpa and get_gpa. Two arrows lead to the right, creating two separate object instances in memory: Object 1 for Ayesha with GPA 3.8, and Object 2 for Bilal with GPA 3.5.',
          urRoman:
            'Bayein taraf Student Class ka ek blueprint box hai jis mein attributes (name, gpa) aur methods (update_gpa, get_gpa) hain. Do arrows dayein taraf jate hain aur memory mein do alag objects banate hain: Object 1 Ayesha (GPA 3.8) aur Object 2 Bilal (GPA 3.5).',
        },
        contentByLevel: {
          simple: {
            en: 'Select any box in the diagram below or press Read Diagram Aloud to hear how one class creates multiple independent objects.',
            urRoman:
              'Neeche diye gaye diagram ke kisi bhi box ko select karein ya Read Diagram Aloud dabayein taake sun sakein ke ek class se kai alag objects kaise bante hain.',
          },
          intermediate: {
            en: 'Explore how shared method definitions reside on the class blueprint while instance state is duplicated independently per object.',
            urRoman:
              'Dekhein ke shared methods class blueprint mein rehte hain jabke har object ka apna data alag memory mein hota hai.',
          },
          detailed: {
            en: 'Inspect each node in the memory layout diagram to contrast type metadata (class level) against heap-allocated object slots (instance level).',
            urRoman:
              'Har node par click kar ke class-level metadata aur heap-allocated object instance slots ka farq samjhein.',
          },
        },
      },
      {
        id: 'oop-cls-6',
        type: 'important-note',
        heading: 'Exam-Focused Key Takeaway',
        sourcePage: 'Page 12 · Chapter Summary',
        durationSeconds: 26,
        contentByLevel: {
          simple: {
            en: 'Exams often ask: "Does a class consume memory for object data?" Answer: No—defining a class only defines a template; memory for attributes is allocated when objects are instantiated.',
            urRoman:
              'Exams mein aksar poocha jata hai: "Kya class object ke data ke liye memory leti hai?" Jawab: Nahi—class sirf template define karti hai; attributes ke liye memory tab allocate hoti hai jab object banta hai.',
          },
          intermediate: {
            en: 'Always distinguish between Class (logical blueprint), Object (runtime instance), and Encapsulation (bundling state with access control). Mentioning validation inside setters earns full marks.',
            urRoman:
              'Hamesha Class (blueprint), Object (runtime instance), aur Encapsulation (data + access control) ka farq wazeh likhein. Setters mein validation ka zikr karne se poore marks milte hain.',
          },
          detailed: {
            en: 'In short-answer and viva exams, contrast data hiding (restricting direct field access via private modifiers) with abstraction (exposing only essential high-level operations to callers).',
            urRoman:
              'Viva aur exams mein data hiding (private modifiers ke zariye access rokna) aur abstraction (sirf zaroori operations dikhana) ka farq zaroor bayan karein.',
          },
        },
      },
    ],
  },
  {
    id: 'topic-oop-inheritance',
    documentId: 'doc-oop-101',
    chapterId: 'ch-oop-2',
    chapterTitle: 'Chapter 2: Inheritance and Polymorphism',
    title: 'Inheritance Hierarchies and Method Overriding',
    subject: 'Object-Oriented Programming',
    estimatedMinutes: 18,
    overview: {
      en: 'Discover how child classes reuse and specialize parent class behavior using an "is-a" relationship and polymorphic method overriding.',
      urRoman:
        'Samjhein ke child classes kis tarah parent class ki khasoosiyat ko reuse aur customize karti hain, "is-a" rishte aur method overriding ke zariye.',
    },
    suggestedVoicePrompts: [
      'Give me a real-life example of inheritance.',
      'What is the difference between overriding and overloading?',
      'Explain parent and child classes in Roman Urdu.',
      'When should I avoid deep inheritance trees?',
    ],
    blocks: [
      {
        id: 'oop-inh-1',
        type: 'definition',
        heading: 'What Is Inheritance?',
        sourcePage: 'Page 19 · Section 2.1',
        durationSeconds: 32,
        contentByLevel: {
          simple: {
            en: 'Inheritance lets a new class (the child or subclass) automatically receive properties and methods from an existing class (the parent or superclass), so you do not have to rewrite shared code.',
            urRoman:
              'Inheritance ki madad se ek nayi class (child ya subclass) purani class (parent ya superclass) ke properties aur methods khud-ba-khud hasil kar leti hai, taake ek hi code dobara na likhna pare.',
          },
          intermediate: {
            en: 'Inheritance models an "is-a" taxonomy where a derived class extends a base class, inheriting non-private members while adding specialized fields or overriding existing methods.',
            urRoman:
              'Inheritance ek "is-a" rishta zahir karti hai jahan derived class base class ko extend karti hai, shared members leti hai aur naye features ya overridden methods shamil karti hai.',
          },
          detailed: {
            en: 'Inheritance establishes subtyping and implementation reuse through a hierarchical class graph, enabling runtime polymorphism when base-type references dispatch overridden methods dynamically.',
            urRoman:
              'Inheritance subtyping aur implementation reuse ko class hierarchy ke zariye mumkin banati hai, jis se base-type references par runtime polymorphism aur dynamic method dispatch chalta hai.',
          },
        },
      },
      {
        id: 'oop-inh-2',
        type: 'example',
        heading: 'Real-Life Example: University Member Hierarchy',
        sourcePage: 'Page 21 · Section 2.2',
        durationSeconds: 35,
        contentByLevel: {
          simple: {
            en: 'Every Student and Professor at a university is a Person—they both have a name and email. Instead of writing name and email twice, Student and Professor inherit from Person, then add their own unique details like GPA or office hours.',
            urRoman:
              'University mein har Student aur Professor ek Person hota hai—dono ka naam aur email hota hai. Naam aur email do dafa likhne ke bajaye Student aur Professor, Person class se inherit karte hain aur phir apne khaas details jaise GPA ya office hours add karte hain.',
          },
          intermediate: {
            en: 'Modeling Person as the superclass centralizes identity logic (login, profile display), while Student adds enrollCourse() and Professor adds gradeAssignment(), cleanly passing the "is-a" test.',
            urRoman:
              'Person ko superclass banane se common logic (jaise login aur profile) ek jagah jama ho jata hai, jabke Student enrollCourse() aur Professor gradeAssignment() add karta hai.',
          },
          detailed: {
            en: 'Notice Liskov Substitution in practice: any campus directory routine expecting a Person object can safely accept a Student or Professor instance and call describeRole() polymorphically.',
            urRoman:
              'Yahan Liskov Substitution Principle nazar aata hai: koi bhi directory function jo Person object expect kare, woh Student ya Professor ko bina error ke accept kar sakta hai aur describeRole() call kar sakta hai.',
          },
        },
      },
      {
        id: 'oop-inh-3',
        type: 'step-by-step',
        heading: 'Method Overriding in Three Clear Steps',
        sourcePage: 'Page 24 · Section 2.3',
        durationSeconds: 36,
        contentByLevel: {
          simple: {
            en: 'Sometimes a child class needs to do a parent action in its own specialized way. That is called method overriding.',
            urRoman:
              'Kabhi kabhi child class ko parent ka koi kaam apne khaas tareeqe se karna hota hai. Ise method overriding kehte hain.',
          },
          intermediate: {
            en: 'Method overriding replaces a base class method implementation in a subclass while keeping the exact method name and parameter signature.',
            urRoman:
              'Method overriding mein subclass parent ke method ka wahi naam aur signature rakh kar us ki implementation apne mutabiq badal deti hai.',
          },
          detailed: {
            en: 'Dynamic dispatch resolves overridden methods at runtime based on the actual object type on the heap rather than the declared variable type.',
            urRoman:
              'Dynamic dispatch runtime par asli object type ko dekh kar decide karta hai ke parent ka method chalana hai ya child ka overridden method.',
          },
        },
        steps: [
          {
            en: 'Declare a general method in the parent class, such as calculateFee() inside Account.',
            urRoman: 'Parent class mein ek general method banayein, jaise Account ke andar calculateFee().',
          },
          {
            en: 'Redefine the exact same method signature inside a child class like ScholarshipStudent.',
            urRoman: 'Child class (jaise ScholarshipStudent) mein bilkul usi naam aur parameters se method dobara likhein.',
          },
          {
            en: 'Optionally call super() inside the child method to extend rather than discard the parent logic.',
            urRoman: 'Agar parent ka logic bhi chalana ho, toh child method ke andar super() call karein.',
          },
        ],
      },
      {
        id: 'oop-inh-4',
        type: 'diagram',
        heading: 'Interactive Hierarchy: Person, Student & Professor',
        sourcePage: 'Page 26 · Figure 2.1',
        durationSeconds: 32,
        diagramId: 'oop-inheritance',
        diagramAlt:
          'Tree diagram showing Person at the top as the parent class with arrows pointing up from two child classes below: Student and Professor.',
        diagramAudioDescription: {
          en: 'At the top sits the parent class Person containing name, email, and describeRole. Below it sit two specialized child classes connected upward with inheritance arrows: on the bottom left is Student adding gpa and overriding describeRole; on the bottom right is Professor adding department and overriding describeRole.',
          urRoman:
            'Upar parent class Person hai jis mein name, email, aur describeRole shamil hain. Neeche do child classes inheritance arrows se juri hain: bayein taraf Student jo gpa add karta hai aur describeRole override karta hai; dayein taraf Professor jo department add karta hai.',
        },
        contentByLevel: {
          simple: {
            en: 'Click or focus on Person, Student, or Professor in the hierarchy diagram to inspect which properties are inherited versus newly added.',
            urRoman:
              'Diagram mein Person, Student, ya Professor par click karein taake dekhein kaun si properties inherit hui hain aur kaun si nayi add ki gayi hain.',
          },
          intermediate: {
            en: 'Observe how UML generalization arrows point upward from child classes toward the parent superclass.',
            urRoman:
              'Ghaur karein ke UML arrows hamesha child class se upar parent superclass ki taraf ishara kartay hain.',
          },
          detailed: {
            en: 'Compare shared superclass slots against polymorphic method table overrides across both derived branches.',
            urRoman:
              'Dono child branches mein shared superclass fields aur polymorphic overridden methods ka mawazna karein.',
          },
        },
      },
      {
        id: 'oop-inh-5',
        type: 'important-note',
        heading: 'Exam Alert: Overriding vs. Overloading',
        sourcePage: 'Page 29 · Exam Focus',
        durationSeconds: 28,
        contentByLevel: {
          simple: {
            en: 'Overriding happens across parent and child classes with the exact same method name and parameters. Overloading happens inside one class when methods share a name but take different parameters.',
            urRoman:
              'Overriding parent aur child classes ke darmiyan hoti hai bilkul same naam aur parameters ke sath. Overloading ek hi class ke andar hoti hai jahan method ka naam same ho magar parameters mukhtalif hon.',
          },
          intermediate: {
            en: 'Key exam distinction: Method Overriding achieves Runtime Polymorphism (dynamic binding), whereas Method Overloading achieves Compile-Time Polymorphism (static binding).',
            urRoman:
              'Exam ke liye ahem farq: Method Overriding Runtime Polymorphism (dynamic binding) deta hai, jabke Method Overloading Compile-Time Polymorphism (static binding) deta hai.',
          },
          detailed: {
            en: 'Be sure to state three differentiators in exams: scope (inheritance hierarchy vs. same class), signature (identical vs. differing arity/types), and binding time (runtime vtable vs. compile-time resolution).',
            urRoman:
              'Exam mein teen wazeh farq likhein: scope (inheritance vs same class), signature (bilkul same vs mukhtalif parameters), aur binding time (runtime vs compile-time).',
          },
        },
      },
    ],
  },
  {
    id: 'topic-os-scheduling',
    documentId: 'doc-os-202',
    chapterId: 'ch-os-1',
    chapterTitle: 'Chapter 3: Process States and CPU Scheduling',
    title: 'Process Lifecycle and Round-Robin CPU Scheduling',
    subject: 'Operating Systems',
    estimatedMinutes: 16,
    overview: {
      en: 'Understand how an operating system juggles dozens of running programs using five process states and fair time-sliced CPU scheduling.',
      urRoman:
        'Samjhein ke operating system darjanon programs ko ek sath kaise chalata hai, paanch process states aur fair time-sliced CPU scheduling ke zariye.',
    },
    suggestedVoicePrompts: [
      'Why does a running process move to the Waiting state?',
      'Explain Round-Robin scheduling in Roman Urdu.',
      'How do we calculate average waiting time?',
      'What happens if the time quantum is too small?',
    ],
    blocks: [
      {
        id: 'os-sch-1',
        type: 'definition',
        heading: 'What Is a Process in an Operating System?',
        sourcePage: 'Slide 4 · Section 3.1',
        durationSeconds: 30,
        contentByLevel: {
          simple: {
            en: 'A program sitting on your hard drive is passive, like a recipe book. Once you open it, the operating system loads it into memory and it becomes an active Process.',
            urRoman:
              'Hard drive par para hua program passive hota hai, bilkul recipe book ki tarah. Jab aap use open karte hain toh OS use memory mein load karta hai aur woh ek active Process ban jata hai.',
          },
          intermediate: {
            en: 'A process is a program in execution, tracked by the OS through a Process Control Block (PCB) storing its program counter, CPU registers, memory limits, and current state.',
            urRoman:
              'Process chalte hue program ko kehte hain, jisay OS ek Process Control Block (PCB) ke zariye track karta hai jis mein program counter, registers, aur state hoti hai.',
          },
          detailed: {
            en: 'Each OS process represents an isolated execution context comprising text, data, heap, and stack segments alongside kernel-managed PCB metadata used during preemptive context switches.',
            urRoman:
              'Har OS process ek isolated execution context hota hai jis mein text, data, heap, aur stack segments ke sath kernel PCB metadata hota hai jo context switching mein istemal hota hai.',
          },
        },
      },
      {
        id: 'os-sch-2',
        type: 'diagram',
        heading: 'Interactive Five-State Process Lifecycle',
        sourcePage: 'Slide 9 · Figure 3.2',
        durationSeconds: 34,
        diagramId: 'os-process-lifecycle',
        diagramAlt:
          'Five-state process lifecycle diagram showing transitions among New, Ready, Running, Waiting, and Terminated states.',
        diagramAudioDescription: {
          en: 'The lifecycle starts at New on the far left and transitions into Ready once admitted. The CPU scheduler dispatches a Ready process into Running. From Running, a process can either finish into Terminated, be interrupted back to Ready when its time slice expires, or move down to Waiting while awaiting disk or keyboard input before returning to Ready.',
          urRoman:
            'Lifecycle bayein taraf New se shuru hoti hai aur admit ho kar Ready mein jati hai. Scheduler Ready process ko Running mein bhejta hai. Running se process mukammal ho kar Terminated mein ja sakta hai, time slice khatam hone par wapas Ready mein aa sakta hai, ya I/O ke intezar mein Waiting state mein chala jata hai.',
        },
        contentByLevel: {
          simple: {
            en: 'Inspect each of the five states below to understand when a program actually holds the CPU versus when it waits in line.',
            urRoman:
              'Neeche diye gaye paanch states mein se kisi par bhi click karein taake samjhein program kab CPU par chalta hai aur kab line mein intezar karta hai.',
          },
          intermediate: {
            en: 'Notice that a Waiting process never jumps straight to Running—it must re-enter the Ready queue once I/O completes.',
            urRoman:
              'Yaad rakhein ke Waiting process kabhi seedha Running mein nahi jata—I/O mukammal hone ke baad use pehle Ready queue mein wapas aana parta hai.',
          },
          detailed: {
            en: 'Follow the kernel state transitions across long-term admission, short-term CPU dispatch, timer-driven preemption, and I/O event completion interrupts.',
            urRoman:
              'Long-term admission, short-term dispatch, timer preemption, aur I/O completion interrupts ke zariye state transitions ko trace karein.',
          },
        },
      },
      {
        id: 'os-sch-3',
        type: 'example',
        heading: 'Real-Life Example: Round-Robin at a Clinic Counter',
        sourcePage: 'Slide 16 · Scheduling Intuition',
        durationSeconds: 33,
        contentByLevel: {
          simple: {
            en: 'Imagine a help desk where each student gets a fair 2-minute turn (a time quantum). If your question is not finished after 2 minutes, you step to the back of the line so nobody gets stuck waiting forever.',
            urRoman:
              'Farz karein ek help desk par har student ko barabar 2 minute ki baari (time quantum) milti hai. Agar 2 minute mein kaam khatam na ho, toh aap line ke peeche chale jate hain taake kisi ko zyada intezar na karna pare.',
          },
          intermediate: {
            en: 'Round-Robin scheduling prevents CPU starvation in interactive systems by giving every process in the Ready queue a fixed time quantum q before preempting it to the tail of the queue.',
            urRoman:
              'Round-Robin scheduling har Ready process ko ek fixed time quantum q de kar CPU starvation ko rokti hai aur baari khatam hone par use queue ke aakhir mein bhej deti hai.',
          },
          detailed: {
            en: 'Choosing the quantum q is a classic OS trade-off: very large q degenerates Round-Robin into First-Come-First-Served (FCFS), while tiny q inflates context-switch overhead and reduces effective CPU throughput.',
            urRoman:
              'Time quantum q ka intikhab ahem trade-off hai: bahut bara q Round-Robin ko FCFS bana deta hai, jabke bahut chhota q context-switch overhead barha deta hai.',
          },
        },
      },
      {
        id: 'os-sch-4',
        type: 'formula',
        heading: 'Core Scheduling Formulas',
        sourcePage: 'Slide 22 · Performance Metrics',
        durationSeconds: 28,
        formulaLabel: 'Turnaround Time & Waiting Time Equations',
        formulaCode: `Turnaround Time (TAT) = Completion Time - Arrival Time\nWaiting Time (WT)     = Turnaround Time - Burst Time\nAverage WT            = (WT₁ + WT₂ + ... + WTₙ) / n`,
        contentByLevel: {
          simple: {
            en: 'Turnaround Time is total time from arrival to finish. Subtract the actual work time (Burst Time) to find how long the process waited.',
            urRoman:
              'Turnaround Time aane se khatam hone tak ka kul waqt hai. Is mein se asli kaam ka waqt (Burst Time) nikal dein toh Waiting Time mil jata hai.',
          },
          intermediate: {
            en: 'Use these two equations in every Gantt-chart exam question to verify both individual waiting times and overall average waiting time.',
            urRoman:
              'Har Gantt-chart exam sawal mein yeh dono formulas istemal karein taake har process ka waiting time aur average sahi nikal sake.',
          },
          detailed: {
            en: 'Note that Response Time (first CPU dispatch minus arrival) differs from Waiting Time in preemptive algorithms like Round-Robin and is critical for interactive latency.',
            urRoman:
              'Yaad rakhein ke preemptive algorithms jaise Round-Robin mein Response Time aur Waiting Time mukhtalif hote hain aur interactive speed ke liye Response Time ahem hota hai.',
          },
        },
      },
    ],
  },
  {
    id: 'topic-math-derivatives',
    documentId: 'doc-math-301',
    chapterId: 'ch-math-1',
    chapterTitle: 'Chapter 4: Understanding Derivatives Step by Step',
    title: 'Derivatives, Tangent Slopes, and the Power Rule',
    subject: 'Mathematics',
    estimatedMinutes: 15,
    overview: {
      en: 'Build deep intuition for how derivatives measure instantaneous rate of change, visualize tangent slopes, and apply the Power Rule confidently.',
      urRoman:
        'Derivatives ko gehrai se samjhein ke woh kisi lamhe par tabdeeli ki raftar (instantaneous rate of change) kaise naapte hain, aur Power Rule aasani se lagana seekhein.',
    },
    suggestedVoicePrompts: [
      'Give me an everyday example of a derivative.',
      'Explain the Power Rule step by step in Roman Urdu.',
      'Why does the derivative of a constant equal zero?',
      'What is the difference between a secant line and a tangent line?',
    ],
    blocks: [
      {
        id: 'math-der-1',
        type: 'definition',
        heading: 'What Does a Derivative Measure?',
        sourcePage: 'Page 2 · Section 4.1',
        durationSeconds: 30,
        contentByLevel: {
          simple: {
            en: 'A derivative tells you how fast something is changing at one exact instant—just like the speedometer in a car tells you your speed right now, not your average speed over an entire trip.',
            urRoman:
              'Derivative aapko batata hai ke koi cheez ek khaas lamhe par kitni tezi se badal rahi hai—bilkul car ke speedometer ki tarah jo is waqt ki raftar batata hai, poore safar ki average nahi.',
          },
          intermediate: {
            en: 'Geometrically, the derivative f′(x) gives the slope of the tangent line touching the curve y = f(x) at a single point x, obtained as the limit of secant slopes.',
            urRoman:
              'Geometry ke lihaz se derivative f′(x) us tangent line ki dhalwan (slope) batata hai jo curve y = f(x) ko ek nuqte x par chhooti hai.',
          },
          detailed: {
            en: 'Formally, f is differentiable at x if the difference quotient limit [f(x + h) - f(x)] / h exists as h approaches 0, defining the best local linear approximation around x.',
            urRoman:
              'Rasmi taur par function f nuqte x par differentiable tab hota hai jab h ke 0 ki taraf jane par difference quotient limit [f(x + h) - f(x)] / h maujood ho.',
          },
        },
      },
      {
        id: 'math-der-2',
        type: 'formula',
        heading: 'Limit Definition & Power Rule',
        sourcePage: 'Page 5 · Theorem 4.2',
        durationSeconds: 32,
        formulaLabel: 'First Principles & Power Rule Formula',
        formulaCode: `f'(x) = lim (h → 0) [ f(x + h) - f(x) ] / h\n\nPower Rule:\nd/dx (xⁿ) = n · xⁿ⁻¹\n\nExample: d/dx (3x⁴) = 12x³`,
        contentByLevel: {
          simple: {
            en: 'To use the Power Rule on x raised to n: bring the exponent n down to the front to multiply, then subtract 1 from the exponent.',
            urRoman:
              'Power Rule istemal karne ka aasan tareeqa: power n ko neeche la kar multiply karein, aur purani power mein se 1 kam kar dein.',
          },
          intermediate: {
            en: 'The Power Rule shortcuts the full limit calculation for any real exponent n, turning d/dx(3x⁴) into 3 × 4x³ = 12x³ in one clean step.',
            urRoman:
              'Power Rule lambi limit calculation ka shortcut hai jo kisi bhi real exponent n par chalta hai, jaise d/dx(3x⁴) foran 12x³ ban jata hai.',
          },
          detailed: {
            en: 'Combined with linearity—d/dx[a·f(x) + b·g(x)] = a·f′(x) + b·g′(x)—the Power Rule allows term-by-term differentiation of any polynomial or fractional power expression.',
            urRoman:
              'Linearity property ke sath mil kar Power Rule har polynomial aur fractional power expression ko term-by-term differentiate karne ki sahulat deta hai.',
          },
        },
      },
      {
        id: 'math-der-3',
        type: 'diagram',
        heading: 'Interactive Visual: Tangent Slope on y = x²',
        sourcePage: 'Page 7 · Figure 4.1',
        durationSeconds: 34,
        diagramId: 'math-derivative-tangent',
        diagramAlt:
          'Coordinate graph of parabola y equals x squared showing three selectable points (x=0, x=1, x=2) with their tangent lines and slopes 0, 2, and 4.',
        diagramAudioDescription: {
          en: 'A U-shaped parabola representing y equals x squared sits on a coordinate grid. At x equals 0, the curve bottoms out and the tangent line is completely flat with slope 0. At x equals 1, the tangent line tilts upward with slope 2. At x equals 2, the curve rises steeply and the tangent slope increases to 4.',
          urRoman:
            'Coordinate grid par y = x² ka U-shaped parabola bana hai. x = 0 par curve sab se neeche hai aur tangent line bilkul seedhi (slope 0) hai. x = 1 par tangent line upar ki taraf jhukti hai (slope 2), aur x = 2 par dhalwan mazeed tez ho kar slope 4 ban jati hai.',
        },
        contentByLevel: {
          simple: {
            en: 'Choose any point on the curve below (x = 0, x = 1, or x = 2) to inspect how the slope f′(x) = 2x grows steeper as x increases.',
            urRoman:
              'Neeche curve par kisi bhi point (x = 0, x = 1, ya x = 2) ko chunein aur dekhein ke x barhne ke sath slope f′(x) = 2x kitna tez hota jata hai.',
          },
          intermediate: {
            en: 'Compare how the tangent line hugs the parabola locally at each point while its gradient matches the derivative 2x.',
            urRoman:
              'Dekhein ke har point par tangent line curve ko kis tarah chhooti hai aur us ka gradient bilkul derivative 2x ke barabar hota hai.',
          },
          detailed: {
            en: 'Observe the transition from zero gradient (stationary minimum at x = 0) to positive increasing gradients, confirming positive second derivative f″(x) = 2 > 0 (concave up).',
            urRoman:
              'x = 0 par stationary minimum (zero slope) se barhti hui positive slope ko dekhein jo sabit karti hai ke second derivative f″(x) = 2 positive hai.',
          },
        },
      },
      {
        id: 'math-der-4',
        type: 'important-note',
        heading: 'Common Exam Mistake to Avoid',
        sourcePage: 'Page 11 · Exam Tip',
        durationSeconds: 24,
        contentByLevel: {
          simple: {
            en: 'Never forget that the derivative of any standalone constant like 7 or -12 is always 0, because a constant never changes!',
            urRoman:
              'Kabhi na bhoolein ke kisi bhi akelay constant (jaise 7 ya -12) ka derivative hamesha 0 hota hai, kyunke constant kabhi tabdeel nahi hota!',
          },
          intermediate: {
            en: 'Rewrite roots and fractions as exponents before applying the Power Rule: treat √x as x^(1/2) and 1/x² as x^(-2) to avoid algebra slips.',
            urRoman:
              'Power Rule lagane se pehle roots aur fractions ko power mein likh lein: √x ko x^(1/2) aur 1/x² ko x^(-2) bana kar solve karein.',
          },
          detailed: {
            en: 'Check differentiability at corners and discontinuities: continuity is necessary for differentiability, but not sufficient (for example, |x| is continuous at x = 0 yet not differentiable there).',
            urRoman:
              'Yaad rakhein ke continuity differentiability ke liye zaroori hai magar kaafi nahi—jaise |x| x = 0 par continuous hai lekin differentiable nahi.',
          },
        },
      },
    ],
  },
];
