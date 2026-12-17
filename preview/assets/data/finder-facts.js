export const finderFacts = {
  "acupuncturist": {
    "educationContexts": [
      {
        "text": "master’s — US formal-education certification route; doctorate also exists",
        "levels": [
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Formal-education certification route is not every state/alternative route. Numeric duration not supplied.",
    "educationSources": [
      "https://www.acahm.org/",
      "https://www.ncbahm.org/certification/nccaom-certification-eligibility/",
      "https://www.ncbahm.org/wp-content/uploads/pdf/NCCAOM_Name_Change_FAQ_2026.pdf",
      "https://www.acahm.org/faqs/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 76040,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Acupuncturists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.onetonline.org/link/summary/29-1291.00",
        "sources": [
          "https://www.onetonline.org/link/summary/29-1291.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "anesthesiologistassistant": {
    "educationContexts": [
      {
        "text": "bachelor’s then accredited assistant master’s — usual route",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "No numerical program duration supplied; premedical prerequisites differ. Not an RN-first route.",
    "educationSources": [
      "https://www.anesthetist.org/about-caas-menu",
      "https://www.anesthetist.org/become-a-caa",
      "https://med.emory.edu/departments/anesthesiology/education/masters/about/index.html"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "artmusicdancetherapists": {
    "educationContexts": [
      {
        "text": "art: master’s; music: bachelor’s or higher; dance/movement: master’s",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Three distinct professions and credentials; do not collapse their routes or assign one total.",
    "educationSources": [
      "https://arttherapy.org/becoming-art-therapist/",
      "https://www.musictherapy.org/careers/employment/",
      "https://www.musictherapy.org/about/requirements/",
      "https://www.adta.org/become-a-dance-movement-therapist"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "athletictrainer": {
    "educationContexts": [
      {
        "text": "bachelor’s + professional master’s — current entry route",
        "levels": [
          "master"
        ],
        "roleScope": "exact",
        "credentialRole": "applicable-route",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Six-year and five-year examples are alternatives; do not add the two-year professional phase again.",
    "educationSources": [
      "https://caate.net/Programs/Professional",
      "https://www.une.edu/wchp/graduate-program"
    ],
    "durationFacts": [
      {
        "min": 6,
        "max": 6,
        "unit": "year",
        "start_point": "after high school",
        "condition": "common route, approximate",
        "quote": "takes about six years after high school",
        "kind": "total_after_high_school_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 5,
        "max": 5,
        "unit": "year",
        "start_point": "after high school",
        "condition": "some combined programs, not universal",
        "quote": "both degrees in five years",
        "kind": "total_after_high_school_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 2,
        "max": 2,
        "unit": "year",
        "start_point": "professional program entry",
        "condition": "institution example",
        "quote": "a two-year master’s route",
        "kind": "professional_program_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 62520,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Athletic trainers",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/athletic-trainers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/athletic-trainers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [
      {
        "label": "common route, approximate; Six-year and five-year examples are alternatives; do not add the two-year professional phase again.",
        "credential": "master",
        "source": "https://caate.net/Programs/Professional",
        "sources": [
          "https://caate.net/Programs/Professional",
          "https://www.une.edu/wchp/graduate-program"
        ],
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "example": true,
        "prerequisites": {
          "description": "Undergraduate study is included in the stated combined timeline."
        },
        "program": {
          "description": "bachelor’s + professional master’s — current entry route"
        },
        "additionalTraining": {
          "description": "Confirm admission, accreditation and credential conditions for the specific program."
        },
        "totalAfterHighSchool": {
          "min": 6,
          "max": 6,
          "basis": "reviewed-route-total"
        },
        "startPoint": "after high school"
      },
      {
        "label": "some combined programs, not universal; Six-year and five-year examples are alternatives; do not add the two-year professional phase again.",
        "credential": "master",
        "source": "https://caate.net/Programs/Professional",
        "sources": [
          "https://caate.net/Programs/Professional",
          "https://www.une.edu/wchp/graduate-program"
        ],
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "example": true,
        "prerequisites": {
          "description": "Undergraduate study is included in the stated combined timeline."
        },
        "program": {
          "description": "bachelor’s + professional master’s — current entry route"
        },
        "additionalTraining": {
          "description": "Confirm admission, accreditation and credential conditions for the specific program."
        },
        "totalAfterHighSchool": {
          "min": 5,
          "max": 5,
          "basis": "reviewed-route-total"
        },
        "startPoint": "after high school"
      }
    ],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "audiologist": {
    "educationContexts": [
      {
        "text": "Au.D. after bachelor’s — usual clinical route",
        "levels": [
          "bachelor",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Four years refers to Au.D. phase after bachelor’s, not entire post-high-school path.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/audiologists.htm",
      "https://www.asha.org/certification/2027-audiology-certification-standards/",
      "https://www.asha.org/certification/2020-audiology-certification-standards/"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after bachelor’s degree",
        "condition": "typical Au.D. length, includes clinical practice",
        "quote": "Au.D. as typically four years",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 95780,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Audiologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/audiologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/audiologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "certifiednursingassistant": {
    "educationContexts": [
      {
        "text": "state-approved nurse-aide course + competency exam",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Instructional hours are not calendar weeks; state equivalencies separate. Nursing-assistant wages are not credential premium.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm",
      "https://www.kdads.ks.gov/licensing-policy/health-occupations-credentialing/all-training-courses-continuing-education",
      "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/fe6755d3-b7da-4b97-8d38-9f56453a9bbe",
      "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/66c9173f-2149-4471-a5fa-ceadb0a624cb",
      "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/0939648d-29ec-40e1-afad-1780b8b17fa6"
    ],
    "durationFacts": [
      {
        "min": 90,
        "max": null,
        "unit": "instructional_hour",
        "start_point": "approved course entry",
        "condition": "Kansas standard route minimum; equivalencies separate",
        "quote": "at least 90 instructional hours",
        "kind": "course_instruction_minimum",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 42260,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Nursing assistants; not a CNA-credential-only series",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "certifiedrnanesthetistcrna": {
    "educationContexts": [
      {
        "text": "nursing/appropriate degree + RN + critical-care experience, then doctorate",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "One year is minimum prior critical-care experience; 36 months is one doctoral program example, not total pathway.",
    "educationSources": [
      "https://www.aana.com/about-us/about-crnas/become-a-crna/",
      "https://www.nursing.columbia.edu/academics/academic-programs/doctor-nursing-practice/nurse-anesthesia"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": null,
        "unit": "year",
        "start_point": "after registered nursing licensure",
        "condition": "full-time experience minimum or part-time equivalent, not degree length",
        "quote": "at least one year of full-time critical-care RN experience or its part-time equivalent",
        "kind": "prior_work_experience",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 36,
        "max": 36,
        "unit": "month",
        "start_point": "after critical-care RN preparation",
        "condition": "one full-time program example",
        "quote": "a 36-month full-time program for experienced critical-care RNs",
        "kind": "professional_program_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 236590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Nurse anesthetists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "chiropractor": {
    "educationContexts": [
      {
        "text": "D.C. after undergraduate preparation",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Do not infer a universal seven-year total; professional and undergraduate stages are distinct and bachelor’s is common.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/chiropractors.htm",
      "https://www.cce-usa.org/"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after undergraduate preparation",
        "condition": "approximate professional-study duration",
        "quote": "approximately four years of professional study",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 3,
        "max": null,
        "unit": "year",
        "start_point": "undergraduate education entry",
        "condition": "minimum undergraduate study; bachelor’s common",
        "quote": "at least three years of undergraduate education",
        "kind": "undergraduate_prerequisite",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 79200,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Chiropractors",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/chiropractors.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/chiropractors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dentalassistant": {
    "educationContexts": [
      {
        "text": "formal dental-assisting program OR lawful supervised workplace training",
        "levels": [
          "on-job"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Formal program and lawful supervised workplace routes differ; one-year example is not universal.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
      "https://coda.ada.org/find-a-program/",
      "https://www.danb.org/exams/exam/cda-exam"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": 1,
        "unit": "year",
        "start_point": "program entry",
        "condition": "common approximate program length; workplace route also exists",
        "quote": "Formal programs commonly take about a year",
        "kind": "formal_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 48070,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dental assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/dental-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dentalhygienist": {
    "educationContexts": [
      {
        "text": "associate — common entry; bachelor’s also available",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Degree titles do not establish total duration; prerequisites may add time.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm",
      "https://www.adha.org/becomeahygienist/degree-options/dental-hygiene-programs/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 98100,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dental hygienists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dentallabtechnician": {
    "educationContexts": [
      {
        "text": "high school + on-job training — common; some prefer certificate/associate",
        "levels": [
          "high-school",
          "certificate",
          "associate",
          "on-job"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Common employer-training route; formal qualification preferred by some employers.",
    "educationSources": [
      "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
      "https://www.onetonline.org/link/summary/51-9081.00",
      "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 49610,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dental laboratory technicians",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm",
          "https://www.bls.gov/ooh/healthcare/dental-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dentist": {
    "educationContexts": [
      {
        "text": "DDS/DMD after undergraduate preparation",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Stages preserved without adding inferred total; specialty education additional. General-dentist salary is a subgroup, not all dentists.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/dentists.htm",
      "https://www.ada.org/resources/careers/high-school-and-college-students",
      "https://coda.ada.org/find-a-program"
    ],
    "durationFacts": [
      {
        "min": 3,
        "max": 4,
        "unit": "year",
        "start_point": "undergraduate entry",
        "condition": "ADA common path, actual admissions vary",
        "quote": "three to four years of undergraduate preparation",
        "kind": "undergraduate_preparation",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after undergraduate preparation",
        "condition": "ADA common path, specialty training additional",
        "quote": "four years of dental school",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 176110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dentists overall, including general dentists and several specialties",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/dentists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/dentists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dialysistechnician": {
    "educationContexts": [
      {
        "text": "high school/equivalent + approved supervised training — covered facility rule",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Covered federal facility standard; no numerical duration or exact-title national pay supplied.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/hemodialysis-technician/",
      "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-494/subpart-D/section-494.140",
      "https://www.nncc-exam.org/certification/ccht"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "dietitiannutritionist": {
    "educationContexts": [
      {
        "text": "graduate degree + accredited coursework/practice — RDN pathway",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "RDN graduate requirement effective Jan 1, 2024; accredited coursework/practice also required. Combined wages not every nutritionist.",
    "educationSources": [
      "https://www.cdrnet.org/RDNeligibility",
      "https://www.cdrnet.org/graduatedegree",
      "https://www.eatright.org/become-an-rdn",
      "https://www.eatrightpro.org/acend"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 76400,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dietitians and nutritionists combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dietetictechnician": {
    "educationContexts": [
      {
        "text": "associate + accredited program/practice OR bachelor’s + qualifying coursework — NDTR",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Two NDTR eligibility pathways; hourly and annual medians are separately stated, not converted.",
    "educationSources": [
      "https://www.eatright.org/become-an-ndtr",
      "https://www.eatrightpro.org/acend/students-and-advancing-education/professional-information-and-scholarships/nutrition-and-dietetics-technician-registered-fact-sheet",
      "https://www.eatrightpro.org/acend",
      "https://www.cdrnet.org/NDTReligibility"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 37640,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Dietetic technicians; not NDTR-only",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.onetonline.org/link/summary/29-2051.00",
        "sources": [
          "https://www.onetonline.org/link/summary/29-2051.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dosimetrist": {
    "educationContexts": [
      {
        "text": "bachelor’s + accredited dosimetry program; award depends on prior education",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Prior education determines professional award; prior radiation-therapy experience not replacement for dosimetry study.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm",
      "https://www.medicaldosimetry.org/about/becoming-certified/",
      "https://mdcb.org/certification-exam-information/eligibility"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 147470,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical dosimetrists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "emergencymedicaltechnician": {
    "educationContexts": [
      {
        "text": "state-approved postsecondary EMT program; high school commonly expected",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Additional AEMT/paramedic preparation distinct; no numeric course length stated.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
      "https://www.nremt.org/Document/EMT-Full-Education-Program"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 44470,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "EMTs, not paramedics",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "homehealthaide": {
    "educationContexts": [
      {
        "text": "high school typical, not universal; training depends on setting",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "75 hours applies to one covered federal route; state/employer and alternative qualifications vary. Pay covers combined workforce.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
      "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-B/section-484.80"
    ],
    "durationFacts": [
      {
        "min": 75,
        "max": null,
        "unit": "hour",
        "start_point": "covered training-program entry",
        "condition": "minimum classroom plus supervised instruction for Medicare-participating agency route, not universal",
        "quote": "at least 75 hours",
        "kind": "covered_program_hours",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 35800,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Home health and personal care aides combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "kinesiotherapistkinesiologist": {
    "educationContexts": [
      {
        "text": "accredited kinesiotherapy program — standard RKT route; separate VA graduate example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "1,000 hours is supervised clinical requirement, not total degree length. VA graduate route is employer-specific; kinesiology degrees vary.",
    "educationSources": [
      "https://akta.org/membership/become-registered",
      "https://www.va.gov/OHRM/QualificationStandards/HT38/0635-Kinesiotherapist.pdf",
      "https://akta.org/wp-content/uploads/2025/03/Application-for-Registration-printable-pdf-2025-new-4.pdf",
      "https://www.caahep.org/committees-on-accreditation/kinesiotherapy",
      "https://americankinesiology.org/careers-in-sport-fitness-and-exercise/"
    ],
    "durationFacts": [
      {
        "min": 1000,
        "max": null,
        "unit": "hour",
        "start_point": "qualifying accredited program route",
        "condition": "COPSKT standard eligibility route, supervision by RKT",
        "quote": "at least **1,000 hours supervised by an RKT**",
        "kind": "supervised_clinical_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 59460,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Exercise Physiologists SOC 29-1128; broader context, not RKT/kinesiologist-only",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/Healthcare/exercise-physiologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/Healthcare/exercise-physiologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "licensedpracticalnurse": {
    "educationContexts": [
      {
        "text": "state-approved practical nursing program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Approximate program length precedes separate licensure; LPN-to-RN not automatic.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm",
      "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
      "https://ksbn.kansas.gov/programs/"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": 1,
        "unit": "year",
        "start_point": "program entry",
        "condition": "usual approximate program length, licensing afterward",
        "quote": "commonly about one year of study",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 64400,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Licensed practical and licensed vocational nurses combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "massagetherapist": {
    "educationContexts": [
      {
        "text": "postsecondary massage-therapy program — typical",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Program lengths/state or municipal rules differ; no numeric duration given. Employee wage excludes self-employed business income.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
      "https://www.amtamassage.org/resources/starting-your-massage-career/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 58450,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Massage therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
          "https://www.amtamassage.org/resources/starting-your-massage-career/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicalassistant": {
    "educationContexts": [
      {
        "text": "certificate — typical; associate or employer training also possible",
        "levels": [
          "certificate",
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Certificate, associate and employer-training routes differ; credential-specific accreditation/practicum must be checked.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
      "https://www.aama-ntl.org/certification/eligibility"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 45690,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "mortician": {
    "educationContexts": [
      {
        "text": "associate in funeral service/mortuary science — common",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Supervised training timing varies by jurisdiction; no numeric duration given.",
    "educationSources": [
      "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm",
      "https://www.nfda.org/for-you/careers/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 55010,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Morticians, undertakers, and funeral arrangers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm",
        "sources": [
          "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "nursepractitioner": {
    "educationContexts": [
      {
        "text": "RN preparation then graduate NP master’s or DNP",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Master’s and DNP routes coexist; prior nursing preparation determines route. No universal doctorate assumed.",
    "educationSources": [
      "https://www.aanp.org/student-resources-2/planning-your-np-education"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 132300,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Nurse practitioners",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "occupationaltherapist": {
    "educationContexts": [
      {
        "text": "entry-level OT master’s OR doctorate",
        "levels": [
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Both master’s and doctorate entry routes remain available; OTA and postprofessional degrees are different.",
    "educationSources": [
      "https://www.aota.org/education/find-a-school",
      "https://www.nbcot.org/get-certified/eligibility",
      "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 100330,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Occupational therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "occupationaltherapyassistant": {
    "educationContexts": [
      {
        "text": "accredited OTA associate OR bachelor’s",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Associate and bachelor’s entry pathways; total includes prerequisites and fieldwork.",
    "educationSources": [
      "https://www.aota.org/education/find-a-school",
      "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 72300,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Occupational therapy assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "ophthalmictechnician": {
    "educationContexts": [
      {
        "text": "formal ophthalmic training OR supervised workplace/experience route",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Formal and experience pathways; COT is intermediate credential not entry role. Wage is occupation, not COT premium.",
    "educationSources": [
      "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
      "https://marketplace.va.gov/innovations/views-va-ijcahpo-eye-tech-workforce-support"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 45570,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Ophthalmic Medical Technicians; not COT-only or technologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.onetonline.org/link/summary/29-2057.00",
        "sources": [
          "https://www.onetonline.org/link/summary/29-2057.00",
          "https://www.onetonline.org/link/summary/29-2099.05"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "orientationmobilityspecialist": {
    "educationContexts": [
      {
        "text": "specialized orientation/mobility study + supervised experience",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Specialized study/internship required but no numeric duration stated. No exact-title national pay established.",
    "educationSources": [
      "https://www.acvrep.org/certifications/coms",
      "https://www.acvrep.org/certifications/coms-bok"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "orthotistprosthetist": {
    "educationContexts": [
      {
        "text": "bachelor’s then specialized master’s + residency — usual practitioner route",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Bachelor’s, master’s, residency stages lack explicit duration; combined-group wages not resident pay.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm",
      "https://www.abcop.org/individual-certification/get-certified/orthotist-prosthetist/eligibility",
      "https://www.abcop.org/faqs/orthotist-prosthetist-faqs",
      "https://www.abcop.org/publication/section/scope-of-practice/ix.-delineation-of-scopes-of-practice---certified-orthotic-and-or-prosthetic-technician"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 81110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Orthotists and prosthetists combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "paramedic": {
    "educationContexts": [
      {
        "text": "EMT qualification then qualifying paramedic program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Prior EMT qualification required; accredited or Letter-of-Review program conditions distinct. No numeric length.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
      "https://www.nremt.org/Document/Paramedic-Full-Education-Program-Pathway",
      "https://coaemsp.org/seeking-ems-accreditation/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 60600,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Paramedics, not EMTs",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "patientcaretechnicianpct": {
    "educationContexts": [
      {
        "text": "high school/equivalent + qualifying experience/training — employer examples",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Employer examples not national curriculum. Nursing-assistant salary is explicitly comparison-only, not PCT pay.",
    "educationSources": [
      "https://careers.upmc.com/job/23664230/patient-care-technician-3-e-progressive-care/",
      "https://careers.umich.edu/job_detail/284677/patient-care-technician"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 42260,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Nursing assistants; related occupation comparison only, not PCT",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-%28cpct-a%29",
        "sources": [
          "https://www.nhanow.com/certification/nha-certifications/certified-patient-care-technician-assistant-%28cpct-a%29",
          "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pedorthist": {
    "educationContexts": [
      {
        "text": "approved precertification education + supervised experience — ABC route",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Certification routes differ by background; no numeric duration or exact-title national wage stated.",
    "educationSources": [
      "https://www.abcop.org/individual-certification/get-certified/pedorthist/eligibility",
      "https://www.abcop.org/oandpcare/careers"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "personalcareaide": {
    "educationContexts": [
      {
        "text": "on-job training or employer course; high school typical, not universal",
        "levels": [
          "high-school",
          "on-job"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Employer/service preparation varies; wages are combined aide occupation, not personal-care-only.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 35800,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Home health and personal care aides combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pharmacist": {
    "educationContexts": [
      {
        "text": "PharmD after variable college prerequisites; some schools require bachelor’s",
        "levels": [
          "bachelor",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Four academic years is professional phase only; variable prerequisites and accelerated routes prevent single total.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/pharmacists.htm",
      "https://www.aacp.org/resource/pharmd-program-structures",
      "https://www.aacp.org/resource/international-students-and-graduates",
      "https://www.acpe-accredit.org/",
      "https://www.aacp.org/article/who-we-are"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "academic_year",
        "start_point": "after prerequisite undergraduate study",
        "condition": "common professional phase; accelerated formats exist",
        "quote": "four academic years",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 140910,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Pharmacists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/pharmacists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/pharmacists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "pharmacytechnician": {
    "educationContexts": [
      {
        "text": "PTCB-recognized program OR qualifying technician experience; high school common",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "500 work hours is alternative to recognized program, not minimum program duration.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm",
      "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
      "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_016_0000_article/065_016_0063_section/065_016_0063_k/"
    ],
    "durationFacts": [
      {
        "min": 500,
        "max": null,
        "unit": "work_hour",
        "start_point": "technician employment",
        "condition": "alternative to recognized education/training program, not additional universal requirement",
        "quote": "at least 500 hours of equivalent technician work experience",
        "kind": "work_experience_alternative",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 45750,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Pharmacy technicians",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "physicaltherapist": {
    "educationContexts": [
      {
        "text": "professional DPT; most programs require bachelor’s first",
        "levels": [
          "doctorate"
        ],
        "roleScope": "exact",
        "credentialRole": "applicable-route",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Three years is DPT phase, most after bachelor’s; combined routes mean no universal total.",
    "educationSources": [
      "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pt"
    ],
    "durationFacts": [
      {
        "min": 3,
        "max": 3,
        "unit": "year",
        "start_point": "professional program entry",
        "condition": "typical professional program duration, not total after high school",
        "quote": "professional DPT programs as typically three years",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 102760,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Physical therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/physical-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physical-therapists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "physicaltherapyassistant": {
    "educationContexts": [
      {
        "text": "CAPTE-accredited PTA associate — typical",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Two years is approximate program time, not assured total after high school.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
      "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pta"
    ],
    "durationFacts": [
      {
        "min": 2,
        "max": 2,
        "unit": "year",
        "start_point": "program entry",
        "condition": "typical approximate program length",
        "quote": "PTA programs as typically taking about two years",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 68380,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Physical therapist assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "physicianmddo": {
    "educationContexts": [
      {
        "text": "undergraduate preparation + medical school + specialty residency",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Three-to-seven years is residency only; specialties/fellowships vary. Pay is physicians-and-surgeons group, not resident salary.",
    "educationSources": [
      "https://www.ama-assn.org/medical-residents/residency-life/what-residency",
      "https://www.aacom.org/become-a-doctor/about-osteopathic-medicine",
      "https://www.aamc.org/media/36776/download"
    ],
    "durationFacts": [
      {
        "min": 3,
        "max": 7,
        "unit": "year",
        "start_point": "after medical school",
        "condition": "general range depends on specialty; fellowships additional",
        "quote": "residency programs as generally lasting three to seven years",
        "kind": "postgraduate_residency",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 275930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Physicians and surgeons combined; not resident or specialty-specific",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "physicianassistant": {
    "educationContexts": [
      {
        "text": "bachelor’s/prerequisites then graduate PA education — usual",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Two-to-three years is PA phase after undergraduate preparation; prerequisites/experience may add time.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/physician-assistant/"
    ],
    "durationFacts": [
      {
        "min": 2,
        "max": 3,
        "unit": "year",
        "start_point": "after undergraduate preparation",
        "condition": "typical program example, total route may be longer",
        "quote": "a typical PA program as about two to three years after undergraduate preparation",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 135880,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Physician assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/physician-assistants.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physician-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "podiatrist": {
    "educationContexts": [
      {
        "text": "college preparation + DPM + residency",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Three years is residency after DPM, not full path.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
      "https://www.uclahealth.org/departments/surgery/education/residency/podiatric-surgery-residency"
    ],
    "durationFacts": [
      {
        "min": 3,
        "max": 3,
        "unit": "year",
        "start_point": "after DPM",
        "condition": "residency stage, fellowship may be additional",
        "quote": "a three-year residency after the DPM",
        "kind": "postgraduate_residency",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 160300,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Podiatrists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
          "https://www.uclahealth.org/departments/surgery/education/residency/podiatric-surgery-residency"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "psychologist": {
    "educationContexts": [
      {
        "text": "clinical/counseling: PhD/PsyD; other specialties have different routes",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Psychology specialties have different degrees; overall and clinical/counseling wage groups kept distinct.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 99110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Psychologists overall",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "psychiatrist": {
    "educationContexts": [
      {
        "text": "college + MD/DO + psychiatry residency",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Four years is psychiatry residency after MD/DO, not total preparation.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
      "https://www.psychiatry.org/patients-families/what-is-psychiatry"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after medical school",
        "condition": "residency stage, fellowship additional",
        "quote": "four years of general psychiatry residency after medical school",
        "kind": "postgraduate_residency",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 281870,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Psychiatrists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "radiationtherapist": {
    "educationContexts": [
      {
        "text": "associate/bachelor’s radiation therapy; ARRT requires degree + approved discipline program",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Prior education and program design vary; associate-or-higher plus discipline preparation for ARRT pathway.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm",
      "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/radiation-therapy",
      "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
      "https://www.asrt.org/main/career-center/careers-in-radiologic-technology"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 105310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Radiation therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "recreationaltherapist": {
    "educationContexts": [
      {
        "text": "bachelor’s in recreational therapy/related field — typical",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Bachelor’s route with supervised experience/internship, duration not explicitly stated.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 61960,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Recreational therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registerednurse": {
    "educationContexts": [
      {
        "text": "approved prelicensure associate OR bachelor’s OR diploma",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "exact",
        "credentialRole": "applicable-route",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Prelicensure associate, bachelor’s and diploma routes; degree-completion BSN is not initial entry. Duration not inferred.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
      "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
      "https://ksbn.kansas.gov/programs/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 97550,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Registered nurses",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/registered-nurses.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "rehabilitationcounselor": {
    "educationContexts": [
      {
        "text": "master’s often required/preferred; some bachelor’s roles have different responsibilities",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Master’s commonly required/preferred; some bachelor’s jobs with different scope; no numeric duration.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 46850,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Rehabilitation counselors",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "respiratorytherapist": {
    "educationContexts": [
      {
        "text": "respiratory therapy/care associate OR bachelor’s — common",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Two-to-four years describes degree pathways; prerequisites can add time.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/respiratory-therapist/"
    ],
    "durationFacts": [
      {
        "min": 2,
        "max": 4,
        "unit": "year",
        "start_point": "degree program entry",
        "condition": "typical degree pathways, not guaranteed total after high school",
        "quote": "typical degree pathways taking about two to four years",
        "kind": "degree_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 82280,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Respiratory therapists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/respiratory-therapists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/respiratory-therapists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "socialworker": {
    "educationContexts": [
      {
        "text": "BSW for many entry roles; MSW + supervised experience/licensure for clinical practice",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "BSW and MSW routes differ; clinical practice also requires postgraduate supervised experience and state licence. Group/subgroup wages distinct.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 61780,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Social workers overall",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "speechlanguagepathologist": {
    "educationContexts": [
      {
        "text": "undergraduate prerequisites then SLP master’s — typical",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Master’s after undergraduate preparation; extra prerequisites possible. No numeric duration supplied.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm",
      "https://www.asha.org/certification/2020-slp-certification-standards/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 97870,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Speech-language pathologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "surgeon": {
    "educationContexts": [
      {
        "text": "undergraduate + MD/DO + surgical residency; optional fellowship",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Four-year medical school is only one stage; residency/fellowship additional. Combined physician/surgeon wage not surgeon-only.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
      "https://www.facs.org/for-medical-professionals/education/medical-students/"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after undergraduate preparation",
        "condition": "typical medical school stage; surgical residency and possible fellowship additional",
        "quote": "medical school as typically four years",
        "kind": "medical_school_stage",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 275930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Physicians and surgeons combined; not surgeon-only",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
          "https://www.acgme.org/newsroom/blog/2023/acgme-answers-understanding-the-role-of-the-acgme-in-residentfellow-pay/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "surgicaltechnologist": {
    "educationContexts": [
      {
        "text": "certificate/associate typical; accredited surgical-tech program for CST route",
        "levels": [
          "certificate",
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Program accreditation/award matters for CST pathway; no numeric program length supplied.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm",
      "https://www.nbstsa.org/cst-eligibility",
      "https://www.caahep.org/students/find-an-accredited-program",
      "https://www.ast.org/Members/Student_Members/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay. Additional percentiles, units or subgroups remain in full source prose.",
    "pay": [
      {
        "value": 64650,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Surgical technologists, not surgical assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "veterinarian": {
    "educationContexts": [
      {
        "text": "college prerequisites then DVM/equivalent",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "College prerequisites and DVM; no numerical duration given.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/veterinarians.htm",
      "https://navta.net/faqs/"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 130100,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Veterinarians",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/veterinarians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/veterinarians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "veterinariantechnician": {
    "educationContexts": [
      {
        "text": "technician: associate; technologist: bachelor’s",
        "levels": [
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Technician and technologist degrees differ; combined wage not technician-only.",
    "educationSources": [
      "https://navta.net/faqs/",
      "https://www.avma.org/resources/pet-owners/yourvet/veterinary-technicians-and-veterinary-assistants"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 47380,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Veterinary technologists and technicians combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "wellnesscoach": {
    "educationContexts": [
      {
        "text": "NBHWC-approved training plus credential-specific education/experience",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "75 instruction hours is minimum program standard, not total board-certification time; no verified exact-title wage supplied.",
    "educationSources": [
      "https://www.nbme.org/examinees/health-wellness-coach-certifying-exam/",
      "https://nbhwc.org/wp-content/uploads/2026/04/NBHWC-Program-Approval-Handbook-2026-2.pdf"
    ],
    "durationFacts": [
      {
        "min": 75,
        "max": null,
        "unit": "instructional_hour",
        "start_point": "approved training entry",
        "condition": "program-standard minimum only, not total certification preparation",
        "quote": "at least **75 instructional hours**",
        "kind": "instructional_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "No verified exact-title national pay supplied.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "advancedcardiacsonographeracs": {
    "educationContexts": [
      {
        "text": "bachelor’s + initial cardiac/vascular credential under cited 2020 program standards",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Bachelor’s and prior cardiac/vascular credential required by cited 2020 program standards; revised standards Jan 1, 2027. Pay is broader sonographer group, not ACS.",
    "educationSources": [
      "https://cci-online.org/credentials/advanced-cardiac-sonographer/",
      "https://assets.website-files.com/5f466098572bfe97f28d59df/64137f86fd376736eee16ccf_2020%20Advanced%20Cardiovascular%20Sonography.pdf",
      "https://www.caahep.org/program-directors/standards-and-guidelines",
      "https://www.caahep.org/committees-on-accreditation/advanced-cardiovascular-sonography",
      "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Diagnostic medical sonographers; broader context, not ACS-specific",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "bloodbanktechnician": {
    "educationContexts": [
      {
        "text": "bachelor’s OR relevant experience/training — Hoxworth posting only",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Four years is employer’s experience/training alternative, not universal study length. Wage is one 2026 employer posting plus separate shift differential.",
    "educationSources": [
      "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
      "https://www.communityblood.org/join-our-team/production-distribution-technician/",
      "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "relevant experience or specialized training",
        "condition": "one employer alternative to bachelor’s, not universal degree duration",
        "quote": "four years of relevant work experience and/or specialized training",
        "kind": "employer_work_training_alternative",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "One employer example, not national pay.",
    "pay": [
      {
        "value": 21.57,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised starting rate",
        "date": "2026",
        "geography": "one Hoxworth posting",
        "occupation": "Hoxworth blood bank technician posting, March 25 2026",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
        "sources": [
          "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "cardiovasculartechnologist": {
    "educationContexts": [
      {
        "text": "associate/certificate with clinical preparation — common",
        "levels": [
          "certificate",
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "21-month Mayo example excludes separately assessed prerequisites; combined cardiovascular wages not invasive-only.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
      "https://college.mayo.edu/academics/health-sciences-education/cardiovascular-invasive-specialist-minnesota/"
    ],
    "durationFacts": [
      {
        "min": 21,
        "max": 21,
        "unit": "month",
        "start_point": "program entry",
        "condition": "single institution program example, not total from high school",
        "quote": "a 21-month program",
        "kind": "professional_program_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 74310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Cardiovascular technologists and technicians combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "certifiedcardiogenictechniciancct": {
    "educationContexts": [
      {
        "text": "high school + CCI qualifying education/employment/degree pathway",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "CCT eligibility depends on diploma plus a qualifying path; no numeric course length. Combined-group wages not CCT premium.",
    "educationSources": [
      "https://cci-online.org/credentials/certified-cardiographic-technician/",
      "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 74310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Cardiovascular technologists and technicians combined; not CCT-only",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "certifiedrhythmanalysistechniciancrat": {
    "educationContexts": [
      {
        "text": "high school + CCI qualifying education/employment/degree pathway",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Issuer qualifications plus employer competence requirements; no numerical training duration. Single Phoenix vacancy range, not first-job or national pay.",
    "educationSources": [
      "https://cci-online.org/credentials/certified-rhythm-analysis-technician/"
    ],
    "durationFacts": [],
    "payNote": "One employer example, not national pay.",
    "pay": [
      {
        "value": null,
        "low": 21.55,
        "high": 30.22,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": null,
        "geography": "Phoenix, Arizona",
        "occupation": "Phoenix Mayo Clinic cardiac monitor interpretation technician vacancy",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504",
        "sources": [
          "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504",
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "clinicallaboratorytechnician": {
    "educationContexts": [
      {
        "text": "associate or 60 semester credits + accredited MLT program — ASCP Route 1",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "60 semester hours is academic credit, not elapsed time; completion within previous five years is recency condition, not five-year program length.",
    "educationSources": [
      "https://ascls.org/how-do-i-become-a-laboratory-professional/",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Clinical laboratory technologists and technicians combined",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "computertomographycttechnologist": {
    "educationContexts": [
      {
        "text": "prior imaging credential then CT postprimary education/clinical experience",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "CT postprimary route requires prior radiography, nuclear medicine, or radiation-therapy credential; no numeric total. Pay is broader radiologic category.",
    "educationSources": [
      "https://www.arrt.org/pages/resources/earn-additional-credentials/earn-additional-credentials-postprimary/computed-tomography"
    ],
    "durationFacts": [],
    "payNote": "Not starting pay.",
    "pay": [
      {
        "value": 80110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Radiologic technologists and technicians; broader context, not CT-only",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "cytogenetictechnologist": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "CG Route 1 also requires an accredited cytogenetic program; other routes exist. Example tracks are not post-high-school totals.",
    "educationSources": [
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/CG",
      "https://naacls.org/students/",
      "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/cytogenetic-technology.html",
      "https://naacls.org/NAACLS-program-search/"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": 2,
        "unit": "year",
        "start_point": "professional program",
        "condition": "MD Anderson one- or two-year tracks after prerequisites",
        "quote": "MD Anderson offers one- and two-year professional tracks leading to a bachelor's degree; these are not one- or two-year routes directly from high school.",
        "kind": "professional_program_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "clinical laboratory technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "cytotechnologist": {
    "educationContexts": [
      {
        "text": "master's",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "baccalaureate (transition route)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "New accreditation minimum is master's; ASCP transition admits eligible baccalaureate/master's graduates. Five-year recency is not training duration.",
    "educationSources": [
      "https://shp.rutgers.edu/ms-diagnostic-cytopathology/",
      "https://assets-global.website-files.com/5f466098572bfe97f28d59df/65dce0650963b32373e6276f_2023%20CytoStandards_FinalBoDApproved_w%20Appendix%20A_2023-12-07.pdf",
      "https://www.caahep.org/committees-on-accreditation/cytology",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/CT",
      "https://www.ascp.org/news/news-details/2023/10/05/caahep-updates-cytologist-nomenclature-and-educational-standards"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "clinical laboratory technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "diagnosticmedicalsonographer": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Certificate may require prior related education/credential. Full prose has more geographic, hourly and percentile wages.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
      "https://www.inteleos.org/certification/registered-diagnostic-medical-sonographer/"
    ],
    "durationFacts": [
      {
        "min": 2,
        "max": 2,
        "unit": "year",
        "start_point": "after admission",
        "condition": "Approximate program duration; prerequisites/waitlists can add time",
        "quote": "approximately two academic years once admitted",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "full-time college study",
        "condition": "Approximate; prerequisites/transfer credits vary",
        "quote": "approximately four years of full-time college study",
        "kind": "degree_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "diagnostic medical sonographers",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
          "https://cloudfront.careeronestop.org/Toolkit/Wages/find-salary.aspx?dataview=table&keyword=Diagnostic+Medical+Sonographers&location=Kansas&soccode=292032"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "electrocardiographicecgorekgtechnician": {
    "educationContexts": [
      {
        "text": "high school/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Employers vary; practical EKG experience and credential conditions matter.",
    "educationSources": [
      "https://www.nhanow.com/certification/nha-certifications/certified-ekg-technician-(cet)",
      "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 74310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "cardiovascular technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "neurodiagnostictechnologist": {
    "educationContexts": [
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "degree (unspecified)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Clinical specialty preparation required; accreditation and exam recognition are different.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/neurodiagnostic-technologist/",
      "https://www.aset.org/choosing-a-neurodiagnostic-program/",
      "https://www.coa-ndt.org/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 50290,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Health Technologists and Technicians, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/29-2099.01",
        "sources": [
          "https://www.onetonline.org/link/summary/29-2099.01"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "exercisephysiologist": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate study (optional)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "At least bachelor's typical; clinical and research preparation differ.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm",
      "https://acsm.org/certification/get-certified/clinical-exercise-physiologist/",
      "https://acsm.org/certification/get-certified/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 59460,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "exercise physiologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "geneticcounselorhistotechnician": {
    "educationContexts": [
      {
        "text": "master's in genetic counseling",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "accredited histotechnician program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Two different occupations; HT eligibility has alternate routes. Never combine their preparation or pay.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm",
      "https://www.gceducation.org/find-a-program/",
      "https://www.abgc.net/CERTIFY/About-the-CGC-Credential",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/HT",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/HTL"
    ],
    "durationFacts": [],
    "payNote": "No HT-only or combined salary established; displayed median is genetic counselors only.",
    "pay": [
      {
        "value": 100040,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "genetic counselors only",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "histotechnologist": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "HTL Route 1 includes specified science credits and an accredited histotechnology program; not the only route.",
    "educationSources": [
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/HTL"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "clinical laboratory technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "magneticresonancemrtechnologist": {
    "educationContexts": [
      {
        "text": "associate or higher",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Primary MRI program or eligible imaging-credential postprimary route; prerequisites differ.",
    "educationSources": [
      "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/mri",
      "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
      "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/postprimary-requirement",
      "https://college.mayo.edu/academics/health-sciences-education/magnetic-resonance-imaging-mri-program-minnesota/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 95480,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "magnetic resonance imaging technologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "mammographer": {
    "educationContexts": [
      {
        "text": "associate or higher (radiography route)",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Mammography adds clinical and federal requirements; 16 hours is not total preparation.",
    "educationSources": [
      "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/mammography",
      "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements/education-requirements-primary",
      "https://www.jrcert.org/find-a-program/",
      "https://assets-us-01.kc-usercontent.com/406ac8c6-58e8-00b3-e3c1-0c312965deb2/1f6f94a4-07c4-4961-8807-bde2c62c8e94/Mammography_Structured%20Education%20Requirements_2025.pdf",
      "https://assets-us-01.kc-usercontent.com/406ac8c6-58e8-00b3-e3c1-0c312965deb2/35b46fc8-224d-46fb-980e-d3367c13edbe/Mammography_Clinical_Experience_Requirements_2025.pdf"
    ],
    "durationFacts": [
      {
        "min": 16,
        "max": null,
        "unit": "hour",
        "start_point": "postprimary structured education",
        "condition": "Minimum within prior 24 months; separate MQSA/clinical requirements",
        "quote": "at least 16 hours within the 24 months before application",
        "kind": "postprimary_instruction_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 80110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "radiologic technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicallaboratoryscientist": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Professional MLS and supervised clinical preparation; some programs follow prior college study.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/medical-laboratory-scientist/",
      "https://ascls.org/how-do-i-become-a-laboratory-professional/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "clinical laboratory technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicallaboratorytechnician": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "ASCP Route 1 permits associate degree or 60 credits PLUS accredited MLT program; recency window is not duration.",
    "educationSources": [
      "https://ascls.org/how-do-i-become-a-laboratory-professional/",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 62930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "clinical laboratory technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "nuclearmedicinetechnologist": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Certificate routes may require prior related education; clinical preparation essential.",
    "educationSources": [
      "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/nuclear-medicine-technologist/",
      "https://www.nmtcb.org/exams/nuclear-medicine/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 101370,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "nuclear medicine technologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "nutritionistdietitian": {
    "educationContexts": [
      {
        "text": "graduate degree (new RDN exam route)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "RDN exam eligibility from 2024 requires graduate degree plus accredited coursework/practice; established RDNs excepted.",
    "educationSources": [
      "https://www.cdrnet.org/RDNeligibility",
      "https://www.cdrnet.org/graduatedegree",
      "https://www.eatright.org/become-an-rdn",
      "https://www.eatrightpro.org/acend"
    ],
    "durationFacts": [],
    "payNote": "Combined dietitians/nutritionists group, not every holder of nutritionist title.",
    "pay": [
      {
        "value": 76400,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "dietitians and nutritionists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "occupationaltherapistassistant": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Accredited OTA preparation and fieldwork; schedules vary.",
    "educationSources": [
      "https://www.aota.org/education/find-a-school",
      "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 72300,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "occupational therapy assistants",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "ophthalmictechniciantechnologist": {
    "educationContexts": [
      {
        "text": "formal ophthalmic program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "supervised workplace learning",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "COT/COMT each have program and prior-credential/experience routes; no universal progression.",
    "educationSources": [
      "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
      "https://marketplace.va.gov/innovations/views-va-ijcahpo-eye-tech-workforce-support",
      "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/"
    ],
    "durationFacts": [],
    "payNote": "Technician-only benchmark; no separate COMT salary or credential premium.",
    "pay": [
      {
        "value": 45570,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "ophthalmic medical technicians only",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/29-2057.00",
        "sources": [
          "https://www.onetonline.org/link/summary/29-2057.00",
          "https://www.onetonline.org/link/summary/29-2099.05"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "ophthalmicdispensingoptician": {
    "educationContexts": [
      {
        "text": "high school",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "High school plus substantial workplace training common; state licensing differs.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 47260,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "dispensing opticians",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "optometrist": {
    "educationContexts": [
      {
        "text": "Doctor of Optometry",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "College preparation precedes OD; optional residency adds training.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/optometrists.htm",
      "https://www.aoa.org/practice/patient-and-community-education-downloads/optometry-careers"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "after college preparation",
        "condition": "Typical professional OD study only; undergraduate route varies",
        "quote": "typically four years of professional study after college preparation",
        "kind": "professional_program",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 136570,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "optometrists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/optometrists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/optometrists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "phlebotomist": {
    "educationContexts": [
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "high school plus employer training",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Training and certification routes differ.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
      "https://www.ascp.org/boc/explore-credentials/view-all-credentials/PBT",
      "https://naacls.org/NAACLS-program-search/"
    ],
    "durationFacts": [
      {
        "min": null,
        "max": 1,
        "unit": "year",
        "start_point": "certificate program",
        "condition": "Strictly less than 1 year; not a guaranteed total route",
        "quote": "BLS says programs usually take less than a year",
        "kind": "certificate_program",
        "max_exclusive": true,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 45230,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "phlebotomists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/phlebotomists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "polysomnographictechnologist": {
    "educationContexts": [
      {
        "text": "accredited polysomnography program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "prior healthcare credential (some routes)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Five RPSGT pathways; programs, education and experience vary.",
    "educationSources": [
      "https://brpt.org/rpsgt/eligibility/"
    ],
    "durationFacts": [],
    "payNote": "No exact national pay supplied; compare actual sleep-technology duties, not related roles.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "positronemissiontomographypettechnologist": {
    "educationContexts": [
      {
        "text": "qualifying base imaging credential",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "PET adds credential-specific clinical experience: 700 hours on nuclear route; alternate has 1,000 clinical hours/100 competencies plus coursework.",
    "educationSources": [
      "https://www.nmtcb.org/exams/positron-emission-tomography"
    ],
    "durationFacts": [
      {
        "min": 70,
        "max": 70,
        "unit": "hour",
        "start_point": "after qualifying base and CT/MRI credentials",
        "condition": "Specified coursework in alternate route; separate 1,000 clinical hours",
        "quote": "70 hours of specified coursework",
        "kind": "credential_coursework_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "National figure is nuclear-medicine group; local employer range is not PET median.",
    "pay": [
      {
        "value": 101370,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "nuclear medicine technologists overall",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
          "https://jobs.mayoclinic.org/job/jacksonville/nuclear-medicine-technologist/33647/98765110464"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": null,
        "low": 37.63,
        "high": 56.4,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": null,
        "geography": "Jacksonville, Florida",
        "occupation": "Mayo PET/broader assignment",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
          "https://jobs.mayoclinic.org/job/jacksonville/nuclear-medicine-technologist/33647/98765110464"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "radiologictechnician": {
    "educationContexts": [
      {
        "text": "associate or higher",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "ARRT requires professional radiography program as well as degree.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
      "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/radiography",
      "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
      "https://www.jrcert.org/find-a-program/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 80110,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "radiologic technologists and technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredcongenitalcardiacsonographerrccs": {
    "educationContexts": [
      {
        "text": "high school/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying specialty program or prior credential",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Several CCI routes. Credential-based route adds six months specialty employment/100 studies.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-congenital-cardiac-sonographer/",
      "https://www.chop.edu/centers-programs/cardiac-center/pediatric-echosonographer-apprenticeship-program"
    ],
    "durationFacts": [
      {
        "min": 6,
        "max": 6,
        "unit": "month",
        "start_point": "after adult sonography experience",
        "condition": "CHOP employment-based apprenticeship example; indexed-only, not a universal route",
        "quote": "a six-month employment-based pediatric/congenital apprenticeship",
        "kind": "employment_apprenticeship_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Sonographer-group median; annual unit not explicit in supplied pay paragraph. Employer hourly example omitted.",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": null,
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "all diagnostic medical sonographers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://epiprod.childrenscolorado.org/careers/job-search/cardiac-sonographer-associate-107590/",
        "sources": [
          "https://epiprod.childrenscolorado.org/careers/job-search/cardiac-sonographer-associate-107590/",
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredcardiacelectrophysiologyspecialistrces": {
    "educationContexts": [
      {
        "text": "high school/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying EP program or health-science education",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Distinct experience routes use two EP-work years or health-science preparation plus one work year. Procedure counts cited are anticipated, not minimums.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-cardiac-electrophysiology-specialist/"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": null,
        "unit": "year",
        "start_point": "specialty program",
        "condition": "Non-accredited qualifying route; minimum 1 specialty year plus 800 integrated clinical hours",
        "quote": "at least one specialty year and 800 integrated clinical hours",
        "kind": "credential_program_route",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Broader group; annual unit not explicit in supplied paragraph. Employer hourly example omitted.",
    "pay": [
      {
        "value": 74310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": null,
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "cardiovascular technologists and technicians overall",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824",
        "sources": [
          "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824",
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredcardiovascularinvasivespecialistrcis": {
    "educationContexts": [
      {
        "text": "high school/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying invasive-cardiovascular program or health-science education",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Separate health-science route adds one work year and 600 procedures; not universal.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-cardiovascular-invasive-specialist/"
    ],
    "durationFacts": [
      {
        "min": 1,
        "max": null,
        "unit": "year",
        "start_point": "specialty program",
        "condition": "RCIS5 minimum specialty year plus 800 integrated clinical hours within program",
        "quote": "at least one specialty year and 800 integrated clinical hours",
        "kind": "credential_program_route",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 74310,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "cardiovascular technologists and technicians overall",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredcardiacsonographerrcs": {
    "educationContexts": [
      {
        "text": "certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying cardiac ultrasound program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "CCI has multiple pathways; general health-science degree alone insufficient.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-cardiac-sonographer/",
      "https://my.clevelandclinic.org/departments/education/school-health-professions/programs/cardiac-ultrasound-program"
    ],
    "durationFacts": [
      {
        "min": 12,
        "max": 12,
        "unit": "month",
        "start_point": "after admission prerequisites",
        "condition": "Cleveland Clinic full-time program example; not total after high school",
        "quote": "full-time, 12-month certificate program",
        "kind": "certificate_program_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "diagnostic medical sonographers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredphlebologysonographerrphs": {
    "educationContexts": [
      {
        "text": "prior vascular/sonography credential (example route)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "RPhS1 adds six months qualifying employment and 36 CEUs; experience is not total education duration.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-phlebology-sonographer/",
      "https://www.caahep.org/students/find-an-accredited-program"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "diagnostic medical sonographers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "registeredvascularspecialistrvs": {
    "educationContexts": [
      {
        "text": "qualifying vascular ultrasound program or prior ultrasound credential",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Available CCI routes vary; RVS1 closed June 2023, not a duration.",
    "educationSources": [
      "https://cci-online.org/credentials/registered-vascular-specialist/",
      "https://www.caahep.org/students/find-an-accredited-program"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 96590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "diagnostic medical sonographers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "admittingclerk": {
    "educationContexts": [
      {
        "text": "high school",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broad information-clerk pathway: workplace learning; Kaiser example asks one year experience, not school duration.",
    "educationSources": [
      "https://www.kaiserpermanentejobs.org/job/san-diego/admitting-clerk/641/100367141184",
      "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 45920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Interviewers, Except Eligibility and Loan",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm",
        "sources": [
          "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "appliedresearcher": {
    "educationContexts": [],
    "educationNote": "Broad label has no single degree route; advanced-degree/experience example is senior-level.",
    "educationSources": [
      "https://job-boards.greenhouse.io/garnerhealth/jobs/6004814004"
    ],
    "durationFacts": [],
    "payNote": "No verified exact national pay; unlike research examples must not be combined.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "cancerregistrar": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate/college credit plus certificate",
        "levels": [
          "certificate",
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "NCRA accredited preparation plus practicum; experience-based route also exists.",
    "educationSources": [
      "https://www.ncra-usa.org/ODS-credential/potential-ODS/eligibility",
      "https://seer.cancer.gov/training/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 68020,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Health Information Technologists and Medical Registrars",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "certifiedcompliancetechnician": {
    "educationContexts": [],
    "educationNote": "CCT is a credential across jobs; one compliance-experience year is recommended, not required or school duration.",
    "educationSources": [
      "https://cdn.ymaws.com/aaham.org/resource/resmgr/aaham_cp/exam_brochures/cct2025__1_.pdf"
    ],
    "durationFacts": [],
    "payNote": "No credential-specific wage category established.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicalaccountmanager": {
    "educationContexts": [
      {
        "text": "bachelor's (employer example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "NYU indexed-only example allows equivalent training/experience; two–three work years are not education length.",
    "educationSources": [
      "https://jobs.nyulangone.org/job/23911432/revenue-cycle-manager-fgp-manhattan-central-billing-office-new-york-ny/"
    ],
    "durationFacts": [],
    "payNote": "No exact national wage for selected historical label.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicalaccounttechnician": {
    "educationContexts": [
      {
        "text": "associate (related employer example)",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Medical-office degree plus one year work or equivalent; higher degree does not replace experience.",
    "educationSources": [
      "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
      "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": null,
        "low": 41642,
        "high": 45403,
        "currency": "USD",
        "unit": "year",
        "statistic": "hiring range",
        "date": null,
        "geography": "Orange County",
        "occupation": "Orange County Patient Account Technician",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
        "sources": [
          "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicalcoder": {
    "educationContexts": [
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "high school (CCA exam eligibility)",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Exam eligibility is not job preparation; coding training/practice recommended.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
      "https://www.ahima.org/certification-careers/certifications-overview/cca/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 51140,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "medical records specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "clinicaldataminer": {
    "educationContexts": [
      {
        "text": "bachelor's (broader data-science context)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate degrees (some employers)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broader preparation pattern, not exact-title mandate.",
    "educationSources": [
      "https://www.bls.gov/ooh/math/data-scientists.htm",
      "https://datascience.nih.gov/twice/training-resources"
    ],
    "durationFacts": [],
    "payNote": "No exact-title national figure; Data Scientists figures deliberately not relabeled.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicaldatamanagementspecialist": {
    "educationContexts": [
      {
        "text": "bachelor's (related preparation context)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Clinical Data Managers preparation plus relevant experience; exact work mix varies.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/15-2051.02",
      "https://www.onetonline.org/skills/zone/15-2051.02"
    ],
    "durationFacts": [],
    "payNote": "No numeric salary supplied; broader data-science pay not exact specialty pay.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicaldataspecialist": {
    "educationContexts": [
      {
        "text": "bachelor's-level skills (employer example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Duke no-experience heading conflicts with skill-block experience request; clarify.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/15-2051.02",
      "https://www.onetonline.org/skills/zone/15-2051.02",
      "https://forms.hr.duke.edu/descriptions/university/select.php?ID=2659"
    ],
    "durationFacts": [],
    "payNote": "No verified exact-title wage; O*NET uses broader Data Scientists denominator.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "communityservicesspecialist": {
    "educationContexts": [
      {
        "text": "related college degree (local example)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Berkeley permits specified year-for-year experience substitution; no universal degree rule.",
    "educationSources": [
      "https://www.governmentjobs.com/careers/berkeley/classspecs/105198"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": null,
        "low": 92187.89,
        "high": 108811.87,
        "currency": "USD",
        "unit": "year",
        "statistic": "classification range",
        "date": null,
        "geography": "Berkeley, California",
        "occupation": "Berkeley Community Services Specialist I",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.governmentjobs.com/careers/berkeley/jobs/newprint/5467473",
        "sources": [
          "https://www.governmentjobs.com/careers/berkeley/jobs/newprint/5467473",
          "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "dataqualitymanager": {
    "educationContexts": [],
    "educationNote": "No single degree route; historical NYC alternatives include substantial experience/civil-service restrictions.",
    "educationSources": [
      "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283",
      "https://www.ahima.org/certification-careers/certifications-overview/chda/",
      "https://www.ahima.org/education-events/career-advancement/"
    ],
    "durationFacts": [],
    "payNote": "No exact national wage; expired posting not used as current benchmark.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "decisionsupportanalyst": {
    "educationContexts": [
      {
        "text": "bachelor's (employer example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Prosser allows possible experience substitution; two–five work years preferred, not school length.",
    "educationSources": [
      "https://jobs.prosserhealth.org/decision-support-analyst-provider-analytics/job/P1-6706016-0",
      "https://www.hfma.org/career-resources/"
    ],
    "durationFacts": [],
    "payNote": "Prosser pay period unspecified: do not infer hourly/annual or import broader Data Scientists pay.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "epidemiologist": {
    "educationContexts": [
      {
        "text": "master's",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "doctoral or medical degree (some)",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "At least master's typical; not all routes require medical school.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm",
      "https://cstefellows.org/competencies-activites/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 87220,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "epidemiologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "ethicist": {
    "educationContexts": [
      {
        "text": "terminal postgraduate degree (fellowship example)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Example advanced fellowship, not universal entry requirement or total training.",
    "educationSources": [
      "https://heccertification.org/exam/eligibility",
      "https://my.clevelandclinic.org/departments/bioethics/fellowships",
      "https://my.clevelandclinic.org/departments/bioethics/cleip",
      "https://depts.washington.edu/bhdept/bioethics-training/advanced-training-healthcare-ethics-athe"
    ],
    "durationFacts": [
      {
        "min": 2,
        "max": 2,
        "unit": "year",
        "start_point": "after terminal postgraduate degree",
        "condition": "Cleveland Clinic full-time bioethics fellowship example",
        "quote": "two-year, full-time bioethics fellowship",
        "kind": "postgraduate_fellowship_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Single employer range has no explicit pay period in supplied prose; do not assume annual.",
    "pay": [
      {
        "value": null,
        "low": 103000,
        "high": 191500,
        "currency": "USD",
        "unit": null,
        "statistic": "advertised salary range",
        "date": null,
        "geography": "Cleveland, Ohio",
        "occupation": "Cleveland Clinic Staff Bioethicist",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.clevelandclinic.org/job/23470421/staff-bioethicist-cleveland-oh/",
        "sources": [
          "https://jobs.clevelandclinic.org/job/23470421/staff-bioethicist-cleveland-oh/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "healtheducator": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate education (some jobs)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "At least bachelor's typical; some jobs seek additional study/experience.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm",
      "https://www.onetonline.org/link/summary/21-1091.00",
      "https://www.sophe.org/professional-development/careerhub/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 64070,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "health education specialists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "healthinformationadministrator": {
    "educationContexts": [
      {
        "text": "baccalaureate HIM (RHIA route)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "One established RHIA route; check CAHIIM program/credential fit.",
    "educationSources": [
      "https://www.cahiim.org/students/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 123860,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "medical and health services managers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
        "sources": [
          "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "healthinformationtechnician": {
    "educationContexts": [
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate HIM (RHIT route)",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Records/coding and RHIT educational routes are distinct; employers vary.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
      "https://www.ahima.org/certification-careers/certifications-overview/cca/",
      "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
      "https://www.cahiim.org/programs/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 51140,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Records Specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "healthinformationservices": {
    "educationContexts": [
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor's or higher",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Department umbrella has no single degree; choose actual occupation.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
      "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
      "https://www.ahima.org/certification-careers/certifications-overview/rhit/"
    ],
    "durationFacts": [],
    "payNote": "Separate occupation benchmarks, never combined department salary.",
    "pay": [
      {
        "value": 51140,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Records Specialists",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
          "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": 68020,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Health Information Technologists and Medical Registrars",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
          "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "healthcareadministrator": {
    "educationContexts": [
      {
        "text": "bachelor's",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate study (advancement)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Manager preparation typically includes relevant experience; entry administrative jobs differ.",
    "educationSources": [
      "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
      "https://www.ache.org/Career-Resources/Start-Your-Career/Health-Management-Careers"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 123860,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "medical and health services managers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
        "sources": [
          "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "healthcarefinanceprofessional": {
    "educationContexts": [
      {
        "text": "bachelor's (analyst employer example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broad career family; manager/senior postings require experience.",
    "educationSources": [
      "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960",
      "https://www.bls.gov/ooh/management/financial-managers.htm"
    ],
    "durationFacts": [],
    "payNote": "Mayo experienced-role posting Oct 15 2026, expires Oct 26; no family-wide national wage.",
    "pay": [
      {
        "value": null,
        "low": 70699,
        "high": 101816,
        "currency": "USD",
        "unit": "year",
        "statistic": "advertised range",
        "date": "2026",
        "geography": "Rochester, Minnesota",
        "occupation": "Mayo Finance Analyst II",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960",
        "sources": [
          "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "informationprivacyofficer": {
    "educationContexts": [
      {
        "text": "bachelor's (one CHPS route)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Several education/experience routes; one adds at least two work years in privacy/security.",
    "educationSources": [
      "https://www.ahima.org/certification-careers/certifications-overview/chps/"
    ],
    "durationFacts": [],
    "payNote": "No exact-title numeric wage supplied; officer/analyst/director scopes differ.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "informationsecurityofficer": {
    "educationContexts": [
      {
        "text": "bachelor's (broader analyst pathway)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "training/certifications (alternate routes)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Related IT experience typical; officer leadership not immediate qualification.",
    "educationSources": [
      "https://csrc.nist.gov/pubs/sp/800/66/r2/final",
      "https://www.isc2.org/certifications/cc",
      "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 129180,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "information security analysts",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
        "sources": [
          "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "managedcarecontractanalyst": {
    "educationContexts": [
      {
        "text": "bachelor's (employer example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "MD Anderson asks five years contract/reimbursement work; not school duration or beginner route.",
    "educationSources": [
      "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
      "https://www.hfma.org/career-resources/career-pathways/",
      "https://www.hfma.org/course/certified-specialist-business-intelligence-csbi/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": null,
        "low": 77500,
        "high": 116500,
        "currency": "USD",
        "unit": "year",
        "statistic": "advertised range",
        "date": null,
        "geography": "Texas-restricted employer posting",
        "occupation": "MD Anderson Managed Care Analyst",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
        "sources": [
          "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
          "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "medicalillustrator": {
    "educationContexts": [
      {
        "text": "graduate education",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Established medical-illustration route combines prior science and art portfolio; admissions vary.",
    "educationSources": [
      "https://ami.org/medical-illustration/enter-the-profession/education/",
      "https://ami.org/medical-illustration/learn-about-it/"
    ],
    "durationFacts": [],
    "payNote": "2022 AMI member-demographic salaried survey, not 2026/current all-practitioner or freelance income.",
    "pay": [
      {
        "value": 83500,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": null,
        "statistic": "median",
        "date": "2022",
        "geography": "US",
        "occupation": "US medical illustrators/animators in AMI member survey",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://ami.org/medical-illustration/enter-the-profession/careers/",
        "sources": [
          "https://ami.org/medical-illustration/enter-the-profession/careers/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicalinformationtechnologist": {
    "educationContexts": [
      {
        "text": "associate",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor's or higher (some positions)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "HIM and informatics are not interchangeable program/credential routes.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
      "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
      "https://www.cahiim.org/programs/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 68020,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Health Information Technologists and Medical Registrars",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "medicallibrarian": {
    "educationContexts": [
      {
        "text": "master's in library/information science",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Usual professional preparation; undergraduate subjects vary.",
    "educationSources": [
      "https://www.bls.gov/ooh/education-training-and-library/librarians.htm",
      "https://www.mlanet.org/about-mla/about-the-profession/",
      "https://www.mlanet.org/resources/career-development-resources/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 68270,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "librarians and library media specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/education-training-and-library/librarians.htm",
        "sources": [
          "https://www.bls.gov/ooh/education-training-and-library/librarians.htm",
          "https://www.mlanet.org/resources/career-development-resources/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicalrecordstechnician": {
    "educationContexts": [
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate HIM (RHIT route)",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Short coding course not equivalent to accredited RHIT route; employers vary.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
      "https://www.ahima.org/certification-careers/certifications-overview/cca/",
      "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
      "https://www.cahiim.org/programs/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 51140,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Records Specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "medicaltranscriptionist": {
    "educationContexts": [
      {
        "text": "postsecondary certificate",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "degree (broader study option)",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "School completion certificate differs from independently earned credential.",
    "educationSources": [
      "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
      "https://ahdionline.org/become-a-healthcare-documentation-specialist/"
    ],
    "durationFacts": [],
    "payNote": "",
    "pay": [
      {
        "value": 40410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Transcriptionists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "patientaccountmanager": {
    "educationContexts": [
      {
        "text": "bachelor's-level (historical employer route)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Monterey example adds three work years including two supervisory; equivalents allowed.",
    "educationSources": [
      "https://www2.co.monterey.ca.us/pages/hr/class-specs/80M05.pdf"
    ],
    "durationFacts": [],
    "payNote": "BJC indexed-only range; experienced role, not national or starting wage.",
    "pay": [
      {
        "value": null,
        "low": 69326.4,
        "high": 112860.8,
        "currency": "USD",
        "unit": "year",
        "statistic": "advertised range",
        "date": null,
        "geography": "St. Louis, Missouri",
        "occupation": "BJC Patient Account Manager",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.bjc.org/jobs/115400?lang=en-us",
        "sources": [
          "https://jobs.bjc.org/jobs/115400?lang=en-us"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "patientaccounttechnician": {
    "educationContexts": [
      {
        "text": "associate (employer example)",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Orange County asks medical-office degree plus one work year or equivalent; higher degree does not replace experience.",
    "educationSources": [
      "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician"
    ],
    "durationFacts": [],
    "payNote": "Employer hiring range, not national pay; related USC hourly example omitted.",
    "pay": [
      {
        "value": null,
        "low": 41642,
        "high": 45403,
        "currency": "USD",
        "unit": "year",
        "statistic": "annual hiring range",
        "date": null,
        "geography": "Orange County",
        "occupation": "Orange County Patient Account Technician",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
        "sources": [
          "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
          "https://usccareers.usc.edu/job/arcadia/patient-accounts-rep-patient-financial-services-full-time-8-hours-days-7-00am-to-3-30pm-non-union-n/1209/100445755056",
          "https://www.onetonline.org/link/summary/43-3021.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "patientadvocate": {
    "educationContexts": [
      {
        "text": "bachelor's (Duke example)",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "high school/equivalent (USC example)",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Duke adds three customer-service years; USC three–five related years. Employer requirements, not universal.",
    "educationSources": [
      "https://careers.duke.edu/job/Raleigh-Patient-Advocate-Duke-Raleigh-Campus-NC-27609/1438410000/",
      "https://usccareers.usc.edu/job/arcadia/patient-advocate-service-excellence-full-time-8-hours-days-non-union-exempt/1209/100767319040"
    ],
    "durationFacts": [],
    "payNote": "USC pay-unit inconsistency prevents usable amount; no national figure established.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "patientinformationcoordinator": {
    "educationContexts": [],
    "educationNote": "Employer expectations differ; healthcare experience/terminology versus entry-level plus relevant experience.",
    "educationSources": [
      "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
      "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850",
      "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html"
    ],
    "durationFacts": [],
    "payNote": "Individual agency rates, not national range or guaranteed starting offers; LHH indexed-only.",
    "pay": [
      {
        "value": 19,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised rate",
        "date": null,
        "geography": "Reedsburg",
        "occupation": "Ultimate Staffing Patient Information Coordinator",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
        "sources": [
          "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
          "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850",
          "https://www.onetonline.org/link/summary/43-6013.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": 18,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised rate",
        "date": null,
        "geography": "Marquette",
        "occupation": "LHH Patient Information Coordinator",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
        "sources": [
          "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
          "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850",
          "https://www.onetonline.org/link/summary/43-6013.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "projectmanager": {
    "educationContexts": [
      {
        "text": "bachelor's degree",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Duke example also requires four related-experience years or equivalent; not universal.",
    "educationSources": [
      "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5657",
      "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm",
      "https://www.pmi.org/certifications/certified-associate-capm"
    ],
    "durationFacts": [],
    "payNote": "Across industries, not healthcare-only or starting pay.",
    "pay": [
      {
        "value": 102320,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Project Management Specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm",
        "sources": [
          "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "qualitymanagementspecialist": {
    "educationContexts": [
      {
        "text": "bachelor's degree in nursing or another healthcare-related discipline",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "One experienced RN employer example; California RN license and two healthcare-experience years required.",
    "educationSources": [
      "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US",
      "https://nahq.org/why-nahq/healthcare-quality-competency-framework/",
      "https://www.ihi.org/library/model-for-improvement/testing-changes"
    ],
    "durationFacts": [],
    "payNote": "March 18, 2026 posting; experienced licensed-RN role, not national or entry pay.",
    "pay": [
      {
        "value": null,
        "low": 47.01,
        "high": 72.87,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": "2026",
        "geography": "Los Angeles, CA",
        "occupation": "RN Quality Management Specialist Ambulator",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US",
        "sources": [
          "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "qualitydataanalyst": {
    "educationContexts": [
      {
        "text": "four-year statistics- or mathematics-related degree — historical KFMC example; educational substitution allowed",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s degree preferred in separate employer example",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Historical KFMC example permits some educational substitution and requires substantial relevant experience; separate RWJBarnabas master’s preference is not a requirement.",
    "educationSources": [
      "https://www.rwjbarnabashealthcareers.org/job/155300/analyst-quality-patient-safety-us-nj-belleville-1-clara-maass-drive/",
      "https://www.kfmc.org/wp-content/uploads/2023/08/Health-Quality-Data-Analyst-08-2023.pdf"
    ],
    "durationFacts": [
      {
        "min": 4,
        "max": 4,
        "unit": "year",
        "start_point": "degree program",
        "condition": "Historical KFMC employer example; some educational substitution allowed; substantial relevant experience also required",
        "quote": "statistics- or mathematics-related four-year degree",
        "kind": "employer_degree_example",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "National exact-title pay unestablished; conflicting employer salary ceilings excluded.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "reimbursementspecialist": {
    "educationContexts": [
      {
        "text": "high-school diploma/GED/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "associate degree preferred",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Rady example requires two experience years; prefers associate degree and three years.",
    "educationSources": [
      "https://jobs.rchsd.org/job/san-diego/reimbursement-specialist-i-reimbursement-service/1717/102243124720",
      "https://www.hfma.org/course/certified-revenue-cycle-representative-crcr/"
    ],
    "durationFacts": [],
    "payNote": "Exact-title national pay unavailable; employer range omitted because pay-period unit is unverified.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "riskmanager": {
    "educationContexts": [
      {
        "text": "business/insurance/clinical/medicine/law backgrounds",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Multiple routes; HRM courses are not the experience-based CPHRM credential.",
    "educationSources": [
      "https://www.ashrm.org/about/hrm_overview",
      "https://www.ashrm.org/education/hrm-core",
      "https://www.ashrm.org/education/hrm-certificate-program-modules",
      "https://www.aha.org/career-resources/certification-center/cphrm"
    ],
    "durationFacts": [],
    "payNote": "Broad healthcare-management context only; not risk-specialty or starting pay.",
    "pay": [
      {
        "value": 123860,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical and Health Services Managers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
        "sources": [
          "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "unitcoordinator": {
    "educationContexts": [
      {
        "text": "high-school diploma/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Mayo employer example; college/HUC preparation or certification preferred, not universal.",
    "educationSources": [
      "https://nahuc.org/wp-content/uploads/2026/01/NAHUC-Exam-Candidate-Handbook-Revised-01-23-2026-.pdf",
      "https://nahuc.org/education/health-unit-coordinator-education-programs/",
      "https://jobs.mayoclinic.org/job/mankato/health-unit-coordinator-huc/33647/101446304752"
    ],
    "durationFacts": [],
    "payNote": "Broader clerical category, not unit-coordinator-only or starting pay.",
    "pay": [
      {
        "value": 45930,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Secretaries and Administrative Assistants",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm",
        "sources": [
          "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "utilizationmanager": {
    "educationContexts": [
      {
        "text": "BSN required in Duke example",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "BSN preferred in UNC example",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Duke requires three recent relevant-experience years; UNC requires two RN years.",
    "educationSources": [
      "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5279",
      "https://jobs.unchealthcare.org/jobs/17639347-utilization-manager-rn"
    ],
    "durationFacts": [],
    "payNote": "No exact-title wage; related employer and manager-category wages not transferred.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "utilizationreviewmanager": {
    "educationContexts": [
      {
        "text": "nursing bachelor’s degree or stated substitution",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Contra Costa example also requires California RN license, relevant RN and supervisory experience.",
    "educationSources": [
      "https://www.governmentjobs.com/careers/contracosta/classspecs/4503"
    ],
    "durationFacts": [],
    "payNote": "Two distinct employer scales, not reconciled offers, national or entry pay; reference year unstated.",
    "pay": [
      {
        "value": null,
        "low": 202840.68,
        "high": 246554.12,
        "currency": "USD",
        "unit": "year",
        "statistic": "published range",
        "date": null,
        "geography": "Contra Costa, CA",
        "occupation": "Utilization Review Manager class scale",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
        "sources": [
          "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
          "https://www.governmentjobs.com/careers/contracosta/jobs/newprint/4971627",
          "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": null,
        "low": 195039.12,
        "high": 237071.27,
        "currency": "USD",
        "unit": "year",
        "statistic": "advertised range",
        "date": null,
        "geography": "Contra Costa, CA",
        "occupation": "Utilization Review Manager recruitment",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
        "sources": [
          "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
          "https://www.governmentjobs.com/careers/contracosta/jobs/newprint/4971627",
          "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "behavioraldisordercounselor": {
    "educationContexts": [
      {
        "text": "bachelor’s degree typical",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "high school through graduate education varies",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Job and jurisdiction determine requirements; mental-health counseling differs.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
      "https://nbcc.org/licensure"
    ],
    "durationFacts": [],
    "payNote": "Combined counselor group, not behavioral-disorder-only or starting pay.",
    "pay": [
      {
        "value": 59350,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Substance Abuse, Behavioral Disorder, and Mental Health Counselors",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "biomedicalclinicalengineer": {
    "educationContexts": [
      {
        "text": "bachelor’s degree in biomedical engineering/bioengineering/related engineering",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate study for some positions",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Clinical engineering can add specialized study and supervised experience.",
    "educationSources": [
      "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm",
      "https://accenet.org/about/Pages/ClinicalEngineer.aspx"
    ],
    "durationFacts": [],
    "payNote": "Broad engineering category; not separate hospital-clinical-engineer pay. Percentiles in full prose are not starting wages.",
    "pay": [
      {
        "value": 109370,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Bioengineers and Biomedical Engineers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm",
        "sources": [
          "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "biomedicalclinicaltechnician": {
    "educationContexts": [
      {
        "text": "associate degree or certificate in biomedical technology/related field",
        "levels": [
          "certificate",
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Other routes include apprenticeship, military education and relevant experience.",
    "educationSources": [
      "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm"
    ],
    "durationFacts": [],
    "payNote": "Closest broad benchmark; not a distinct credential or laboratory-technician salary. Full prose also has percentiles.",
    "pay": [
      {
        "value": 61660,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Equipment Repairers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm",
        "sources": [
          "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "clinicalsimulatortechnician": {
    "educationContexts": [
      {
        "text": "high-school graduation/equivalent in Missouri State example",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor’s preferred in RFU example",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Missouri State prefers three relevant-experience years; RFU offers paid training.",
    "educationSources": [
      "https://rfums-bigtree.s3.amazonaws.com/files/resources/working-copy-of-simulation-technician-workbook.pdf",
      "https://www.rosalindfranklin.edu/academics/interprofessional-institute/healthcare-simulation/simulation-technician-program/",
      "https://www.missouristate.edu/Human/JobDescriptions/5190.htm"
    ],
    "durationFacts": [],
    "payNote": "Exact-title wage unavailable; RFU contractor example has no health insurance/benefits.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "centralservicemanager": {
    "educationContexts": [
      {
        "text": "technical education and supervised practice",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Leadership builds on sterile-processing experience; optional leadership course is not universal.",
    "educationSources": [
      "https://myhspa.org/education/training-courses/"
    ],
    "durationFacts": [],
    "payNote": "No manager wage supplied; technician/preparer wages cannot be substituted.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "centralserviceorsterileprocessingtechnician": {
    "educationContexts": [
      {
        "text": "high-school diploma/equivalent",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "sterile-processing certificate programs",
        "levels": [
          "certificate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broader preparer occupation has moderate-term workplace training; certification distinct.",
    "educationSources": [
      "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
      "https://myhspa.org/certification/certification-overview/certified-registered-central-service-technician-crcst/"
    ],
    "durationFacts": [],
    "payNote": "Broader equipment-preparer group, not sterile-processing-only or starting pay.",
    "pay": [
      {
        "value": 47700,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Equipment Preparers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
        "sources": [
          "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
          "https://www.onetonline.org/link/summary/31-9093.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "communityhealthworker": {
    "educationContexts": [
      {
        "text": "high-school diploma typical; some employers seek additional education",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Kansas program has both 100 instructional and 60 service-learning hours; neither component alone is total training or years after high school. Other programs differ.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
      "https://kschw.org/education/"
    ],
    "durationFacts": [
      {
        "min": 100,
        "max": 100,
        "unit": "hour",
        "start_point": "instruction",
        "condition": "Kansas CHW Coalition example: 100 instruction hours PLUS 60 service-learning hours; cumulative components, not alternative routes",
        "quote": "100 hours of instruction and 60 hours of service learning",
        "kind": "instruction_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 60,
        "max": 60,
        "unit": "hour",
        "start_point": "service learning",
        "condition": "Same Kansas example: 60 service-learning hours PLUS 100 instruction hours; cumulative components, not alternative routes",
        "quote": "100 hours of instruction and 60 hours of service learning",
        "kind": "service_learning_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "National occupation median, not starting/Kansas pay. Full prose also contains wage percentiles.",
    "pay": [
      {
        "value": 51850,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Community Health Workers",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dietarymanager": {
    "educationContexts": [
      {
        "text": "ANFP-approved foodservice-manager program",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying degrees or coursework/experience alternatives",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Pathway I is one CDM examination route with BOTH minimum 120 classroom and 150 field hours; schools may require more. Neither component is total post-high-school preparation.",
    "educationSources": [
      "https://www.anfponline.org/become-a-cdm/anfp-approved-programs",
      "https://www.cbdmonline.org/get-certified/eligibility"
    ],
    "durationFacts": [
      {
        "min": 120,
        "max": null,
        "unit": "hour",
        "start_point": "classroom",
        "condition": "ANFP Pathway I: minimum 120 classroom hours PLUS minimum 150 field hours; cumulative components, not alternative routes",
        "quote": "at least **120 classroom hours and 150 field-experience hours**",
        "kind": "classroom_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      },
      {
        "min": 150,
        "max": null,
        "unit": "hour",
        "start_point": "field experience",
        "condition": "Same Pathway I: minimum 150 field hours PLUS minimum 120 classroom hours; cumulative components, not alternative routes",
        "quote": "at least **120 classroom hours and 150 field-experience hours**",
        "kind": "field_experience_component",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Food-service manager group includes other industries; not dietary-manager/CDM-only or starting pay.",
    "pay": [
      {
        "value": 69390,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Food Service Managers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/management/food-service-managers.htm",
        "sources": [
          "https://www.bls.gov/ooh/management/food-service-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "dietaryaide": {
    "educationContexts": [
      {
        "text": "no specific education requirement in Kaiser example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Kaiser requires six food-service-experience months; not a national route.",
    "educationSources": [
      "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
      "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/",
      "https://www.eatrightpro.org/acend/students-and-advancing-education/professional-information-and-scholarships/faqs-about-careers-in-dietetics"
    ],
    "durationFacts": [],
    "payNote": "Employer-local hourly ranges, not national/entry pay; do not annualize. BILH page undated.",
    "pay": [
      {
        "value": null,
        "low": 27.22,
        "high": 30.03,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": "2026",
        "geography": "Riverside, CA",
        "occupation": "Dietary Aide: Kaiser",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
        "sources": [
          "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
          "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": null,
        "low": 17,
        "high": 22.88,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": null,
        "geography": "Cambridge, MA",
        "occupation": "Dietary Aide: BILH",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
        "sources": [
          "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
          "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "environmentalservices": {
    "educationContexts": [
      {
        "text": "varied preparation; employer specifies requirements",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Environmental Services is a department label; compare frontline versus director roles.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/37-2012.00"
    ],
    "durationFacts": [],
    "payNote": "Broad cleaners group includes non-healthcare work; not EVS-specific, department-wide or starting pay.",
    "pay": [
      {
        "value": 17.07,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "hour",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Maids and Housekeeping Cleaners",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/37-2012.00",
        "sources": [
          "https://www.onetonline.org/link/summary/37-2012.00"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "facilitiesmanager": {
    "educationContexts": [
      {
        "text": "bachelor’s degree typical",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "some enter with high-school diploma",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Related experience typical; generally not a first role after graduation.",
    "educationSources": [
      "https://www.ashe.org/core-competency-framework",
      "https://www.aha.org/career-resources/certification-center/chfm",
      "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
    ],
    "durationFacts": [],
    "payNote": "Exact facilities occupation across industries. Healthcare/social-assistance subset $98,190 is separate; not CHFM-only or starting pay.",
    "pay": [
      {
        "value": 106660,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Facilities Managers",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/management/administrative-services-managers.htm",
        "sources": [
          "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "healthcareeconomist": {
    "educationContexts": [
      {
        "text": "master’s typical for economists",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor’s for some government roles",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "PhD for some positions",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broad economist pathways; not identical requirements for every healthcare employer.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
      "https://www.ispor.org/heor-resources/heor-competencies-framework",
      "https://www.ashecon.org/category/membership/careers-in-health-economics/",
      "https://www.ashecon.org/membership/careers-in-health-economists-economic-consulting/",
      "https://www.ashecon.org/teaching-materials-repository/"
    ],
    "durationFacts": [],
    "payNote": "Economist-wide median, not healthcare-specialty or starting pay.",
    "pay": [
      {
        "value": 124720,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Economists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
          "https://www.ashecon.org/newsletter/newsletter-issue-20191/careers-in-health-economics-schools-of-public-health/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "maintenanceengineer": {
    "educationContexts": [
      {
        "text": "high-school completion",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "apprenticeships or technical programs",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Lake Chelan skilled-role example requires three maintenance-experience years plus trade training/experience.",
    "educationSources": [
      "https://lakechelanhealth.org/wp-content/uploads/2025/05/Job-Description-Maintenance-Engineer-May-2025-signed.pdf",
      "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader maintenance category across industries; not hospital-title or starting pay.",
    "pay": [
      {
        "value": 49590,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "General Maintenance and Repair Workers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm",
        "sources": [
          "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "industrialhygienist": {
    "educationContexts": [
      {
        "text": "bachelor’s degree typical for broader safety-specialist occupation",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate study possible",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Science/engineering foundation; technician and professional roles differ.",
    "educationSources": [
      "https://www.aiha.org/ih-careers/discover-industrial-hygiene",
      "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader safety-specialist occupation, not industrial-hygienist-only or starting pay.",
    "pay": [
      {
        "value": 90150,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Occupational Health and Safety Specialists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "interpreter": {
    "educationContexts": [
      {
        "text": "bachelor’s typical for broader occupation",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "high-school diploma/equivalent for CCHI eligibility",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "CCHI also requires age18+, language proficiency and training; not universal job qualification.",
    "educationSources": [
      "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
      "https://cchicertification.org/certifications/eligibility/",
      "https://cchicertification.org/certifications/eligibility/interpreter-training/"
    ],
    "durationFacts": [
      {
        "min": 40,
        "max": null,
        "unit": "hour",
        "start_point": "healthcare interpreter training",
        "condition": "CCHI certification prerequisite minimum; HS/equivalent, age18+ and language proficiency also required",
        "quote": "complete at least 40 hours of healthcare interpreter training",
        "kind": "credential_instruction_minimum",
        "max_exclusive": false,
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "payNote": "Combined interpreters/translators across industries, not healthcare-only or starting pay.",
    "pay": [
      {
        "value": 60170,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Interpreters and Translators",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
        "sources": [
          "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "materialsmanager": {
    "educationContexts": [
      {
        "text": "bachelor’s degree typical in purchasing occupations",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Purchasing managers typically need several related-experience years; broad guidance, not universal.",
    "educationSources": [
      "https://www.ahrmm.org/education/academy",
      "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
      "https://www.aha.org/career-resources/certification-center/cmrp",
      "https://www.ahrmm.org/education/fundamentals",
      "https://www.ahrmm.org/resources/career-center/professional-development-matrix"
    ],
    "durationFacts": [],
    "payNote": "Purchasing managers across industries, not healthcare-materials-only or first-job pay.",
    "pay": [
      {
        "value": 148080,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Purchasing Managers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
        "sources": [
          "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
          "https://www.ahrmm.org/resources/career-center"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "patientnavigator": {
    "educationContexts": [
      {
        "text": "nursing route for nurse navigator",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "social-work route for social-work navigator",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "nonclinical navigation training",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Underlying profession determines preparation; a navigation course does not replace a clinical degree.",
    "educationSources": [
      "https://www.accc-cancer.org/education-and-resources/practice-management-operations/fundamentals/comprehensive-care/patient-navigation",
      "https://www.cancer.org/health-care-professionals/resources-for-professionals/patient-navigator-training.html"
    ],
    "durationFacts": [],
    "payNote": "No single wage represents these differently qualified roles.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "telehealthpresenter": {
    "educationContexts": [
      {
        "text": "healthcare education/experience combinations in VA example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "VA full-performance grade adds experience; AHEC course is supplemental training.",
    "educationSources": [
      "https://www.usajobs.gov/job/887355000",
      "https://www.scahec.net/learn/programs/2985"
    ],
    "durationFacts": [],
    "payNote": "One local broader technician role across GS-5–6; not national, exact presenter or starting pay. Year unstated.",
    "pay": [
      {
        "value": null,
        "low": 40736,
        "high": 59031,
        "currency": "USD",
        "unit": "year",
        "statistic": "advertised range",
        "date": null,
        "geography": "La Crosse, WI",
        "occupation": "VA technician, GS-5–6",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.usajobs.gov/job/887355000",
        "sources": [
          "https://www.usajobs.gov/job/887355000"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "transporttechnician": {
    "educationContexts": [
      {
        "text": "high-school diploma/equivalent preferred in MetroHealth example",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Evergreen emphasizes transport knowledge and interpersonal skills; examples are not universal.",
    "educationSources": [
      "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk",
      "https://careers.metrohealth.org/search/jobdetails/patient-transporter-patient-transporters-40hrs-biweekly-dayeve/40d616cc-f695-4053-ba55-5b224c51cc85"
    ],
    "durationFacts": [],
    "payNote": "September 30, 2026 employer posting; not national/starting pay; no annualization of part-time rate.",
    "pay": [
      {
        "value": null,
        "low": 24.27,
        "high": 37.22,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": "2026",
        "geography": "Kirkland, WA",
        "occupation": "Patient Transport Technician",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk",
        "sources": [
          "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "substanceabusecounselor": {
    "educationContexts": [
      {
        "text": "bachelor’s typical",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s/graduate preparation for specified advanced routes",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Requirements vary by job/state; Kansas licensure has coursework, examination and supervised-experience conditions.",
    "educationSources": [
      "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
      "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_066_0000_article/065_066_0010_section/065_066_0010_k/"
    ],
    "durationFacts": [],
    "payNote": "Combined counselor group, not substance-abuse-only or starting pay.",
    "pay": [
      {
        "value": 59350,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Substance Abuse, Behavioral Disorder, and Mental Health Counselors",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
        "sources": [
          "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "biochemist": {
    "educationContexts": [
      {
        "text": "bachelor’s for some entry laboratory roles",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "PhD for independent research/development",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Some scientists also undertake postdoctoral research.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
      "https://www.asbmb.org/education/accreditation"
    ],
    "durationFacts": [],
    "payNote": "Combined biochemist/biophysicist group; not healthcare-only, bachelor-support or starting pay. Full prose also has percentiles.",
    "pay": [
      {
        "value": 127410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biochemists and Biophysicists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "bioinformaticsassociate": {
    "educationContexts": [
      {
        "text": "doctorate plus research experience",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s plus additional experience",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "equivalent accomplishment",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Historical CUNY alternatives, not universal; associate job title does not imply associate degree.",
    "educationSources": [
      "https://www.rfcuny.org/careers/Print/MD-2412-006605",
      "https://www.ncbi.nlm.nih.gov/guide/training-tutorials/?locale=en"
    ],
    "durationFacts": [],
    "payNote": "O*NET denominator is Biological Scientists, All Other—not bioinformatics associates or entry pay.",
    "pay": [
      {
        "value": 98920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Scientists, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://sbmi.uth.edu/departments/bism.htm",
        "sources": [
          "https://sbmi.uth.edu/departments/bism.htm",
          "https://www.onetonline.org/link/summary/19-1029.01"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "bioinformaticsscientist": {
    "educationContexts": [
      {
        "text": "graduate study",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s or PhD for research-scientist roles",
        "levels": [
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Related analysis/programming/technical roles may have different requirements.",
    "educationSources": [
      "https://academic.oup.com/bioinformaticsadvances/article/4/1/vbae166/7903279",
      "https://www.onetonline.org/skills/zone/19-1029.01",
      "https://www.iscb.org/nucleus/education-and-training-resources"
    ],
    "durationFacts": [],
    "payNote": "Broader biological-scientist group; not specialty-specific or starting pay.",
    "pay": [
      {
        "value": 98920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Scientists, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/19-1029.01",
        "sources": [
          "https://www.onetonline.org/link/summary/19-1029.01"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "bioinformaticsspecialist": {
    "educationContexts": [
      {
        "text": "master’s in bioinformatics/related field",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "MSK employer example only; course certificate is not equivalent to a graduate degree.",
    "educationSources": [
      "https://www.mskcc.org/research-areas/labs/kenneth-offit/bioinformatics-specialist",
      "https://datascience.nih.gov/twice/training-resources"
    ],
    "durationFacts": [],
    "payNote": "Broader biological-scientist group, not specialist-only or starting pay; MSK provides no pay range.",
    "pay": [
      {
        "value": 98920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Scientists, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.mskcc.org/research-areas/labs/kenneth-offit/bioinformatics-specialist",
        "sources": [
          "https://www.mskcc.org/research-areas/labs/kenneth-offit/bioinformatics-specialist",
          "https://www.onetonline.org/link/summary/19-1029.01"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "biomedicalchemist": {
    "educationContexts": [
      {
        "text": "bachelor’s in chemistry/related field",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s or PhD for some research",
        "levels": [
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broad chemistry guidance; pharmaceutical-research advanced-degree emphasis is not universal.",
    "educationSources": [
      "https://www.acs.org/careers/chemical-sciences/fields/medicinal-chemistry-pharmaceuticals.html",
      "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm"
    ],
    "durationFacts": [],
    "payNote": "Chemists-only occupational comparison, not biomedical-chemist-specific or entry pay.",
    "pay": [
      {
        "value": 91240,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Chemists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "biostatistician": {
    "educationContexts": [
      {
        "text": "master’s in statistics/related field typical",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor’s for some entry positions",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "PhD for advanced methods research",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Program examples do not mandate a particular school.",
    "educationSources": [
      "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
      "https://hsph.harvard.edu/program/sm-biostatistics/",
      "https://hsph.harvard.edu/program/phd-biostatistics/"
    ],
    "durationFacts": [],
    "payNote": "Statisticians-wide, not biostatistician-specific or starting pay. Full prose also has percentiles.",
    "pay": [
      {
        "value": 105650,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Statisticians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
        "sources": [
          "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "biotechnicianassistant": {
    "educationContexts": [
      {
        "text": "bachelor’s typical for biological technicians",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "less formal education plus laboratory experience for some jobs",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Broader occupation guidance, not universal for assistant titles.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader biological-technician group, not exact assistant/production role or entry pay.",
    "pay": [
      {
        "value": 57510,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "cellbiologist": {
    "educationContexts": [
      {
        "text": "bachelor’s/master’s for some related entry roles",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "PhD for related independent research",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Related biochemistry/biophysics preparation is context, not universal cell-biology rule.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
      "https://www.ascb.org/career-development/"
    ],
    "durationFacts": [],
    "payNote": "Related-field comparison only, not a classification or exact Cell Biologist salary.",
    "pay": [
      {
        "value": 127410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biochemists and Biophysicists",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicaldatamanagementassociateconsultant": {
    "educationContexts": [
      {
        "text": "bachelor’s for IU graduate-certificate admission",
        "levels": [
          "certificate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "undergraduate degree/equivalent in ICON example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "ICON experienced-consultant example also requires five relevant-industry years; associate title is not a degree.",
    "educationSources": [
      "https://online.iu.edu/degrees/clinical-informatics-graduate.html",
      "https://careers.iconplc.com/job/clinical-data-standards-consultant-in-germany-frankfurt-jid-51759"
    ],
    "durationFacts": [],
    "payNote": "No combined/exact-title salary; Data Scientists denominator is not transferred.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicalpharmacologist": {
    "educationContexts": [
      {
        "text": "physician/pharmacist/research-scientist pathways differ",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "doctoral study typical for broader medical scientists",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Jefferson fellowship is a postgraduate program example, not universal.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
      "https://www.jefferson.edu/academics/colleges-schools-institutes/skmc/departments/pharmacology/programs/fellowship.html"
    ],
    "durationFacts": [],
    "payNote": "Broader medical-scientist occupation, not clinical-pharmacologist-only or starting pay.",
    "pay": [
      {
        "value": 103410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Scientists, Except Epidemiologists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "clinicaltrialsmonitor": {
    "educationContexts": [
      {
        "text": "nursing or related-science educational route in Emory example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Emory requires three clinical-research years including one monitoring/complex-trial year.",
    "educationSources": [
      "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22",
      "https://acrpnet.org/2024/06/24/spotlight-on-the-clinical-research-associate-career-pathway-and-resources"
    ],
    "durationFacts": [],
    "payNote": "Employer classification minimum, not national/starting pay; wage year unstated.",
    "pay": [
      {
        "value": 64100,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "range minimum",
        "date": null,
        "geography": "Emory employer",
        "occupation": "Emory SE22 Clinical Trials Monitor",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22",
        "sources": [
          "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "clinicaltrialsresearchassociate": {
    "educationContexts": [
      {
        "text": "health/science bachelor’s in Medpace example",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Medpace also requires two coordinator-experience years; not universal.",
    "educationSources": [
      "https://acrpnet.org/2024/06/24/spotlight-on-the-clinical-research-associate-career-pathway-and-resources",
      "https://careers.medpace.com/jobs/11849/job"
    ],
    "durationFacts": [],
    "payNote": "Indexed San Francisco employer range; direct page 403. Pay period/reference year unstated; do not infer annual unit.",
    "pay": [
      {
        "value": null,
        "low": 60000,
        "high": 140000,
        "currency": "USD",
        "unit": null,
        "statistic": "target salary range",
        "date": null,
        "geography": "San Francisco, CA",
        "occupation": "Medpace transition CRA",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.medpace.com/jobs/11849/job",
        "sources": [
          "https://careers.medpace.com/jobs/11849/job"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "clinicaltrialsresearchcoordinator": {
    "educationContexts": [
      {
        "text": "bachelor’s commonly associated",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "nursing education/license for research nurse",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Life-sciences/public-health/related study plus experience and site training; requirements vary.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/11-9121.01",
      "https://acrpnet.org/certification/crc-certification"
    ],
    "durationFacts": [],
    "payNote": "Natural Sciences Managers denominator would mislead for new coordinators; no numeric salary transferred.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "geneticist": {
    "educationContexts": [
      {
        "text": "undergraduate genetics/biology foundation",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "PhD for research",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "MD/DO/equivalent plus residency for physician route",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "qualifying doctorate plus laboratory specialty training",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Genetic counseling is a separate master’s route; research PhD is not physician qualification.",
    "educationSources": [
      "https://www.genome.gov/careers-in-genomics",
      "https://www.ashg.org/wp-content/uploads/2023/04/Discover-Genetic-Career-Paths-in-Genetics-factsheet.pdf",
      "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
      "https://www.abmgg.org/initial-certification/certification-pathways/",
      "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader biological-scientist group; not geneticist-specific or physician/counselor/entry pay.",
    "pay": [
      {
        "value": 98920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Scientists, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/19-1029.03",
        "sources": [
          "https://www.onetonline.org/link/summary/19-1029.03"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "laboratoryassistantgenetics": {
    "educationContexts": [
      {
        "text": "high-school diploma in Natera example",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "science degree preferred",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Stanford indexed example offers training; not universal across genetics labs.",
    "educationSources": [
      "https://job-boards.greenhouse.io/natera/jobs/6190703004",
      "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location"
    ],
    "durationFacts": [],
    "payNote": "Stanford indexed Sept30,2026 local range; confirm terms. Broader Biological Technicians $57,510 context also appears in full prose, not exact assistant pay.",
    "pay": [
      {
        "value": null,
        "low": 30.65,
        "high": 37,
        "currency": "USD",
        "unit": "hour",
        "statistic": "advertised range",
        "date": "2026",
        "geography": "Stanford, CA",
        "occupation": "Stanford Laboratory Assistant I",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location",
        "sources": [
          "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location",
          "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "laboratorytechnician": {
    "educationContexts": [
      {
        "text": "bachelor’s typical for broader biological technicians",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "less formal education plus experience for some jobs",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Actual research roles may use certificate/associate/bachelor routes; no universal degree rule.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader research-support comparison, not exact title or clinical diagnostic technicians; not starting pay.",
    "pay": [
      {
        "value": 57510,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Technicians",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "medicaleditorwriter": {
    "educationContexts": [
      {
        "text": "science/healthcare/writing/editing backgrounds",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "advanced degrees common in some parts",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "No universal degree requirement; portfolios and supervised revision help.",
    "educationSources": [
      "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
      "https://info.amwa.org/a-comprehensive-guide-to-medical-editing"
    ],
    "durationFacts": [],
    "payNote": "Two broad categories outside medicine; neither is medical-communication-specific or entry pay. Freelance revenue differs.",
    "pay": [
      {
        "value": 90390,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Technical Writers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
        "sources": [
          "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
          "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
          "https://www.bls.gov/ooh/media-and-communication/editors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": 77920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Editors",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
        "sources": [
          "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
          "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
          "https://www.bls.gov/ooh/media-and-communication/editors.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "microbiologist": {
    "educationContexts": [
      {
        "text": "bachelor’s in microbiology/related subject",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s or PhD preferred by some employers",
        "levels": [
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Related associate-level technician work is not every microbiologist job.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm",
      "https://asm.org/articles/2018/november/careers-in-microbiology-and-the-microbial-sciences",
      "https://asm.org/articles/2023/march/how-to-become-certified-in-the-clinical-microbiolo"
    ],
    "durationFacts": [],
    "payNote": "National occupation-wide median, not clinical lab technicians, Kansas or starting pay. Full prose also has percentiles.",
    "pay": [
      {
        "value": 87990,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Microbiologists",
        "scope": "exact",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": true,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "molecularbiologist": {
    "educationContexts": [
      {
        "text": "bachelor’s/master’s for support or some scientific roles",
        "levels": [
          "bachelor",
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "doctoral training for independent leadership",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Further research experience often needed; program length depends on role/program.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/19-1029.02",
      "https://www.asbmb.org/getmedia/f7c551d5-682e-44b1-a7a3-0cb3bcef9eac/asbmb-career-brochure-2017.pdf",
      "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader biological-scientist group, not separately measured molecular-biologist or starting pay.",
    "pay": [
      {
        "value": 98920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Scientists, All Other",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/19-1029.02",
        "sources": [
          "https://www.onetonline.org/link/summary/19-1029.02"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pharmaceuticalclinicalprojectmanager": {
    "educationContexts": [
      {
        "text": "biology/health/life-science bachelor’s in employer examples",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Lilly requires four industry-experience years; IQVIA five research years including project management.",
    "educationSources": [
      "https://lilly.wd115.myworkdayjobs.com/LLY/job/ExploR-D-Pharma-Project-Manager--EPPM-_R-110060",
      "https://jobs.iqvia.com/fr/jobs/R1544882-0"
    ],
    "durationFacts": [],
    "payNote": "IQVIA U.S. employer annualized base range; indexed only/direct403, experienced candidates; reference year unstated.",
    "pay": [
      {
        "value": null,
        "low": 93100,
        "high": 232800,
        "currency": "USD",
        "unit": "year",
        "statistic": "annualized base range",
        "date": null,
        "geography": "US employer",
        "occupation": "IQVIA Clinical Project Manager",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://jobs.iqvia.com/fr/jobs/R1544882-0",
        "sources": [
          "https://jobs.iqvia.com/fr/jobs/R1544882-0"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pharmaceuticalsalesrepresentative": {
    "educationContexts": [
      {
        "text": "at least bachelor’s typically for scientific/technical sales",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Requirements vary; employer product/conduct training continues after hiring.",
    "educationSources": [
      "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
      "https://cdn.aglty.io/phrma/global/resources/import/pdfs/PhRMA%20Code%20-%20Final.pdf"
    ],
    "durationFacts": [],
    "payNote": "Broad technical/scientific sales group, not pharmaceutical-only; commonly salary plus commission/bonuses, not guaranteed base or starting pay.",
    "pay": [
      {
        "value": 104920,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Technical/Scientific Wholesale and Manufacturing Sales Representatives",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
        "sources": [
          "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pharmaceuticalscientist": {
    "educationContexts": [
      {
        "text": "bachelor’s-level laboratory opportunities",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate/professional education for further roles",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "PhD/PharmD not universal; preparation follows responsibility.",
    "educationSources": [
      "https://web.uri.edu/pharmacy/academics/bsps/careers/",
      "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm"
    ],
    "durationFacts": [],
    "payNote": "Chemists comparison, not pharmaceutical-scientist-specific. AAPS respondent average is not a national median/entry wage.",
    "pay": [
      {
        "value": 91240,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Chemists",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
          "https://www.aaps.org/aaps/news/media/aaps-salary-survey-2026"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "pharmacologist": {
    "educationContexts": [
      {
        "text": "chemistry/biology/biochemistry foundation",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate research, often PhD for advanced roles",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Postdoctoral research may precede independent work; not physician/pharmacist clinical qualification.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
      "https://lsom.uthscsa.edu/physiology/education/phd/future-careers/"
    ],
    "durationFacts": [],
    "payNote": "Broader medical-scientist category, not pharmacologist-specific or starting pay/stipend.",
    "pay": [
      {
        "value": 103410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Scientists, Except Epidemiologists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "productsafetyassociatescientist": {
    "educationContexts": [
      {
        "text": "several scientific/healthcare backgrounds in Acadia senior example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Acadia requires seven relevant-experience years; not entry-level/universal doctorate requirement.",
    "educationSources": [
      "https://acadia.com/en-us/careers/job-board/8815369002",
      "https://www.diaglobal.org/en/resources/areas-of-interest/clinical-safety-and-pharmacovigilance"
    ],
    "durationFacts": [],
    "payNote": "Oct1,2026 senior employer salary range; pay period unstated in prose, not associate starting/national pay. Bonus/equity separate.",
    "pay": [
      {
        "value": null,
        "low": 145000,
        "high": 181700,
        "currency": "USD",
        "unit": null,
        "statistic": "salary range",
        "date": "2026",
        "geography": "US employer",
        "occupation": "Acadia Senior Medical Safety Scientist",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://acadia.com/en-us/careers/job-board/8815369002",
        "sources": [
          "https://acadia.com/en-us/careers/job-board/8815369002"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "processdevelopmentassociatescientist": {
    "educationContexts": [
      {
        "text": "associate job: bachelor’s, or associate plus experience, or HS/GED plus experience",
        "levels": [
          "high-school",
          "associate",
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "scientist job: doctorate, or master’s/bachelor’s plus experience",
        "levels": [
          "bachelor",
          "master",
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Amgen alternatives: associate+2 or HS+4 experience years; scientist master’s+2 or bachelor’s+4. Not universal.",
    "educationSources": [
      "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
      "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440",
      "https://btec.ncsu.edu/academic/"
    ],
    "durationFacts": [],
    "payNote": "Distinct Cambridge employer roles, Oct2026; no promotion premium, national median or starting salary inferred.",
    "pay": [
      {
        "value": null,
        "low": 74503.35,
        "high": 100798.65,
        "currency": "USD",
        "unit": "year",
        "statistic": "expected annual base range",
        "date": "2026",
        "geography": "Cambridge, MA",
        "occupation": "Amgen Process Development Associate",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
        "sources": [
          "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
          "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      },
      {
        "value": null,
        "low": 111940.75,
        "high": 151449.25,
        "currency": "USD",
        "unit": "year",
        "statistic": "expected annual base range",
        "date": "2026",
        "geography": "Cambridge, MA",
        "occupation": "Amgen Process Development Scientist",
        "scope": "employer",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
        "sources": [
          "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
          "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "processingtechnician": {
    "educationContexts": [
      {
        "text": "high-school completion/equivalent in two employer examples",
        "levels": [
          "high-school"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Sterile-technique/cleanroom/manufacturing experience preferred; product-specific training rules differ.",
    "educationSources": [
      "https://jobs.k-12.ohiomeansjobs.applygovt.com/JobDetail.aspx?descriptiontype=long&jobid=6929207633&saved=false&sq=cn%3DAxoGen%252c%2BInc%26nosal%3Dtrue%26pg%3D1",
      "https://epicurpharma.com/wp-content/uploads/2024/12/Aseptic-Processing-Technician-Epicur.pdf",
      "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-L/part-1271/subpart-D/section-1271.170",
      "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-211/subpart-B/section-211.25"
    ],
    "durationFacts": [],
    "payNote": "No defensible exact-title wage; employer evidence lacks usable pay, unrelated sterile-processing wages not substituted.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "qualityassurancetechnician": {
    "educationContexts": [
      {
        "text": "associate degree or transferable experience in Capstan example",
        "levels": [
          "associate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Also requires three ClassIII-device-manufacturing years; experienced example not universal.",
    "educationSources": [
      "https://jobs.lever.co/capstan-medical/1575b308-2f7b-4d90-9e32-f1f7f965070e",
      "https://btec.ncsu.edu/academic/"
    ],
    "durationFacts": [],
    "payNote": "Exact-title wage unestablished; NCBiotech figure excluded for missing wage year/methodology.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "qualitycontroltechnician": {
    "educationContexts": [
      {
        "text": "biological-science bachelor’s or equivalent education/GMP experience",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Corning TechnicianII example also requires two related laboratory-experience years; not universal.",
    "educationSources": [
      "https://corningjobs.corning.com/job/Durham-Quality-Control-Technician-II-NC-27712/1424437400/",
      "https://btec.ncsu.edu/academic/"
    ],
    "durationFacts": [],
    "payNote": "Exact manufacturing-QC wage unestablished; undated/methodologically unspecified NCBiotech figure excluded.",
    "pay": [],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "regulatoryaffairsspecialist": {
    "educationContexts": [
      {
        "text": "bachelor’s often",
        "levels": [
          "bachelor"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate/focused regulatory courses possible",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Relevant product-area experience matters; no universal competence from degree name.",
    "educationSources": [
      "https://www.onetonline.org/link/summary/13-1041.07",
      "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/overview-device-regulation",
      "https://www.raps.org/certify-advance/credentials/rac.html",
      "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm"
    ],
    "durationFacts": [],
    "payNote": "Broader Compliance Officers benchmark, not healthcare-regulatory-specialist-specific or starting pay.",
    "pay": [
      {
        "value": 80730,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Compliance Officers",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.onetonline.org/link/summary/13-1041.07",
        "sources": [
          "https://www.onetonline.org/link/summary/13-1041.07",
          "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  },
  "researchassistant": {
    "educationContexts": [
      {
        "text": "college preparation or equivalent experience in Harvard example",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "recent-graduate NIH postbac route",
        "levels": [],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Employer/program examples, not national rule or required stage.",
    "educationSources": [
      "https://hr.fas.harvard.edu/sites/g/files/omnuum746/files/fas-hr/files/research_assistant_ii-lab-53.pdf",
      "https://www.training.nih.gov/research-training/pb/pb/"
    ],
    "durationFacts": [],
    "payNote": "Biological-technician laboratory context, not all research assistants or entry pay; stipends distinct.",
    "pay": [
      {
        "value": 57510,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Biological Technicians",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "researchscientist": {
    "educationContexts": [
      {
        "text": "doctoral/medical degree typical for broad medical scientists",
        "levels": [
          "doctorate"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "master’s plus experience for some jobs",
        "levels": [
          "master"
        ],
        "roleScope": "unresolved",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Michigan MD/PhD/publication example is advanced, not entry template.",
    "educationSources": [
      "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
      "https://careers.umich.edu/job_detail/282374/associate-research-scientist"
    ],
    "durationFacts": [],
    "payNote": "Broader medical-scientist figures, not Research Scientist-only or starting pay; fellowships/employment differ.",
    "pay": [
      {
        "value": 103410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Scientists, Except Epidemiologists",
        "scope": "broader-group",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "no-existing-soft-duty"
  },
  "toxicologist": {
    "educationContexts": [
      {
        "text": "associate through doctoral pathways",
        "levels": [
          "associate",
          "doctorate"
        ],
        "roleScope": "related-or-mixed",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "bachelor’s chemistry/biology foundation",
        "levels": [
          "bachelor"
        ],
        "roleScope": "related-or-mixed",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      },
      {
        "text": "graduate study for advanced research",
        "levels": [],
        "roleScope": "related-or-mixed",
        "credentialRole": "unresolved-context",
        "verification": "canonical-extraction-reviewed"
      }
    ],
    "educationNote": "Source: “Two- or four-year graduates may begin in laboratory-assistant, technician or related support roles.” These are related-support pathways, not total preparation durations for a Toxicologist role. Advanced research/leadership often involves graduate study.",
    "educationSources": [
      "https://www.toxicology.org/careers/toxicologist/becomeTox.asp",
      "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
    ],
    "durationFacts": [],
    "payNote": "Biomedical-research comparison only; not toxicologist-specific or entry pay.",
    "pay": [
      {
        "value": 103410,
        "low": null,
        "high": null,
        "currency": "USD",
        "unit": "year",
        "statistic": "median",
        "date": "2025",
        "geography": "US",
        "occupation": "Medical Scientists, Except Epidemiologists",
        "scope": "related",
        "verification": "canonical-extraction-reviewed",
        "comparisonEligible": false,
        "source": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
        "sources": [
          "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
          "https://www.toxicology.org/"
        ],
        "sourceRelationship": "section references; no fresh external verification"
      }
    ],
    "trainingRoutes": [],
    "trainingRouteCoverage": "unknown",
    "dutyCoverage": "existing-partial-soft-duty"
  }
};
export const finderFactsCoverage = {
  "entries": 182,
  "pathwayAppearances": 192,
  "payProfiles": 154,
  "payEstimates": 161,
  "exactMedianProfiles": 47,
  "durationProfiles": 38,
  "durationFacts": 46,
  "totalTimelineProfiles": 1,
  "baselinePartialSoftDuty": 112,
  "baselineNoSoftDuty": 70,
  "sourceURLs": 433,
  "sectionSourceReferences": 674,
  "review": "extraction reviewed against canonical manuscript; not fresh external verification or owner approval"
};
export const finderFactsStatus = "Draft summaries: extraction checked against the career manuscripts, not a fresh check of every external source. Exact medians are available for 47 of 182 titles; most total training times remain unknown.";
