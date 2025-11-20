export type SlideLayout =
  | "title"
  | "agenda"
  | "two-column"
  | "timeline"
  | "metrics"
  | "quote"
  | "checklist"
  | "call-to-action";

export interface SlideContent {
  id: string;
  layout: SlideLayout;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  bullets?: string[];
  checklist?: { label: string; detail?: string }[];
  highlight?: string;
  statBlocks?: { label: string; value: string; trend?: string }[];
  steps?: { label: string; detail: string }[];
  quote?: { text: string; author: string; role?: string };
  callToAction?: { label: string; href: string };
  visual?: string;
}

export const slides: SlideContent[] = [
  {
    id: "welcome",
    layout: "title",
    eyebrow: "Trainer Orientation 2024",
    title: "Lead with Insight, Coach with Heart",
    subtitle:
      "A fast-track onboarding experience for new facilitators and learning leaders.",
    highlight: "kickoff"
  },
  {
    id: "agenda",
    layout: "agenda",
    title: "Today's Flight Plan",
    bullets: [
      "Orientation objectives & expectations",
      "Our learners and culture",
      "Experience standards & facilitation craft",
      "Tool stack & operational rhythm",
      "Growth pathways for trainers"
    ],
    highlight: "2h 15m immersion"
  },
  {
    id: "mission",
    layout: "two-column",
    eyebrow: "Why We Exist",
    title: "Mission & Values in the Classroom",
    description:
      "Every session must transform information into sustained capability. We do this by designing environments where people feel safe to stretch, practice, and evolve.",
    bullets: [
      "Empathy unlocks participation",
      "Practice beats theory every time",
      "Insight without activation is wasted"
    ],
    highlight: "Culture: Courage + Craft",
    visual: "/images/mission.svg"
  },
  {
    id: "learner-profiles",
    layout: "two-column",
    eyebrow: "Know the Room",
    title: "Learner Personas You'll Coach",
    description:
      "We tailor facilitation strategies to the motivations, constraints, and context of each learner profile.",
    bullets: [
      "Launch Leaders — need clarity, speed, and confidence.",
      "Customer Champions — seek playbooks, language, and empathy.",
      "Makers & Builders — want hands-on practice & peer validation."
    ],
    highlight: "Action: map personas to your session flow",
    visual: "/images/personas.svg"
  },
  {
    id: "experience-pillars",
    layout: "metrics",
    title: "Experience Design Pillars",
    statBlocks: [
      {
        label: "Psychological Safety",
        value: "97%",
        trend: "Maintain >95% in sentiment pulse"
      },
      {
        label: "Skill Activation",
        value: "72%",
        trend: "Target +10% via applied reps"
      },
      {
        label: "Recommendation Score",
        value: "4.6 / 5",
        trend: "Stretch >4.7 with story-driven wrap-ups"
      }
    ],
    description:
      "These metrics show up in every retro. Use them to audit your plan and facilitate with intention."
  },
  {
    id: "timeline",
    layout: "timeline",
    title: "First 30 Days Flight Path",
    steps: [
      {
        label: "Week 1 — Observe",
        detail: "Shadow two signature sessions & absorb facilitation rhythms."
      },
      {
        label: "Week 2 — Co-Pilot",
        detail:
          "Co-facilitate specific segments, run energizers, and manage Q&A."
      },
      {
        label: "Week 3 — Solo with Support",
        detail:
          "Deliver the core narrative while mentor tracks engagement & timing."
      },
      {
        label: "Week 4 — Launch Review",
        detail:
          "Retro with enablement lead, calibrate coaching plans, lock growth goals."
      }
    ]
  },
  {
    id: "tool-stack",
    layout: "two-column",
    eyebrow: "Tool Stack",
    title: "Systems That Power Each Session",
    bullets: [
      "LMS Canvas — curriculum source of truth, assignments, rubrics",
      "Miro + FigJam — collaborative whiteboarding & visual storytelling",
      "Notion Playbooks — facilitation guides, icebreakers, troubleshooting",
      "Zoom Rooms — high-fidelity remote delivery with producer support"
    ],
    highlight: "Access granted on completion of Week 1 checkpoints.",
    visual: "/images/tools.svg"
  },
  {
    id: "delivery-checklist",
    layout: "checklist",
    title: "Delivery Readiness Checklist",
    checklist: [
      {
        label: "Session Blueprint Reviewed",
        detail: "Storyboard, flow, and timing rehearsed."
      },
      {
        label: "Practiced Story Arcs",
        detail: "Hooks, transitions, and compelling closes locked."
      },
      {
        label: "Tech Run Complete",
        detail: "Mics, breakout templates, polls, and backups verified."
      },
      {
        label: "Coaching Moments Planned",
        detail: "Skills-based feedback prompts queued"
      }
    ],
    highlight: "Use before every field training delivery."
  },
  {
    id: "facilitation-excellence",
    layout: "two-column",
    eyebrow: "Craft",
    title: "Facilitation Excellence Rubric",
    bullets: [
      "Presence: command attention without consuming oxygen.",
      "Dynamics: modulate voice, pacing, and energy for retention.",
      "Coaching: amplify learner contributions, ask better questions.",
      "Reflection: synthesize insights into tangible next actions."
    ],
    highlight: "Rubric calibrations happen monthly."
  },
  {
    id: "quote",
    layout: "quote",
    quote: {
      text:
        "When trainers create brave spaces, people move from knowing the play to owning the outcome.",
      author: "Avery Cole",
      role: "Director of Enablement"
    }
  },
  {
    id: "support-ecosystem",
    layout: "two-column",
    eyebrow: "You're Supported",
    title: "Orientation Support Ecosystem",
    bullets: [
      "Enablement Ops — session logistics, data, and learner care.",
      "Peer Mentors — shadow feedback, calibration, and rehearsal partners.",
      "Community of Practice — weekly design sprints, artifact critiques."
    ],
    description:
      "Raise the flag within 24 hours whenever confidence drops below 7/10.",
    highlight: "We run faster when we run together."
  },
  {
    id: "call-to-action",
    layout: "call-to-action",
    title: "Ready to Launch Your First Cohort?",
    description:
      "Confirm your mentor pairing, set your co-facilitation date, and submit your first facilitation plan for review.",
    callToAction: {
      label: "Submit Launch Plan",
      href: "https://forms.gle/example"
    },
    highlight: "Due by Friday, 5 PM local time."
  }
];
