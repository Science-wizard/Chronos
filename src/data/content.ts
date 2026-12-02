export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  keyPoints: string[];
  exercise: {
    prompt: string;
    type: "reflection" | "action" | "quiz";
  };
}

export interface Module {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  color: "accent" | "sage" | "gold" | "slate";
  icon: "clock" | "compass" | "layers" | "rocket";
  lessons: Lesson[];
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export const principles: Principle[] = [
  {
    id: "p1",
    title: "Time is finite",
    description:
      "You have 168 hours each week. The difference between feeling overwhelmed and being in control is how intentionally you allocate them.",
    stat: "168",
    statLabel: "hours in every week",
  },
  {
    id: "p2",
    title: "Planning beats willpower",
    description:
      "Relying on motivation is unreliable. Systems, schedules, and clear priorities turn intention into consistent execution.",
    stat: "42%",
    statLabel: "more goals reached with a written plan",
  },
  {
    id: "p3",
    title: "Focus compounds",
    description:
      "Deep, uninterrupted work produces disproportionately better results. Protecting your attention is the highest-leverage skill you can build.",
    stat: "23m",
    statLabel: "to refocus after an interruption",
  },
];

export const modules: Module[] = [
  {
    id: "foundations",
    number: "01",
    title: "Foundations of Time",
    tagline: "Understand where your time actually goes",
    description:
      "Build awareness of your time habits, learn why we misjudge duration, and establish a baseline you can improve from.",
    color: "accent",
    icon: "clock",
    lessons: [
      {
        id: "f1",
        title: "The Time Audit",
        duration: "10 min",
        summary:
          "You can't manage what you don't measure. A time audit reveals the gap between how you think you spend time and reality.",
        keyPoints: [
          "Track your time in 30-minute blocks for 3-5 days",
          "Categorize activities: deep work, shallow work, rest, distraction",
          "Identify your 'time leaks' — low-value activities that consume disproportionate hours",
          "Look for patterns: when are you most focused? When do you drift?",
        ],
        exercise: {
          prompt:
            "List the top 3 activities you spent time on yesterday. Estimate the hours for each, then reflect: which one gave you the highest return on your time?",
          type: "reflection",
        },
      },
      {
        id: "f2",
        title: "The Planning Fallacy",
        duration: "8 min",
        summary:
          "Humans systematically underestimate how long tasks take. Understanding this bias is the first step to realistic planning.",
        keyPoints: [
          "The planning fallacy affects experts and novices alike",
          "We imagine best-case scenarios and ignore past experience",
          "Use 'reference class forecasting': base estimates on similar past tasks",
          "Add a buffer — typically 1.5x your initial estimate for unfamiliar work",
        ],
        exercise: {
          prompt:
            "Think of a recent task that took longer than expected. What caused the overrun? How would you estimate it differently now?",
          type: "reflection",
        },
      },
      {
        id: "f3",
        title: "Energy, Not Just Hours",
        duration: "8 min",
        summary:
          "Time management is really energy management. Matching task difficulty to your energy levels multiplies your effectiveness.",
        keyPoints: [
          "Identify your peak energy windows (most people: 2-4 hours after waking)",
          "Schedule demanding cognitive work during peaks",
          "Use low-energy periods for routine tasks, email, and admin",
          "Protect recovery: sleep, breaks, and movement are productivity tools",
        ],
        exercise: {
          prompt:
            "Map your energy today on a scale of 1-5 for morning, afternoon, and evening. When is your best window for deep work?",
          type: "action",
        },
      },
    ],
  },
  {
    id: "prioritization",
    number: "02",
    title: "Prioritization & Planning",
    tagline: "Decide what matters, then protect it",
    description:
      "Learn frameworks for choosing the right work, saying no to the wrong work, and structuring your days and weeks with intention.",
    color: "sage",
    icon: "compass",
    lessons: [
      {
        id: "p1l",
        title: "The Eisenhower Matrix",
        duration: "12 min",
        summary:
          "Not all tasks are created equal. Separate the urgent from the important to stop living in reaction mode.",
        keyPoints: [
          "Urgent + Important: Do it now (crises, deadlines)",
          "Important + Not Urgent: Schedule it (planning, learning, relationships) — this is where growth lives",
          "Urgent + Not Important: Delegate or limit it (interruptions, some meetings)",
          "Neither: Eliminate it (mindless scrolling, busywork)",
        ],
        exercise: {
          prompt:
            "Use the Eisenhower Matrix tool below to sort 4 tasks from your current to-do list. Which quadrant has most of your work?",
          type: "action",
        },
      },
      {
        id: "p2l",
        title: "Weekly Planning Ritual",
        duration: "10 min",
        summary:
          "A 30-minute weekly review prevents a week of drift. Plan the week before it plans you.",
        keyPoints: [
          "Review last week: what got done, what slipped, why?",
          "Choose 3 'big rocks' — the outcomes that would make the week a win",
          "Time-block big rocks into your calendar first, before meetings fill it",
          "Leave buffer space — a packed schedule has no room for reality",
        ],
        exercise: {
          prompt:
            "Write down your 3 most important outcomes for this week. For each, estimate the time required and pick a specific day to work on it.",
          type: "action",
        },
      },
      {
        id: "p3l",
        title: "The Art of Saying No",
        duration: "7 min",
        summary:
          "Every yes is a no to something else. Protecting your priorities means declining good opportunities to make room for great ones.",
        keyPoints: [
          "Evaluate requests against your current priorities and capacity",
          "Use a polite, clear 'no' — you don't owe a long explanation",
          "Offer alternatives when possible: 'I can't do X, but I can do Y'",
          "Default to 'let me check my schedule' instead of an instant yes",
        ],
        exercise: {
          prompt:
            "Identify one commitment on your plate that doesn't align with your priorities. What's one step you can take to reduce or remove it?",
          type: "reflection",
        },
      },
    ],
  },
  {
    id: "execution",
    number: "03",
    title: "Deep Work & Execution",
    tagline: "Turn plans into finished work",
    description:
      "Master focus techniques, beat procrastination, and build the execution habits that ship real projects.",
    color: "gold",
    icon: "layers",
    lessons: [
      {
        id: "e1",
        title: "The Pomodoro Technique",
        duration: "10 min",
        summary:
          "Work in focused 25-minute sprints with short breaks. Small constraints create surprising momentum.",
        keyPoints: [
          "Pick one task, set a 25-minute timer, work with full focus",
          "When the timer ends, take a 5-minute break — step away from the screen",
          "After 4 pomodoros, take a longer 15-30 minute break",
          "Track completed pomodoros to build an honest picture of your effort",
        ],
        exercise: {
          prompt:
            "Try the Pomodoro timer below. Pick one task you've been putting off and commit to a single 25-minute focus session.",
          type: "action",
        },
      },
      {
        id: "e2",
        title: "Beating Procrastination",
        duration: "9 min",
        summary:
          "Procrastination isn't laziness — it's an emotional response to discomfort. Lower the barrier to starting.",
        keyPoints: [
          "Use the 2-minute rule: if it takes under 2 minutes, do it now",
          "Make the first step absurdly small — 'open the document', not 'write the report'",
          "Temptation bundling: pair a hard task with something you enjoy",
          "Forgive yourself for past procrastination — self-compassion reduces future procrastination",
        ],
        exercise: {
          prompt:
            "Pick a task you've been avoiding. What's the smallest possible first step you could take in the next 2 minutes?",
          type: "action",
        },
      },
      {
        id: "e3",
        title: "Single-Tasking & Flow",
        duration: "8 min",
        summary:
          "Multitasking is a myth for cognitive work. Context switching destroys depth. Design your environment for flow.",
        keyPoints: [
          "Close tabs, silence notifications, and define a single objective before starting",
          "Batch similar tasks (email, messages) into dedicated windows",
          "Use a 'distraction capture' note — write down intrusive thoughts, return to them later",
          "Aim for 90-minute deep work blocks aligned with your energy peaks",
        ],
        exercise: {
          prompt:
            "Design your ideal 90-minute deep work session: what task, what time, what distractions will you remove?",
          type: "action",
        },
      },
    ],
  },
  {
    id: "projects",
    number: "04",
    title: "Project Planning & Execution",
    tagline: "Deliver complex work on time",
    description:
      "Apply time management to real projects — break down work, estimate honestly, manage dependencies, and ship.",
    color: "slate",
    icon: "rocket",
    lessons: [
      {
        id: "pr1",
        title: "Breaking Down Projects",
        duration: "12 min",
        summary:
          "Big projects stall because they're vague. Break them into concrete, estimable tasks with clear definitions of done.",
        keyPoints: [
          "Start with the outcome: what does 'done' look like?",
          "Decompose into milestones, then tasks, then subtasks",
          "Each task should be completable in 1-4 hours",
          "Identify dependencies — what must happen before what?",
        ],
        exercise: {
          prompt:
            "Pick a project you're working on. Break it into 3 milestones and list 2-3 tasks under the first milestone.",
          type: "action",
        },
      },
      {
        id: "pr2",
        title: "Estimation & Buffers",
        duration: "10 min",
        summary:
          "Good estimates come from humility and history. Plan for the unexpected, because the unexpected always arrives.",
        keyPoints: [
          "Estimate in ranges, not single numbers (optimistic / likely / pessimistic)",
          "Use past projects as reference points, not gut feeling",
          "Add explicit buffer time — 20-30% for familiar work, 50%+ for novel work",
          "Track actuals vs. estimates to calibrate over time",
        ],
        exercise: {
          prompt:
            "Take a task you'll do this week. Write an optimistic, likely, and pessimistic time estimate. Which feels most honest?",
          type: "reflection",
        },
      },
      {
        id: "pr3",
        title: "Reviews & Retrospectives",
        duration: "8 min",
        summary:
          "Execution without reflection is just motion. Regular retrospectives turn experience into improvement.",
        keyPoints: [
          "After each project or week, ask: what went well, what didn't, what will I change?",
          "Focus on systems, not blame — 'the estimate was off' beats 'I was slow'",
          "Keep a simple log of lessons learned",
          "Small, consistent improvements compound into mastery",
        ],
        exercise: {
          prompt:
            "Write one thing that went well in your work this week, one thing that didn't, and one specific change you'll try next week.",
          type: "reflection",
        },
      },
    ],
  },
];

export const quizQuestions = [
  {
    id: "q1",
    question: "What is the 'planning fallacy'?",
    options: [
      "The belief that planning is a waste of time",
      "The tendency to underestimate how long tasks will take",
      "The habit of over-planning every detail",
      "Forgetting to plan before starting work",
    ],
    correct: 1,
    explanation:
      "The planning fallacy is our systematic tendency to underestimate task duration, even when we have past experience suggesting it will take longer.",
  },
  {
    id: "q2",
    question: "In the Eisenhower Matrix, where should 'planning and learning' go?",
    options: [
      "Urgent & Important — do it now",
      "Urgent & Not Important — delegate it",
      "Important & Not Urgent — schedule it",
      "Neither — eliminate it",
    ],
    correct: 2,
    explanation:
      "Planning and learning are important for long-term growth but rarely urgent. Scheduling them protects them from being crowded out by urgent distractions.",
  },
  {
    id: "q3",
    question: "What is the recommended Pomodoro work interval?",
    options: ["15 minutes", "25 minutes", "45 minutes", "60 minutes"],
    correct: 1,
    explanation:
      "The classic Pomodoro Technique uses 25-minute focus sessions followed by 5-minute breaks, with a longer break after four sessions.",
  },
  {
    id: "q4",
    question: "Why is multitasking harmful for cognitive work?",
    options: [
      "It uses too much electricity",
      "It makes you physically tired faster",
      "Context switching destroys focus and depth",
      "It is only harmful in the morning",
    ],
    correct: 2,
    explanation:
      "Each context switch carries a cognitive cost — research suggests it can take over 20 minutes to fully refocus after an interruption.",
  },
  {
    id: "q5",
    question: "What's a good buffer for unfamiliar project work?",
    options: [
      "No buffer needed if you're confident",
      "5-10% extra time",
      "50% or more extra time",
      "Double the entire project scope",
    ],
    correct: 2,
    explanation:
      "Novel work carries high uncertainty. Adding 50%+ buffer accounts for unknowns, while tracking actuals helps you calibrate future estimates.",
  },
];