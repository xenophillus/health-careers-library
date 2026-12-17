// Reviewed candidate v4 question contract. Reset saved state; optional branches never required.
export const finderQuestionVersion = "hcl-finder-v4";
export const finderIntro = "Picture yourself trying a few kinds of work, with a chance to learn and the tools or support you need. Which activities appeal to you? Choose what fits you now. ‘Not sure yet’ and ‘Skip’ are always available.";
export const interestOptions = [
  [
    "enjoy",
    "I’d enjoy that"
  ],
  [
    "neutral",
    "I feel neutral about it"
  ],
  [
    "dislike",
    "I wouldn’t enjoy that"
  ],
  [
    "unsure",
    "Not sure yet"
  ]
];
export const valueOptions = [
  [
    "very",
    "Very important to me"
  ],
  [
    "somewhat",
    "Somewhat important to me"
  ],
  [
    "not-priority",
    "Not a priority for me right now"
  ],
  [
    "unsure",
    "Not sure yet"
  ]
];
export const comfortOptions = [
  [
    "comfortable",
    "Comfortable"
  ],
  [
    "neutral",
    "Neutral"
  ],
  [
    "uncomfortable",
    "Uncomfortable"
  ],
  [
    "unsure",
    "Not sure yet"
  ]
];
export const finderQuestions = [
  {
    "id": "equipment-use",
    "attribute": "equipment-use",
    "title": "Some health work involves using equipment to take measurements. Would you enjoy operating that equipment?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "troubleshoot",
    "attribute": "troubleshoot",
    "title": "A piece of equipment isn’t working as expected. Would you enjoy tracking down the cause?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "investigate",
    "attribute": "investigate",
    "title": "A clinic notices more missed appointments. Would you enjoy using its records to compare possible reasons?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "experiment",
    "attribute": "experiment",
    "title": "You wonder what would happen if one thing changed. Would you enjoy setting up a test to find out?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "patterns",
    "attribute": "patterns",
    "title": "A table shows how waiting times changed each week. Would you enjoy looking for patterns in the numbers?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "visual-design",
    "attribute": "visual-design",
    "title": "A team needs a poster to share an idea. Would you enjoy deciding how it should look?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "written-communication",
    "attribute": "written-communication",
    "title": "A group needs a short guide to explain a health topic. Would you enjoy writing the text?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "explain",
    "attribute": "explain",
    "title": "Someone is learning a new process. Would you enjoy explaining the steps?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "listen",
    "attribute": "listen",
    "title": "Someone wants to talk through a decision. Would you enjoy listening as they work out what matters to them?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "coordinate",
    "attribute": "coordinate",
    "title": "A group has a project to finish. Would you enjoy organizing how the tasks are shared?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "persuade",
    "attribute": "persuade",
    "title": "A group is considering different ideas. Would you enjoy explaining why it should choose one of them?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "organize",
    "attribute": "organize",
    "title": "Notes for a project are scattered around. Would you enjoy organizing them so they’re easy to find?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "check",
    "attribute": "check",
    "title": "Would you enjoy checking information or materials for errors, missing details or unmet requirements?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Things you might enjoy doing",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "This is about checking details, not diagnosing a health condition.",
    "presentation": "core"
  },
  {
    "id": "daily-care-assistance",
    "attribute": "daily-care-assistance",
    "title": "Would you enjoy helping someone with everyday needs, such as eating, dressing or moving safely?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "hands-on-treatment",
    "attribute": "hands-on-treatment",
    "title": "Would you enjoy using hands-on techniques as part of someone’s treatment?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "clinical-assessment",
    "attribute": "clinical-assessment",
    "title": "Would you enjoy using information about a person’s health to assess their condition or care needs?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "care-environment-preparation",
    "attribute": "care-environment-preparation",
    "title": "Would you enjoy cleaning and preparing tools or work areas for others to use?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "supplies-logistics",
    "attribute": "supplies-logistics",
    "title": "Would you enjoy keeping physical supplies organized and ready for people to use?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "biological-material-preparation",
    "attribute": "biological-material-preparation",
    "title": "Would you enjoy preparing biological samples or materials for the next laboratory step?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "More activities you might enjoy",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Interest, not a test of skills. You can learn with suitable tools and support.",
    "presentation": "core",
    "adaptiveEligible": true
  },
  {
    "id": "contact",
    "attribute": "contact",
    "title": "How much of your workday would you like to spend communicating directly with patients or clients?",
    "kind": "contact",
    "version": "hcl-finder-v4",
    "group": "The shape of your workday",
    "options": [
      [
        "most",
        "Most of the day"
      ],
      [
        "part",
        "Part of the day"
      ],
      [
        "little",
        "Little or none"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Communication can include speaking, signing, writing, or using communication tools.",
    "presentation": "core"
  },
  {
    "id": "collaboration",
    "attribute": "collaboration",
    "title": "When a task could be done either way, how would you prefer to work on it?",
    "kind": "paired",
    "version": "hcl-finder-v4",
    "group": "The shape of your workday",
    "options": [
      [
        "coworkers",
        "Mostly with coworkers"
      ],
      [
        "own",
        "Mostly on my own"
      ],
      [
        "mixed",
        "A mix of both"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "adaptiveOptions": [
      [
        "coworkers",
        "Mostly with coworkers"
      ],
      [
        "own",
        "Mostly on my own"
      ],
      [
        "both",
        "Both appeal to me"
      ],
      [
        "neither",
        "Neither appeals to me"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "presentation": "core"
  },
  {
    "id": "routine",
    "attribute": "routine",
    "title": "Which kind of workday sounds more appealing?",
    "kind": "paired",
    "version": "hcl-finder-v4",
    "group": "The shape of your workday",
    "options": [
      [
        "similar",
        "Doing similar tasks through the day"
      ],
      [
        "different",
        "Doing several different kinds of tasks"
      ],
      [
        "mixed",
        "A mix of both"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "adaptiveOptions": [
      [
        "similar",
        "Doing similar tasks through the day"
      ],
      [
        "different",
        "Doing several different kinds of tasks"
      ],
      [
        "both",
        "Both appeal to me"
      ],
      [
        "neither",
        "Neither appeals to me"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "presentation": "core"
  },
  {
    "id": "task-flow",
    "attribute": "task-flow",
    "title": "Which kind of workday would you prefer?",
    "kind": "paired",
    "version": "hcl-finder-v4",
    "group": "The shape of your workday",
    "options": [
      [
        "focused",
        "Longer stretches focused on one task"
      ],
      [
        "switching",
        "Shorter stretches, switching as new requests arrive"
      ],
      [
        "mixed",
        "A mix of both"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "adaptiveOptions": [
      [
        "focused",
        "Longer stretches focused on one task"
      ],
      [
        "switching",
        "Shorter stretches, switching as new requests arrive"
      ],
      [
        "both",
        "Both appeal to me"
      ],
      [
        "neither",
        "Neither appeals to me"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "presentation": "core"
  },
  {
    "id": "urgency",
    "attribute": "urgency",
    "title": "Would you enjoy tasks that need attention right away?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "The shape of your workday",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "choice",
    "attribute": "choice",
    "title": "How important would it be to have some say in how you approach your work?",
    "kind": "value",
    "version": "hcl-finder-v4",
    "group": "What you want from work",
    "options": [
      [
        "very",
        "Very important to me"
      ],
      [
        "somewhat",
        "Somewhat important to me"
      ],
      [
        "not-priority",
        "Not a priority for me right now"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "learning",
    "attribute": "learning",
    "title": "How important would it be for your workday to include time to learn new ways of doing things?",
    "kind": "value",
    "version": "hcl-finder-v4",
    "group": "What you want from work",
    "options": [
      [
        "very",
        "Very important to me"
      ],
      [
        "somewhat",
        "Somewhat important to me"
      ],
      [
        "not-priority",
        "Not a priority for me right now"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "schedule",
    "attribute": "schedule",
    "title": "How important would it be to know your working hours well in advance?",
    "kind": "value",
    "version": "hcl-finder-v4",
    "group": "What you want from work",
    "options": [
      [
        "very",
        "Very important to me"
      ],
      [
        "somewhat",
        "Somewhat important to me"
      ],
      [
        "not-priority",
        "Not a priority for me right now"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "blood",
    "attribute": "blood",
    "title": "Some work involves seeing blood regularly. How would you feel about that?",
    "kind": "comfort",
    "version": "hcl-finder-v4",
    "group": "Situations you might encounter",
    "options": [
      [
        "comfortable",
        "Comfortable"
      ],
      [
        "neutral",
        "Neutral"
      ],
      [
        "uncomfortable",
        "Uncomfortable"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "emergencies",
    "attribute": "emergencies",
    "title": "Some jobs regularly involve medical emergencies. How would you feel about working in that setting?",
    "kind": "comfort",
    "version": "hcl-finder-v4",
    "group": "Situations you might encounter",
    "options": [
      [
        "comfortable",
        "Comfortable"
      ],
      [
        "neutral",
        "Neutral"
      ],
      [
        "uncomfortable",
        "Uncomfortable"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "positioning",
    "attribute": "positioning",
    "title": "Some work involves helping a person move into position for care, with suitable equipment or coworkers when needed. How would you feel about that?",
    "kind": "comfort",
    "version": "hcl-finder-v4",
    "group": "Situations you might encounter",
    "options": [
      [
        "comfortable",
        "Comfortable"
      ],
      [
        "neutral",
        "Neutral"
      ],
      [
        "uncomfortable",
        "Uncomfortable"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  },
  {
    "id": "bathing",
    "attribute": "bathing",
    "title": "Some work involves helping a person bathe. How would you feel about that?",
    "kind": "comfort",
    "version": "hcl-finder-v4",
    "group": "Situations you might encounter",
    "options": [
      [
        "comfortable",
        "Comfortable"
      ],
      [
        "neutral",
        "Neutral"
      ],
      [
        "uncomfortable",
        "Uncomfortable"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "",
    "presentation": "core"
  }
];
export const finderComfortTransition = "A few situations you might come across. Answer based on how you feel now; you can revisit these.";
export const finderOptionalQuestions = [
  {
    "id": "optional-animals",
    "attribute": "optional-animals",
    "kind": "interest",
    "title": "Would you enjoy helping with animals’ everyday care, such as feeding or grooming?",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "presentation": "optional-adaptive"
  },
  {
    "id": "optional-wounds",
    "attribute": "optional-wounds",
    "kind": "comfort",
    "title": "How would you feel about seeing open wounds during your workday?",
    "options": [
      [
        "comfortable",
        "Comfortable"
      ],
      [
        "neutral",
        "Neutral"
      ],
      [
        "uncomfortable",
        "Uncomfortable"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "presentation": "optional-adaptive"
  },
  {
    "id": "optional-prototyping",
    "attribute": "optional-prototyping",
    "kind": "interest",
    "title": "Would you enjoy making a physical model or prototype?",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "presentation": "optional-adaptive"
  },
  {
    "id": "food-preparation",
    "attribute": "food-preparation",
    "title": "Would you enjoy preparing food for people as part of their care?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Optional activities",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "optional": true,
    "presentation": "optional-adaptive",
    "adaptiveEligible": true
  },
  {
    "id": "physical-fabrication",
    "attribute": "physical-fabrication",
    "title": "Would you enjoy making or adjusting a physical item to fit someone’s needs?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Optional activities",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "optional": true,
    "presentation": "optional-adaptive",
    "adaptiveEligible": true
  },
  {
    "id": "digital-tool-building",
    "attribute": "digital-tool-building",
    "title": "Would you enjoy building a digital tool to help solve a health-related problem?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Optional activities",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "optional": true,
    "presentation": "optional-adaptive",
    "adaptiveEligible": true
  },
  {
    "id": "physical-repair",
    "attribute": "physical-repair",
    "title": "Would you enjoy repairing equipment or devices so they work again?",
    "kind": "interest",
    "version": "hcl-finder-v4",
    "group": "Optional activities",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "help": "Optional topic. Only reviewed tasks in the displayed role or selected setting can contribute.",
    "optional": true,
    "presentation": "optional-adaptive",
    "adaptiveEligible": true
  }
];
export const finderContentVersion = "hcl-reviewed-31-v4-specialties1";
export const finderDimensionHash = "44ae3d0d3a88b85c2b44125e19e8f9f175ed125dbfdfdd91b50b2f7a70fff3d5";
export const finderPresentation = {
  "coreCount": 31,
  "optionalCount": 7,
  "requireOptionalAnswers": false,
  "adaptiveEligibleDimensions": [
    "daily-care-assistance",
    "hands-on-treatment",
    "clinical-assessment",
    "care-environment-preparation",
    "supplies-logistics",
    "biological-material-preparation",
    "food-preparation",
    "physical-fabrication",
    "digital-tool-building",
    "physical-repair",
    "optional-animals"
  ],
  "unknownNeutral": true,
  "skipAlwaysAllowed": true,
  "notStudentValidated": true
};

// Additive optional topics: existing question IDs and meanings are unchanged.
finderOptionalQuestions.push(...[
  {
    "id": "children-care",
    "attribute": "children-care",
    "title": "Would you enjoy providing health care for children and adolescents?",
    "kind": "interest",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "adaptiveEligible": true,
    "presentation": "optional-adaptive",
    "group": "Patients and clinical work",
    "help": "Explore this interest across healthcare roles. It does not assess your skills or commit you to a career."
  },
  {
    "id": "adult-complex-care",
    "attribute": "adult-complex-care",
    "title": "Would you enjoy helping adults manage several health conditions?",
    "kind": "interest",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "adaptiveEligible": true,
    "presentation": "optional-adaptive",
    "group": "Patients and clinical work",
    "help": "Explore this interest across healthcare roles. It does not assess your skills or commit you to a career."
  },
  {
    "id": "continuity-care",
    "attribute": "continuity-care",
    "title": "Would you enjoy following the same patients over months or years?",
    "kind": "interest",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "adaptiveEligible": true,
    "presentation": "optional-adaptive",
    "group": "Patients and clinical work",
    "help": "Explore this interest across healthcare roles. It does not assess your skills or commit you to a career."
  },
  {
    "id": "medical-images",
    "attribute": "medical-images",
    "title": "Would you enjoy examining medical images to help identify a health problem?",
    "kind": "interest",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "adaptiveEligible": true,
    "presentation": "optional-adaptive",
    "group": "Patients and clinical work",
    "help": "Explore this interest across healthcare roles. It does not assess your skills or commit you to a career."
  },
  {
    "id": "procedure-monitoring",
    "attribute": "procedure-monitoring",
    "title": "Would you enjoy monitoring a patient closely during a procedure and responding to changes?",
    "kind": "interest",
    "options": [
      [
        "enjoy",
        "I’d enjoy that"
      ],
      [
        "neutral",
        "I feel neutral about it"
      ],
      [
        "dislike",
        "I wouldn’t enjoy that"
      ],
      [
        "unsure",
        "Not sure yet"
      ]
    ],
    "version": "hcl-finder-v4",
    "optional": true,
    "adaptiveEligible": true,
    "presentation": "optional-adaptive",
    "group": "Patients and clinical work",
    "help": "Explore this interest across healthcare roles. It does not assess your skills or commit you to a career."
  }
]);
