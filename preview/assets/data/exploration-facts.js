// Derived from reviewed Library JSON; identity recorded in QA provenance.
export const explorationFacts = {
  "acupuncturist": {
    "profileId": "acupuncturist",
    "title": "Acupuncturist",
    "contexts": [
      {
        "id": "acupuncturist-context-1",
        "label": "Acupuncturist",
        "roleScope": "Acupuncturist",
        "pay": [
          {
            "id": "acupuncturist-pay-1",
            "displayText": "$76,040 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Acupuncturists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 76040.0,
              "max": 76040.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 76040.0,
              "max": 76040.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-1291.00"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-1291.00",
                "title": "O*NET OnLine — Acupuncturists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "acupuncturist-schooling-1",
            "label": "College prerequisites + SIEAM master’s",
            "roleScope": "Acupuncturist",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Three college years including required prerequisites",
                "min": 3,
                "max": 3,
                "basis": "named program minimum-entry plan",
                "sourceUrls": [
                  "https://sieam.edu/admissions-eligibility"
                ]
              },
              {
                "label": "SIEAM professional master’s with clinical learning",
                "min": 3,
                "max": 3,
                "basis": "named full-time program",
                "sourceUrls": [
                  "https://sieam.edu/masters-of-acupuncture-and-herbal-medicine"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.acahm.org/",
              "https://www.ncbahm.org/certification/nccaom-certification-eligibility/",
              "https://www.ncbahm.org/wp-content/uploads/pdf/NCCAOM_Name_Change_FAQ_2026.pdf",
              "https://www.acahm.org/faqs/",
              "https://sieam.edu/admissions-eligibility",
              "https://sieam.edu/masters-of-acupuncture-and-herbal-medicine"
            ]
          }
        ]
      }
    ]
  },
  "anesthesiologistassistant": {
    "profileId": "anesthesiologistassistant",
    "title": "Anesthesiologist Assistant",
    "contexts": [
      {
        "id": "anesthesiologistassistant-context-1",
        "label": "Anesthesiologist Assistant",
        "roleScope": "Anesthesiologist Assistant",
        "pay": [
          {
            "id": "anesthesiologistassistant-pay-1",
            "displayText": "Colorado Springs: $232,960–$305,427 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time role welcoming applicants without prior experience; relevant experience affects the offer.",
            "geography": "Colorado Springs, Colorado",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 232960.0,
              "max": 305427.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 232960.0,
              "max": 305427.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-04-06",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.joinuchealth.org/jobs/anesthesiologist-assistant-aa-uchealth-colorado-springs-co-advanced-practitioner-111-386445"
            ],
            "sources": [
              {
                "url": "https://www.joinuchealth.org/jobs/anesthesiologist-assistant-aa-uchealth-colorado-springs-co-advanced-practitioner-111-386445",
                "title": "UCHealth — Anesthesiologist Assistant, Colorado Springs, posting ID1095",
                "referenceDateText": "2026-04-06"
              }
            ]
          },
          {
            "id": "anesthesiologistassistant-pay-2",
            "displayText": "Chapel Hill: $116.35–$132.41 per hour.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time, 40-hour role; prior experience preferred.",
            "geography": "Chapel Hill, North Carolina",
            "actualSchedule": "Full-time;40hours/week",
            "raw": {
              "min": 116.35,
              "max": 132.41,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 242008.0,
              "max": 275412.8,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.unchealthcare.org/jobs/14978728-anesthesiology-assistant-anesthesiology-department"
            ],
            "sources": [
              {
                "url": "https://jobs.unchealthcare.org/jobs/14978728-anesthesiology-assistant-anesthesiology-department",
                "title": "UNC Health — Anesthesiology Assistant, Chapel Hill, job146810",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "anesthesiologistassistant-schooling-1",
            "label": "Bachelor’s + Emory assistant program",
            "roleScope": "Anesthesiologist Assistant",
            "approximate": true,
            "years": {
              "min": 6.25,
              "max": 6.25,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s including premedical prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Emory MMSc classroom and clinical program",
                "min": 2.25,
                "max": 2.25,
                "basis": "27 calendar months ÷12",
                "sourceUrls": [
                  "https://med.emory.edu/departments/anesthesiology/education/masters/about/index.html"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.anesthetist.org/about-caas-menu",
              "https://www.anesthetist.org/become-a-caa",
              "https://med.emory.edu/departments/anesthesiology/education/masters/about/index.html",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "artmusicdancetherapists": {
    "profileId": "artmusicdancetherapists",
    "title": "Art/Music/Dance Therapist(s)",
    "contexts": [
      {
        "id": "artmusicdancetherapists-context-1",
        "label": "Art therapy",
        "roleScope": "Art therapy",
        "pay": [
          {
            "id": "artmusicdancetherapists-pay-1",
            "displayText": "Art or dance/movement therapy: $80,168.40–$85,000 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time military-connected clinical role with distinct qualification routes for each modality.",
            "geography": "Washington State",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 80168.4,
              "max": 85000.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80168.4,
              "max": 85000.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-08-07",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://adta.mcjobboard.net/jobs/232462"
            ],
            "sources": [
              {
                "url": "https://adta.mcjobboard.net/jobs/232462",
                "title": "HJF — Creative Arts Therapist(Art or Dance/Movement), ADTA employer posting232462",
                "referenceDateText": "2026-08-07"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "artmusicdancetherapists-schooling-1",
            "label": "Bachelor’s + art-therapy master’s",
            "roleScope": "Art therapy",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Relevant bachelor’s preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Drexel full-time art-therapy program",
                "min": 2,
                "max": 2,
                "basis": "program example",
                "sourceUrls": [
                  "https://drexel.edu/cnhp/academics/departments/Creative-Arts-Therapies/",
                  "https://drexel.edu/cnhp/academics/graduate/ma-art-therapy-counseling/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://arttherapy.org/becoming-art-therapist/",
              "https://drexel.edu/cnhp/academics/departments/Creative-Arts-Therapies/",
              "https://drexel.edu/cnhp/academics/graduate/ma-art-therapy-counseling/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "artmusicdancetherapists-context-2",
        "label": "Music therapy",
        "roleScope": "Music therapy",
        "pay": [
          {
            "id": "artmusicdancetherapists-pay-3-clinical",
            "displayText": "$35–$40 per clinical hour",
            "label": "Hourly pay component",
            "comparisonEligible": false,
            "statistic": "advertised-component-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Part-time employee rates; full-time employer salary range $44,000–$57,000/year.",
            "geography": "Eastern Massachusetts",
            "actualSchedule": "Part-time employee;clinical and administrative hours have different rates",
            "raw": {
              "min": 35,
              "max": 40,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": null,
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/"
            ],
            "sources": [
              {
                "url": "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/",
                "title": "Roman Music Therapy Services — Music Therapist(Part-Time&Full-Time)",
                "referenceDateText": null
              }
            ]
          },
          {
            "id": "artmusicdancetherapists-pay-3-administrative",
            "displayText": "$20 per administrative or training hour",
            "label": "Hourly pay component",
            "comparisonEligible": false,
            "statistic": "advertised-component-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Part-time employee rates; full-time employer salary range $44,000–$57,000/year.",
            "geography": "Eastern Massachusetts",
            "actualSchedule": "Part-time employee;administrative/training hours only",
            "raw": {
              "min": 20,
              "max": 20,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": null,
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/"
            ],
            "sources": [
              {
                "url": "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/",
                "title": "Roman Music Therapy Services — Music Therapist(Part-Time&Full-Time)",
                "referenceDateText": null
              }
            ]
          },
          {
            "id": "artmusicdancetherapists-pay-3-full-time",
            "displayText": "$44,000–$57,000 per year · full-time employer example",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time music-therapist salary range from the same employer; separate from the part-time clinical/administrative hourly arrangement.",
            "geography": "Eastern Massachusetts",
            "actualSchedule": "Full-time salary range from the same employer;distinct from part-time hourly arrangement",
            "raw": {
              "min": 44000,
              "max": 57000,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 44000,
              "max": 57000,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/"
            ],
            "sources": [
              {
                "url": "https://romanmusictherapy.com/careers/job-openings/music-therapist-part-time-full-time/",
                "title": "Roman Music Therapy Services — Music Therapist(Part-Time&Full-Time)",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "artmusicdancetherapists-schooling-2",
            "label": "Music-therapy bachelor’s",
            "roleScope": "Music therapy",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Approved music-therapy bachelor’s including clinical preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.musictherapy.org/careers/employment/",
              "https://www.musictherapy.org/about/requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "artmusicdancetherapists-context-3",
        "label": "Dance/movement therapy",
        "roleScope": "Dance/movement therapy",
        "pay": [
          {
            "id": "artmusicdancetherapists-pay-1",
            "displayText": "Art or dance/movement therapy: $80,168.40–$85,000 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time military-connected clinical role with distinct qualification routes for each modality.",
            "geography": "Washington State",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 80168.4,
              "max": 85000.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80168.4,
              "max": 85000.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-08-07",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://adta.mcjobboard.net/jobs/232462"
            ],
            "sources": [
              {
                "url": "https://adta.mcjobboard.net/jobs/232462",
                "title": "HJF — Creative Arts Therapist(Art or Dance/Movement), ADTA employer posting232462",
                "referenceDateText": "2026-08-07"
              }
            ]
          },
          {
            "id": "artmusicdancetherapists-pay-2",
            "displayText": "Dance/movement therapy: $45,000–$48,000 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "School-calendar role welcoming new graduates: 10-month school year plus a six-week summer session.",
            "geography": "Seaford, New York",
            "actualSchedule": "10-month school year plus six-week summer session",
            "raw": {
              "min": 45000.0,
              "max": 48000.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45000.0,
              "max": 48000.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-10-04",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://adta.mcjobboard.net/jobs/237455"
            ],
            "sources": [
              {
                "url": "https://adta.mcjobboard.net/jobs/237455",
                "title": "The Hagedorn Little Village School — Dance/Movement Therapist, ADTA237455",
                "referenceDateText": "2026-10-04"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "artmusicdancetherapists-schooling-3",
            "label": "Bachelor’s + dance/movement master’s",
            "roleScope": "Dance/movement therapy",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Relevant bachelor’s preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Drexel full-time dance/movement program",
                "min": 2,
                "max": 2,
                "basis": "program example",
                "sourceUrls": [
                  "https://drexel.edu/cnhp/academics/departments/Creative-Arts-Therapies/",
                  "https://drexel.edu/cnhp/academics/graduate/MA-Dance-Movement-Therapy-Counseling/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.adta.org/become-a-dance-movement-therapist",
              "https://drexel.edu/cnhp/academics/departments/Creative-Arts-Therapies/",
              "https://drexel.edu/cnhp/academics/graduate/MA-Dance-Movement-Therapy-Counseling/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "athletictrainer": {
    "profileId": "athletictrainer",
    "title": "Athletic Trainer",
    "contexts": [
      {
        "id": "athletictrainer-context-1",
        "label": "Athletic Trainer",
        "roleScope": "Athletic Trainer",
        "pay": [
          {
            "id": "athletictrainer-pay-1",
            "displayText": "$62,520 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Athletic trainers",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 62520.0,
              "max": 62520.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62520.0,
              "max": 62520.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/athletic-trainers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/athletic-trainers.htm",
                "title": "U.S. Bureau of Labor Statistics — Athletic Trainers",
                "referenceDateText": "May 2025 wages; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "athletictrainer-schooling-1",
            "label": "Integrated bachelor’s/master’s",
            "roleScope": "Athletic Trainer",
            "approximate": true,
            "years": {
              "min": 5,
              "max": 5,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Integrated athletic-training degrees",
                "min": 5,
                "max": 5,
                "sourceUrls": [
                  "https://caate.net/Programs/Professional",
                  "https://www.une.edu/wchp/graduate-program"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://caate.net/Programs/Professional",
              "https://www.une.edu/wchp/graduate-program"
            ]
          },
          {
            "id": "athletictrainer-schooling-2",
            "label": "Bachelor’s + professional master’s",
            "roleScope": "Athletic Trainer",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Professional athletic-training master’s",
                "min": 2,
                "max": 2,
                "sourceUrls": [
                  "https://caate.net/Programs/Professional",
                  "https://www.une.edu/wchp/graduate-program",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://caate.net/Programs/Professional",
              "https://www.une.edu/wchp/graduate-program",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "audiologist": {
    "profileId": "audiologist",
    "title": "Audiologist",
    "contexts": [
      {
        "id": "audiologist-context-1",
        "label": "Audiologist",
        "roleScope": "Audiologist",
        "pay": [
          {
            "id": "audiologist-pay-1",
            "displayText": "$95,780 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Audiologists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 95780.0,
              "max": 95780.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 95780.0,
              "max": 95780.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/audiologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/audiologists.htm",
                "title": "BLS — Audiologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "audiologist-schooling-1",
            "label": "Bachelor’s + Au.D.",
            "roleScope": "Audiologist",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Au.D., including supervised clinical practice",
                "min": 4,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/audiologists.htm",
                  "https://www.asha.org/certification/2027-audiology-certification-standards/",
                  "https://www.asha.org/certification/2020-audiology-certification-standards/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/audiologists.htm",
              "https://www.asha.org/certification/2027-audiology-certification-standards/",
              "https://www.asha.org/certification/2020-audiology-certification-standards/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "certifiednursingassistant": {
    "profileId": "certifiednursingassistant",
    "title": "Certified Nursing Assistant",
    "contexts": [
      {
        "id": "certifiednursingassistant-context-1",
        "label": "Certified Nursing Assistant",
        "roleScope": "Certified Nursing Assistant",
        "pay": [
          {
            "id": "certifiednursingassistant-pay-1",
            "displayText": "$42,260 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Nursing assistants across credential levels",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 42260.0,
              "max": 42260.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 42260.0,
              "max": 42260.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm",
                "title": "U.S. Bureau of Labor Statistics — Nursing Assistants and Orderlies",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "certifiednursingassistant-schooling-1",
            "label": "JCCC nurse-aide course",
            "roleScope": "Certified Nursing Assistant",
            "approximate": true,
            "years": {
              "min": 0.07692307692307693,
              "max": 0.3076923076923077,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "CNA classroom, laboratory and clinical course",
                "min": 0.07692307692307693,
                "max": 0.3076923076923077,
                "basis": "published4–16-week calendar ÷52",
                "sourceUrls": [
                  "https://www.jccc.edu/academics/credit/nursing/certified-nurse-aide/cna-how-it-works.html",
                  "https://www.jccc.edu/academics/credit/nursing/certified-nurse-aide/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Credential processing and screening",
                "reason": "Administrative time is not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nursing-assistants.htm",
              "https://www.kdads.ks.gov/licensing-policy/health-occupations-credentialing/all-training-courses-continuing-education",
              "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/fe6755d3-b7da-4b97-8d38-9f56453a9bbe",
              "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/66c9173f-2149-4471-a5fa-ceadb0a624cb",
              "https://rules.ks.gov/browse/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/0939648d-29ec-40e1-afad-1780b8b17fa6",
              "https://www.jccc.edu/academics/credit/nursing/certified-nurse-aide/cna-how-it-works.html",
              "https://www.jccc.edu/academics/credit/nursing/certified-nurse-aide/"
            ]
          }
        ]
      }
    ]
  },
  "certifiedrnanesthetistcrna": {
    "profileId": "certifiedrnanesthetistcrna",
    "title": "Certified RN Anesthetist (CRNA)",
    "contexts": [
      {
        "id": "certifiedrnanesthetistcrna-context-1",
        "label": "Certified RN Anesthetist (CRNA)",
        "roleScope": "Certified RN Anesthetist (CRNA)",
        "pay": [
          {
            "id": "certifiedrnanesthetistcrna-pay-1",
            "displayText": "$236,590 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Nurse anesthetists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 236590.0,
              "max": 236590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 236590.0,
              "max": 236590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm",
                "title": "BLS — APRN occupations",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "certifiedrnanesthetistcrna-schooling-1",
            "label": "BSN + doctoral nurse-anesthesia program",
            "roleScope": "Certified RN Anesthetist (CRNA)",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 7,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "BSN / nursing bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Full-time Columbia doctoral program",
                "min": 3,
                "max": 3,
                "basis": "36-month program example",
                "sourceUrls": [
                  "https://www.aana.com/about-us/about-crnas/become-a-crna/",
                  "https://www.nursing.columbia.edu/academics/academic-programs/doctor-nursing-practice/nurse-anesthesia",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least one full-time year of critical-care RN experience",
                "reason": "Paid work experience, separate from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aana.com/about-us/about-crnas/become-a-crna/",
              "https://www.nursing.columbia.edu/academics/academic-programs/doctor-nursing-practice/nurse-anesthesia",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "chiropractor": {
    "profileId": "chiropractor",
    "title": "Chiropractor",
    "contexts": [
      {
        "id": "chiropractor-context-1",
        "label": "Chiropractor",
        "roleScope": "Chiropractor",
        "pay": [
          {
            "id": "chiropractor-pay-1",
            "displayText": "$79,200 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Chiropractors",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 79200.0,
              "max": 79200.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 79200.0,
              "max": 79200.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/chiropractors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/chiropractors.htm",
                "title": "BLS — Chiropractors",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "chiropractor-schooling-1",
            "label": "Undergraduate study + D.C.",
            "roleScope": "Chiropractor",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 8,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Undergraduate preparation",
                "min": 3,
                "max": 4,
                "basis": "Minimum 3 years; bachelor’s degree common",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Doctor of Chiropractic",
                "min": 4,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/chiropractors.htm",
                  "https://www.cce-usa.org/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/chiropractors.htm",
              "https://www.cce-usa.org/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "dentalassistant": {
    "profileId": "dentalassistant",
    "title": "Dental Assistant",
    "contexts": [
      {
        "id": "dentalassistant-context-1",
        "label": "Dental Assistant",
        "roleScope": "Dental Assistant",
        "pay": [
          {
            "id": "dentalassistant-pay-1",
            "displayText": "$48,070 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Dental assistants",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 48070.0,
              "max": 48070.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 48070.0,
              "max": 48070.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
                "title": "Dental Assistants, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dentalassistant-schooling-1",
            "label": "Workplace training",
            "roleScope": "Dental Assistant",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
                  "https://coda.ada.org/find-a-program/",
                  "https://www.danb.org/exams/exam/cda-exam"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
              "https://coda.ada.org/find-a-program/",
              "https://www.danb.org/exams/exam/cda-exam"
            ]
          },
          {
            "id": "dentalassistant-schooling-2",
            "label": "Dental-assisting program",
            "roleScope": "Dental Assistant",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Formal dental-assisting program",
                "min": 1,
                "max": 1,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
                  "https://coda.ada.org/find-a-program/",
                  "https://www.danb.org/exams/exam/cda-exam"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
              "https://coda.ada.org/find-a-program/",
              "https://www.danb.org/exams/exam/cda-exam"
            ]
          }
        ]
      }
    ]
  },
  "dentalhygienist": {
    "profileId": "dentalhygienist",
    "title": "Dental Hygienist",
    "contexts": [
      {
        "id": "dentalhygienist-context-1",
        "label": "Dental Hygienist",
        "roleScope": "Dental Hygienist",
        "pay": [
          {
            "id": "dentalhygienist-pay-1",
            "displayText": "$98,100 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Dental hygienists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 98100.0,
              "max": 98100.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98100.0,
              "max": 98100.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm",
                "title": "U.S. Bureau of Labor Statistics — Dental Hygienists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dentalhygienist-schooling-1",
            "label": "Dental-hygiene professional program",
            "roleScope": "Dental Hygienist",
            "approximate": true,
            "years": {
              "min": 3,
              "max": 3,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Dental-hygiene program including clinical learning",
                "min": 3,
                "max": 3,
                "basis": "occupation-specific BLS program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/Healthcare/Dental-hygienists.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm",
              "https://www.adha.org/becomeahygienist/degree-options/dental-hygiene-programs/",
              "https://www.bls.gov/ooh/Healthcare/Dental-hygienists.htm"
            ]
          },
          {
            "id": "dentalhygienist-schooling-2",
            "label": "Dental-hygiene bachelor’s",
            "roleScope": "Dental Hygienist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Entry-level dental-hygiene bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dental-hygienists.htm",
              "https://www.adha.org/becomeahygienist/degree-options/dental-hygiene-programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "dentallabtechnician": {
    "profileId": "dentallabtechnician",
    "title": "Dental Lab Technician",
    "contexts": [
      {
        "id": "dentallabtechnician-context-1",
        "label": "Dental Lab Technician",
        "roleScope": "Dental Lab Technician",
        "pay": [
          {
            "id": "dentallabtechnician-pay-1",
            "displayText": "$49,610 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Dental laboratory technicians",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 49610.0,
              "max": 49610.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 49610.0,
              "max": 49610.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm",
              "https://www.bls.gov/ooh/healthcare/dental-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm",
                "title": "BLS Dental and Ophthalmic Laboratory Technicians and Medical Appliance Technicians",
                "referenceDateText": null
              },
              {
                "url": "https://www.bls.gov/ooh/healthcare/dental-assistants.htm",
                "title": "BLS Dental Assistants",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dentallabtechnician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Dental Lab Technician",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
                  "https://www.onetonline.org/link/summary/51-9081.00",
                  "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
              "https://www.onetonline.org/link/summary/51-9081.00",
              "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm"
            ]
          },
          {
            "id": "dentallabtechnician-schooling-2",
            "label": "Dental-laboratory associate degree",
            "roleScope": "Dental Lab Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Dental-laboratory technology associate program",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
              "https://www.onetonline.org/link/summary/51-9081.00",
              "https://www.bls.gov/ooh/production/dental-and-ophthalmic-laboratory-technicians-and-medical-appliance-technicians.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "dentist": {
    "profileId": "dentist",
    "title": "Dentist",
    "contexts": [
      {
        "id": "dentist-context-1",
        "label": "Dentist",
        "roleScope": "Dentist",
        "pay": [
          {
            "id": "dentist-pay-1",
            "displayText": "$176,110 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Dentists overall, including general dentists and several specialties",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 176110.0,
              "max": 176110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 176110.0,
              "max": 176110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dentists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/dentists.htm",
                "title": "U.S. Bureau of Labor Statistics — Dentists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dentist-schooling-1",
            "label": "Undergraduate study + dental school",
            "roleScope": "Dentist",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 8,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Undergraduate preparation",
                "min": 3,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/dentists.htm",
                  "https://www.ada.org/resources/careers/high-school-and-college-students",
                  "https://coda.ada.org/find-a-program"
                ]
              },
              {
                "label": "DDS or DMD professional program",
                "min": 4,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/dentists.htm",
                  "https://www.ada.org/resources/careers/high-school-and-college-students",
                  "https://coda.ada.org/find-a-program"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Specialty training",
                "reason": "Postprofessional specialty training is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dentists.htm",
              "https://www.ada.org/resources/careers/high-school-and-college-students",
              "https://coda.ada.org/find-a-program"
            ]
          }
        ]
      }
    ]
  },
  "dialysistechnician": {
    "profileId": "dialysistechnician",
    "title": "Dialysis Technician",
    "contexts": [
      {
        "id": "dialysistechnician-context-1",
        "label": "Dialysis technician through paid employer training and advancement",
        "roleScope": "Dialysis technician through paid employer training and advancement",
        "pay": [
          {
            "id": "dialysistechnician-pay-1",
            "displayText": "$18–$29 per hour for a home-dialysis PCT III assignment.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Senior home-therapies role requiring certification; five years of patient-care experience preferred.",
            "geography": "U.S. employer posting; location-dependent",
            "actualSchedule": null,
            "raw": {
              "min": 18.0,
              "max": 29.0,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 37440.0,
              "max": 60320.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.freseniusmedicalcare.com/patient-care-technician-pct-dialysis/job/D62F0F6390E25E7C584926F5328BE26A"
            ],
            "sources": [
              {
                "url": "https://jobs.freseniusmedicalcare.com/patient-care-technician-pct-dialysis/job/D62F0F6390E25E7C584926F5328BE26A",
                "title": "Fresenius Medical Care — Patient Care Technician, PCTIII home therapies",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dialysistechnician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Dialysis technician through paid employer training and advancement",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/hemodialysis-technician/",
                  "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-494/subpart-D/section-494.140",
                  "https://www.nncc-exam.org/certification/ccht",
                  "https://jobs.freseniusmedicalcare.com/patient-care-technician-pct-dialysis/job/D62F0F6390E25E7C584926F5328BE26A",
                  "https://jobs.freseniusmedicalcare.com/patient-care-technicians"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Paid employer dialysis training",
                "reason": "Within-employment training, not an additional external-school route"
              },
              {
                "label": "Preferred fiveyears patient-care experience",
                "reason": "Employment experience separate from formal education"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/hemodialysis-technician/",
              "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-494/subpart-D/section-494.140",
              "https://www.nncc-exam.org/certification/ccht",
              "https://jobs.freseniusmedicalcare.com/patient-care-technician-pct-dialysis/job/D62F0F6390E25E7C584926F5328BE26A",
              "https://jobs.freseniusmedicalcare.com/patient-care-technicians"
            ]
          }
        ]
      }
    ]
  },
  "dietitiannutritionist": {
    "profileId": "dietitiannutritionist",
    "title": "Dietitian/Nutritionist",
    "contexts": [
      {
        "id": "dietitiannutritionist-context-1",
        "label": "Registered Dietitian Nutritionist route",
        "roleScope": "Registered Dietitian Nutritionist route",
        "pay": [
          {
            "id": "dietitiannutritionist-pay-1",
            "displayText": "$76,400 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined dietitian-and-nutritionist occupational group.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 76400.0,
              "max": 76400.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 76400.0,
              "max": 76400.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm",
                "title": "BLS — Dietitians and Nutritionists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dietitiannutritionist-schooling-1",
            "label": "Dietetics bachelor’s + KU MS/internship",
            "roleScope": "Registered Dietitian Nutritionist route",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s including accredited didactic dietetics coursework",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "KU dual master’s and dietetic internship",
                "min": 2,
                "max": 2,
                "basis": "program example",
                "sourceUrls": [
                  "https://degrees.ku.edu/graduate/masters/dietetics-and-nutrition/",
                  "https://catalog.ku.edu/health-professions/dietetics-nutrition/ms/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.cdrnet.org/RDNeligibility",
              "https://www.cdrnet.org/graduatedegree",
              "https://www.eatright.org/become-an-rdn",
              "https://www.eatrightpro.org/acend",
              "https://degrees.ku.edu/graduate/masters/dietetics-and-nutrition/",
              "https://catalog.ku.edu/health-professions/dietetics-nutrition/ms/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "dietetictechnician": {
    "profileId": "dietetictechnician",
    "title": "Dietetic Technician",
    "contexts": [
      {
        "id": "dietetictechnician-context-1",
        "label": "Dietetic Technician",
        "roleScope": "Dietetic Technician",
        "pay": [
          {
            "id": "dietetictechnician-pay-1",
            "displayText": "$37,640 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Dietetic technicians across credential levels",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 37640.0,
              "max": 37640.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 37640.0,
              "max": 37640.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2051.00"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2051.00",
                "title": "O*NET — Dietetic Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dietetictechnician-schooling-1",
            "label": "Accredited dietetic-technician associate",
            "roleScope": "Dietetic Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited associate program including supervised practice",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.eatright.org/become-an-ndtr",
              "https://www.eatrightpro.org/acend/students-and-advancing-education/professional-information-and-scholarships/nutrition-and-dietetics-technician-registered-fact-sheet",
              "https://www.eatrightpro.org/acend",
              "https://www.cdrnet.org/NDTReligibility",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "dietetictechnician-schooling-2",
            "label": "Qualifying dietetics bachelor’s",
            "roleScope": "Dietetic Technician",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with qualifying accredited coursework",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.eatright.org/become-an-ndtr",
              "https://www.eatrightpro.org/acend/students-and-advancing-education/professional-information-and-scholarships/nutrition-and-dietetics-technician-registered-fact-sheet",
              "https://www.eatrightpro.org/acend",
              "https://www.cdrnet.org/NDTReligibility",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "dosimetrist": {
    "profileId": "dosimetrist",
    "title": "Dosimetrist",
    "contexts": [
      {
        "id": "dosimetrist-context-1",
        "label": "Dosimetrist",
        "roleScope": "Dosimetrist",
        "pay": [
          {
            "id": "dosimetrist-pay-1",
            "displayText": "$147,470 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Medical dosimetrists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 147470.0,
              "max": 147470.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 147470.0,
              "max": 147470.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm",
                "title": "BLS — Medical Dosimetrists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dosimetrist-schooling-1",
            "label": "Medical-dosimetry bachelor’s route",
            "roleScope": "Dosimetrist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited bachelor-level dosimetry preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm",
              "https://www.medicaldosimetry.org/about/becoming-certified/",
              "https://mdcb.org/certification-exam-information/eligibility",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "emergencymedicaltechnician": {
    "profileId": "emergencymedicaltechnician",
    "title": "Emergency Medical Technician",
    "contexts": [
      {
        "id": "emergencymedicaltechnician-context-1",
        "label": "Emergency Medical Technician",
        "roleScope": "Emergency Medical Technician",
        "pay": [
          {
            "id": "emergencymedicaltechnician-pay-1",
            "displayText": "$44,470 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "EMTs",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 44470.0,
              "max": 44470.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 44470.0,
              "max": 44470.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
                "title": "BLS — EMTs and Paramedics: Pay",
                "referenceDateText": "May 2025 wage reference period"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "emergencymedicaltechnician-schooling-1",
            "label": "JCCC EMT certificate",
            "roleScope": "Emergency Medical Technician",
            "approximate": true,
            "years": {
              "min": 0.5,
              "max": 1,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "EMT certificate",
                "min": 0.5,
                "max": 1,
                "basis": "one-to-two academic semesters; two semesters per academic year",
                "sourceUrls": [
                  "https://catalog.jccc.edu/degreecertificates/emergencymedicalscience/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
              "https://www.nremt.org/Document/EMT-Full-Education-Program",
              "https://catalog.jccc.edu/degreecertificates/emergencymedicalscience/"
            ]
          }
        ]
      }
    ]
  },
  "homehealthaide": {
    "profileId": "homehealthaide",
    "title": "Home Health Aide",
    "contexts": [
      {
        "id": "homehealthaide-context-1",
        "label": "Home Health Aide",
        "roleScope": "Home Health Aide",
        "pay": [
          {
            "id": "homehealthaide-pay-1",
            "displayText": "$35,800 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined home-health and personal-care aide workforce.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 35800.0,
              "max": 35800.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 35800.0,
              "max": 35800.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
                "title": "BLS — Home Health and Personal Care Aides",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "homehealthaide-schooling-1",
            "label": "Workplace training",
            "roleScope": "Home Health Aide",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
                  "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-B/section-484.80"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
              "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-B/section-484.80"
            ]
          }
        ]
      }
    ]
  },
  "kinesiotherapistkinesiologist": {
    "profileId": "kinesiotherapistkinesiologist",
    "title": "Kinesiotherapist/Kinesiologist",
    "contexts": [
      {
        "id": "kinesiotherapistkinesiologist-context-1",
        "label": "Broader kinesiology careers",
        "roleScope": "Broader kinesiology careers",
        "pay": [],
        "schooling": [
          {
            "id": "kinesiotherapistkinesiologist-schooling-1",
            "label": "Professional education",
            "roleScope": "Broader kinesiology careers",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional education",
                "min": null,
                "max": null,
                "sourceUrls": [
                  "https://americankinesiology.org/careers-in-sport-fitness-and-exercise/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://americankinesiology.org/careers-in-sport-fitness-and-exercise/"
            ]
          }
        ]
      },
      {
        "id": "kinesiotherapistkinesiologist-context-2",
        "label": "Kinesiotherapy",
        "roleScope": "Kinesiotherapy",
        "pay": [
          {
            "id": "kinesiotherapistkinesiologist-pay-1",
            "displayText": "$59,460 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader Exercise Physiologists occupation; includes kinesiotherapy in its occupational discussion.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 59460.0,
              "max": 59460.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 59460.0,
              "max": 59460.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/Healthcare/exercise-physiologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/Healthcare/exercise-physiologists.htm",
                "title": "U.S. Bureau of Labor Statistics — Exercise Physiologists, Occupational Outlook Handbook.",
                "referenceDateText": "Last modified 2026-08-27; wage May 2025 and projection 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "kinesiotherapistkinesiologist-schooling-2",
            "label": "Accredited kinesiotherapy bachelor’s",
            "roleScope": "Kinesiotherapy",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited bachelor’s concentrating in kinesiotherapy",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://akta.org/membership/become-registered",
              "https://www.va.gov/OHRM/QualificationStandards/HT38/0635-Kinesiotherapist.pdf",
              "https://akta.org/wp-content/uploads/2025/03/Application-for-Registration-printable-pdf-2025-new-4.pdf",
              "https://www.caahep.org/committees-on-accreditation/kinesiotherapy",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "licensedpracticalnurse": {
    "profileId": "licensedpracticalnurse",
    "title": "Licensed Practical Nurse",
    "contexts": [
      {
        "id": "licensedpracticalnurse-context-1",
        "label": "Licensed Practical Nurse",
        "roleScope": "Licensed Practical Nurse",
        "pay": [
          {
            "id": "licensedpracticalnurse-pay-1",
            "displayText": "$64,400 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Licensed practical and licensed vocational nurses combined",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 64400.0,
              "max": 64400.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 64400.0,
              "max": 64400.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm",
                "title": "BLS — Licensed Practical and Licensed Vocational Nurses",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "licensedpracticalnurse-schooling-1",
            "label": "Practical-nursing program",
            "roleScope": "Licensed Practical Nurse",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "State-approved practical-nursing program including clinical learning",
                "min": 1,
                "max": 1,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm",
                  "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
                  "https://ksbn.kansas.gov/programs/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/licensed-practical-and-licensed-vocational-nurses.htm",
              "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
              "https://ksbn.kansas.gov/programs/"
            ]
          }
        ]
      }
    ]
  },
  "massagetherapist": {
    "profileId": "massagetherapist",
    "title": "Massage Therapist",
    "contexts": [
      {
        "id": "massagetherapist-context-1",
        "label": "Massage Therapist",
        "roleScope": "Massage Therapist",
        "pay": [
          {
            "id": "massagetherapist-pay-1",
            "displayText": "$58,450 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Massage therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 58450.0,
              "max": 58450.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 58450.0,
              "max": 58450.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
              "https://www.amtamassage.org/resources/starting-your-massage-career/"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
                "title": "BLS Massage Therapists",
                "referenceDateText": null
              },
              {
                "url": "https://www.amtamassage.org/resources/starting-your-massage-career/",
                "title": "AMTA Starting Your Massage Career",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "massagetherapist-schooling-1",
            "label": "Tarrant County massage certificate",
            "roleScope": "Massage Therapist",
            "approximate": true,
            "years": {
              "min": 0.6666666666666666,
              "max": 0.75,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Formal massage certificate including clinical practice",
                "min": 0.6666666666666666,
                "max": 0.75,
                "basis": "published8–9-calendar-month part-time program ÷12",
                "sourceUrls": [
                  "https://www.tccd.edu/academics/courses-and-programs/programs-a-z/non-credit/massage-therapy/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/massage-therapists.htm",
              "https://www.amtamassage.org/resources/starting-your-massage-career/",
              "https://www.tccd.edu/academics/courses-and-programs/programs-a-z/non-credit/massage-therapy/"
            ]
          }
        ]
      }
    ]
  },
  "medicalassistant": {
    "profileId": "medicalassistant",
    "title": "Medical Assistant",
    "contexts": [
      {
        "id": "medicalassistant-context-1",
        "label": "Medical Assistant",
        "roleScope": "Medical Assistant",
        "pay": [
          {
            "id": "medicalassistant-pay-1",
            "displayText": "$45,690 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Medical assistants",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 45690.0,
              "max": 45690.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45690.0,
              "max": 45690.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
                "title": "BLS — Medical Assistants: Pay",
                "referenceDateText": "May 2025 wage reference period"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicalassistant-schooling-1",
            "label": "Workplace training",
            "roleScope": "Medical Assistant",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
                  "https://www.aama-ntl.org/certification/eligibility"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
              "https://www.aama-ntl.org/certification/eligibility"
            ]
          },
          {
            "id": "medicalassistant-schooling-2",
            "label": "Medical-assisting associate degree",
            "roleScope": "Medical Assistant",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Medical-assisting associate program including supervised practice",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-assistants.htm",
              "https://www.aama-ntl.org/certification/eligibility",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "mortician": {
    "profileId": "mortician",
    "title": "Mortician",
    "contexts": [
      {
        "id": "mortician-context-1",
        "label": "Mortician",
        "roleScope": "Mortician",
        "pay": [
          {
            "id": "mortician-pay-1",
            "displayText": "$55,010 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Morticians, undertakers, and funeral arrangers",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 55010.0,
              "max": 55010.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 55010.0,
              "max": 55010.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm",
                "title": "BLS Funeral Service Workers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "mortician-schooling-1",
            "label": "Mortuary-science associate degree",
            "roleScope": "Mortician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Funeral service / mortuary-science associate",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Jurisdiction-specific supervised experience",
                "reason": "Post-school practical experience is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/personal-care-and-service/funeral-service-occupations.htm",
              "https://www.nfda.org/for-you/careers/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "nursepractitioner": {
    "profileId": "nursepractitioner",
    "title": "Nurse Practitioner",
    "contexts": [
      {
        "id": "nursepractitioner-context-1",
        "label": "Nurse Practitioner",
        "roleScope": "Nurse Practitioner",
        "pay": [
          {
            "id": "nursepractitioner-pay-1",
            "displayText": "$132,300 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Nurse practitioners",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 132300.0,
              "max": 132300.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 132300.0,
              "max": 132300.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm",
                "title": "BLS — Nurse Anesthetists, Nurse Midwives, and Nurse Practitioners",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "nursepractitioner-schooling-1",
            "label": "BSN + full-time family-NP DNP",
            "roleScope": "Nurse Practitioner",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 7,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "BSN",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Indiana University BSN-to-DNP family-NP program",
                "min": 3,
                "max": 3,
                "basis": "full-time program example",
                "sourceUrls": [
                  "https://nursing.indianapolis.iu.edu/academics/programs-degree/dnp-nursing/bsn-dnp-nurse-practitioner/family-nurse-practitioner.html"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aanp.org/student-resources-2/planning-your-np-education",
              "https://nursing.indianapolis.iu.edu/academics/programs-degree/dnp-nursing/bsn-dnp-nurse-practitioner/family-nurse-practitioner.html",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "occupationaltherapist": {
    "profileId": "occupationaltherapist",
    "title": "Occupational Therapist",
    "contexts": [
      {
        "id": "occupationaltherapist-context-1",
        "label": "Occupational Therapist",
        "roleScope": "Occupational Therapist",
        "pay": [
          {
            "id": "occupationaltherapist-pay-1",
            "displayText": "$100,330 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupational therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 100330.0,
              "max": 100330.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 100330.0,
              "max": 100330.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm",
                "title": "BLS — Occupational Therapists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "occupationaltherapist-schooling-1",
            "label": "Bachelor’s + OT master’s",
            "roleScope": "Occupational Therapist",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 7,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with relevant prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Professional OT master’s with fieldwork",
                "min": 2,
                "max": 3,
                "basis": "BLS occupation-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aota.org/education/find-a-school",
              "https://www.nbcot.org/get-certified/eligibility",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/",
              "https://www.bls.gov/ooh/healthcare/occupational-therapists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "occupationaltherapyassistant": {
    "profileId": "occupationaltherapyassistant",
    "title": "Occupational Therapy Assistant",
    "contexts": [
      {
        "id": "occupationaltherapyassistant-context-1",
        "label": "Occupational Therapy Assistant",
        "roleScope": "Occupational Therapy Assistant",
        "pay": [
          {
            "id": "occupationaltherapyassistant-pay-1",
            "displayText": "$72,300 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupational therapy assistants",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 72300.0,
              "max": 72300.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 72300.0,
              "max": 72300.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm",
                "title": "BLS — Occupational Therapy Assistants and Aides",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "occupationaltherapyassistant-schooling-1",
            "label": "Occupational-therapy-assistant associate",
            "roleScope": "Occupational Therapy Assistant",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited OTA associate including fieldwork",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aota.org/education/find-a-school",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "occupationaltherapyassistant-schooling-2",
            "label": "Occupational-therapy-assistant bachelor’s",
            "roleScope": "Occupational Therapy Assistant",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited OTA bachelor’s including fieldwork",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aota.org/education/find-a-school",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "ophthalmictechnician": {
    "profileId": "ophthalmictechnician",
    "title": "Ophthalmic Technician",
    "contexts": [
      {
        "id": "ophthalmictechnician-context-1",
        "label": "Ophthalmic assistant/technician workplace entry",
        "roleScope": "Ophthalmic assistant/technician workplace entry",
        "pay": [
          {
            "id": "ophthalmictechnician-pay-1",
            "displayText": "$45,570 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Ophthalmic Medical Technicians across credential levels",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2057.00",
              "https://www.onetonline.org/link/summary/29-2099.05"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2057.00",
                "title": "O*NET — Ophthalmic Medical Technicians",
                "referenceDateText": null
              },
              {
                "url": "https://www.onetonline.org/link/summary/29-2099.05",
                "title": "O*NET — Ophthalmic Medical Technologists (scope comparison only)",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ophthalmictechnician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Ophthalmic assistant/technician workplace entry",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional formal school on this issuer-defined workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit highschool, workplace progression and professional independent-study/CE pathway",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Credential-specific employment experience",
                "reason": "Work experience is separate"
              }
            ],
            "requiredPreparation": [
              {
                "label": "Approved independent-study course for COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "1,000 supervised employment hours for COA",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "12 continuing-education credits for COT via COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              },
              {
                "label": "2,000 supervised work hours as COA for COT",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              }
            ],
            "sourceUrls": [
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
              "https://marketplace.va.gov/innovations/views-va-ijcahpo-eye-tech-workforce-support",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
            ]
          }
        ]
      },
      {
        "id": "ophthalmictechnician-context-2",
        "label": "Ophthalmic medical technician",
        "roleScope": "Ophthalmic medical technician",
        "pay": [
          {
            "id": "ophthalmictechnician-pay-1",
            "displayText": "$45,570 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Ophthalmic Medical Technicians across credential levels",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2057.00",
              "https://www.onetonline.org/link/summary/29-2099.05"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2057.00",
                "title": "O*NET — Ophthalmic Medical Technicians",
                "referenceDateText": null
              },
              {
                "url": "https://www.onetonline.org/link/summary/29-2099.05",
                "title": "O*NET — Ophthalmic Medical Technologists (scope comparison only)",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ophthalmictechnician-schooling-2",
            "label": "Duke ophthalmic-technician certificate",
            "roleScope": "Ophthalmic medical technician",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Duke full-time ophthalmic-technician certificate with clinical rotations",
                "min": 1,
                "max": 1,
                "basis": "published complete one-year program",
                "sourceUrls": [
                  "https://dukeeyecenter.duke.edu/OpTech",
                  "https://medicine.bulletins.duke.edu/allprograms/certificate/a-opt-c"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
              "https://marketplace.va.gov/innovations/views-va-ijcahpo-eye-tech-workforce-support",
              "https://dukeeyecenter.duke.edu/OpTech",
              "https://medicine.bulletins.duke.edu/allprograms/certificate/a-opt-c"
            ]
          }
        ]
      }
    ]
  },
  "orientationmobilityspecialist": {
    "profileId": "orientationmobilityspecialist",
    "title": "Orientation & Mobility Specialist",
    "contexts": [
      {
        "id": "orientationmobilityspecialist-context-1",
        "label": "Orientation & Mobility Specialist",
        "roleScope": "Orientation & Mobility Specialist",
        "pay": [
          {
            "id": "orientationmobilityspecialist-pay-1",
            "displayText": "Philadelphia: $60,538–$92,010 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time public-employer role; employees new to that employer start at $60,538.",
            "geography": "Philadelphia, Pennsylvania",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 60538.0,
              "max": 92010.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 60538.0,
              "max": 92010.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-10-07",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/jobs/5503825-0/orientation-and-mobility-specialist"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/jobs/5503825-0/orientation-and-mobility-specialist",
                "title": "Commonwealth of Pennsylvania — Orientation and Mobility Specialist, CS-2026-60116-44920",
                "referenceDateText": "2026-10-07"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "orientationmobilityspecialist-schooling-1",
            "label": "Bachelor’s + WMU mobility master’s",
            "roleScope": "Orientation & Mobility Specialist",
            "approximate": true,
            "years": {
              "min": 5,
              "max": 5,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Full-time on-campus orientation-and-mobility master’s",
                "min": 1,
                "max": 1,
                "basis": "WMU one-calendar-year example",
                "sourceUrls": [
                  "https://wmich.edu/visionstudies/academics/orientation"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.acvrep.org/certifications/coms",
              "https://www.acvrep.org/certifications/coms-bok",
              "https://wmich.edu/visionstudies/academics/orientation",
              "https://wmich.edu/grad/program-masters-orientation-mobility",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "orthotistprosthetist": {
    "profileId": "orthotistprosthetist",
    "title": "Orthotist/Prosthetist",
    "contexts": [
      {
        "id": "orthotistprosthetist-context-1",
        "label": "Orthotist/Prosthetist",
        "roleScope": "Orthotist/Prosthetist",
        "pay": [
          {
            "id": "orthotistprosthetist-pay-1",
            "displayText": "$81,110 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined orthotist-and-prosthetist occupation across career stages.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 81110.0,
              "max": 81110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 81110.0,
              "max": 81110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm",
                "title": "BLS — Orthotists and Prosthetists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "orthotistprosthetist-schooling-1",
            "label": "Bachelor’s + orthotics/prosthetics master’s",
            "roleScope": "Orthotist/Prosthetist",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Orthotics/prosthetics master’s",
                "min": 2,
                "max": 2,
                "basis": "BLS occupation-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Supervised orthotics/prosthetics residency",
                "reason": "Postgraduate residency is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/orthotists-and-prosthetists.htm",
              "https://www.abcop.org/individual-certification/get-certified/orthotist-prosthetist/eligibility",
              "https://www.abcop.org/faqs/orthotist-prosthetist-faqs",
              "https://www.abcop.org/publication/section/scope-of-practice/ix.-delineation-of-scopes-of-practice---certified-orthotic-and-or-prosthetic-technician",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "paramedic": {
    "profileId": "paramedic",
    "title": "Paramedic",
    "contexts": [
      {
        "id": "paramedic-context-1",
        "label": "Paramedic",
        "roleScope": "Paramedic",
        "pay": [
          {
            "id": "paramedic-pay-1",
            "displayText": "$60,600 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Paramedics",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 60600.0,
              "max": 60600.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 60600.0,
              "max": 60600.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
                "title": "BLS — EMTs and Paramedics: Pay",
                "referenceDateText": "May 2025"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "paramedic-schooling-1",
            "label": "JCCC paramedic degree route",
            "roleScope": "Paramedic",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 3,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Complete Emergency Medical Science AAS route",
                "min": 2,
                "max": 3,
                "basis": "catalog whole-degree duration includes prerequisite phase",
                "sourceUrls": [
                  "https://catalog.jccc.edu/degreecertificates/emergencymedicalscience/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/emts-and-paramedics.htm",
              "https://www.nremt.org/Document/Paramedic-Full-Education-Program-Pathway",
              "https://coaemsp.org/seeking-ems-accreditation/",
              "https://catalog.jccc.edu/degreecertificates/emergencymedicalscience/"
            ]
          }
        ]
      }
    ]
  },
  "patientcaretechnicianpct": {
    "profileId": "patientcaretechnicianpct",
    "title": "Patient Care Technician (PCT)",
    "contexts": [
      {
        "id": "patientcaretechnicianpct-context-1",
        "label": "Employer-entry PCT route",
        "roleScope": "Employer-entry PCT route",
        "pay": [],
        "schooling": [
          {
            "id": "patientcaretechnicianpct-schooling-1",
            "label": "Workplace training",
            "roleScope": "Employer-entry PCT route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://careers.upmc.com/job/23664230/patient-care-technician-3-e-progressive-care/",
                  "https://careers.umich.edu/job_detail/284677/patient-care-technician"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.upmc.com/job/23664230/patient-care-technician-3-e-progressive-care/",
              "https://careers.umich.edu/job_detail/284677/patient-care-technician"
            ]
          }
        ]
      },
      {
        "id": "patientcaretechnicianpct-context-2",
        "label": "Phoenix hospital PCT opening",
        "roleScope": "Phoenix hospital PCT opening",
        "pay": [
          {
            "id": "patientcaretechnicianpct-pay-1",
            "displayText": "Phoenix: $19.49–$27.52 per hour.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time hospital PCT role with 72 hours per pay period and specified CNA/EMT or nursing preparation.",
            "geography": "Phoenix, Arizona",
            "actualSchedule": "Full-time;72hours per pay period (period length not established here)",
            "raw": {
              "min": 19.49,
              "max": 27.52,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 40539.2,
              "max": 57241.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128"
            ],
            "sources": [
              {
                "url": "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128",
                "title": "CommonSpirit Health — Patient Care Tech, Phoenix,2026-497764",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientcaretechnicianpct-schooling-2",
            "label": "EMT or nursing-program alternatives",
            "roleScope": "Phoenix hospital PCT opening",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional education",
                "min": null,
                "max": null,
                "sourceUrls": [
                  "https://careers.upmc.com/job/23664230/patient-care-technician-3-e-progressive-care/",
                  "https://careers.umich.edu/job_detail/284677/patient-care-technician",
                  "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.upmc.com/job/23664230/patient-care-technician-3-e-progressive-care/",
              "https://careers.umich.edu/job_detail/284677/patient-care-technician",
              "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128"
            ]
          }
        ]
      },
      {
        "id": "patientcaretechnicianpct-context-3",
        "label": "Phoenix hospital PCT — Arizona CNA route",
        "roleScope": "Phoenix hospital PCT — Arizona CNA route",
        "pay": [
          {
            "id": "patientcaretechnicianpct-pay-1",
            "displayText": "Phoenix: $19.49–$27.52 per hour.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time hospital PCT role with 72 hours per pay period and specified CNA/EMT or nursing preparation.",
            "geography": "Phoenix, Arizona",
            "actualSchedule": "Full-time;72hours per pay period (period length not established here)",
            "raw": {
              "min": 19.49,
              "max": 27.52,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 40539.2,
              "max": 57241.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128"
            ],
            "sources": [
              {
                "url": "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128",
                "title": "CommonSpirit Health — Patient Care Tech, Phoenix,2026-497764",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientcaretechnicianpct-schooling-glendale-cna",
            "label": "Arizona nurse-assisting course — Glendale example",
            "roleScope": "Phoenix hospital PCT — Arizona CNA route",
            "approximate": true,
            "years": {
              "min": 0.1346153846153846,
              "max": 0.1346153846153846,
              "bound": "point"
            },
            "components": [
              {
                "label": "Glendale nurse-assisting classroom and clinical program",
                "min": 0.1346153846153846,
                "max": 0.1346153846153846,
                "basis": "Published7weeks÷52;clinical learning included",
                "sourceUrls": [
                  "https://www.azjobconnection.gov/etp/public/institution_programs/11090/"
                ],
                "rawDuration": {
                  "amount": 7,
                  "unit": "week"
                }
              }
            ],
            "excluded": [
              {
                "label": "Credential examination,registration and background-check processing",
                "reason": "Administrative time,not schooling"
              }
            ],
            "requiredPreparation": [
              {
                "label": "Arizona CNA credential and American Heart Association BLS",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128",
                  "https://www.azjobconnection.gov/etp/public/institution_programs/11090/"
                ]
              },
              {
                "label": "Reading/math readiness for entry; the seven-week route assumes published placement or HESI requirements are met rather than prerequisite coursework",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.azjobconnection.gov/etp/public/institution_programs/11090/"
                ]
              }
            ],
            "sourceUrls": [
              "https://www.azjobconnection.gov/etp/public/institution_programs/11090/",
              "https://www.commonspirit.careers/job/phoenix/patient-care-tech/35300/101997394128"
            ]
          }
        ]
      }
    ]
  },
  "pedorthist": {
    "profileId": "pedorthist",
    "title": "Pedorthist",
    "contexts": [
      {
        "id": "pedorthist-context-1",
        "label": "Pedorthist",
        "roleScope": "Pedorthist",
        "pay": [
          {
            "id": "pedorthist-pay-1",
            "displayText": "Oak Park: $55,000–$70,000 per year, plus separately listed bonus and benefits.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time certified-pedorthist employer range.",
            "geography": "Oak Park, Illinois",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 55000.0,
              "max": 70000.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 55000.0,
              "max": 70000.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers-hanger.icims.com/jobs/31874/pedorthist-%28cped%29/job?mobile=true&needsRedirect=false"
            ],
            "sources": [
              {
                "url": "https://careers-hanger.icims.com/jobs/31874/pedorthist-%28cped%29/job?mobile=true&needsRedirect=false",
                "title": "Hanger — Pedorthist(CPed), Oak Park Illinois,2026-31874",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pedorthist-schooling-1",
            "label": "Spokane pedorthic certificate",
            "roleScope": "Pedorthist",
            "approximate": true,
            "years": {
              "min": 0.23076923076923078,
              "max": 0.23076923076923078,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Fall2026 pedorthic course including program clinical learning",
                "min": 0.23076923076923078,
                "max": 0.23076923076923078,
                "basis": "published2026-09-21 to2026-12-14 =12calendarweeks ÷52",
                "sourceUrls": [
                  "https://www.campusce.net/spokane/course/course.aspx?C=1697&pc=81&sc=0"
                ]
              }
            ],
            "excluded": [
              {
                "label": "ABC1,000hour supervised patient-care experience",
                "reason": "Credentialed work experience separate from the education program; at least half follows the course"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.abcop.org/individual-certification/get-certified/pedorthist/eligibility",
              "https://www.abcop.org/oandpcare/careers",
              "https://www.campusce.net/spokane/course/course.aspx?C=1697&pc=81&sc=0",
              "https://www.abcop.org/individual-certification/get-certified/pedorthist/pedorthist---precertification",
              "https://careers-hanger.icims.com/jobs/31874/pedorthist-%28cped%29/job?mobile=true&needsRedirect=false"
            ]
          }
        ]
      }
    ]
  },
  "personalcareaide": {
    "profileId": "personalcareaide",
    "title": "Personal Care Aide",
    "contexts": [
      {
        "id": "personalcareaide-context-1",
        "label": "Personal Care Aide",
        "roleScope": "Personal Care Aide",
        "pay": [
          {
            "id": "personalcareaide-pay-1",
            "displayText": "$35,800 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined home-health and personal-care aide workforce.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 35800.0,
              "max": 35800.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 35800.0,
              "max": 35800.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm",
                "title": "BLS — Home Health and Personal Care Aides",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "personalcareaide-schooling-1",
            "label": "Workplace training",
            "roleScope": "Personal Care Aide",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm"
            ]
          }
        ]
      }
    ]
  },
  "pharmacist": {
    "profileId": "pharmacist",
    "title": "Pharmacist",
    "contexts": [
      {
        "id": "pharmacist-context-1",
        "label": "Pharmacist",
        "roleScope": "Pharmacist",
        "pay": [
          {
            "id": "pharmacist-pay-1",
            "displayText": "$140,910 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Pharmacists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 140910.0,
              "max": 140910.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 140910.0,
              "max": 140910.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/pharmacists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/pharmacists.htm",
                "title": "U.S. Bureau of Labor Statistics — Pharmacists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmacist-schooling-1",
            "label": "Pre-pharmacy + PharmD",
            "roleScope": "Pharmacist",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 8,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Pre-pharmacy undergraduate study",
                "min": 2,
                "max": 4,
                "basis": "state career guidance minimum2 years; bachelor’s alternatives",
                "sourceUrls": [
                  "https://apps.illinoisworknet.com/cis/clusters/OccupationDetails/100153?parentId=110800&section=preparation&sectionTitle=Preparation",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "PharmD professional program including practice",
                "min": 4,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/pharmacists.htm",
                  "https://www.aacp.org/resource/pharmd-program-structures",
                  "https://www.aacp.org/resource/international-students-and-graduates",
                  "https://www.acpe-accredit.org/",
                  "https://www.aacp.org/article/who-we-are",
                  "https://apps.illinoisworknet.com/cis/clusters/OccupationDetails/100153?parentId=110800&section=preparation&sectionTitle=Preparation",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Optional residency/fellowship",
                "reason": "Postprofessional training separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/pharmacists.htm",
              "https://www.aacp.org/resource/pharmd-program-structures",
              "https://www.aacp.org/resource/international-students-and-graduates",
              "https://www.acpe-accredit.org/",
              "https://www.aacp.org/article/who-we-are",
              "https://apps.illinoisworknet.com/cis/clusters/OccupationDetails/100153?parentId=110800&section=preparation&sectionTitle=Preparation",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "pharmacytechnician": {
    "profileId": "pharmacytechnician",
    "title": "Pharmacy Technician",
    "contexts": [
      {
        "id": "pharmacytechnician-context-1",
        "label": "Pharmacy Technician",
        "roleScope": "Pharmacy Technician",
        "pay": [
          {
            "id": "pharmacytechnician-pay-1",
            "displayText": "$45,750 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Pharmacy technicians",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 45750.0,
              "max": 45750.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45750.0,
              "max": 45750.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics — Pharmacy Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmacytechnician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Pharmacy Technician",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm",
                  "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
                  "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_016_0000_article/065_016_0063_section/065_016_0063_k/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "PTCB500-hour work-experience option",
                "reason": "Work alternative is not formal school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/pharmacy-technicians.htm",
              "https://ptcb.org/credentials/certification/certified-pharmacy-technician/",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_016_0000_article/065_016_0063_section/065_016_0063_k/"
            ]
          }
        ]
      }
    ]
  },
  "physicaltherapist": {
    "profileId": "physicaltherapist",
    "title": "Physical Therapist",
    "contexts": [
      {
        "id": "physicaltherapist-context-1",
        "label": "Physical Therapist",
        "roleScope": "Physical Therapist",
        "pay": [
          {
            "id": "physicaltherapist-pay-1",
            "displayText": "$102,760 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Physical therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 102760.0,
              "max": 102760.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 102760.0,
              "max": 102760.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physical-therapists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physical-therapists.htm",
                "title": "BLS — Physical Therapists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "physicaltherapist-schooling-1",
            "label": "Bachelor’s + DPT",
            "roleScope": "Physical Therapist",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 7,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with DPT prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Professional DPT including clinical education",
                "min": 3,
                "max": 3,
                "sourceUrls": [
                  "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pt",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pt",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "physicaltherapyassistant": {
    "profileId": "physicaltherapyassistant",
    "title": "Physical Therapy Assistant",
    "contexts": [
      {
        "id": "physicaltherapyassistant-context-1",
        "label": "Physical Therapy Assistant",
        "roleScope": "Physical Therapy Assistant",
        "pay": [
          {
            "id": "physicaltherapyassistant-pay-1",
            "displayText": "$68,380 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Physical therapist assistants",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 68380.0,
              "max": 68380.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68380.0,
              "max": 68380.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
                "title": "BLS — Physical Therapist Assistants and Aides",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "physicaltherapyassistant-schooling-1",
            "label": "Physical-therapist-assistant associate",
            "roleScope": "Physical Therapy Assistant",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited PTA program with clinical education",
                "min": 2,
                "max": 2,
                "basis": "Field-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
                  "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pta"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm",
              "https://www.apta.org/your-career/careers-in-physical-therapy/becoming-a-pta"
            ]
          }
        ]
      }
    ]
  },
  "physicianmddo": {
    "profileId": "physicianmddo",
    "title": "Physician (MD/DO)",
    "contexts": [
      {
        "id": "physicianmddo-context-1",
        "label": "Physician (MD/DO)",
        "roleScope": "Physician (MD/DO)",
        "pay": [
          {
            "id": "physicianmddo-pay-1",
            "displayText": "$275,930 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Practicing physicians and surgeons combined",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 275930.0,
              "max": 275930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 275930.0,
              "max": 275930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
                "title": "BLS — Physicians and Surgeons",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "physicianmddo-schooling-1",
            "label": "Bachelor’s + medical school",
            "roleScope": "Physician (MD/DO)",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with premedical preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "MD or DO medical school",
                "min": 4,
                "max": 4,
                "basis": "BLS medical-school duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Residency and fellowship",
                "reason": "Postgraduate supervised employment/training, separate from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ama-assn.org/medical-residents/residency-life/what-residency",
              "https://www.aacom.org/become-a-doctor/about-osteopathic-medicine",
              "https://www.aamc.org/media/36776/download",
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "physicianassistant": {
    "profileId": "physicianassistant",
    "title": "Physician Assistant",
    "contexts": [
      {
        "id": "physicianassistant-context-1",
        "label": "Physician Assistant",
        "roleScope": "Physician Assistant",
        "pay": [
          {
            "id": "physicianassistant-pay-1",
            "displayText": "$135,880 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Physician assistants",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 135880.0,
              "max": 135880.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 135880.0,
              "max": 135880.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physician-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physician-assistants.htm",
                "title": "BLS — Physician Assistants",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "physicianassistant-schooling-1",
            "label": "Bachelor’s + PA graduate program",
            "roleScope": "Physician Assistant",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 7,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with PA prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "PA professional program with clinical rotations",
                "min": 2,
                "max": 3,
                "sourceUrls": [
                  "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/physician-assistant/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Prior healthcare employment experience",
                "reason": "Work experience, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/physician-assistant/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "podiatrist": {
    "profileId": "podiatrist",
    "title": "Podiatrist",
    "contexts": [
      {
        "id": "podiatrist-context-1",
        "label": "Podiatrist",
        "roleScope": "Podiatrist",
        "pay": [
          {
            "id": "podiatrist-pay-1",
            "displayText": "$160,300 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Podiatrists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 160300.0,
              "max": 160300.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 160300.0,
              "max": 160300.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
              "https://www.uclahealth.org/departments/surgery/education/residency/podiatric-surgery-residency"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
                "title": "BLS — Podiatrists",
                "referenceDateText": null
              },
              {
                "url": "https://www.uclahealth.org/departments/surgery/education/residency/podiatric-surgery-residency",
                "title": "UCLA — Podiatric Surgery Residency",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "podiatrist-schooling-1",
            "label": "Undergraduate study + DPM",
            "roleScope": "Podiatrist",
            "approximate": true,
            "years": {
              "min": 7,
              "max": 8,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Undergraduate preparation",
                "min": 3,
                "max": 4,
                "basis": "BLS minimum3years; bachelor’s common",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/Healthcare/Podiatrists.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "DPM professional program",
                "min": 4,
                "max": 4,
                "basis": "BLS field-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/Healthcare/Podiatrists.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Three-year residency and optional fellowship",
                "reason": "Postgraduate training separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/podiatrists.htm",
              "https://www.uclahealth.org/departments/surgery/education/residency/podiatric-surgery-residency",
              "https://www.bls.gov/ooh/Healthcare/Podiatrists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "psychologist": {
    "profileId": "psychologist",
    "title": "Psychologist",
    "contexts": [
      {
        "id": "psychologist-context-1",
        "label": "Clinical or counseling psychologist",
        "roleScope": "Clinical or counseling psychologist",
        "pay": [
          {
            "id": "psychologist-pay-1",
            "displayText": "$99,110 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Psychologists overall",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 99110.0,
              "max": 99110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 99110.0,
              "max": 99110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm",
                "title": "BLS — Psychologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "psychologist-schooling-1",
            "label": "Bachelor’s + clinical/counseling doctorate",
            "roleScope": "Clinical or counseling psychologist",
            "approximate": true,
            "years": {
              "min": 9,
              "max": 11,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Clinical/counseling doctorate including doctoral internship",
                "min": 5,
                "max": 7,
                "basis": "APA field-specific duration",
                "sourceUrls": [
                  "https://www.apa.org/action/science/clinical/education-training.aspx"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral supervised employment",
                "reason": "Post-degree experience separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm",
              "https://www.apa.org/action/science/clinical/education-training.aspx",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "psychiatrist": {
    "profileId": "psychiatrist",
    "title": "Psychiatrist",
    "contexts": [
      {
        "id": "psychiatrist-context-1",
        "label": "Psychiatrist",
        "roleScope": "Psychiatrist",
        "pay": [
          {
            "id": "psychiatrist-pay-1",
            "displayText": "$281,870 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Psychiatrists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 281870.0,
              "max": 281870.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 281870.0,
              "max": 281870.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
                "title": "BLS — Physicians and Surgeons",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "psychiatrist-schooling-1",
            "label": "Bachelor’s + medical school",
            "roleScope": "Psychiatrist",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with premedical preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "MD or DO medical school",
                "min": 4,
                "max": 4,
                "basis": "BLS medical-school duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Residency and fellowship",
                "reason": "Postgraduate supervised employment/training, separate from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
              "https://www.psychiatry.org/patients-families/what-is-psychiatry",
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "radiationtherapist": {
    "profileId": "radiationtherapist",
    "title": "Radiation Therapist",
    "contexts": [
      {
        "id": "radiationtherapist-context-1",
        "label": "Radiation Therapist",
        "roleScope": "Radiation Therapist",
        "pay": [
          {
            "id": "radiationtherapist-pay-1",
            "displayText": "$105,310 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Radiation therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 105310.0,
              "max": 105310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 105310.0,
              "max": 105310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm",
                "title": "BLS — Radiation Therapists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "radiationtherapist-schooling-1",
            "label": "Radiation-therapy associate",
            "roleScope": "Radiation Therapist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional radiation-therapy associate including clinical study",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm",
              "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/radiation-therapy",
              "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
              "https://www.asrt.org/main/career-center/careers-in-radiologic-technology",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "radiationtherapist-schooling-2",
            "label": "Radiation-therapy bachelor’s",
            "roleScope": "Radiation Therapist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional radiation-therapy bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiation-therapists.htm",
              "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/radiation-therapy",
              "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
              "https://www.asrt.org/main/career-center/careers-in-radiologic-technology",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "recreationaltherapist": {
    "profileId": "recreationaltherapist",
    "title": "Recreational Therapist",
    "contexts": [
      {
        "id": "recreationaltherapist-context-1",
        "label": "Recreational Therapist",
        "roleScope": "Recreational Therapist",
        "pay": [
          {
            "id": "recreationaltherapist-pay-1",
            "displayText": "$61,960 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Recreational therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 61960.0,
              "max": 61960.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 61960.0,
              "max": 61960.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm",
                "title": "BLS — Recreational Therapists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "recreationaltherapist-schooling-1",
            "label": "Recreational-therapy bachelor’s",
            "roleScope": "Recreational Therapist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with professional preparation and internship",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/recreational-therapists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "registerednurse": {
    "profileId": "registerednurse",
    "title": "Registered Nurse",
    "contexts": [
      {
        "id": "registerednurse-context-1",
        "label": "Registered Nurse",
        "roleScope": "Registered Nurse",
        "pay": [
          {
            "id": "registerednurse-pay-1",
            "displayText": "$97,550 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Registered nurses",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 97550.0,
              "max": 97550.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 97550.0,
              "max": 97550.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/registered-nurses.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
                "title": "BLS — Registered Nurses",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registerednurse-schooling-1",
            "label": "Prelicensure nursing associate",
            "roleScope": "Registered Nurse",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Approved prelicensure associate nursing program",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
              "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
              "https://ksbn.kansas.gov/programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "registerednurse-schooling-2",
            "label": "Prelicensure BSN",
            "roleScope": "Registered Nurse",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Approved prelicensure BSN",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
              "https://www.aacnnursing.org/students/nursing-education-pathways/baccalaureate-education",
              "https://ksbn.kansas.gov/programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "rehabilitationcounselor": {
    "profileId": "rehabilitationcounselor",
    "title": "Rehabilitation Counselor",
    "contexts": [
      {
        "id": "rehabilitationcounselor-context-1",
        "label": "Bachelor’s-level rehabilitation counseling positions",
        "roleScope": "Bachelor’s-level rehabilitation counseling positions",
        "pay": [
          {
            "id": "rehabilitationcounselor-pay-1",
            "displayText": "$46,850 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Rehabilitation counselors",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 46850.0,
              "max": 46850.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 46850.0,
              "max": 46850.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm",
                "title": "BLS — Rehabilitation Counselors",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "rehabilitationcounselor-schooling-1",
            "label": "Bachelor’s-level rehabilitation role",
            "roleScope": "Bachelor’s-level rehabilitation counseling positions",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Relevant bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/rehabilitation-counselors.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "respiratorytherapist": {
    "profileId": "respiratorytherapist",
    "title": "Respiratory Therapist",
    "contexts": [
      {
        "id": "respiratorytherapist-context-1",
        "label": "Respiratory Therapist",
        "roleScope": "Respiratory Therapist",
        "pay": [
          {
            "id": "respiratorytherapist-pay-1",
            "displayText": "$82,280 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Respiratory therapists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 82280.0,
              "max": 82280.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 82280.0,
              "max": 82280.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/respiratory-therapists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/respiratory-therapists.htm",
                "title": "BLS — Respiratory Therapists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "respiratorytherapist-schooling-1",
            "label": "Respiratory-care associate",
            "roleScope": "Respiratory Therapist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited respiratory-care associate with clinical study",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/respiratory-therapist/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "respiratorytherapist-schooling-2",
            "label": "Respiratory-care bachelor’s",
            "roleScope": "Respiratory Therapist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited respiratory-care bachelor’s with clinical study",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/respiratory-therapist/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "socialworker": {
    "profileId": "socialworker",
    "title": "Social Worker",
    "contexts": [
      {
        "id": "socialworker-context-1",
        "label": "Nonclinical BSW entry roles",
        "roleScope": "Nonclinical BSW entry roles",
        "pay": [
          {
            "id": "socialworker-pay-1",
            "displayText": "$61,780 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Social workers overall",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 61780.0,
              "max": 61780.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 61780.0,
              "max": 61780.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm",
                "title": "BLS — Social Workers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "socialworker-schooling-1",
            "label": "Social-work bachelor’s",
            "roleScope": "Nonclinical BSW entry roles",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "BSW including field learning",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "socialworker-context-2",
        "label": "Clinical social work",
        "roleScope": "Clinical social work",
        "pay": [
          {
            "id": "socialworker-pay-1",
            "displayText": "$61,780 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Social workers overall",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 61780.0,
              "max": 61780.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 61780.0,
              "max": 61780.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm",
                "title": "BLS — Social Workers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "socialworker-schooling-2",
            "label": "Bachelor’s + clinical-social-work MSW",
            "roleScope": "Clinical social work",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "MSW with practicum/internship",
                "min": 2,
                "max": 2,
                "basis": "BLS field-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Post-MSW supervised clinical employment",
                "reason": "Work experience separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/social-workers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "speechlanguagepathologist": {
    "profileId": "speechlanguagepathologist",
    "title": "Speech Language Pathologist",
    "contexts": [
      {
        "id": "speechlanguagepathologist-context-1",
        "label": "Speech Language Pathologist",
        "roleScope": "Speech Language Pathologist",
        "pay": [
          {
            "id": "speechlanguagepathologist-pay-1",
            "displayText": "$97,870 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Speech-language pathologists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 97870.0,
              "max": 97870.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 97870.0,
              "max": 97870.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm",
                "title": "BLS — Speech-Language Pathologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "speechlanguagepathologist-schooling-1",
            "label": "CSD bachelor’s + speech-language master’s",
            "roleScope": "Speech Language Pathologist",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Communication sciences/disorders bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "SLP master’s including clinical practicum",
                "min": 2,
                "max": 2,
                "basis": "ASHA field-specific duration",
                "sourceUrls": [
                  "https://www.asha.org/students/planning-your-education-in-csd"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postgraduate clinical fellowship",
                "reason": "Postgraduate clinical employment/training separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/speech-language-pathologists.htm",
              "https://www.asha.org/certification/2020-slp-certification-standards/",
              "https://www.asha.org/students/planning-your-education-in-csd",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "surgeon": {
    "profileId": "surgeon",
    "title": "Surgeon",
    "contexts": [
      {
        "id": "surgeon-context-1",
        "label": "Surgeon",
        "roleScope": "Surgeon",
        "pay": [
          {
            "id": "surgeon-pay-1",
            "displayText": "$275,930 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined physicians-and-surgeons occupation across medical and surgical specialties.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 275930.0,
              "max": 275930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 275930.0,
              "max": 275930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
              "https://www.acgme.org/newsroom/blog/2023/acgme-answers-understanding-the-role-of-the-acgme-in-residentfellow-pay/"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
                "title": "BLS — Physicians and Surgeons",
                "referenceDateText": null
              },
              {
                "url": "https://www.acgme.org/newsroom/blog/2023/acgme-answers-understanding-the-role-of-the-acgme-in-residentfellow-pay/",
                "title": "ACGME — Understanding Resident/Fellow Pay",
                "referenceDateText": "ACGME article dated October 26, 2023"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "surgeon-schooling-1",
            "label": "Bachelor’s + medical school",
            "roleScope": "Surgeon",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with premedical preparation",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "MD or DO medical school",
                "min": 4,
                "max": 4,
                "basis": "BLS medical-school duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Residency and fellowship",
                "reason": "Postgraduate supervised employment/training, separate from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
              "https://www.facs.org/for-medical-professionals/education/medical-students/",
              "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm?pg=5",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "surgicaltechnologist": {
    "profileId": "surgicaltechnologist",
    "title": "Surgical Technologist",
    "contexts": [
      {
        "id": "surgicaltechnologist-context-1",
        "label": "Surgical Technologist",
        "roleScope": "Surgical Technologist",
        "pay": [
          {
            "id": "surgicaltechnologist-pay-1",
            "displayText": "$64,650 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Surgical technologists",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 64650.0,
              "max": 64650.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 64650.0,
              "max": 64650.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm",
                "title": "BLS — Surgical Assistants and Technologists: Pay",
                "referenceDateText": "May 2025"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "surgicaltechnologist-schooling-1",
            "label": "Surgical-technology associate",
            "roleScope": "Surgical Technologist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited surgical-technology associate including clinical learning",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/surgical-technologists.htm",
              "https://www.nbstsa.org/cst-eligibility",
              "https://www.caahep.org/students/find-an-accredited-program",
              "https://www.ast.org/Members/Student_Members/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "veterinarian": {
    "profileId": "veterinarian",
    "title": "Veterinarian",
    "contexts": [
      {
        "id": "veterinarian-context-1",
        "label": "Veterinarian",
        "roleScope": "Veterinarian",
        "pay": [
          {
            "id": "veterinarian-pay-1",
            "displayText": "$130,100 per year · 2025 U.S. median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Veterinarians",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 130100.0,
              "max": 130100.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 130100.0,
              "max": 130100.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/veterinarians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/veterinarians.htm",
                "title": "BLS — Veterinarians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "veterinarian-schooling-1",
            "label": "Bachelor’s + veterinary medicine",
            "roleScope": "Veterinarian",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with veterinary prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "DVM/VMD including clinical rotations",
                "min": 4,
                "max": 4,
                "basis": "BLS field-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/OOH/healthcare/veterinarians.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Optional internship/residency",
                "reason": "Postprofessional training separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/veterinarians.htm",
              "https://navta.net/faqs/",
              "https://www.bls.gov/OOH/healthcare/veterinarians.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "veterinariantechnician": {
    "profileId": "veterinariantechnician",
    "title": "Veterinarian Technician",
    "contexts": [
      {
        "id": "veterinariantechnician-context-1",
        "label": "Veterinary technician",
        "roleScope": "Veterinary technician",
        "pay": [
          {
            "id": "veterinariantechnician-pay-1",
            "displayText": "$47,380 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined veterinary technologist-and-technician occupation.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 47380.0,
              "max": 47380.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 47380.0,
              "max": 47380.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm",
                "title": "BLS — Veterinary Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "veterinariantechnician-schooling-1",
            "label": "Veterinary-technician associate",
            "roleScope": "Veterinary technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited veterinary-technology associate",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://navta.net/faqs/",
              "https://www.avma.org/resources/pet-owners/yourvet/veterinary-technicians-and-veterinary-assistants",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "veterinariantechnician-context-2",
        "label": "Veterinary technologist",
        "roleScope": "Veterinary technologist",
        "pay": [
          {
            "id": "veterinariantechnician-pay-1",
            "displayText": "$47,380 per year · 2025 U.S. median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Combined veterinary technologist-and-technician occupation.",
            "geography": "US",
            "actualSchedule": null,
            "raw": {
              "min": 47380.0,
              "max": 47380.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 47380.0,
              "max": 47380.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/veterinary-technologists-and-technicians.htm",
                "title": "BLS — Veterinary Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "veterinariantechnician-schooling-2",
            "label": "Veterinary-technologist bachelor’s",
            "roleScope": "Veterinary technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited veterinary-technology bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://navta.net/faqs/",
              "https://www.avma.org/resources/pet-owners/yourvet/veterinary-technicians-and-veterinary-assistants",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "wellnesscoach": {
    "profileId": "wellnesscoach",
    "title": "Wellness Coach",
    "contexts": [
      {
        "id": "wellnesscoach-context-1",
        "label": "Duke health-and-well-being coaching preparation",
        "roleScope": "Duke health-and-well-being coaching preparation",
        "pay": [],
        "schooling": [
          {
            "id": "wellnesscoach-schooling-1",
            "label": "Associate + Duke coaching certificate",
            "roleScope": "Duke health-and-well-being coaching preparation",
            "approximate": true,
            "years": {
              "min": 2.75,
              "max": 2.8333333333333335,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Associate degree",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Duke virtual coaching program",
                "min": 0.75,
                "max": 0.8333333333333334,
                "basis": "published9–10calendar months ÷12",
                "sourceUrls": [
                  "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/about-dhwct-2/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Additional certification practice/experience",
                "reason": "Outside-program credential practice is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.nbme.org/examinees/health-wellness-coach-certifying-exam/",
              "https://nbhwc.org/wp-content/uploads/2026/04/NBHWC-Program-Approval-Handbook-2026-2.pdf",
              "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/about-dhwct-2/",
              "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/apply-register-dhwct/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "wellnesscoach-context-2",
        "label": "VA health-and-wellness coach, degree-based route",
        "roleScope": "VA health-and-wellness coach, degree-based route",
        "pay": [
          {
            "id": "wellnesscoach-pay-1",
            "displayText": "Cleveland: $52,688–$83,787 per year.",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time federal health-and-wellness coaching role spanning grades GS-7 through GS-9.",
            "geography": "Cleveland, Ohio",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 52688.0,
              "max": 83787.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 52688.0,
              "max": 83787.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.usajobs.gov/job/889040100"
            ],
            "sources": [
              {
                "url": "https://www.usajobs.gov/job/889040100",
                "title": "USAJOBS / Department of Veterans Affairs — Cleveland health and wellness coaching announcement 889040100, announcement CBSR-13072843-26-MB",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "wellnesscoach-schooling-2",
            "label": "Relevant bachelor’s + Duke coaching",
            "roleScope": "VA health-and-wellness coach, degree-based route",
            "approximate": true,
            "years": {
              "min": 4.75,
              "max": 4.833333333333333,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Relevant behavioral/social-science bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Duke virtual coaching program",
                "min": 0.75,
                "max": 0.8333333333333334,
                "basis": "published9–10calendar months ÷12",
                "sourceUrls": [
                  "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/about-dhwct-2/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Additional certification practice/experience",
                "reason": "Outside-program credential practice is separate"
              },
              {
                "label": "GS9 specialized experience",
                "reason": "One qualifying employment year is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.nbme.org/examinees/health-wellness-coach-certifying-exam/",
              "https://nbhwc.org/wp-content/uploads/2026/04/NBHWC-Program-Approval-Handbook-2026-2.pdf",
              "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/about-dhwct-2/",
              "https://dhwprograms.dukehealth.org/health-wellbeing-coach-training/apply-register-dhwct/",
              "https://www.usajobs.gov/job/889040100",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "advancedcardiacsonographeracs": {
    "profileId": "advancedcardiacsonographeracs",
    "title": "Advanced Cardiac Sonographer (ACS)",
    "contexts": [
      {
        "id": "advancedcardiacsonographeracs-context-1",
        "label": "Advanced Cardiac Sonographer (ACS)",
        "roleScope": "Advanced Cardiac Sonographer (ACS)",
        "pay": [
          {
            "id": "advancedcardiacsonographeracs-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "U.S. Bureau of Labor Statistics — Diagnostic Medical Sonographers",
                "referenceDateText": "last modified2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "advancedcardiacsonographeracs-schooling-supplement",
            "label": "Cardiac-sonography bachelor’s + advanced program",
            "roleScope": "Advanced Cardiac Sonographer (ACS)",
            "approximate": true,
            "years": {
              "min": 5,
              "max": 5,
              "bound": "point"
            },
            "components": [
              {
                "label": "Cardiac-sonography bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "Published complete program duration",
                "sourceUrls": [
                  "https://www.seattleu.edu/academics/all-programs/diagnostic-ultrasound-bs/"
                ]
              },
              {
                "label": "Mayo advanced cardiovascular sonography certificate",
                "min": 1,
                "max": 1,
                "basis": "12calendar months÷12;clinical training included",
                "sourceUrls": [
                  "https://college.mayo.edu/academics/health-sciences-education/advanced-cardiovascular-sonography-program-minnesota/",
                  "https://college.mayo.edu/academics/health-sciences-education/advanced-cardiovascular-sonography-program-minnesota/application-process/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Three years of clinical echocardiography work",
                "reason": "Mayo entry employment requirement;not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.seattleu.edu/academics/all-programs/diagnostic-ultrasound-bs/",
              "https://college.mayo.edu/academics/health-sciences-education/advanced-cardiovascular-sonography-program-minnesota/",
              "https://college.mayo.edu/academics/health-sciences-education/advanced-cardiovascular-sonography-program-minnesota/application-process/"
            ]
          }
        ]
      }
    ]
  },
  "bloodbanktechnician": {
    "profileId": "bloodbanktechnician",
    "title": "Blood Bank Technician",
    "contexts": [
      {
        "id": "bloodbanktechnician-context-1",
        "label": "Blood-component manufacturing",
        "roleScope": "Blood-component manufacturing",
        "pay": [
          {
            "id": "bloodbanktechnician-pay-1",
            "displayText": "$21.57 per hour · advertised starting rate, plus shift differential",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-starting-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One blood-component-manufacturing position.",
            "geography": "Employer-specific opening",
            "actualSchedule": null,
            "raw": {
              "min": 21.57,
              "max": 21.57,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 44865.6,
              "max": 44865.6,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-03-25",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory"
            ],
            "sources": [
              {
                "url": "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
                "title": "University of Cincinnati — Hoxworth Blood Bank Technician, Components Manufacturing Laboratory, REQ101813; employer-authored HERC listing.",
                "referenceDateText": "Posted 2026-03-25"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "bloodbanktechnician-schooling-1",
            "label": "Bachelor’s: component manufacturing",
            "roleScope": "Blood-component manufacturing",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s in employer-accepted field",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
              "https://www.communityblood.org/join-our-team/production-distribution-technician/",
              "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "bloodbanktechnician-context-2",
        "label": "Blood-component manufacturing experience route",
        "roleScope": "Blood-component manufacturing experience route",
        "pay": [
          {
            "id": "bloodbanktechnician-pay-1",
            "displayText": "$21.57 per hour · advertised starting rate, plus shift differential",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-starting-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One blood-component-manufacturing position.",
            "geography": "Employer-specific opening",
            "actualSchedule": null,
            "raw": {
              "min": 21.57,
              "max": 21.57,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 44865.6,
              "max": 44865.6,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-03-25",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory"
            ],
            "sources": [
              {
                "url": "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
                "title": "University of Cincinnati — Hoxworth Blood Bank Technician, Components Manufacturing Laboratory, REQ101813; employer-authored HERC listing.",
                "referenceDateText": "Posted 2026-03-25"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "bloodbanktechnician-schooling-2",
            "label": "Workplace training",
            "roleScope": "Blood-component manufacturing experience route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
                  "https://www.communityblood.org/join-our-team/production-distribution-technician/",
                  "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Four years of relevant work experience",
                "reason": "Employer accepts experience in place of bachelor’s; employment is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
              "https://www.communityblood.org/join-our-team/production-distribution-technician/",
              "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20"
            ]
          }
        ]
      },
      {
        "id": "bloodbanktechnician-context-3",
        "label": "Blood production/distribution employer route",
        "roleScope": "Blood production/distribution employer route",
        "pay": [],
        "schooling": [
          {
            "id": "bloodbanktechnician-schooling-3",
            "label": "Workplace training",
            "roleScope": "Blood production/distribution employer route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
                  "https://www.communityblood.org/join-our-team/production-distribution-technician/",
                  "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://main.hercjobs.org/jobs/22147153/blood-bank-technician-2nd-or-3rd-shift-hoxworth-blood-center-components-manufacturing-laboratory",
              "https://www.communityblood.org/join-our-team/production-distribution-technician/",
              "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-F/part-606/subpart-B/section-606.20"
            ]
          }
        ]
      }
    ]
  },
  "cardiovasculartechnologist": {
    "profileId": "cardiovasculartechnologist",
    "title": "Cardiovascular Technologist",
    "contexts": [
      {
        "id": "cardiovasculartechnologist-context-1",
        "label": "Cardiovascular Technologist",
        "roleScope": "Cardiovascular Technologist",
        "pay": [
          {
            "id": "cardiovasculartechnologist-pay-1",
            "displayText": "$74,310 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Cardiovascular technologists and technicians combined.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
                "title": "BLS — Cardiovascular Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "cardiovasculartechnologist-schooling-1",
            "label": "Cardiovascular-technology associate",
            "roleScope": "Cardiovascular Technologist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Cardiovascular-technology associate with clinical learning",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
              "https://college.mayo.edu/academics/health-sciences-education/cardiovascular-invasive-specialist-minnesota/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "certifiedcardiogenictechniciancct": {
    "profileId": "certifiedcardiogenictechniciancct",
    "title": "Certified Cardiogenic Technician (CCT)",
    "contexts": [
      {
        "id": "certifiedcardiogenictechniciancct-context-1",
        "label": "Certified Cardiogenic Technician (CCT)",
        "roleScope": "Certified Cardiogenic Technician (CCT)",
        "pay": [
          {
            "id": "certifiedcardiogenictechniciancct-pay-1",
            "displayText": "$74,310 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Cardiovascular technologists and technicians combined.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics — Cardiovascular Technologists and Technicians, Occupational Outlook Handbook.",
                "referenceDateText": "Modified 2026-08-27; wage May 2025; projections 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "certifiedcardiogenictechniciancct-schooling-1",
            "label": "Workplace training",
            "roleScope": "Certified Cardiogenic Technician (CCT)",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://cci-online.org/credentials/certified-cardiographic-technician/",
                  "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Qualifying cardiovascular/allied-health employment for CCT",
                "reason": "Employment route counted separately from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/certified-cardiographic-technician/",
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ]
          }
        ]
      }
    ]
  },
  "certifiedrhythmanalysistechniciancrat": {
    "profileId": "certifiedrhythmanalysistechniciancrat",
    "title": "Certified Rhythm Analysis Technician (CRAT)",
    "contexts": [
      {
        "id": "certifiedrhythmanalysistechniciancrat-context-1",
        "label": "Mayo cardiac-monitor interpretation technician, experience-entry route",
        "roleScope": "Mayo cardiac-monitor interpretation technician, experience-entry route",
        "pay": [
          {
            "id": "certifiedrhythmanalysistechniciancrat-pay-1",
            "displayText": "$21.55–$30.22 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One cardiac-monitoring position; offer depends on the opening and required experience.",
            "geography": "Phoenix, Arizona",
            "actualSchedule": null,
            "raw": {
              "min": 21.55,
              "max": 30.22,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 44824.0,
              "max": 62857.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504",
                "title": "Mayo Clinic — Cardiac Monitor Interpretation Tech, Phoenix, job 380112",
                "referenceDateText": "Posted 2026-06-12"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "certifiedrhythmanalysistechniciancrat-schooling-1",
            "label": "Workplace training",
            "roleScope": "Mayo cardiac-monitor interpretation technician, experience-entry route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://cci-online.org/credentials/certified-rhythm-analysis-technician/",
                  "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Qualifying employment for CRAT",
                "reason": "Employment route counted separately from schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/certified-rhythm-analysis-technician/",
              "https://jobs.mayoclinic.org/job/phoenix/cardiac-monitor-interpretation-tech/33647/96351431504"
            ]
          }
        ]
      }
    ]
  },
  "clinicallaboratorytechnician": {
    "profileId": "clinicallaboratorytechnician",
    "title": "Clinical Laboratory Technician",
    "contexts": [
      {
        "id": "clinicallaboratorytechnician-context-1",
        "label": "Clinical Laboratory Technician",
        "roleScope": "Clinical Laboratory Technician",
        "pay": [
          {
            "id": "clinicallaboratorytechnician-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Clinical laboratory technologists and technicians combined.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "BLS — Clinical Laboratory Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicallaboratorytechnician-schooling-1",
            "label": "Accredited MLT associate",
            "roleScope": "Clinical Laboratory Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Associate-level MLT including professional laboratory program",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://ascls.org/how-do-i-become-a-laboratory-professional/",
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "computertomographycttechnologist": {
    "profileId": "computertomographycttechnologist",
    "title": "Computer Tomography (CT) Technologist",
    "contexts": [
      {
        "id": "computertomographycttechnologist-context-1",
        "label": "Computer Tomography (CT) Technologist",
        "roleScope": "Computer Tomography (CT) Technologist",
        "pay": [
          {
            "id": "computertomographycttechnologist-pay-1",
            "displayText": "$80,110 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Radiologic technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
                "title": "BLS — Radiologic and MRI Technologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "computertomographycttechnologist-schooling-supplement",
            "label": "Associate imaging degree + CT certificate",
            "roleScope": "Computer Tomography (CT) Technologist",
            "approximate": true,
            "years": {
              "min": 2.5,
              "max": 2.5,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant associate imaging degree",
                "min": 2,
                "max": 2,
                "basis": "Government associate anchor applied only to this expressly required degree route",
                "sourceUrls": [
                  "https://www.pbsc.edu/programs/computed-tomography-atc.php",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "PBSC CT advanced certificate",
                "min": 0.5,
                "max": 0.5,
                "basis": "Published one-term program expressed as approximately half an academic year;not a universal certificate duration",
                "sourceUrls": [
                  "https://www.pbsc.edu/programs/computed-tomography-atc.php"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Licensing and credential processing",
                "reason": "Administrative time,not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.pbsc.edu/programs/computed-tomography-atc.php",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "cytogenetictechnologist": {
    "profileId": "cytogenetictechnologist",
    "title": "Cytogenetic Technologist",
    "contexts": [
      {
        "id": "cytogenetictechnologist-context-1",
        "label": "Cytogenetic Technologist",
        "roleScope": "Cytogenetic Technologist",
        "pay": [
          {
            "id": "cytogenetictechnologist-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: clinical laboratory technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, Clinical Laboratory Technologists and Technicians",
                "referenceDateText": "Last modified August 27, 2026. Wage reference May 2025; projection period 2025–2035."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "cytogenetictechnologist-schooling-1",
            "label": "Cytogenetic-technology bachelor’s",
            "roleScope": "Cytogenetic Technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with integrated cytogenetic professional track and prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/CG",
              "https://naacls.org/students/",
              "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/cytogenetic-technology.html",
              "https://naacls.org/NAACLS-program-search/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "cytotechnologist": {
    "profileId": "cytotechnologist",
    "title": "Cytotechnologist",
    "contexts": [
      {
        "id": "cytotechnologist-context-1",
        "label": "Cytotechnologist",
        "roleScope": "Cytotechnologist",
        "pay": [
          {
            "id": "cytotechnologist-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: clinical laboratory technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, “Clinical Laboratory Technologists and Technicians.”",
                "referenceDateText": "Page last modified 2026-08-27; wage reference May 2025; outlook 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "cytotechnologist-schooling-1",
            "label": "Bachelor’s + UNMC cytology master’s",
            "roleScope": "Cytotechnologist",
            "approximate": true,
            "years": {
              "min": 5.333333333333333,
              "max": 5.333333333333333,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with applicable prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Diagnostic-cytology master’s",
                "min": 1.3333333333333333,
                "max": 1.3333333333333333,
                "basis": "published16-calendar-month program ÷12",
                "sourceUrls": [
                  "https://catalog.unmc.edu/allied-health-professions/cyto/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://shp.rutgers.edu/ms-diagnostic-cytopathology/",
              "https://assets-global.website-files.com/5f466098572bfe97f28d59df/65dce0650963b32373e6276f_2023%20CytoStandards_FinalBoDApproved_w%20Appendix%20A_2023-12-07.pdf",
              "https://www.caahep.org/committees-on-accreditation/cytology",
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/CT",
              "https://www.ascp.org/news/news-details/2023/10/05/caahep-updates-cytologist-nomenclature-and-educational-standards",
              "https://catalog.unmc.edu/allied-health-professions/cyto/",
              "https://www.unmc.edu/alliedhealth/academics/programs/cyto/admission/index.html",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "diagnosticmedicalsonographer": {
    "profileId": "diagnosticmedicalsonographer",
    "title": "Diagnostic Medical Sonographer",
    "contexts": [
      {
        "id": "diagnosticmedicalsonographer-context-1",
        "label": "Diagnostic Medical Sonographer",
        "roleScope": "Diagnostic Medical Sonographer",
        "pay": [
          {
            "id": "diagnosticmedicalsonographer-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "Bureau of Labor Statistics — Diagnostic Medical Sonographers",
                "referenceDateText": "2026-08-27 (last modified)"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "diagnosticmedicalsonographer-schooling-1",
            "label": "Sonography bachelor’s",
            "roleScope": "Diagnostic Medical Sonographer",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Full sonography bachelor’s route",
                "min": 4,
                "max": 4,
                "basis": "Complete college-program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                  "https://www.inteleos.org/certification/registered-diagnostic-medical-sonographer/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
              "https://www.inteleos.org/certification/registered-diagnostic-medical-sonographer/"
            ]
          }
        ]
      }
    ]
  },
  "electrocardiographicecgorekgtechnician": {
    "profileId": "electrocardiographicecgorekgtechnician",
    "title": "Electrocardiographic (ECG or EKG) Technician",
    "contexts": [
      {
        "id": "electrocardiographicecgorekgtechnician-context-1",
        "label": "Electrocardiographic (ECG or EKG) Technician",
        "roleScope": "Electrocardiographic (ECG or EKG) Technician",
        "pay": [
          {
            "id": "electrocardiographicecgorekgtechnician-pay-1",
            "displayText": "$74,310 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: cardiovascular technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
                "title": "BLS — Cardiovascular Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "electrocardiographicecgorekgtechnician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Electrocardiographic (ECG or EKG) Technician",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.nhanow.com/certification/nha-certifications/certified-ekg-technician-(cet)",
                  "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.nhanow.com/certification/nha-certifications/certified-ekg-technician-(cet)",
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ]
          }
        ]
      }
    ]
  },
  "neurodiagnostictechnologist": {
    "profileId": "neurodiagnostictechnologist",
    "title": "Neurodiagnostic Technologist",
    "contexts": [
      {
        "id": "neurodiagnostictechnologist-context-1",
        "label": "Neurodiagnostic Technologist",
        "roleScope": "Neurodiagnostic Technologist",
        "pay": [
          {
            "id": "neurodiagnostictechnologist-pay-1",
            "displayText": "$50,290 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Health Technologists and Technicians, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 50290.0,
              "max": 50290.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 50290.0,
              "max": 50290.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2099.01"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2099.01",
                "title": "O*NET OnLine — Neurodiagnostic Technologists29-2099.01",
                "referenceDateText": "updated2026."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "neurodiagnostictechnologist-schooling-1",
            "label": "Neurodiagnostic professional program",
            "roleScope": "Neurodiagnostic Technologist",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 2,
              "bound": "range",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Direct-entry neurodiagnostic education with clinical preparation",
                "min": 1,
                "max": 2,
                "basis": "Mayo occupation-specific complete education estimate",
                "sourceUrls": [
                  "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/neurodiagnostic-technologist/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/neurodiagnostic-technologist/",
              "https://www.aset.org/choosing-a-neurodiagnostic-program/",
              "https://www.coa-ndt.org/"
            ]
          }
        ]
      }
    ]
  },
  "exercisephysiologist": {
    "profileId": "exercisephysiologist",
    "title": "Exercise Physiologist",
    "contexts": [
      {
        "id": "exercisephysiologist-context-1",
        "label": "Exercise Physiologist",
        "roleScope": "Exercise Physiologist",
        "pay": [
          {
            "id": "exercisephysiologist-pay-1",
            "displayText": "$59,460 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: exercise physiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 59460.0,
              "max": 59460.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 59460.0,
              "max": 59460.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm",
                "title": "BLS — Exercise Physiologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "exercisephysiologist-schooling-1",
            "label": "Exercise-physiology bachelor’s",
            "roleScope": "Exercise Physiologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Exercise physiology/science or related bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm",
              "https://acsm.org/certification/get-certified/clinical-exercise-physiologist/",
              "https://acsm.org/certification/get-certified/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "geneticcounselorhistotechnician": {
    "profileId": "geneticcounselorhistotechnician",
    "title": "Genetic Counselor Histotechnician",
    "contexts": [
      {
        "id": "geneticcounselorhistotechnician-context-1",
        "label": "Genetic counseling",
        "roleScope": "Genetic counseling",
        "pay": [
          {
            "id": "geneticcounselorhistotechnician-pay-1",
            "displayText": "$100,040 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Career component: genetic counselors.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 100040.0,
              "max": 100040.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 100040.0,
              "max": 100040.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm",
                "title": "BLS — Genetic Counselors.",
                "referenceDateText": "Page modified 2026-08-27; wage May 2025 and projection 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "geneticcounselorhistotechnician-schooling-1",
            "label": "Bachelor’s + genetic-counseling master’s",
            "roleScope": "Genetic counseling",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with relevant prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Genetic-counseling master’s with clinical rotations",
                "min": 2,
                "max": 2,
                "basis": "BLS field-specific duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm",
              "https://www.gceducation.org/find-a-program/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "geneticcounselorhistotechnician-context-2",
        "label": "Histotechnician",
        "roleScope": "Histotechnician",
        "pay": [
          {
            "id": "geneticcounselorhistotechnician-pay-2",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Histotechnician context: broader clinical laboratory technologist-and-technician group, including several specialties and education levels.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2012.01"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2012.01",
                "title": "O*NET OnLine / U.S. Department of Labor — Histology Technicians, 29-2012.01",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "geneticcounselorhistotechnician-schooling-2",
            "label": "Histologic-technician associate",
            "roleScope": "Histotechnician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Houston City College complete HT associate route",
                "min": 2,
                "max": 2,
                "basis": "field-specific published completeAAS curriculum",
                "sourceUrls": [
                  "https://www.hccs.edu/programs--courses/explore-all-programs/histologic-technician/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/HT",
              "https://www.hccs.edu/programs--courses/explore-all-programs/histologic-technician/"
            ]
          }
        ]
      }
    ]
  },
  "histotechnologist": {
    "profileId": "histotechnologist",
    "title": "Histotechnologist",
    "contexts": [
      {
        "id": "histotechnologist-context-1",
        "label": "Histotechnologist",
        "roleScope": "Histotechnologist",
        "pay": [
          {
            "id": "histotechnologist-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: clinical laboratory technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "BLS — Clinical Laboratory Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "histotechnologist-schooling-1",
            "label": "Histotechnology bachelor’s",
            "roleScope": "Histotechnologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Histotechnology bachelor’s including prerequisite college and professional track",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/HTL",
              "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/histotechnology.html",
              "https://www.mdanderson.org/content/dam/mdanderson/documents/education-training/school-of-health-professions/HTL-2year-program2027prereqs-FAQS.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "magneticresonancemrtechnologist": {
    "profileId": "magneticresonancemrtechnologist",
    "title": "Magnetic Resonance (MR) Technologist",
    "contexts": [
      {
        "id": "magneticresonancemrtechnologist-context-1",
        "label": "Magnetic Resonance (MR) Technologist",
        "roleScope": "Magnetic Resonance (MR) Technologist",
        "pay": [
          {
            "id": "magneticresonancemrtechnologist-pay-1",
            "displayText": "$95,480 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: magnetic resonance imaging technologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 95480.0,
              "max": 95480.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 95480.0,
              "max": 95480.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
                "title": "BLS Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "magneticresonancemrtechnologist-schooling-1",
            "label": "Primary MRI associate route",
            "roleScope": "Magnetic Resonance (MR) Technologist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Associate-level approved primary MRI professional program",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/mri",
              "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
              "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/postprimary-requirement",
              "https://college.mayo.edu/academics/health-sciences-education/magnetic-resonance-imaging-mri-program-minnesota/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "mammographer": {
    "profileId": "mammographer",
    "title": "Mammographer",
    "contexts": [
      {
        "id": "mammographer-context-1",
        "label": "Mammographer",
        "roleScope": "Mammographer",
        "pay": [
          {
            "id": "mammographer-pay-1",
            "displayText": "$80,110 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: radiologic technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
                "title": "U.S. Bureau of Labor Statistics — Radiologic and MRI Technologists",
                "referenceDateText": "last modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "mammographer-schooling-supplement",
            "label": "Associate radiography degree + mammography certificate",
            "roleScope": "Mammographer",
            "approximate": true,
            "years": {
              "min": 2.5,
              "max": 2.5,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate radiography preparation",
                "min": 2,
                "max": 2,
                "basis": "Government associate anchor for specified prerequisite route",
                "sourceUrls": [
                  "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/diagnostic-imaging/mammography-certificate.html",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "MD Anderson mammography certificate",
                "min": 0.5,
                "max": 0.5,
                "basis": "One academic semester≈0.5year;required clinical internship included",
                "sourceUrls": [
                  "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/diagnostic-imaging/mammography-certificate.html"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Credential-examination administration",
                "reason": "Administrative time,not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/diagnostic-imaging/mammography-certificate.html",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicallaboratoryscientist": {
    "profileId": "medicallaboratoryscientist",
    "title": "Medical Laboratory Scientist",
    "contexts": [
      {
        "id": "medicallaboratoryscientist-context-1",
        "label": "Medical Laboratory Scientist",
        "roleScope": "Medical Laboratory Scientist",
        "pay": [
          {
            "id": "medicallaboratoryscientist-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: clinical laboratory technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "BLS — Clinical Laboratory Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicallaboratoryscientist-schooling-1",
            "label": "Medical-laboratory-science bachelor’s",
            "roleScope": "Medical Laboratory Scientist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Integrated professional MLS bachelor’s with clinical learning",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/medical-laboratory-scientist/",
              "https://ascls.org/how-do-i-become-a-laboratory-professional/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicallaboratorytechnician": {
    "profileId": "medicallaboratorytechnician",
    "title": "Medical Laboratory Technician",
    "contexts": [
      {
        "id": "medicallaboratorytechnician-context-1",
        "label": "Medical Laboratory Technician",
        "roleScope": "Medical Laboratory Technician",
        "pay": [
          {
            "id": "medicallaboratorytechnician-pay-1",
            "displayText": "$62,930 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: clinical laboratory technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 62930.0,
              "max": 62930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/clinical-laboratory-technologists-and-technicians.htm",
                "title": "BLS — Clinical Laboratory Technologists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicallaboratorytechnician-schooling-1",
            "label": "Accredited MLT associate",
            "roleScope": "Medical Laboratory Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Associate-level MLT including professional laboratory program",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://ascls.org/how-do-i-become-a-laboratory-professional/",
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/MLT",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "nuclearmedicinetechnologist": {
    "profileId": "nuclearmedicinetechnologist",
    "title": "Nuclear Medicine Technologist",
    "contexts": [
      {
        "id": "nuclearmedicinetechnologist-context-1",
        "label": "Nuclear Medicine Technologist",
        "roleScope": "Nuclear Medicine Technologist",
        "pay": [
          {
            "id": "nuclearmedicinetechnologist-pay-1",
            "displayText": "$101,370 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: nuclear medicine technologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 101370.0,
              "max": 101370.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 101370.0,
              "max": 101370.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
                "title": "BLS — Nuclear Medicine Technologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "nuclearmedicinetechnologist-schooling-1",
            "label": "Nuclear-medicine associate",
            "roleScope": "Nuclear Medicine Technologist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional nuclear-medicine degree with clinical education",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/nuclear-medicine-technologist/",
              "https://www.nmtcb.org/exams/nuclear-medicine/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "nuclearmedicinetechnologist-schooling-2",
            "label": "Nuclear-medicine bachelor’s",
            "roleScope": "Nuclear Medicine Technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional nuclear-medicine degree with clinical education",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://college.mayo.edu/academics/explore-health-care-careers/careers-a-z/nuclear-medicine-technologist/",
              "https://www.nmtcb.org/exams/nuclear-medicine/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "nutritionistdietitian": {
    "profileId": "nutritionistdietitian",
    "title": "Nutritionist/Dietitian",
    "contexts": [
      {
        "id": "nutritionistdietitian-context-1",
        "label": "Registered Dietitian Nutritionist route",
        "roleScope": "Registered Dietitian Nutritionist route",
        "pay": [
          {
            "id": "nutritionistdietitian-pay-1",
            "displayText": "$76,400 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: dietitians and nutritionists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 76400.0,
              "max": 76400.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 76400.0,
              "max": 76400.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm",
                "title": "BLS — Dietitians and Nutritionists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "nutritionistdietitian-schooling-1",
            "label": "Dietetics bachelor’s + KU MS/internship",
            "roleScope": "Registered Dietitian Nutritionist route",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s including accredited didactic dietetics coursework",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "KU dual master’s and dietetic internship",
                "min": 2,
                "max": 2,
                "basis": "program example",
                "sourceUrls": [
                  "https://degrees.ku.edu/graduate/masters/dietetics-and-nutrition/",
                  "https://catalog.ku.edu/health-professions/dietetics-nutrition/ms/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.cdrnet.org/RDNeligibility",
              "https://www.cdrnet.org/graduatedegree",
              "https://www.eatright.org/become-an-rdn",
              "https://www.eatrightpro.org/acend",
              "https://degrees.ku.edu/graduate/masters/dietetics-and-nutrition/",
              "https://catalog.ku.edu/health-professions/dietetics-nutrition/ms/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "occupationaltherapistassistant": {
    "profileId": "occupationaltherapistassistant",
    "title": "Occupational Therapist Assistant",
    "contexts": [
      {
        "id": "occupationaltherapistassistant-context-1",
        "label": "Occupational Therapist Assistant",
        "roleScope": "Occupational Therapist Assistant",
        "pay": [
          {
            "id": "occupationaltherapistassistant-pay-1",
            "displayText": "$72,300 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: occupational therapy assistants.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 72300.0,
              "max": 72300.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 72300.0,
              "max": 72300.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/occupational-therapy-assistants-and-aides.htm",
                "title": "BLS — Occupational Therapy Assistants and Aides",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "occupationaltherapistassistant-schooling-1",
            "label": "Occupational-therapy-assistant associate",
            "roleScope": "Occupational Therapist Assistant",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited OTA associate including fieldwork",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aota.org/education/find-a-school",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "occupationaltherapistassistant-schooling-2",
            "label": "Occupational-therapy-assistant bachelor’s",
            "roleScope": "Occupational Therapist Assistant",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Accredited OTA bachelor’s including fieldwork",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aota.org/education/find-a-school",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_054_0000_article/065_054_0006_section/065_054_0006_k/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "ophthalmictechniciantechnologist": {
    "profileId": "ophthalmictechniciantechnologist",
    "title": "Ophthalmic Technician/Technologist",
    "contexts": [
      {
        "id": "ophthalmictechniciantechnologist-context-1",
        "label": "Ophthalmic medical technician",
        "roleScope": "Ophthalmic medical technician",
        "pay": [
          {
            "id": "ophthalmictechniciantechnologist-pay-1",
            "displayText": "$45,570 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Career component: ophthalmic medical technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45570.0,
              "max": 45570.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2057.00"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2057.00",
                "title": "O*NET — Ophthalmic Medical Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ophthalmictechniciantechnologist-schooling-1",
            "label": "Workplace training",
            "roleScope": "Ophthalmic medical technician",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional formal school on this issuer-defined workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit highschool, workplace progression and professional independent-study/CE pathway",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Prior credential and qualifying work experience",
                "reason": "Employment-based progression separate"
              }
            ],
            "requiredPreparation": [
              {
                "label": "Approved independent-study course for COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "1,000 supervised employment hours for COA",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "12 continuing-education credits for COT via COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              },
              {
                "label": "2,000 supervised work hours as COA for COT",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              }
            ],
            "sourceUrls": [
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
            ]
          },
          {
            "id": "ophthalmictechniciantechnologist-schooling-3",
            "label": "Duke ophthalmic-technician certificate",
            "roleScope": "Ophthalmic medical technician",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Duke full-time ophthalmic-technician certificate with clinical rotations",
                "min": 1,
                "max": 1,
                "basis": "published complete one-year program",
                "sourceUrls": [
                  "https://dukeeyecenter.duke.edu/OpTech",
                  "https://medicine.bulletins.duke.edu/allprograms/certificate/a-opt-c"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
              "https://dukeeyecenter.duke.edu/OpTech",
              "https://medicine.bulletins.duke.edu/allprograms/certificate/a-opt-c"
            ]
          }
        ]
      },
      {
        "id": "ophthalmictechniciantechnologist-context-2",
        "label": "Ophthalmic medical technologist",
        "roleScope": "Ophthalmic medical technologist",
        "pay": [
          {
            "id": "ophthalmictechniciantechnologist-pay-2",
            "displayText": "$50,290 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Technologist context: broader Health Technologists and Technicians, All Other group, containing several distinct occupations.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 50290.0,
              "max": 50290.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 50290.0,
              "max": 50290.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/29-2099.05"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/29-2099.05",
                "title": "O*NET — Ophthalmic Medical Technologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ophthalmictechniciantechnologist-schooling-2",
            "label": "Workplace training",
            "roleScope": "Ophthalmic medical technologist",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional formal school on this issuer-defined workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit highschool, workplace progression and professional independent-study/CE pathway",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Prior COT credential and qualifying experience",
                "reason": "Employment-based progression separate"
              }
            ],
            "requiredPreparation": [
              {
                "label": "Approved independent-study course for COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "1,000 supervised employment hours for COA",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/"
                ]
              },
              {
                "label": "12 continuing-education credits for COT via COA",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              },
              {
                "label": "2,000 supervised work hours as COA for COT",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/"
                ]
              },
              {
                "label": "12 continuing-education credits for COMT via COT",
                "kind": "professional-learning",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/"
                ]
              },
              {
                "label": "6,000 supervised work hours as COT for COMT",
                "kind": "experience",
                "sourceUrls": [
                  "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/"
                ]
              }
            ],
            "sourceUrls": [
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-assistant/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-technician/",
              "https://www.jcahpo.org/certification/certifications/certified-ophthalmic-medical-technologist/"
            ]
          }
        ]
      }
    ]
  },
  "ophthalmicdispensingoptician": {
    "profileId": "ophthalmicdispensingoptician",
    "title": "Ophthalmic Dispensing Optician",
    "contexts": [
      {
        "id": "ophthalmicdispensingoptician-context-1",
        "label": "Ophthalmic Dispensing Optician",
        "roleScope": "Ophthalmic Dispensing Optician",
        "pay": [
          {
            "id": "ophthalmicdispensingoptician-pay-1",
            "displayText": "$47,260 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: dispensing opticians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 47260.0,
              "max": 47260.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 47260.0,
              "max": 47260.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm",
                "title": "BLS — Opticians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ophthalmicdispensingoptician-schooling-1",
            "label": "Workplace training",
            "roleScope": "Ophthalmic Dispensing Optician",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm"
            ]
          },
          {
            "id": "ophthalmicdispensingoptician-schooling-2",
            "label": "Ophthalmic-dispensing associate",
            "roleScope": "Ophthalmic Dispensing Optician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Ophthalmic-dispensing associate",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/opticians-dispensing.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "optometrist": {
    "profileId": "optometrist",
    "title": "Optometrist",
    "contexts": [
      {
        "id": "optometrist-context-1",
        "label": "Optometrist",
        "roleScope": "Optometrist",
        "pay": [
          {
            "id": "optometrist-pay-1",
            "displayText": "$136,570 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: optometrists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 136570.0,
              "max": 136570.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 136570.0,
              "max": 136570.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/optometrists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/optometrists.htm",
                "title": "BLS — Optometrists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "optometrist-schooling-1",
            "label": "Bachelor’s + optometry professional program",
            "roleScope": "Optometrist",
            "approximate": true,
            "years": {
              "min": 8,
              "max": 8,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Bachelor’s with optometry prerequisites",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "Doctor of Optometry",
                "min": 4,
                "max": 4,
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/optometrists.htm",
                  "https://www.aoa.org/practice/patient-and-community-education-downloads/optometry-careers",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://www.bls.gov/ooh/healthcare/optometrists.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Optional residency",
                "reason": "Postprofessional training separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/optometrists.htm",
              "https://www.aoa.org/practice/patient-and-community-education-downloads/optometry-careers",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
              "https://www.bls.gov/ooh/healthcare/optometrists.htm"
            ]
          }
        ]
      }
    ]
  },
  "phlebotomist": {
    "profileId": "phlebotomist",
    "title": "Phlebotomist",
    "contexts": [
      {
        "id": "phlebotomist-context-1",
        "label": "Phlebotomist",
        "roleScope": "Phlebotomist",
        "pay": [
          {
            "id": "phlebotomist-pay-1",
            "displayText": "$45,230 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: phlebotomists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 45230.0,
              "max": 45230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45230.0,
              "max": 45230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/phlebotomists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
                "title": "BLS: Phlebotomists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "phlebotomist-schooling-1",
            "label": "Workplace training",
            "roleScope": "Phlebotomist",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
                  "https://www.ascp.org/boc/explore-credentials/view-all-credentials/PBT",
                  "https://naacls.org/NAACLS-program-search/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/PBT",
              "https://naacls.org/NAACLS-program-search/"
            ]
          },
          {
            "id": "phlebotomist-schooling-2",
            "label": "Phlebotomy certificate: under one year",
            "roleScope": "Phlebotomist",
            "approximate": true,
            "years": {
              "min": null,
              "max": 1,
              "bound": "upper-bound",
              "maxExclusive": true
            },
            "components": [
              {
                "label": "Certificate program",
                "min": null,
                "max": 1,
                "basis": "Strict upper-bound duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
                  "https://www.ascp.org/boc/explore-credentials/view-all-credentials/PBT",
                  "https://naacls.org/NAACLS-program-search/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/phlebotomists.htm",
              "https://www.ascp.org/boc/explore-credentials/view-all-credentials/PBT",
              "https://naacls.org/NAACLS-program-search/"
            ]
          }
        ]
      }
    ]
  },
  "polysomnographictechnologist": {
    "profileId": "polysomnographictechnologist",
    "title": "Polysomnographic Technologist",
    "contexts": [
      {
        "id": "polysomnographictechnologist-context-1",
        "label": "RPSGT degree pathway and Mayo associate-entry preparation",
        "roleScope": "RPSGT degree pathway and Mayo associate-entry preparation",
        "pay": [
          {
            "id": "polysomnographictechnologist-pay-1",
            "displayText": "$27.99–$41.98 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One full-time polysomnographic-technologist opening; experience, tenure, and internal equity affect the offer.",
            "geography": "Rochester, Minnesota",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 27.99,
              "max": 41.98,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 58219.2,
              "max": 87318.4,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-09-18",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/polysomnographic-psg-technologist-full-time/33647/100816881136"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/rochester/polysomnographic-psg-technologist-full-time/33647/100816881136",
                "title": "Mayo Clinic — Polysomnographic (PSG) Technologist – Full-Time, job 391690",
                "referenceDateText": "2026-09-18"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "polysomnographictechnologist-schooling-1",
            "label": "Polysomnography associate",
            "roleScope": "RPSGT degree pathway and Mayo associate-entry preparation",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "State-registered polysomnographic-technology associate",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://brpt.org/rpsgt/eligibility/",
              "https://www.op.nysed.gov/careers/explore-your-options/polysomnographic-technologist",
              "https://careers.bmc.org/jobs/polysomnographic-technologist-nights-24hrs-wk-full-benefits-boston-massachusetts-5dd53ccc-0d60-45ee-8990-224e21e5aaaa",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
              "https://jobs.mayoclinic.org/job/rochester/polysomnographic-psg-technologist-full-time/33647/100816881136"
            ]
          }
        ]
      },
      {
        "id": "polysomnographictechnologist-context-2",
        "label": "Polysomnographic Technologist",
        "roleScope": "Polysomnographic Technologist",
        "pay": [],
        "schooling": [
          {
            "id": "polysomnographictechnologist-schooling-2",
            "label": "NY polysomnographic-technology bachelor’s",
            "roleScope": "Polysomnographic Technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "State-registered polysomnographic-technology bachelor’s",
                "min": 4,
                "max": 4,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://brpt.org/rpsgt/eligibility/",
              "https://www.op.nysed.gov/careers/explore-your-options/polysomnographic-technologist",
              "https://careers.bmc.org/jobs/polysomnographic-technologist-nights-24hrs-wk-full-benefits-boston-massachusetts-5dd53ccc-0d60-45ee-8990-224e21e5aaaa",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
              "https://jobs.mayoclinic.org/job/rochester/polysomnographic-psg-technologist-full-time/33647/100816881136"
            ]
          }
        ]
      }
    ]
  },
  "positronemissiontomographypettechnologist": {
    "profileId": "positronemissiontomographypettechnologist",
    "title": "Positron Emission Tomography (PET) Technologist",
    "contexts": [
      {
        "id": "positronemissiontomographypettechnologist-context-1",
        "label": "Positron Emission Tomography (PET) Technologist",
        "roleScope": "Positron Emission Tomography (PET) Technologist",
        "pay": [
          {
            "id": "positronemissiontomographypettechnologist-pay-1",
            "displayText": "$101,370 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: nuclear medicine technologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 101370.0,
              "max": 101370.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 101370.0,
              "max": 101370.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/nuclear-medicine-technologists.htm",
                "title": "BLS — Nuclear Medicine Technologists",
                "referenceDateText": "Modified 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "positronemissiontomographypettechnologist-schooling-supplement",
            "label": "Nuclear-medicine bachelor’s route",
            "roleScope": "Positron Emission Tomography (PET) Technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "ODU nuclear-medicine bachelor’s including clinical rotations",
                "min": 4,
                "max": 4,
                "basis": "Published complete program duration",
                "sourceUrls": [
                  "https://www.odu.edu/medical-diagnostic-translational-sciences/nuclear-medicine"
                ]
              }
            ],
            "excluded": [
              {
                "label": "700PET clinical hours after initial nuclear-medicine certification",
                "reason": "Employer-verified postcredential professional experience;not another formal educational program"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.odu.edu/medical-diagnostic-translational-sciences/nuclear-medicine",
              "https://www.nmtcb.org/exams/positron-emission-tomography"
            ]
          }
        ]
      },
      {
        "id": "positronemissiontomographypettechnologist-context-2",
        "label": "One PET or broader nuclear-medicine position; offer depends on the opening and required experience.",
        "roleScope": "One PET or broader nuclear-medicine position; offer depends on the opening and required experience.",
        "pay": [
          {
            "id": "positronemissiontomographypettechnologist-pay-2",
            "displayText": "$37.63–$56.40 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One PET or broader nuclear-medicine position; offer depends on the opening and required experience.",
            "geography": "Jacksonville, Florida",
            "actualSchedule": null,
            "raw": {
              "min": 37.63,
              "max": 56.4,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 78270.4,
              "max": 117312.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/jacksonville/nuclear-medicine-technologist/33647/98765110464"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/jacksonville/nuclear-medicine-technologist/33647/98765110464",
                "title": "Mayo Clinic — Nuclear Medicine Technologist, Jacksonville, job 388523",
                "referenceDateText": "Posted 2026-08-04"
              }
            ]
          }
        ],
        "schooling": []
      }
    ]
  },
  "radiologictechnician": {
    "profileId": "radiologictechnician",
    "title": "Radiologic Technician",
    "contexts": [
      {
        "id": "radiologictechnician-context-1",
        "label": "Radiologic Technician",
        "roleScope": "Radiologic Technician",
        "pay": [
          {
            "id": "radiologictechnician-pay-1",
            "displayText": "$80,110 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: radiologic technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80110.0,
              "max": 80110.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
                "title": "BLS Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "radiologictechnician-schooling-1",
            "label": "Radiography associate",
            "roleScope": "Radiologic Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional radiography associate with clinical learning",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/radiologic-technologists.htm",
              "https://www.arrt.org/pages/earn-arrt-credentials/credential-options/radiography",
              "https://www.arrt.org/pages/earn-arrt-credentials/initial-requirements/primary-requirements",
              "https://www.jrcert.org/find-a-program/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "registeredcongenitalcardiacsonographerrccs": {
    "profileId": "registeredcongenitalcardiacsonographerrccs",
    "title": "Registered Congenital Cardiac Sonographer (RCCS)",
    "contexts": [
      {
        "id": "registeredcongenitalcardiacsonographerrccs-context-1",
        "label": "Registered Congenital Cardiac Sonographer (RCCS)",
        "roleScope": "Registered Congenital Cardiac Sonographer (RCCS)",
        "pay": [
          {
            "id": "registeredcongenitalcardiacsonographerrccs-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "BLS — Diagnostic Medical Sonographers",
                "referenceDateText": "Modified 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredcongenitalcardiacsonographerrccs-schooling-supplement",
            "label": "Relevant associate degree + specialty work route",
            "roleScope": "Registered Congenital Cardiac Sonographer (RCCS)",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Qualifying health-science associate degree",
                "min": 2,
                "max": 2,
                "basis": "Explicit CCI RCCS235 associate option + government degree anchor",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-congenital-cardiac-sonographer/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "One year of cardiac-ultrasound work and600studies",
                "reason": "Credential pathway work/study-count requirements;not additional schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/registered-congenital-cardiac-sonographer/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "registeredcongenitalcardiacsonographerrccs-context-2",
        "label": "One associate cardiac-sonographer opening; offer depends on relevant experience.",
        "roleScope": "One associate cardiac-sonographer opening; offer depends on relevant experience.",
        "pay": [
          {
            "id": "registeredcongenitalcardiacsonographerrccs-pay-2",
            "displayText": "$36.52–$54.78 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One associate cardiac-sonographer opening; offer depends on relevant experience.",
            "geography": "Colorado",
            "actualSchedule": null,
            "raw": {
              "min": 36.52,
              "max": 54.78,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 75961.6,
              "max": 113942.4,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://epiprod.childrenscolorado.org/careers/job-search/cardiac-sonographer-associate-107590/"
            ],
            "sources": [
              {
                "url": "https://epiprod.childrenscolorado.org/careers/job-search/cardiac-sonographer-associate-107590/",
                "title": "Children's Hospital Colorado — Cardiac Sonographer Associate, 107590, Aurora",
                "referenceDateText": "Estimated closing date 2026-10-31"
              }
            ]
          }
        ],
        "schooling": []
      }
    ]
  },
  "registeredcardiacelectrophysiologyspecialistrces": {
    "profileId": "registeredcardiacelectrophysiologyspecialistrces",
    "title": "Registered Cardiac Electrophysiology Specialist (RCES)",
    "contexts": [
      {
        "id": "registeredcardiacelectrophysiologyspecialistrces-context-1",
        "label": "Registered Cardiac Electrophysiology Specialist (RCES)",
        "roleScope": "Registered Cardiac Electrophysiology Specialist (RCES)",
        "pay": [
          {
            "id": "registeredcardiacelectrophysiologyspecialistrces-pay-1",
            "displayText": "$74,310 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: cardiovascular technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
                "title": "BLS — Cardiovascular Technologists and Technicians",
                "referenceDateText": "Updated 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          },
          {
            "id": "registeredcardiacelectrophysiologyspecialistrces-pay-2",
            "displayText": "$35.45–$53.15 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "One invasive-laboratory/heart-rhythm opening.",
            "geography": "Rochester, Minnesota",
            "actualSchedule": null,
            "raw": {
              "min": 35.45,
              "max": 53.15,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 73736.0,
              "max": 110552.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824",
                "title": "Mayo Clinic — Cardiac Invasive Lab Tech, Heart Rhythm Services, Rochester, job 389234",
                "referenceDateText": "Posted 2026-08-17"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredcardiacelectrophysiologyspecialistrces-schooling-1",
            "label": "Workplace training",
            "roleScope": "Registered Cardiac Electrophysiology Specialist (RCES)",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-cardiac-electrophysiology-specialist/",
                  "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Two full-time-equivalent years of EP work",
                "reason": "CCI employment route; not formal school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/registered-cardiac-electrophysiology-specialist/",
              "https://jobs.mayoclinic.org/job/rochester/cardiac-invasive-lab-tech-heart-rhythm-services/33647/99350981824"
            ]
          }
        ]
      }
    ]
  },
  "registeredcardiovascularinvasivespecialistrcis": {
    "profileId": "registeredcardiovascularinvasivespecialistrcis",
    "title": "Registered Cardiovascular Invasive Specialist (RCIS)",
    "contexts": [
      {
        "id": "registeredcardiovascularinvasivespecialistrcis-context-1",
        "label": "Registered Cardiovascular Invasive Specialist (RCIS)",
        "roleScope": "Registered Cardiovascular Invasive Specialist (RCIS)",
        "pay": [
          {
            "id": "registeredcardiovascularinvasivespecialistrcis-pay-1",
            "displayText": "$74,310 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: cardiovascular technologists and technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74310.0,
              "max": 74310.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm",
                "title": "BLS — Cardiovascular Technologists and Technicians",
                "referenceDateText": "Modified 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredcardiovascularinvasivespecialistrcis-schooling-supplement",
            "label": "Invasive cardiovascular associate degree",
            "roleScope": "Registered Cardiovascular Invasive Specialist (RCIS)",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "MATC invasive cardiovascular associate program",
                "min": 2,
                "max": 2,
                "basis": "Published complete program duration",
                "sourceUrls": [
                  "https://www.matc.edu/course-catalog/healthcare/cardiovascular-technology-invasive.html"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Admissions waitlist and examination processing",
                "reason": "Administrative delays,not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.matc.edu/course-catalog/healthcare/cardiovascular-technology-invasive.html"
            ]
          }
        ]
      }
    ]
  },
  "registeredcardiacsonographerrcs": {
    "profileId": "registeredcardiacsonographerrcs",
    "title": "Registered Cardiac Sonographer (RCS)",
    "contexts": [
      {
        "id": "registeredcardiacsonographerrcs-context-1",
        "label": "Registered Cardiac Sonographer (RCS)",
        "roleScope": "Registered Cardiac Sonographer (RCS)",
        "pay": [
          {
            "id": "registeredcardiacsonographerrcs-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "U.S. Bureau of Labor Statistics — Diagnostic Medical Sonographers, Occupational Outlook Handbook",
                "referenceDateText": "Updated August 27, 2026; May 2025 wage / 2025–35 projection"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredcardiacsonographerrcs-schooling-1",
            "label": "Relevant associate + cardiac ultrasound",
            "roleScope": "Registered Cardiac Sonographer (RCS)",
            "approximate": true,
            "years": {
              "min": 3,
              "max": 3,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Healthcare associate with anatomy/physiology, math and communication prerequisites",
                "min": 2,
                "max": 2,
                "basis": "EducationUSA degree anchor for the explicitly supported route",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              },
              {
                "label": "ClevelandClinic cardiac-ultrasound certificate",
                "min": 1,
                "max": 1,
                "basis": "published12calendar-month program ÷12",
                "sourceUrls": [
                  "https://my.clevelandclinic.org/departments/education/school-health-professions/programs/cardiac-ultrasound-program"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/registered-cardiac-sonographer/",
              "https://my.clevelandclinic.org/departments/education/school-health-professions/programs/cardiac-ultrasound-program",
              "https://my.clevelandclinic.org/-/scassets/files/org/school-of-health-professions/july-7-26/cardiac-ultrasound-admissions-enrollment-26-27-june-24.pdf?la=en",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "registeredphlebologysonographerrphs": {
    "profileId": "registeredphlebologysonographerrphs",
    "title": "Registered Phlebology Sonographer (RPhS)",
    "contexts": [
      {
        "id": "registeredphlebologysonographerrphs-context-1",
        "label": "Registered Phlebology Sonographer (RPhS)",
        "roleScope": "Registered Phlebology Sonographer (RPhS)",
        "pay": [
          {
            "id": "registeredphlebologysonographerrphs-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "BLS — Diagnostic Medical Sonographers, Occupational Outlook Handbook",
                "referenceDateText": "Updated 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredphlebologysonographerrphs-schooling-supplement",
            "label": "Associate route with venous-ultrasound continuing education",
            "roleScope": "Registered Phlebology Sonographer (RPhS)",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Qualifying health/science associate degree",
                "min": 2,
                "max": 2,
                "basis": "Explicit CCI RPhS2 associate option + government degree anchor",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-phlebology-sonographer/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "One year of venous-ultrasound employment",
                "reason": "Work experience,not formal schooling"
              }
            ],
            "requiredPreparation": [
              {
                "label": "36 professional continuing-education units in venous disease/ultrasound/vascular anatomy",
                "kind": "professional-learning",
                "amount": 36,
                "unit": "CEU",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-phlebology-sonographer/"
                ]
              },
              {
                "label": "One year of venous-ultrasound employment",
                "kind": "experience",
                "amount": 1,
                "unit": "year",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-phlebology-sonographer/"
                ]
              }
            ],
            "sourceUrls": [
              "https://cci-online.org/credentials/registered-phlebology-sonographer/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "registeredvascularspecialistrvs": {
    "profileId": "registeredvascularspecialistrvs",
    "title": "Registered Vascular Specialist (RVS)",
    "contexts": [
      {
        "id": "registeredvascularspecialistrvs-context-1",
        "label": "Registered Vascular Specialist (RVS)",
        "roleScope": "Registered Vascular Specialist (RVS)",
        "pay": [
          {
            "id": "registeredvascularspecialistrvs-pay-1",
            "displayText": "$96,590 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: diagnostic medical sonographers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 96590.0,
              "max": 96590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm",
                "title": "BLS — Diagnostic Medical Sonographers, Occupational Outlook Handbook",
                "referenceDateText": "Updated 2026-08-27; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "registeredvascularspecialistrvs-schooling-supplement",
            "label": "Relevant associate degree + vascular work route",
            "roleScope": "Registered Vascular Specialist (RVS)",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Qualifying health-science associate degree",
                "min": 2,
                "max": 2,
                "basis": "Explicit CCI RVS235 associate option + government degree anchor",
                "sourceUrls": [
                  "https://cci-online.org/credentials/registered-vascular-specialist/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "One year of vascular-ultrasound work and600studies",
                "reason": "Credential pathway employment and competency requirements;not additional schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cci-online.org/credentials/registered-vascular-specialist/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "admittingclerk": {
    "profileId": "admittingclerk",
    "title": "Admitting Clerk",
    "contexts": [
      {
        "id": "admittingclerk-context-1",
        "label": "Admitting Clerk",
        "roleScope": "Admitting Clerk",
        "pay": [
          {
            "id": "admittingclerk-pay-1",
            "displayText": "$45,920 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Interviewers, Except Eligibility and Loan; includes admitting and other interviewing work.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 45920.0,
              "max": 45920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45920.0,
              "max": 45920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm",
                "title": "Bureau of Labor Statistics — Information Clerks, Occupational Outlook Handbook",
                "referenceDateText": "2026-09-14."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "admittingclerk-schooling-1",
            "label": "Workplace training",
            "roleScope": "Admitting Clerk",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "No additional school required for this workplace route",
                "min": 0,
                "max": 0,
                "basis": "explicit high-school/employer-training or experience route",
                "sourceUrls": [
                  "https://www.kaiserpermanentejobs.org/job/san-diego/admitting-clerk/641/100367141184",
                  "https://careers.duke.edu/job/Durham-Patient-Service-Associate-Duke-Health-South-Durham-NC-27710/1441265200/",
                  "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm",
                  "https://www.naham.org/page/GetCertified"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Employer-specific office-experience requirement",
                "reason": "Employment experience separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.kaiserpermanentejobs.org/job/san-diego/admitting-clerk/641/100367141184",
              "https://careers.duke.edu/job/Durham-Patient-Service-Associate-Duke-Health-South-Durham-NC-27710/1441265200/",
              "https://www.bls.gov/ooh/office-and-administrative-support/information-clerks.htm",
              "https://www.naham.org/page/GetCertified"
            ]
          }
        ]
      }
    ]
  },
  "appliedresearcher": {
    "profileId": "appliedresearcher",
    "title": "Applied Researcher",
    "contexts": [
      {
        "id": "appliedresearcher-context-1",
        "label": "Applied Researcher",
        "roleScope": "Applied Researcher",
        "pay": [
          {
            "id": "appliedresearcher-pay-1",
            "displayText": "$120,230 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Data Scientists across industries; a comparison for quantitative applied research.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/data-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Data Scientists, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "appliedresearcher-schooling-1",
            "label": "Professional education",
            "roleScope": "Applied Researcher",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown",
              "maxExclusive": false
            },
            "components": [
              {
                "label": "Professional education",
                "min": null,
                "max": null,
                "sourceUrls": [
                  "https://ncses.nsf.gov/pubs/ncses25215",
                  "https://job-boards.greenhouse.io/garnerhealth/jobs/6004814004",
                  "https://app.beapplied.com/apply/qioifkjwup",
                  "https://job-boards.greenhouse.io/garnerhealth/jobs/6004814004"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://ncses.nsf.gov/pubs/ncses25215",
              "https://job-boards.greenhouse.io/garnerhealth/jobs/6004814004",
              "https://app.beapplied.com/apply/qioifkjwup",
              "https://job-boards.greenhouse.io/garnerhealth/jobs/6004814004"
            ]
          }
        ]
      }
    ]
  },
  "cancerregistrar": {
    "profileId": "cancerregistrar",
    "title": "Cancer Registrar",
    "contexts": [
      {
        "id": "cancerregistrar-context-1",
        "label": "Cancer Registrar",
        "roleScope": "Cancer Registrar",
        "pay": [
          {
            "id": "cancerregistrar-pay-1",
            "displayText": "$68,020 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars combined group.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "BLS Health Information Technologists and Medical Registrars",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "cancerregistrar-school-1",
            "label": "Accredited cancer-registry associate degree",
            "roleScope": "Cancer Registrar",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Accredited cancer-registry associate degree",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.ncra-usa.org/ODS-credential/potential-ODS/eligibility",
                  "https://www.ncra-usa.org/ODS-Credential",
                  "https://www.ncra-usa.org/ODSToolkit/Accredited-Education-Program",
                  "https://seer.cancer.gov/training/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ncra-usa.org/ODS-credential/potential-ODS/eligibility",
              "https://www.ncra-usa.org/ODS-Credential",
              "https://www.ncra-usa.org/ODSToolkit/Accredited-Education-Program",
              "https://seer.cancer.gov/training/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "cancerregistrar-school-2",
            "label": "Associate degree + accredited certificate",
            "roleScope": "Cancer Registrar",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ncra-usa.org/ODS-credential/potential-ODS/eligibility",
              "https://www.ncra-usa.org/ODS-Credential",
              "https://www.ncra-usa.org/ODSToolkit/Accredited-Education-Program",
              "https://seer.cancer.gov/training/"
            ]
          }
        ]
      }
    ]
  },
  "certifiedcompliancetechnician": {
    "profileId": "certifiedcompliancetechnician",
    "title": "Certified Compliance Technician",
    "contexts": [
      {
        "id": "certifiedcompliancetechnician-context-1",
        "label": "Billing-focused compliance technician: underlying billing/administrative route",
        "roleScope": "Billing-focused compliance technician: underlying billing/administrative route",
        "pay": [
          {
            "id": "certifiedcompliancetechnician-pay-1",
            "displayText": "$48,500 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Billing and Posting Clerks across industries; a comparison for billing-focused roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm",
                "title": "U.S. Bureau of Labor Statistics — Financial Clerks, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "certifiedcompliancetechnician-school-1",
            "label": "Workplace training",
            "roleScope": "Billing-focused compliance technician: underlying billing/administrative route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://cdn.ymaws.com/aaham.org/resource/resmgr/aaham_cp/exam_brochures/cct2025__1_.pdf",
                  "https://aaham.org/page/Certification",
                  "https://aaham.org/page/CCT",
                  "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Recommended compliance experience before CCT examination",
                "reason": "Work experience, not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cdn.ymaws.com/aaham.org/resource/resmgr/aaham_cp/exam_brochures/cct2025__1_.pdf",
              "https://aaham.org/page/Certification",
              "https://aaham.org/page/CCT",
              "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm"
            ]
          }
        ]
      }
    ]
  },
  "clinicalaccountmanager": {
    "profileId": "clinicalaccountmanager",
    "title": "Clinical Account Manager",
    "contexts": [
      {
        "id": "clinicalaccountmanager-context-1",
        "label": "Clinical Account Manager",
        "roleScope": "Clinical Account Manager",
        "pay": [
          {
            "id": "clinicalaccountmanager-pay-1",
            "displayText": "$105,770 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical and Health Services Managers in physician offices.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 105770.0,
              "max": 105770.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 105770.0,
              "max": 105770.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
                "title": "U.S. Bureau of Labor Statistics — Medical and Health Services Managers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalaccountmanager-school-1",
            "label": "Bachelor’s degree — clinic-management example",
            "roleScope": "Clinical Account Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — clinic-management example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://txaaham.org/images/downloads/Certification/aaham_cert_20111.pdf",
                  "https://hawkeyeaaham.org/documents/Hawkeye_Highlights_Winter_2014.pdf",
                  "https://jobs.nyulangone.org/job/23911432/revenue-cycle-manager-fgp-manhattan-central-billing-office-new-york-ny/",
                  "https://aaham.org/page/CRCE",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2–3 years relevant experience",
                "reason": "Employment, not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://txaaham.org/images/downloads/Certification/aaham_cert_20111.pdf",
              "https://hawkeyeaaham.org/documents/Hawkeye_Highlights_Winter_2014.pdf",
              "https://jobs.nyulangone.org/job/23911432/revenue-cycle-manager-fgp-manhattan-central-billing-office-new-york-ny/",
              "https://aaham.org/page/CRCE",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicalaccounttechnician": {
    "profileId": "clinicalaccounttechnician",
    "title": "Clinical Account Technician",
    "contexts": [
      {
        "id": "clinicalaccounttechnician-context-1",
        "label": "Clinical Account Technician",
        "roleScope": "Clinical Account Technician",
        "pay": [
          {
            "id": "clinicalaccounttechnician-pay-1",
            "displayText": "$41,642–$45,403 annual hiring range",
            "label": "Related-role example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "related-employer-role",
            "occupationContext": "Related clinic Patient Account Technician recruitment.",
            "geography": "Orange County, North Carolina",
            "actualSchedule": null,
            "raw": {
              "min": 41642.0,
              "max": 45403.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 41642.0,
              "max": 45403.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
                "title": "Orange County NC — Patient Account Technician job179-2026-324.",
                "referenceDateText": "Opened 2026-10-15; listed closing 2026-10-29"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalaccounttechnician-school-1",
            "label": "Medical-office associate degree — clinic example",
            "roleScope": "Clinical Account Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-office associate degree — clinic example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://txaaham.org/images/downloads/Certification/aaham_cert_20111.pdf",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "1 year relevant office experience",
                "reason": "Employment, not formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://txaaham.org/images/downloads/Certification/aaham_cert_20111.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicalcoder": {
    "profileId": "clinicalcoder",
    "title": "Clinical Coder",
    "contexts": [
      {
        "id": "clinicalcoder-context-1",
        "label": "Clinical Coder",
        "roleScope": "Clinical Coder",
        "pay": [
          {
            "id": "clinicalcoder-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists, including coders and other records roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS — Medical Records Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalcoder-school-1",
            "label": "Medical-coding diploma — WCTC example",
            "roleScope": "Clinical Coder",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-coding diploma — WCTC example",
                "min": 1,
                "max": 1,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/cca/",
                  "https://www.ahima.org/certification-careers/certifications-overview/ccs/",
                  "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/cca/",
              "https://www.ahima.org/certification-careers/certifications-overview/ccs/",
              "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
            ]
          }
        ]
      }
    ]
  },
  "clinicaldataminer": {
    "profileId": "clinicaldataminer",
    "title": "Clinical Data Miner",
    "contexts": [
      {
        "id": "clinicaldataminer-context-1",
        "label": "Clinical Data Miner",
        "roleScope": "Clinical Data Miner",
        "pay": [
          {
            "id": "clinicaldataminer-pay-1",
            "displayText": "$120,230 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Data Scientists across industries; a broader data-analysis comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/data-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics (BLS) — Occupational Outlook Handbook, Data Scientists.",
                "referenceDateText": "Modified 2026-08-27"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaldataminer-school-1",
            "label": "Bachelor’s degree — data-science route",
            "roleScope": "Clinical Data Miner",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — data-science route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://healthscienceconsortium.org/wp-content/uploads/2024/10/Health-Science-Career-May-2024-revisions-2.pdf",
                  "https://www.bls.gov/ooh/math/data-scientists.htm",
                  "https://datascience.nih.gov/twice/training-resources",
                  "https://amia.org/careers-certifications-informatics/amia-health-informatics-certification-ahic",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://healthscienceconsortium.org/wp-content/uploads/2024/10/Health-Science-Career-May-2024-revisions-2.pdf",
              "https://www.bls.gov/ooh/math/data-scientists.htm",
              "https://datascience.nih.gov/twice/training-resources",
              "https://amia.org/careers-certifications-informatics/amia-health-informatics-certification-ahic",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaldatamanagementspecialist": {
    "profileId": "clinicaldatamanagementspecialist",
    "title": "Clinical Data Management Specialist",
    "contexts": [
      {
        "id": "clinicaldatamanagementspecialist-context-1",
        "label": "Clinical Data Management Specialist",
        "roleScope": "Clinical Data Management Specialist",
        "pay": [
          {
            "id": "clinicaldatamanagementspecialist-pay-1",
            "displayText": "$120,230 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Data Scientists across industries; a broader data-analysis comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/data-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Data Scientists, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaldatamanagementspecialist-school-1",
            "label": "Bachelor’s degree — clinical-data work",
            "roleScope": "Clinical Data Management Specialist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — clinical-data work",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.onetonline.org/link/summary/15-2051.02",
                  "https://scdm.org/ccdm-certification/",
                  "https://www.onetonline.org/skills/zone/15-2051.02",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Relevant clinical-data experience",
                "reason": "Employment is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/15-2051.02",
              "https://scdm.org/ccdm-certification/",
              "https://www.onetonline.org/skills/zone/15-2051.02",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaldataspecialist": {
    "profileId": "clinicaldataspecialist",
    "title": "Clinical Data Specialist",
    "contexts": [
      {
        "id": "clinicaldataspecialist-context-1",
        "label": "Clinical Data Specialist",
        "roleScope": "Clinical Data Specialist",
        "pay": [
          {
            "id": "clinicaldataspecialist-pay-1",
            "displayText": "$120,230 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Data Scientists across industries; a broader data-analysis comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/data-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Data Scientists, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaldataspecialist-school-1",
            "label": "Bachelor’s degree — research-data specialist",
            "roleScope": "Clinical Data Specialist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — research-data specialist",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.onetonline.org/link/summary/15-2051.02",
                  "https://scdm.org/ccdm-certification/",
                  "https://www.onetonline.org/skills/zone/15-2051.02",
                  "https://forms.hr.duke.edu/descriptions/university/select.php?ID=2659",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Coordination and small-team leadership experience",
                "reason": "Employment is separate"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/15-2051.02",
              "https://scdm.org/ccdm-certification/",
              "https://www.onetonline.org/skills/zone/15-2051.02",
              "https://forms.hr.duke.edu/descriptions/university/select.php?ID=2659",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "communityservicesspecialist": {
    "profileId": "communityservicesspecialist",
    "title": "Community Services Specialist",
    "contexts": [
      {
        "id": "communityservicesspecialist-context-1",
        "label": "Community Services Specialist",
        "roleScope": "Community Services Specialist",
        "pay": [
          {
            "id": "communityservicesspecialist-pay-1",
            "displayText": "$92,187.89–$108,811.87 annual range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Community Services Specialist I classification.",
            "geography": "Berkeley, California",
            "actualSchedule": null,
            "raw": {
              "min": 92187.89,
              "max": 108811.87,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 92187.89,
              "max": 108811.87,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-10-19",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/berkeley/jobs/newprint/5467473"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/careers/berkeley/jobs/newprint/5467473",
                "title": "City of Berkeley — Community Services Specialist I job bulletin, 2026-10-2074.",
                "referenceDateText": "Opened 2026-10-19; closes 2026-11-02"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "communityservicesspecialist-school-1",
            "label": "Related college degree or experience route",
            "roleScope": "Community Services Specialist",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/berkeley/jobs/newprint/5467473"
            ]
          }
        ]
      }
    ]
  },
  "dataqualitymanager": {
    "profileId": "dataqualitymanager",
    "title": "Data Quality Manager",
    "contexts": [
      {
        "id": "dataqualitymanager-context-1",
        "label": "Data Quality Manager",
        "roleScope": "Data Quality Manager",
        "pay": [
          {
            "id": "dataqualitymanager-pay-1",
            "displayText": "$68,020 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars; related health-data work.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "BLS — Health Information Technologists and Medical Registrars",
                "referenceDateText": "2025 wage / 2025–35 projection edition"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dataqualitymanager-school-1",
            "label": "Bachelor’s degree — NYC example",
            "roleScope": "Data Quality Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — NYC example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "4 years administrative experience, including18 months management/supervision",
                "reason": "Employment; supervisory component not added twice"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "dataqualitymanager-school-2",
            "label": "Associate degree — NYC example",
            "roleScope": "Data Quality Manager",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — NYC example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5 years administrative experience, including18 months management/supervision",
                "reason": "Employment; supervisory component not added twice"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "dataqualitymanager-context-2",
        "label": "Experienced NYC data-quality manager: high-school route",
        "roleScope": "Experienced NYC data-quality manager: high-school route",
        "pay": [
          {
            "id": "dataqualitymanager-pay-1",
            "displayText": "$68,020 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars; related health-data work.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "BLS — Health Information Technologists and Medical Registrars",
                "referenceDateText": "2025 wage / 2025–35 projection edition"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dataqualitymanager-school-3",
            "label": "Workplace training",
            "roleScope": "Experienced NYC data-quality manager: high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283"
                ]
              }
            ],
            "excluded": [
              {
                "label": "6 years administrative experience, including18 months management/supervision",
                "reason": "Employment; this is not an entry-level role"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cityjobs.nyc.gov/job/data-quality-manager-bureau-of-equitable-health-systems-in-queens-jid-34283"
            ]
          }
        ]
      }
    ]
  },
  "decisionsupportanalyst": {
    "profileId": "decisionsupportanalyst",
    "title": "Decision Support Analyst",
    "contexts": [
      {
        "id": "decisionsupportanalyst-context-1",
        "label": "Decision Support Analyst",
        "roleScope": "Decision Support Analyst",
        "pay": [
          {
            "id": "decisionsupportanalyst-pay-1",
            "displayText": "$120,230 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Data Scientists across industries; a broader data-analysis comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/data-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Data Scientists, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "decisionsupportanalyst-school-1",
            "label": "Bachelor’s degree — provider-analytics example",
            "roleScope": "Decision Support Analyst",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — provider-analytics example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.prosserhealth.org/decision-support-analyst-provider-analytics/job/P1-6706016-0",
                  "https://www.hfma.org/course/certified-specialist-business-intelligence-csbi/",
                  "https://www.hfma.org/career-resources/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2–5 years related experience preferred",
                "reason": "Employment, not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.prosserhealth.org/decision-support-analyst-provider-analytics/job/P1-6706016-0",
              "https://www.hfma.org/course/certified-specialist-business-intelligence-csbi/",
              "https://www.hfma.org/career-resources/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "epidemiologist": {
    "profileId": "epidemiologist",
    "title": "Epidemiologist",
    "contexts": [
      {
        "id": "epidemiologist-context-1",
        "label": "Epidemiologist",
        "roleScope": "Epidemiologist",
        "pay": [
          {
            "id": "epidemiologist-pay-1",
            "displayText": "$87,220 annual median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Epidemiologists across experience levels.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 87220.0,
              "max": 87220.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 87220.0,
              "max": 87220.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm",
                "title": "BLS — Epidemiologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "epidemiologist-school-1",
            "label": "Bachelor’s + epidemiology MHS — Johns Hopkins example",
            "roleScope": "Epidemiologist",
            "approximate": true,
            "years": {
              "min": 4.75,
              "max": 4.75,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://publichealth.jhu.edu/academics/mhs-dept-of-epidemiology",
                  "https://e-catalogue.jhu.edu/public-health/departments/epidemiology/epidemiology-mhs/epidemiology-mhs.pdf"
                ]
              },
              {
                "label": "epidemiology MHS — Johns Hopkins example",
                "min": 0.75,
                "max": 0.75,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://publichealth.jhu.edu/academics/mhs-dept-of-epidemiology",
                  "https://e-catalogue.jhu.edu/public-health/departments/epidemiology/epidemiology-mhs/epidemiology-mhs.pdf"
                ],
                "rawDuration": {
                  "min": 9,
                  "max": 9,
                  "unit": "months",
                  "statistic": "program length"
                }
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/epidemiologists.htm",
              "https://aecs.cste.org/",
              "https://cstefellows.org/competencies-activites/",
              "https://www.cste.org/page/appliedEpi",
              "https://publichealth.jhu.edu/academics/mhs-dept-of-epidemiology",
              "https://e-catalogue.jhu.edu/public-health/departments/epidemiology/epidemiology-mhs/epidemiology-mhs.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "ethicist": {
    "profileId": "ethicist",
    "title": "Ethicist",
    "contexts": [
      {
        "id": "ethicist-context-1",
        "label": "Ethicist",
        "roleScope": "Ethicist",
        "pay": [
          {
            "id": "ethicist-pay-1",
            "displayText": "$135,702.35 average annual compensation",
            "label": "Survey average",
            "comparisonEligible": true,
            "statistic": "mean",
            "sourceType": "survey-mean",
            "scopeKind": "survey-sample",
            "occupationContext": "46 full-time clinical ethicists; historical survey sample.",
            "geography": "Professional-network sample",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 135702.35,
              "max": 135702.35,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 135702.35,
              "max": 135702.35,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2020",
              "kind": "survey-year"
            },
            "sourceUrls": [
              "https://link.springer.com/content/pdf/10.1007/s10730-023-09509-y.pdf"
            ],
            "sources": [
              {
                "url": "https://link.springer.com/content/pdf/10.1007/s10730-023-09509-y.pdf",
                "title": "Wasserman, Brummett and Navin — It’s Worth What You Can Sell It for: A Survey of Employment and Compensation Models for Clinical Ethicists",
                "referenceDateText": "2023-08-05 online; 2024 issue"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "ethicist-school-1",
            "label": "Graduate ethics study + supervised consultation",
            "roleScope": "Ethicist",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [
              {
                "label": "2-year full-time post-terminal-degree bioethics fellowship",
                "reason": "Postgraduate fellowship, separate from formal-school total"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://heccertification.org/exam/eligibility",
              "https://heccertification.org/recertification",
              "https://my.clevelandclinic.org/departments/bioethics/fellowships",
              "https://my.clevelandclinic.org/departments/bioethics/cleip",
              "https://depts.washington.edu/bhdept/bioethics-training/advanced-training-healthcare-ethics-athe"
            ]
          }
        ]
      }
    ]
  },
  "healtheducator": {
    "profileId": "healtheducator",
    "title": "Health Educator",
    "contexts": [
      {
        "id": "healtheducator-context-1",
        "label": "Health Educator",
        "roleScope": "Health Educator",
        "pay": [
          {
            "id": "healtheducator-pay-1",
            "displayText": "$64,070 annual median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Health Education Specialists across settings and experience levels.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 64070.0,
              "max": 64070.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 64070.0,
              "max": 64070.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm",
                "title": "BLS Health Education Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healtheducator-school-1",
            "label": "Bachelor’s degree — health education",
            "roleScope": "Health Educator",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — health education",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm",
                  "https://www.onetonline.org/link/summary/21-1091.00",
                  "https://www.nchec.org/",
                  "https://www.sophe.org/professional-development/careerhub/",
                  "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
                  "https://www.nchec.org/mches-exam",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/health-educators.htm",
              "https://www.onetonline.org/link/summary/21-1091.00",
              "https://www.nchec.org/",
              "https://www.sophe.org/professional-development/careerhub/",
              "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
              "https://www.nchec.org/mches-exam",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "healthinformationadministrator": {
    "profileId": "healthinformationadministrator",
    "title": "Health Information Administrator",
    "contexts": [
      {
        "id": "healthinformationadministrator-context-1",
        "label": "Health Information Administrator",
        "roleScope": "Health Information Administrator",
        "pay": [
          {
            "id": "healthinformationadministrator-pay-1",
            "displayText": "$123,860 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical and Health Services Managers; includes health information management.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
                "title": "BLS — Medical and Health Services Managers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthinformationadministrator-school-1",
            "label": "Accredited HIM bachelor’s degree — RHIA route",
            "roleScope": "Health Information Administrator",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Accredited HIM bachelor’s degree — RHIA route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
                  "https://www.cahiim.org/students/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
              "https://www.cahiim.org/students/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "healthinformationtechnician": {
    "profileId": "healthinformationtechnician",
    "title": "Health Information Technician",
    "contexts": [
      {
        "id": "healthinformationtechnician-context-1",
        "label": "Health Information Technician",
        "roleScope": "Health Information Technician",
        "pay": [
          {
            "id": "healthinformationtechnician-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists, including technician and coding roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS Medical Records Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthinformationtechnician-school-1",
            "label": "Accredited HIM associate degree — RHIT route",
            "roleScope": "Health Information Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Accredited HIM associate degree — RHIT route",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/cca/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://www.onetonline.org/link/summary/29-2072.00",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/cca/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://www.onetonline.org/link/summary/29-2072.00",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "healthinformationtechnician-context-2",
        "label": "Medical records/coding work",
        "roleScope": "Medical records/coding work",
        "pay": [
          {
            "id": "healthinformationtechnician-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists, including technician and coding roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS Medical Records Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthinformationtechnician-school-2",
            "label": "Medical-coding diploma — WCTC example",
            "roleScope": "Medical records/coding work",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-coding diploma — WCTC example",
                "min": 1,
                "max": 1,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/cca/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://www.onetonline.org/link/summary/29-2072.00",
                  "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/cca/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://www.onetonline.org/link/summary/29-2072.00",
              "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
            ]
          }
        ]
      }
    ]
  },
  "healthinformationservices": {
    "profileId": "healthinformationservices",
    "title": "Health Information Services",
    "contexts": [
      {
        "id": "healthinformationservices-context-1",
        "label": "Medical records specialists",
        "roleScope": "Medical records specialists",
        "pay": [
          {
            "id": "healthinformationservices-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS — Medical Records Specialists.",
                "referenceDateText": "Data periods May 2025 and 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthinformationservices-school-1",
            "label": "Medical-coding diploma — WCTC example",
            "roleScope": "Medical records specialists",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-coding diploma — WCTC example",
                "min": 1,
                "max": 1,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
                  "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
              "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
            ]
          }
        ]
      },
      {
        "id": "healthinformationservices-context-2",
        "label": "Health Information Technologists and Medical Registrars",
        "roleScope": "Health Information Technologists and Medical Registrars",
        "pay": [
          {
            "id": "healthinformationservices-pay-2",
            "displayText": "$68,020 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "BLS — Health Information Technologists and Medical Registrars.",
                "referenceDateText": "Data periods May 2025 and 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthinformationservices-school-2",
            "label": "Associate degree — health-information technology",
            "roleScope": "Health Information Technologists and Medical Registrars",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — health-information technology",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "healthinformationservices-school-3",
            "label": "Bachelor’s degree — health-information technology",
            "roleScope": "Health Information Technologists and Medical Registrars",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — health-information technology",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhia/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "healthcareadministrator": {
    "profileId": "healthcareadministrator",
    "title": "Healthcare Administrator",
    "contexts": [
      {
        "id": "healthcareadministrator-context-1",
        "label": "Healthcare Administrator",
        "roleScope": "Healthcare Administrator",
        "pay": [
          {
            "id": "healthcareadministrator-pay-1",
            "displayText": "$123,860 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical and Health Services Managers across functions and experience levels.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
                "title": "BLS — Medical and Health Services Managers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthcareadministrator-school-1",
            "label": "Bachelor’s degree — health services management",
            "roleScope": "Healthcare Administrator",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — health services management",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
                  "https://www.ache.org/Career-Resources/Start-Your-Career/Health-Management-Careers",
                  "https://www.kdads.ks.gov/licensing-policy/health-occupations-credentialing/board-of-adult-care-home-administrators-bacha",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Relevant administrative or clinical experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
              "https://www.ache.org/Career-Resources/Start-Your-Career/Health-Management-Careers",
              "https://www.kdads.ks.gov/licensing-policy/health-occupations-credentialing/board-of-adult-care-home-administrators-bacha",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "healthcarefinanceprofessional": {
    "profileId": "healthcarefinanceprofessional",
    "title": "Healthcare Finance Professional",
    "contexts": [
      {
        "id": "healthcarefinanceprofessional-context-1",
        "label": "Healthcare Finance Professional",
        "roleScope": "Healthcare Finance Professional",
        "pay": [
          {
            "id": "healthcarefinanceprofessional-pay-1",
            "displayText": "$70,699–$101,816 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced Finance Analyst II; October2026 recruitment.",
            "geography": "Rochester, Minnesota",
            "actualSchedule": null,
            "raw": {
              "min": 70699.0,
              "max": 101816.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 70699.0,
              "max": 101816.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-10-15",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960",
                "title": "Mayo Clinic Careers — Finance Analyst II-FAS-Hybrid, job 393741",
                "referenceDateText": "Posted 2026-10-15; expiration 2026-10-26"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthcarefinanceprofessional-school-1",
            "label": "Bachelor’s degree — Finance Analyst II example",
            "roleScope": "Healthcare Finance Professional",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — Finance Analyst II example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Relevant finance/accounting experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/finance-analyst-ii-fas-hybrid/33647/102000722960",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "informationprivacyofficer": {
    "profileId": "informationprivacyofficer",
    "title": "Information Privacy Officer",
    "contexts": [
      {
        "id": "informationprivacyofficer-context-1",
        "label": "Information Privacy Officer",
        "roleScope": "Information Privacy Officer",
        "pay": [
          {
            "id": "informationprivacyofficer-pay-1",
            "displayText": "$72,580 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Compliance Officers in healthcare and social assistance; related compliance-work comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 72580.0,
              "max": 72580.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 72580.0,
              "max": 72580.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm",
                "title": "U.S. Bureau of Labor Statistics — Compliance Officers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "informationprivacyofficer-school-1",
            "label": "Relevant bachelor’s degree — CHPS route",
            "roleScope": "Information Privacy Officer",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s degree — CHPS route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html",
                  "https://www.ahima.org/certification-careers/certifications-overview/chps/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least2 years healthcare privacy/security experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html",
              "https://www.ahima.org/certification-careers/certifications-overview/chps/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "informationsecurityofficer": {
    "profileId": "informationsecurityofficer",
    "title": "Information Security Officer",
    "contexts": [
      {
        "id": "informationsecurityofficer-context-1",
        "label": "Information Security Officer",
        "roleScope": "Information Security Officer",
        "pay": [
          {
            "id": "informationsecurityofficer-pay-1",
            "displayText": "$129,180 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Information Security Analysts across industries.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 129180.0,
              "max": 129180.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 129180.0,
              "max": 129180.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
                "title": "BLS — Information Security Analysts",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "informationsecurityofficer-school-1",
            "label": "Computing-related bachelor’s degree",
            "roleScope": "Information Security Officer",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Computing-related bachelor’s degree",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html",
                  "https://csrc.nist.gov/pubs/sp/800/66/r2/final",
                  "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308",
                  "https://www.isc2.org/certifications/cc",
                  "https://www.isc2.org/certifications/cissp/cissp-experience-requirements",
                  "https://www.isc2.org/certifications/hcispp",
                  "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Relevant IT experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html",
              "https://csrc.nist.gov/pubs/sp/800/66/r2/final",
              "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308",
              "https://www.isc2.org/certifications/cc",
              "https://www.isc2.org/certifications/cissp/cissp-experience-requirements",
              "https://www.isc2.org/certifications/hcispp",
              "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "managedcarecontractanalyst": {
    "profileId": "managedcarecontractanalyst",
    "title": "Managed Care Contract Analyst",
    "contexts": [
      {
        "id": "managedcarecontractanalyst-context-1",
        "label": "Managed Care Contract Analyst",
        "roleScope": "Managed Care Contract Analyst",
        "pay": [
          {
            "id": "managedcarecontractanalyst-pay-1",
            "displayText": "$77,500–$116,500 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced managed-care analyst role requiring five years of relevant work.",
            "geography": "Texas",
            "actualSchedule": null,
            "raw": {
              "min": 77500.0,
              "max": 116500.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 77500.0,
              "max": 116500.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384"
            ],
            "sources": [
              {
                "url": "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
                "title": "University of Texas MD Anderson Cancer Center — Managed Care Analyst requisition 181811",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "managedcarecontractanalyst-school-1",
            "label": "Bachelor’s degree — managed-care analyst example",
            "roleScope": "Managed Care Contract Analyst",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — managed-care analyst example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5 years contract/reimbursement experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://mdanderson.referrals.selectminds.com/jobs/managed-care-analyst-77384",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicalillustrator": {
    "profileId": "medicalillustrator",
    "title": "Medical Illustrator",
    "contexts": [
      {
        "id": "medicalillustrator-context-1",
        "label": "Medical Illustrator",
        "roleScope": "Medical Illustrator",
        "pay": [
          {
            "id": "medicalillustrator-pay-1",
            "displayText": "$55,490 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Fine Artists, Including Painters, Sculptors, and Illustrators; broader illustration/art group.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 55490.0,
              "max": 55490.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 55490.0,
              "max": 55490.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/arts-and-design/craft-and-fine-artists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/arts-and-design/craft-and-fine-artists.htm",
                "title": "U.S. Bureau of Labor Statistics — Craft and Fine Artists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicalillustrator-school-1",
            "label": "Bachelor’s + illustration master’s — Johns Hopkins example",
            "roleScope": "Medical Illustrator",
            "approximate": true,
            "years": {
              "min": 6,
              "max": 6,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://www.hopkinsmedicine.org/medical-art",
                  "https://ami.org/medical-illustration/enter-the-profession/"
                ]
              },
              {
                "label": "illustration master’s — Johns Hopkins example",
                "min": 2,
                "max": 2,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://www.hopkinsmedicine.org/medical-art",
                  "https://ami.org/medical-illustration/enter-the-profession/"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://ami.org/medical-illustration/enter-the-profession/education/",
              "https://ami.org/medical-illustration/learn-about-it/",
              "https://ami.org/about-us/using-images-from-this-site/",
              "https://ami.org/medical-illustration/board-certification/",
              "https://www.hopkinsmedicine.org/medical-art",
              "https://ami.org/medical-illustration/enter-the-profession/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicalinformationtechnologist": {
    "profileId": "medicalinformationtechnologist",
    "title": "Medical Information Technologist",
    "contexts": [
      {
        "id": "medicalinformationtechnologist-context-1",
        "label": "Medical Information Technologist",
        "roleScope": "Medical Information Technologist",
        "pay": [
          {
            "id": "medicalinformationtechnologist-pay-1",
            "displayText": "$68,020 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars combined group.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "BLS — Health Information Technologists and Medical Registrars.",
                "referenceDateText": "Wages May 2025; projections 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicalinformationtechnologist-school-1",
            "label": "Associate degree — health-information technology",
            "roleScope": "Medical Information Technologist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — health-information technology",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                  "https://www.himss.org/certifications/cahims/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
              "https://www.himss.org/certifications/cahims/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "medicalinformationtechnologist-school-2",
            "label": "Bachelor’s degree — health-information technology",
            "roleScope": "Medical Information Technologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — health-information technology",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                  "https://www.himss.org/certifications/cahims/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
              "https://www.himss.org/certifications/cahims/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicallibrarian": {
    "profileId": "medicallibrarian",
    "title": "Medical Librarian",
    "contexts": [
      {
        "id": "medicallibrarian-context-1",
        "label": "Medical Librarian",
        "roleScope": "Medical Librarian",
        "pay": [
          {
            "id": "medicallibrarian-pay-1",
            "displayText": "$68,270 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Librarians and Library Media Specialists across specialties.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68270.0,
              "max": 68270.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68270.0,
              "max": 68270.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/education-training-and-library/librarians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/education-training-and-library/librarians.htm",
                "title": "BLS Librarians and Library Media Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicallibrarian-school-1",
            "label": "Bachelor’s + library-science master’s",
            "roleScope": "Medical Librarian",
            "approximate": true,
            "years": {
              "min": 5,
              "max": 6,
              "bound": "range"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://www.bls.gov/ooh/education-training-and-library/librarians.htm"
                ]
              },
              {
                "label": "library-science master’s",
                "min": 1,
                "max": 2,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/education-training-and-library/librarians.htm"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/education-training-and-library/librarians.htm",
              "https://www.mlanet.org/about-mla/about-the-profession/",
              "https://www.mlanet.org/resources/career-development-resources/",
              "https://www.mlanet.org/professional-development/ahip/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicalrecordstechnician": {
    "profileId": "medicalrecordstechnician",
    "title": "Medical Records Technician",
    "contexts": [
      {
        "id": "medicalrecordstechnician-context-1",
        "label": "Medical Records Technician",
        "roleScope": "Medical Records Technician",
        "pay": [
          {
            "id": "medicalrecordstechnician-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists, including technician and coding roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS Medical Records Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicalrecordstechnician-school-1",
            "label": "Accredited HIM associate degree — RHIT route",
            "roleScope": "Medical Records Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Accredited HIM associate degree — RHIT route",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/cca/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/cca/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "medicalrecordstechnician-context-2",
        "label": "Medical records/coding work",
        "roleScope": "Medical records/coding work",
        "pay": [
          {
            "id": "medicalrecordstechnician-pay-1",
            "displayText": "$51,140 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Records Specialists, including technician and coding roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51140.0,
              "max": 51140.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                "title": "BLS Medical Records Specialists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicalrecordstechnician-school-2",
            "label": "Medical-coding diploma — WCTC example",
            "roleScope": "Medical records/coding work",
            "approximate": true,
            "years": {
              "min": 1,
              "max": 1,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-coding diploma — WCTC example",
                "min": 1,
                "max": 1,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
                  "https://www.ahima.org/certification-careers/certifications-overview/cca/",
                  "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
                  "https://www.cahiim.org/programs/",
                  "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm",
              "https://www.ahima.org/certification-careers/certifications-overview/cca/",
              "https://www.ahima.org/certification-careers/certifications-overview/rhit/",
              "https://www.cahiim.org/programs/",
              "https://www.wctc.edu/WCTC/Academics/Program-List/Medical-Coding-Specialist"
            ]
          }
        ]
      }
    ]
  },
  "medicaltranscriptionist": {
    "profileId": "medicaltranscriptionist",
    "title": "Medical Transcriptionist",
    "contexts": [
      {
        "id": "medicaltranscriptionist-context-1",
        "label": "Medical Transcriptionist",
        "roleScope": "Medical Transcriptionist",
        "pay": [
          {
            "id": "medicaltranscriptionist-pay-1",
            "displayText": "$40,410 annual median",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Medical Transcriptionists across experience levels.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 40410.0,
              "max": 40410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 40410.0,
              "max": 40410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
                "title": "BLS Medical Transcriptionists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicaltranscriptionist-school-1",
            "label": "Medical-transcription certificate — under1 year",
            "roleScope": "Medical Transcriptionist",
            "approximate": true,
            "years": {
              "min": null,
              "max": 1,
              "bound": "upper-bound",
              "maxExclusive": true
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
              "https://ahdionline.org/become-a-healthcare-documentation-specialist/",
              "https://ahdionline.org/types-of-credentials/",
              "https://ahdionline.org/rhds-rmt/",
              "https://ahdionline.org/certified-healthcare-documentation-specialist/"
            ]
          },
          {
            "id": "medicaltranscriptionist-school-2",
            "label": "Transcription certificate — U.S. Career Institute example",
            "roleScope": "Medical Transcriptionist",
            "approximate": true,
            "years": {
              "min": 0.5,
              "max": 0.75,
              "bound": "range"
            },
            "components": [
              {
                "label": "Transcription certificate — U.S. Career Institute example",
                "min": 0.5,
                "max": 0.75,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
                  "https://ahdionline.org/become-a-healthcare-documentation-specialist/",
                  "https://ahdionline.org/types-of-credentials/",
                  "https://ahdionline.org/rhds-rmt/",
                  "https://ahdionline.org/certified-healthcare-documentation-specialist/",
                  "https://www.uscareerinstitute.edu/partners/programs/health-information-management",
                  "https://www.uscareerinstitute.edu/online-medical-transcription-school/faqs"
                ],
                "rawDuration": {
                  "min": 6,
                  "max": 9,
                  "unit": "months",
                  "statistic": "average completion range"
                }
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm",
              "https://ahdionline.org/become-a-healthcare-documentation-specialist/",
              "https://ahdionline.org/types-of-credentials/",
              "https://ahdionline.org/rhds-rmt/",
              "https://ahdionline.org/certified-healthcare-documentation-specialist/",
              "https://www.uscareerinstitute.edu/partners/programs/health-information-management",
              "https://www.uscareerinstitute.edu/online-medical-transcription-school/faqs"
            ]
          }
        ]
      }
    ]
  },
  "patientaccountmanager": {
    "profileId": "patientaccountmanager",
    "title": "Patient Account Manager",
    "contexts": [
      {
        "id": "patientaccountmanager-context-1",
        "label": "Patient Account Manager",
        "roleScope": "Patient Account Manager",
        "pay": [],
        "schooling": [
          {
            "id": "patientaccountmanager-school-1",
            "label": "Bachelor’s degree — Monterey management example",
            "roleScope": "Patient Account Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — Monterey management example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www2.co.monterey.ca.us/pages/hr/class-specs/80M05.pdf",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years patient-accounts work, including2 supervisory years",
                "reason": "Employment; supervisory years are included, not additional"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www2.co.monterey.ca.us/pages/hr/class-specs/80M05.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "patientaccountmanager-context-2",
        "label": "Experienced BJC patient-account manager: high-school route",
        "roleScope": "Experienced BJC patient-account manager: high-school route",
        "pay": [
          {
            "id": "patientaccountmanager-pay-1",
            "displayText": "$69,326.40–$112,860.80 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced patient-account management posting.",
            "geography": "St. Louis, Missouri",
            "actualSchedule": null,
            "raw": {
              "min": 69326.4,
              "max": 112860.8,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 69326.4,
              "max": 112860.8,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.bjc.org/jobs/115400?lang=en-us"
            ],
            "sources": [
              {
                "url": "https://jobs.bjc.org/jobs/115400?lang=en-us",
                "title": "BJC HealthCare — Patient Accounts Manager, requisition 115400, Saint Louis.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientaccountmanager-school-2",
            "label": "Workplace training",
            "roleScope": "Experienced BJC patient-account manager: high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://jobs.bjc.org/bjchealthcare/jobs/115400?lang=en-us"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5–10 years relevant experience and2–5 supervisory years",
                "reason": "Employment, not formal education; may overlap"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.bjc.org/bjchealthcare/jobs/115400?lang=en-us"
            ]
          }
        ]
      },
      {
        "id": "patientaccountmanager-context-3",
        "label": "Patient Account Manager",
        "roleScope": "Patient Account Manager",
        "pay": [
          {
            "id": "patientaccountmanager-pay-1",
            "displayText": "$69,326.40–$112,860.80 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced patient-account management posting.",
            "geography": "St. Louis, Missouri",
            "actualSchedule": null,
            "raw": {
              "min": 69326.4,
              "max": 112860.8,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 69326.4,
              "max": 112860.8,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.bjc.org/jobs/115400?lang=en-us"
            ],
            "sources": [
              {
                "url": "https://jobs.bjc.org/jobs/115400?lang=en-us",
                "title": "BJC HealthCare — Patient Accounts Manager, requisition 115400, Saint Louis.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientaccountmanager-school-3",
            "label": "Bachelor’s degree — BJC preferred route",
            "roleScope": "Patient Account Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — BJC preferred route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.bjc.org/bjchealthcare/jobs/115400?lang=en-us",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5–10 years relevant experience and2–5 supervisory years",
                "reason": "Employment, not formal education; may overlap"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.bjc.org/bjchealthcare/jobs/115400?lang=en-us",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "patientaccounttechnician": {
    "profileId": "patientaccounttechnician",
    "title": "Patient Account Technician",
    "contexts": [
      {
        "id": "patientaccounttechnician-context-1",
        "label": "Patient Account Technician",
        "roleScope": "Patient Account Technician",
        "pay": [
          {
            "id": "patientaccounttechnician-pay-1",
            "displayText": "$41,642–$45,403 annual hiring range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Patient Account Technician recruitment.",
            "geography": "Orange County, North Carolina",
            "actualSchedule": null,
            "raw": {
              "min": 41642.0,
              "max": 45403.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 41642.0,
              "max": 45403.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
                "title": "Orange County, North Carolina — Patient Account Technician, job 179-2026-324.",
                "referenceDateText": "Opened2026-10-15; posted closing2026-10-29"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientaccounttechnician-school-1",
            "label": "Medical-office associate degree — Orange County example",
            "roleScope": "Patient Account Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Medical-office associate degree — Orange County example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "1 year relevant office experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.governmentjobs.com/jobs/5518354-0/patient-account-technician",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "patientaccounttechnician-context-2",
        "label": "Patient Account Technician",
        "roleScope": "Patient Account Technician",
        "pay": [
          {
            "id": "patientaccounttechnician-pay-2",
            "displayText": "$21.00–$24.37 per hour",
            "label": "Related-role example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "related-employer-role",
            "occupationContext": "Related patient-accounts role requiring healthcare experience.",
            "geography": "Arcadia, California",
            "actualSchedule": null,
            "raw": {
              "min": 21.0,
              "max": 24.37,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 43680.0,
              "max": 50689.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-09-10",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://usccareers.usc.edu/job/arcadia/patient-accounts-rep-patient-financial-services-full-time-8-hours-days-7-00am-to-3-30pm-non-union-n/1209/100445755056"
            ],
            "sources": [
              {
                "url": "https://usccareers.usc.edu/job/arcadia/patient-accounts-rep-patient-financial-services-full-time-8-hours-days-7-00am-to-3-30pm-non-union-n/1209/100445755056",
                "title": "University of Southern California — Patient Accounts Representative, REQ20180708, Arcadia.",
                "referenceDateText": "2026-09-10"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientaccounttechnician-school-2",
            "label": "USC patient-accounts preparation",
            "roleScope": "Patient Account Technician",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://usccareers.usc.edu/job/arcadia/patient-accounts-rep-patient-financial-services-full-time-8-hours-days-7-00am-to-3-30pm-non-union-n/1209/100445755056"
            ]
          }
        ]
      }
    ]
  },
  "patientadvocate": {
    "profileId": "patientadvocate",
    "title": "Patient Advocate",
    "contexts": [
      {
        "id": "patientadvocate-context-1",
        "label": "Patient Advocate",
        "roleScope": "Patient Advocate",
        "pay": [],
        "schooling": [
          {
            "id": "patientadvocate-school-1",
            "label": "Bachelor’s degree — Duke hospital example",
            "roleScope": "Patient Advocate",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — Duke hospital example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.duke.edu/job/Raleigh-Patient-Advocate-Duke-Raleigh-Campus-NC-27609/1438410000/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years customer-service experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.duke.edu/job/Raleigh-Patient-Advocate-Duke-Raleigh-Campus-NC-27609/1438410000/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "patientadvocate-context-2",
        "label": "USC hospital patient advocate: high-school route",
        "roleScope": "USC hospital patient advocate: high-school route",
        "pay": [],
        "schooling": [
          {
            "id": "patientadvocate-school-2",
            "label": "Workplace training",
            "roleScope": "USC hospital patient advocate: high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://usccareers.usc.edu/job/arcadia/patient-advocate-service-excellence-full-time-8-hours-days-non-union-exempt/1209/100767319040"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3–5 years related experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://usccareers.usc.edu/job/arcadia/patient-advocate-service-excellence-full-time-8-hours-days-non-union-exempt/1209/100767319040"
            ]
          }
        ]
      },
      {
        "id": "patientadvocate-context-3",
        "label": "Patient Advocate",
        "roleScope": "Patient Advocate",
        "pay": [
          {
            "id": "patientadvocate-pay-1",
            "displayText": "$92,841–$120,696 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "GS-12 supervisory patient representative; internal federal recruitment closes October30,2026.",
            "geography": "Dayton, Ohio",
            "actualSchedule": null,
            "raw": {
              "min": 92841.0,
              "max": 120696.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 92841.0,
              "max": 120696.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.usajobs.gov/job/889104500"
            ],
            "sources": [
              {
                "url": "https://www.usajobs.gov/job/889104500",
                "title": "U.S. Department of Veterans Affairs — Supervisory Patient Representative, Dayton Ohio, USAJOBS job889104500",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientadvocate-school-3",
            "label": "Federal supervisory patient-advocacy preparation",
            "roleScope": "Patient Advocate",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.usajobs.gov/job/889104500"
            ]
          }
        ]
      }
    ]
  },
  "patientinformationcoordinator": {
    "profileId": "patientinformationcoordinator",
    "title": "Patient Information Coordinator",
    "contexts": [
      {
        "id": "patientinformationcoordinator-context-1",
        "label": "Patient Information Coordinator",
        "roleScope": "Patient Information Coordinator",
        "pay": [
          {
            "id": "patientinformationcoordinator-pay-1",
            "displayText": "$19 per hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Individual staffing-agency assignment.",
            "geography": "Reedsburg, Wisconsin",
            "actualSchedule": null,
            "raw": {
              "min": 19.0,
              "max": 19.0,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 39520.0,
              "max": 39520.0,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator"
            ],
            "sources": [
              {
                "url": "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
                "title": "Ultimate Staffing — Patient Information Coordinator, Reedsburg, Wisconsin, reference JN -062026-423624.",
                "referenceDateText": null
              }
            ]
          },
          {
            "id": "patientinformationcoordinator-pay-2",
            "displayText": "$18 per hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Separate staffing-agency assignment.",
            "geography": "Marquette, Michigan",
            "actualSchedule": null,
            "raw": {
              "min": 18.0,
              "max": 18.0,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 37440.0,
              "max": 37440.0,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850"
            ],
            "sources": [
              {
                "url": "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850",
                "title": "LHH — Patient Information Coordinator, Marquette, Michigan, reference US_EN_27_813275_3128850.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientinformationcoordinator-school-1",
            "label": "Healthcare-office preparation",
            "roleScope": "Patient Information Coordinator",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.ultimatestaffing.com/job/72307/Patient-Information-Coordinator",
              "https://www.lhh.com/en-us/search-jobs/patient-information-coordinator-marquette-michigan/us_en_27_813275_3128850",
              "https://www.naham.org/page/AboutNAHAM",
              "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html"
            ]
          }
        ]
      }
    ]
  },
  "projectmanager": {
    "profileId": "projectmanager",
    "title": "Project Manager",
    "contexts": [
      {
        "id": "projectmanager-context-1",
        "label": "Project Manager",
        "roleScope": "Project Manager",
        "pay": [
          {
            "id": "projectmanager-pay-1",
            "displayText": "$102,320 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Project Management Specialists across industries.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 102320.0,
              "max": 102320.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 102320.0,
              "max": 102320.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm",
                "title": "BLS — Project Management Specialists",
                "referenceDateText": "2025 wage / 2025–35 projection edition"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "projectmanager-school-1",
            "label": "Bachelor’s degree — project-management route",
            "roleScope": "Project Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — project-management route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5657",
                  "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm",
                  "https://www.pmi.org/certifications/certified-associate-capm",
                  "https://www.pmi.org/certifications/project-management-pmp",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "4 years relevant experience in health-system example",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5657",
              "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm",
              "https://www.pmi.org/certifications/certified-associate-capm",
              "https://www.pmi.org/certifications/project-management-pmp",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "qualitymanagementspecialist": {
    "profileId": "qualitymanagementspecialist",
    "title": "Quality Management Specialist",
    "contexts": [
      {
        "id": "qualitymanagementspecialist-context-1",
        "label": "Licensed RN ambulatory quality specialist",
        "roleScope": "Licensed RN ambulatory quality specialist",
        "pay": [
          {
            "id": "qualitymanagementspecialist-pay-1",
            "displayText": "$47.01–$72.87 per hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced RN ambulatory quality-management role.",
            "geography": "Los Angeles, California",
            "actualSchedule": null,
            "raw": {
              "min": 47.01,
              "max": 72.87,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 97780.8,
              "max": 151569.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-03-18",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US"
            ],
            "sources": [
              {
                "url": "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US",
                "title": "MLK Community Healthcare employer ATS — RN Quality Management Specialist Ambulator, posting 106877300999",
                "referenceDateText": "2026-03-18 displayed"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "qualitymanagementspecialist-school-1",
            "label": "Nursing bachelor’s degree — ambulatory RN example",
            "roleScope": "Licensed RN ambulatory quality specialist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Nursing bachelor’s degree — ambulatory RN example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least2 years healthcare experience",
                "reason": "Employment, not school"
              },
              {
                "label": "RN licensure and preferred improvement certification",
                "reason": "Credentialing separate; BSN route avoids counting another nursing degree"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://cta.cadienttalent.com/index.jsp?POSTING_ID=106877300999&SEQ=jobDetails&applicationName=MartinLutherKingJrCommunityHospitalReqExt&deviceMode=desktop&locale=en_US",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "qualitydataanalyst": {
    "profileId": "qualitydataanalyst",
    "title": "Quality Data Analyst",
    "contexts": [
      {
        "id": "qualitydataanalyst-context-1",
        "label": "Quality Data Analyst",
        "roleScope": "Quality Data Analyst",
        "pay": [
          {
            "id": "qualitydataanalyst-pay-1",
            "displayText": "$68,020 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Health Information Technologists and Medical Registrars; related health-data work.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 68020.0,
              "max": 68020.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/health-information-technologists-and-medical-registrars.htm",
                "title": "U.S. Bureau of Labor Statistics — Health Information Technologists and Medical Registrars",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "qualitydataanalyst-school-1",
            "label": "Four-year degree — statistics/mathematics example",
            "roleScope": "Quality Data Analyst",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Four-year degree — statistics/mathematics example",
                "min": 4,
                "max": 4,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.kfmc.org/wp-content/uploads/2023/08/Health-Quality-Data-Analyst-08-2023.pdf"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Substantial related experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.kfmc.org/wp-content/uploads/2023/08/Health-Quality-Data-Analyst-08-2023.pdf"
            ]
          }
        ]
      }
    ]
  },
  "reimbursementspecialist": {
    "profileId": "reimbursementspecialist",
    "title": "Reimbursement Specialist",
    "contexts": [
      {
        "id": "reimbursementspecialist-context-1",
        "label": "Reimbursement Specialist I high-school route",
        "roleScope": "Reimbursement Specialist I high-school route",
        "pay": [
          {
            "id": "reimbursementspecialist-pay-1",
            "displayText": "$48,500 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Billing and Posting Clerks across industries; related billing-work comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm",
                "title": "U.S. Bureau of Labor Statistics — Financial Clerks, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "reimbursementspecialist-school-1",
            "label": "Workplace training",
            "roleScope": "Reimbursement Specialist I high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://jobs.rchsd.org/job/san-diego/reimbursement-specialist-i-reimbursement-service/1717/102243124720"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2 years experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.rchsd.org/job/san-diego/reimbursement-specialist-i-reimbursement-service/1717/102243124720"
            ]
          }
        ]
      },
      {
        "id": "reimbursementspecialist-context-2",
        "label": "Reimbursement Specialist",
        "roleScope": "Reimbursement Specialist",
        "pay": [
          {
            "id": "reimbursementspecialist-pay-1",
            "displayText": "$48,500 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Billing and Posting Clerks across industries; related billing-work comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 48500.0,
              "max": 48500.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/office-and-administrative-support/financial-clerks.htm",
                "title": "U.S. Bureau of Labor Statistics — Financial Clerks, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "reimbursementspecialist-school-2",
            "label": "Associate degree — preferred route",
            "roleScope": "Reimbursement Specialist",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — preferred route",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.rchsd.org/job/san-diego/reimbursement-specialist-i-reimbursement-service/1717/102243124720",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years experience preferred",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.rchsd.org/job/san-diego/reimbursement-specialist-i-reimbursement-service/1717/102243124720",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "riskmanager": {
    "profileId": "riskmanager",
    "title": "Risk Manager",
    "contexts": [
      {
        "id": "riskmanager-context-1",
        "label": "Risk Manager",
        "roleScope": "Risk Manager",
        "pay": [
          {
            "id": "riskmanager-pay-1",
            "displayText": "$123,860 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical and Health Services Managers; broad management comparison.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 123860.0,
              "max": 123860.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/medical-and-health-services-managers.htm",
                "title": "BLS — Medical and Health Services Managers",
                "referenceDateText": "current 2025/2025–35 edition."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "riskmanager-school-1",
            "label": "Business/health-administration bachelor’s degree — Duke example",
            "roleScope": "Risk Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Business/health-administration bachelor’s degree — Duke example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.ashrm.org/about/hrm_overview",
                  "https://www.ashrm.org/education/hrm-core",
                  "https://www.ashrm.org/education/hrm-certificate-program-modules",
                  "https://www.aha.org/career-resources/certification-center/cphrm",
                  "https://www.ashrm.org/education/cphrm",
                  "https://forms.hr.duke.edu/descriptions/duhs/printer.php?ID=5092",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least4 years relevant healthcare/business/legal/insurance experience",
                "reason": "Employment, not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ashrm.org/about/hrm_overview",
              "https://www.ashrm.org/education/hrm-core",
              "https://www.ashrm.org/education/hrm-certificate-program-modules",
              "https://www.aha.org/career-resources/certification-center/cphrm",
              "https://www.ashrm.org/education/cphrm",
              "https://forms.hr.duke.edu/descriptions/duhs/printer.php?ID=5092",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "unitcoordinator": {
    "profileId": "unitcoordinator",
    "title": "Unit Coordinator",
    "contexts": [
      {
        "id": "unitcoordinator-context-1",
        "label": "Health unit coordinator high-school route",
        "roleScope": "Health unit coordinator high-school route",
        "pay": [
          {
            "id": "unitcoordinator-pay-1",
            "displayText": "$45,930 annual median",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical Secretaries and Administrative Assistants; broader clerical category.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 45930.0,
              "max": 45930.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 45930.0,
              "max": 45930.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm",
                "title": "BLS — Secretaries and Administrative Assistants",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "unitcoordinator-school-1",
            "label": "Workplace training",
            "roleScope": "Health unit coordinator high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://jobs.mayoclinic.org/job/mankato/health-unit-coordinator-huc/33647/101446304752"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Local records-system/workflow instruction",
                "reason": "Workplace learning, no additional formal school years"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/mankato/health-unit-coordinator-huc/33647/101446304752"
            ]
          }
        ]
      }
    ]
  },
  "utilizationmanager": {
    "profileId": "utilizationmanager",
    "title": "Utilization Manager",
    "contexts": [
      {
        "id": "utilizationmanager-context-1",
        "label": "Utilization Manager",
        "roleScope": "Utilization Manager",
        "pay": [
          {
            "id": "utilizationmanager-pay-1",
            "displayText": "$97,550 annual median",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Registered Nurses across specialties; comparison for nursing-based utilization roles.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 97550.0,
              "max": 97550.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 97550.0,
              "max": 97550.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025-05",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/registered-nurses.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/registered-nurses.htm",
                "title": "U.S. Bureau of Labor Statistics — Registered Nurses",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "utilizationmanager-school-1",
            "label": "Nursing bachelor’s degree — RN utilization route",
            "roleScope": "Utilization Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Nursing bachelor’s degree — RN utilization route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5279",
                  "https://jobs.unchealthcare.org/jobs/17639347-utilization-manager-rn",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2–3 years RN/clinical experience in examples",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://forms.hr.duke.edu/descriptions/duhs/select.php?ID=5279",
              "https://jobs.unchealthcare.org/jobs/17639347-utilization-manager-rn",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "utilizationreviewmanager": {
    "profileId": "utilizationreviewmanager",
    "title": "Utilization Review Manager",
    "contexts": [
      {
        "id": "utilizationreviewmanager-context-1",
        "label": "Utilization Review Manager",
        "roleScope": "Utilization Review Manager",
        "pay": [
          {
            "id": "utilizationreviewmanager-pay-1",
            "displayText": "$202,840.68–$246,554.12 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Utilization Review Manager classification scale.",
            "geography": "Contra Costa County, California",
            "actualSchedule": null,
            "raw": {
              "min": 202840.68,
              "max": 246554.12,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 202840.68,
              "max": 246554.12,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/contracosta/classspecs/4503"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
                "title": "Contra Costa County — Utilization Review Manager, class VWHG.",
                "referenceDateText": "Latest specification revision April 2016; salary effective date not supplied"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "utilizationreviewmanager-school-1",
            "label": "Nursing bachelor’s degree — county RN review route",
            "roleScope": "Utilization Review Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Nursing bachelor’s degree — county RN review route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "RN experience, review/case management and supervision",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/contracosta/classspecs/4503",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "utilizationreviewmanager-context-2",
        "label": "Utilization Review Manager",
        "roleScope": "Utilization Review Manager",
        "pay": [
          {
            "id": "utilizationreviewmanager-pay-2",
            "displayText": "$195,039.12–$237,071.27 annually",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Separate experienced health-plan recruitment range.",
            "geography": "Contra Costa County, California",
            "actualSchedule": null,
            "raw": {
              "min": 195039.12,
              "max": 237071.27,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 195039.12,
              "max": 237071.27,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/contracosta/jobs/newprint/4971627"
            ],
            "sources": [
              {
                "url": "https://www.governmentjobs.com/careers/contracosta/jobs/newprint/4971627",
                "title": "Contra Costa County — Utilization Review Manager Contra Costa Health Plan, VWHG-2025A.",
                "referenceDateText": "Opened 2025-07-16; reannouncement date not stated"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "utilizationreviewmanager-school-2",
            "label": "Separate health-plan recruitment route",
            "roleScope": "Utilization Review Manager",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.governmentjobs.com/careers/contracosta/jobs/newprint/4971627"
            ]
          }
        ]
      }
    ]
  },
  "behavioraldisordercounselor": {
    "profileId": "behavioraldisordercounselor",
    "title": "Behavioral Disorder Counselor",
    "contexts": [
      {
        "id": "behavioraldisordercounselor-context-1",
        "label": "Behavioral Disorder Counselor",
        "roleScope": "Behavioral Disorder Counselor",
        "pay": [
          {
            "id": "behavioraldisordercounselor-pay-1",
            "displayText": "$59,350 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Substance abuse, behavioral disorder, and mental health counselors combined.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 59350.0,
              "max": 59350.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 59350.0,
              "max": 59350.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
                "title": "BLS — Substance Abuse, Behavioral Disorder, and Mental Health Counselors.",
                "referenceDateText": "May 2025 wage data; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "behavioraldisordercounselor-school-1",
            "label": "Bachelor’s degree — behavioral/substance-use counseling",
            "roleScope": "Behavioral Disorder Counselor",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — behavioral/substance-use counseling",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
                  "https://nbcc.org/licensure",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
              "https://nbcc.org/licensure",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biomedicalclinicalengineer": {
    "profileId": "biomedicalclinicalengineer",
    "title": "Biomedical/Clinical Engineer",
    "contexts": [
      {
        "id": "biomedicalclinicalengineer-context-1",
        "label": "Biomedical/Clinical Engineer",
        "roleScope": "Biomedical/Clinical Engineer",
        "pay": [
          {
            "id": "biomedicalclinicalengineer-pay-1",
            "displayText": "$109,370 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Bioengineers and biomedical engineers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 109370.0,
              "max": 109370.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 109370.0,
              "max": 109370.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm",
                "title": "BLS — Bioengineers and Biomedical Engineers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biomedicalclinicalengineer-school-1",
            "label": "Engineering bachelor’s degree",
            "roleScope": "Biomedical/Clinical Engineer",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Engineering bachelor’s degree",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm",
                  "https://accenet.org/about/Pages/ClinicalEngineer.aspx",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm",
              "https://accenet.org/about/Pages/ClinicalEngineer.aspx",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biomedicalclinicaltechnician": {
    "profileId": "biomedicalclinicaltechnician",
    "title": "Biomedical/Clinical Technician",
    "contexts": [
      {
        "id": "biomedicalclinicaltechnician-context-1",
        "label": "Biomedical/Clinical Technician",
        "roleScope": "Biomedical/Clinical Technician",
        "pay": [
          {
            "id": "biomedicalclinicaltechnician-pay-1",
            "displayText": "$61,660 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical equipment repairers, including biomedical equipment service.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 61660.0,
              "max": 61660.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 61660.0,
              "max": 61660.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm",
                "title": "BLS — Medical Equipment Repairers.",
                "referenceDateText": "Wages May 2025; projections 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biomedicalclinicaltechnician-school-1",
            "label": "Biomedical-equipment associate degree",
            "roleScope": "Biomedical/Clinical Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Biomedical-equipment associate degree",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Product-specific training and supervised workplace experience",
                "reason": "Employment learning, not added to degree length"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/installation-maintenance-and-repair/medical-equipment-repairers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicalsimulatortechnician": {
    "profileId": "clinicalsimulatortechnician",
    "title": "Clinical Simulator Technician",
    "contexts": [
      {
        "id": "clinicalsimulatortechnician-context-1",
        "label": "Clinical Simulator Technician",
        "roleScope": "Clinical Simulator Technician",
        "pay": [
          {
            "id": "clinicalsimulatortechnician-pay-1",
            "displayText": "$55,000–$65,000 a year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example full-time healthcare simulation/VR technician job.",
            "geography": "Queens, New York",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 55000.0,
              "max": 65000.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 55000.0,
              "max": 65000.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-08-18",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician"
            ],
            "sources": [
              {
                "url": "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician",
                "title": "St. John’s University — Simulation & Virtual Reality Laboratory Technician202600055",
                "referenceDateText": "2026-08-18"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalsimulatortechnician-school-1",
            "label": "Bachelor’s degree — St. John’s simulation/VR example",
            "roleScope": "Clinical Simulator Technician",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — St. John’s simulation/VR example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least2 years IT-support experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "clinicalsimulatortechnician-school-2",
            "label": "Associate degree — St. John’s simulation/VR example",
            "roleScope": "Clinical Simulator Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — St. John’s simulation/VR example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5 years related experience, plus specified IT competence",
                "reason": "Employment, not school; not entry-level"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.schooljobs.com/jobs/5451866-0/simulation-virtual-reality-laboratory-technician",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicalsimulatortechnician-context-2",
        "label": "Clinical Simulator Technician",
        "roleScope": "Clinical Simulator Technician",
        "pay": [
          {
            "id": "clinicalsimulatortechnician-pay-2",
            "displayText": "$59,000–$68,850 a year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example full-time nursing simulation technician job.",
            "geography": "Graham, North Carolina",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 59000.0,
              "max": 68850.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 59000.0,
              "max": 68850.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-05-29",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.schooljobs.com/jobs/5358996-0/simulation-technician-nursing"
            ],
            "sources": [
              {
                "url": "https://www.schooljobs.com/jobs/5358996-0/simulation-technician-nursing",
                "title": "Alamance Community College — Simulation Technician(Nursing)2026-00043",
                "referenceDateText": "2026-05-29"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalsimulatortechnician-school-3",
            "label": "Associate degree — Alamance nursing-simulation example",
            "roleScope": "Clinical Simulator Technician",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — Alamance nursing-simulation example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.schooljobs.com/jobs/5358996-0/simulation-technician-nursing",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.schooljobs.com/jobs/5358996-0/simulation-technician-nursing",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicalsimulatortechnician-context-3",
        "label": "Missouri State simulation technician high-school route",
        "roleScope": "Missouri State simulation technician high-school route",
        "pay": [],
        "schooling": [
          {
            "id": "clinicalsimulatortechnician-school-4",
            "label": "Workplace training",
            "roleScope": "Missouri State simulation technician high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.missouristate.edu/Human/JobDescriptions/5190.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years simulation/IT experience preferred",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.missouristate.edu/Human/JobDescriptions/5190.htm"
            ]
          }
        ]
      },
      {
        "id": "clinicalsimulatortechnician-context-4",
        "label": "Clinical Simulator Technician",
        "roleScope": "Clinical Simulator Technician",
        "pay": [
          {
            "id": "clinicalsimulatortechnician-pay-3",
            "displayText": "$16 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example part-time nursing simulation laboratory job.",
            "geography": "Indianapolis, Indiana",
            "actualSchedule": "Part-time",
            "raw": {
              "min": 16.0,
              "max": 16.0,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 33280.0,
              "max": 33280.0,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-10-13",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.ivytech.edu/careers/search/?q=nursing&show=3"
            ],
            "sources": [
              {
                "url": "https://www.ivytech.edu/careers/search/?q=nursing&show=3",
                "title": "Ivy Tech Community College — Part-Time Nursing Simulation and Skills Laboratory Technician, JR0000109612",
                "referenceDateText": "2026-10-13"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalsimulatortechnician-school-5",
            "label": "Ivy Tech part-time simulation preparation",
            "roleScope": "Clinical Simulator Technician",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ivytech.edu/careers/search/?q=nursing&show=3"
            ]
          }
        ]
      }
    ]
  },
  "centralservicemanager": {
    "profileId": "centralservicemanager",
    "title": "Central Service Manager",
    "contexts": [
      {
        "id": "centralservicemanager-context-1",
        "label": "Central Service Manager",
        "roleScope": "Central Service Manager",
        "pay": [
          {
            "id": "centralservicemanager-pay-1",
            "displayText": "$38.20–$57.30 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example full-time multisite sterile-processing manager job.",
            "geography": "Western North Carolina",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 38.2,
              "max": 57.3,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 79456.0,
              "max": 119184.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers.advocatehealth.org/job/24034133/sterile-processing-manager-elkin-nc/"
            ],
            "sources": [
              {
                "url": "https://careers.advocatehealth.org/job/24034133/sterile-processing-manager-elkin-nc/",
                "title": "Advocate Health — Sterile Processing Manager, R276917",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "centralservicemanager-school-1",
            "label": "Bachelor’s degree — sterile-processing manager example",
            "roleScope": "Central Service Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — sterile-processing manager example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.advocatehealth.org/job/24034133/sterile-processing-manager-elkin-nc/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Sterile-processing expertise and leadership experience",
                "reason": "Employment, not school"
              },
              {
                "label": "Management certification within12 months of hire",
                "reason": "Credential deadline, not school duration"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.advocatehealth.org/job/24034133/sterile-processing-manager-elkin-nc/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "centralserviceorsterileprocessingtechnician": {
    "profileId": "centralserviceorsterileprocessingtechnician",
    "title": "Central Service or Sterile Processing Technician",
    "contexts": [
      {
        "id": "centralserviceorsterileprocessingtechnician-context-1",
        "label": "Medical-equipment-preparer high-school/on-the-job route",
        "roleScope": "Medical-equipment-preparer high-school/on-the-job route",
        "pay": [
          {
            "id": "centralserviceorsterileprocessingtechnician-pay-1",
            "displayText": "$47,700 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Medical equipment preparers, including sterile processing.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 47700.0,
              "max": 47700.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 47700.0,
              "max": 47700.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
                "title": "U.S. Bureau of Labor Statistics — Medical Equipment Preparers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "centralserviceorsterileprocessingtechnician-school-1",
            "label": "Workplace training",
            "roleScope": "Medical-equipment-preparer high-school/on-the-job route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
                  "https://myhspa.org/certification/certification-overview/certified-registered-central-service-technician-crcst/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Supervised instrument-processing practice",
                "reason": "Workplace learning separate from formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
              "https://myhspa.org/certification/certification-overview/certified-registered-central-service-technician-crcst/"
            ]
          }
        ]
      }
    ]
  },
  "communityhealthworker": {
    "profileId": "communityhealthworker",
    "title": "Community Health Worker",
    "contexts": [
      {
        "id": "communityhealthworker-context-1",
        "label": "Community health worker high-school/on-the-job route",
        "roleScope": "Community health worker high-school/on-the-job route",
        "pay": [
          {
            "id": "communityhealthworker-pay-1",
            "displayText": "$51,850 a year",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Community health workers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51850.0,
              "max": 51850.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51850.0,
              "max": 51850.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
                "title": "BLS — Community Health Workers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "communityhealthworker-school-1",
            "label": "Workplace training",
            "roleScope": "Community health worker high-school/on-the-job route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
                  "https://kschw.org/education/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Role-specific employer training",
                "reason": "Workplace learning"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
              "https://kschw.org/education/"
            ]
          }
        ]
      },
      {
        "id": "communityhealthworker-context-2",
        "label": "Community Health Worker",
        "roleScope": "Community Health Worker",
        "pay": [
          {
            "id": "communityhealthworker-pay-1",
            "displayText": "$51,850 a year",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Community health workers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 51850.0,
              "max": 51850.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51850.0,
              "max": 51850.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
                "title": "BLS — Community Health Workers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "communityhealthworker-school-2",
            "label": "Kansas CHW course + service learning",
            "roleScope": "Community Health Worker",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm",
              "https://kschw.org/education/"
            ]
          }
        ]
      }
    ]
  },
  "dietarymanager": {
    "profileId": "dietarymanager",
    "title": "Dietary Manager",
    "contexts": [
      {
        "id": "dietarymanager-context-1",
        "label": "Dietary Manager",
        "roleScope": "Dietary Manager",
        "pay": [
          {
            "id": "dietarymanager-pay-1",
            "displayText": "$69,390 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader food-service-manager benchmark across industries.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 69390.0,
              "max": 69390.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 69390.0,
              "max": 69390.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/food-service-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/food-service-managers.htm",
                "title": "BLS — Food Service Managers",
                "referenceDateText": "modified 2026-09-14."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dietarymanager-school-1",
            "label": "Dietary-manager certificate — TCAT Elizabethton example",
            "roleScope": "Dietary Manager",
            "approximate": true,
            "years": {
              "min": 0.6666666666666666,
              "max": 0.6666666666666666,
              "bound": "point"
            },
            "components": [
              {
                "label": "Dietary-manager certificate — TCAT Elizabethton example",
                "min": 0.6666666666666666,
                "max": 0.6666666666666666,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.anfponline.org/become-a-cdm/anfp-approved-programs",
                  "https://www.cbdmonline.org/get-certified/eligibility",
                  "https://tcatelizabethton.edu/programs/dietary-manager"
                ],
                "rawDuration": {
                  "min": 8,
                  "max": 8,
                  "unit": "months",
                  "statistic": "typical program length"
                }
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.anfponline.org/become-a-cdm/anfp-approved-programs",
              "https://www.cbdmonline.org/get-certified/eligibility",
              "https://tcatelizabethton.edu/programs/dietary-manager"
            ]
          },
          {
            "id": "dietarymanager-school-2",
            "label": "Approved foodservice-manager program",
            "roleScope": "Dietary Manager",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.anfponline.org/become-a-cdm/anfp-approved-programs",
              "https://www.cbdmonline.org/get-certified/eligibility"
            ]
          }
        ]
      }
    ]
  },
  "dietaryaide": {
    "profileId": "dietaryaide",
    "title": "Dietary Aide",
    "contexts": [
      {
        "id": "dietaryaide-context-1",
        "label": "Hospital dietary-aide workplace route",
        "roleScope": "Hospital dietary-aide workplace route",
        "pay": [
          {
            "id": "dietaryaide-pay-1",
            "displayText": "$27.22–$30.03 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example on-call hospital dietary aide job.",
            "geography": "Riverside, California",
            "actualSchedule": "On-call",
            "raw": {
              "min": 27.22,
              "max": 30.03,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 56617.6,
              "max": 62462.4,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-10-21",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040"
            ],
            "sources": [
              {
                "url": "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
                "title": "Kaiser Permanente — Dietary Aide, Riverside, job 1454534.",
                "referenceDateText": "Posted 2026-10-21"
              }
            ]
          },
          {
            "id": "dietaryaide-pay-2",
            "displayText": "$17–$22.88 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example per-diem hospital dietary aide job.",
            "geography": "Cambridge, Massachusetts",
            "actualSchedule": "Per-diem",
            "raw": {
              "min": 17.0,
              "max": 22.88,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 35360.0,
              "max": 47590.4,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/"
            ],
            "sources": [
              {
                "url": "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/",
                "title": "BILH / Mount Auburn Hospital — Dietary Aide Per Diem, JR102773.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "dietaryaide-school-1",
            "label": "Workplace training",
            "roleScope": "Hospital dietary-aide workplace route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
                  "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Food-service experience; one posting asks6months",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.kaiserpermanentejobs.org/job/riverside/dietary-aide/641/102262913040",
              "https://jobs.bilh.org/jobs/dietary-aide-per-diem-cambridge-ma-jr102773/"
            ]
          }
        ]
      }
    ]
  },
  "environmentalservices": {
    "profileId": "environmentalservices",
    "title": "Environmental Services",
    "contexts": [
      {
        "id": "environmentalservices-context-1",
        "label": "Frontline housekeeping/EVS workplace route",
        "roleScope": "Frontline housekeeping/EVS workplace route",
        "pay": [
          {
            "id": "environmentalservices-pay-1",
            "displayText": "$17.07 an hour",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader housekeeping benchmark, including healthcare and other settings.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 17.07,
              "max": 17.07,
              "bound": "point",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 35505.6,
              "max": 35505.6,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/37-2012.00"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/37-2012.00",
                "title": "O*NET OnLine — Maids and Housekeeping Cleaners, 37-2012.00.",
                "referenceDateText": "Updated 2026; wage data 2025; projection 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "environmentalservices-school-1",
            "label": "Workplace training",
            "roleScope": "Frontline housekeeping/EVS workplace route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.onetonline.org/link/summary/37-2012.00"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Healthcare-specific cleaning and disinfection training",
                "reason": "Workplace learning"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/37-2012.00"
            ]
          }
        ]
      }
    ]
  },
  "facilitiesmanager": {
    "profileId": "facilitiesmanager",
    "title": "Facilities Manager",
    "contexts": [
      {
        "id": "facilitiesmanager-context-1",
        "label": "Facilities Manager",
        "roleScope": "Facilities Manager",
        "pay": [
          {
            "id": "facilitiesmanager-pay-1",
            "displayText": "$98,190 a year",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Facilities managers in healthcare and social assistance.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98190.0,
              "max": 98190.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98190.0,
              "max": 98190.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/administrative-services-managers.htm",
                "title": "BLS — Administrative Services and Facilities Managers",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "facilitiesmanager-school-1",
            "label": "Bachelor’s degree — facilities management",
            "roleScope": "Facilities Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — facilities management",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.ashe.org/core-competency-framework",
                  "https://www.aha.org/career-resources/certification-center/chfm",
                  "https://www.bls.gov/ooh/management/administrative-services-managers.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Related facilities/operations experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ashe.org/core-competency-framework",
              "https://www.aha.org/career-resources/certification-center/chfm",
              "https://www.bls.gov/ooh/management/administrative-services-managers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "facilitiesmanager-context-2",
        "label": "Facilities manager high-school + substantial-experience route",
        "roleScope": "Facilities manager high-school + substantial-experience route",
        "pay": [
          {
            "id": "facilitiesmanager-pay-1",
            "displayText": "$98,190 a year",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Facilities managers in healthcare and social assistance.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98190.0,
              "max": 98190.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98190.0,
              "max": 98190.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/management/administrative-services-managers.htm",
                "title": "BLS — Administrative Services and Facilities Managers",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "facilitiesmanager-school-2",
            "label": "Workplace training",
            "roleScope": "Facilities manager high-school + substantial-experience route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://www.ashe.org/core-competency-framework",
                  "https://www.aha.org/career-resources/certification-center/chfm",
                  "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Substantial practical management/maintenance experience",
                "reason": "Employment; not direct entry from high school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ashe.org/core-competency-framework",
              "https://www.aha.org/career-resources/certification-center/chfm",
              "https://www.bls.gov/ooh/management/administrative-services-managers.htm"
            ]
          }
        ]
      }
    ]
  },
  "healthcareeconomist": {
    "profileId": "healthcareeconomist",
    "title": "Healthcare Economist",
    "contexts": [
      {
        "id": "healthcareeconomist-context-1",
        "label": "Healthcare Economist",
        "roleScope": "Healthcare Economist",
        "pay": [
          {
            "id": "healthcareeconomist-pay-1",
            "displayText": "$124,720 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader economist benchmark across specialties.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 124720.0,
              "max": 124720.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 124720.0,
              "max": 124720.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
                "title": "U.S. Bureau of Labor Statistics — Economists",
                "referenceDateText": "2025 wage / 2025–35 projection edition"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "healthcareeconomist-school-1",
            "label": "Economics bachelor’s degree — some government roles",
            "roleScope": "Healthcare Economist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Economics bachelor’s degree — some government roles",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
                  "https://www.ispor.org/heor-resources/heor-competencies-framework",
                  "https://www.ashecon.org/category/membership/careers-in-health-economics/",
                  "https://www.ashecon.org/membership/careers-in-health-economists-economic-consulting/",
                  "https://www.ashecon.org/teaching-materials-repository/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/economists.htm",
              "https://www.ispor.org/heor-resources/heor-competencies-framework",
              "https://www.ashecon.org/category/membership/careers-in-health-economics/",
              "https://www.ashecon.org/membership/careers-in-health-economists-economic-consulting/",
              "https://www.ashecon.org/teaching-materials-repository/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "maintenanceengineer": {
    "profileId": "maintenanceengineer",
    "title": "Maintenance Engineer",
    "contexts": [
      {
        "id": "maintenanceengineer-context-1",
        "label": "General-maintenance high-school/workplace route",
        "roleScope": "General-maintenance high-school/workplace route",
        "pay": [
          {
            "id": "maintenanceengineer-pay-1",
            "displayText": "$49,590 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader general-maintenance-and-repair benchmark.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 49590.0,
              "max": 49590.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 49590.0,
              "max": 49590.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm",
                "title": "U.S. Bureau of Labor Statistics — General Maintenance and Repair Workers",
                "referenceDateText": "Modified 2026-08-27"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "maintenanceengineer-school-1",
            "label": "Workplace training",
            "roleScope": "General-maintenance high-school/workplace route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://lakechelanhealth.org/wp-content/uploads/2025/05/Job-Description-Maintenance-Engineer-May-2025-signed.pdf",
                  "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Relevant trade/maintenance experience",
                "reason": "Employment; hospital example asks3years"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://lakechelanhealth.org/wp-content/uploads/2025/05/Job-Description-Maintenance-Engineer-May-2025-signed.pdf",
              "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm"
            ]
          }
        ]
      }
    ]
  },
  "industrialhygienist": {
    "profileId": "industrialhygienist",
    "title": "Industrial Hygienist",
    "contexts": [
      {
        "id": "industrialhygienist-context-1",
        "label": "Industrial Hygienist",
        "roleScope": "Industrial Hygienist",
        "pay": [
          {
            "id": "industrialhygienist-pay-1",
            "displayText": "$90,150 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational-health-and-safety-specialist benchmark.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 90150.0,
              "max": 90150.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 90150.0,
              "max": 90150.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm",
                "title": "BLS — Occupational Health and Safety Specialists and Technicians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "industrialhygienist-school-1",
            "label": "Science/engineering bachelor’s degree — industrial hygiene",
            "roleScope": "Industrial Hygienist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Science/engineering bachelor’s degree — industrial hygiene",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.aiha.org/ih-careers/discover-industrial-hygiene",
                  "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.aiha.org/ih-careers/discover-industrial-hygiene",
              "https://www.bls.gov/ooh/healthcare/occupational-health-and-safety-specialists-and-technicians.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "interpreter": {
    "profileId": "interpreter",
    "title": "Interpreter",
    "contexts": [
      {
        "id": "interpreter-context-1",
        "label": "Interpreter",
        "roleScope": "Interpreter",
        "pay": [
          {
            "id": "interpreter-pay-1",
            "displayText": "$60,170 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Interpreters and translators across industries.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 60170.0,
              "max": 60170.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 60170.0,
              "max": 60170.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
                "title": "BLS — Interpreters and Translators",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "interpreter-school-1",
            "label": "Bachelor’s degree — interpreting/translation route",
            "roleScope": "Interpreter",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — interpreting/translation route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
                  "https://cchicertification.org/certifications/eligibility/",
                  "https://cchicertification.org/certifications/eligibility/interpreter-training/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
              "https://cchicertification.org/certifications/eligibility/",
              "https://cchicertification.org/certifications/eligibility/interpreter-training/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "interpreter-school-2",
            "label": "High school + healthcare-interpreter training",
            "roleScope": "Interpreter",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
              "https://cchicertification.org/certifications/eligibility/",
              "https://cchicertification.org/certifications/eligibility/interpreter-training/"
            ]
          }
        ]
      }
    ]
  },
  "materialsmanager": {
    "profileId": "materialsmanager",
    "title": "Materials Manager",
    "contexts": [
      {
        "id": "materialsmanager-context-1",
        "label": "Materials Manager",
        "roleScope": "Materials Manager",
        "pay": [
          {
            "id": "materialsmanager-pay-1",
            "displayText": "$148,080 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader purchasing-manager benchmark across industries.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 148080.0,
              "max": 148080.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 148080.0,
              "max": 148080.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
                "title": "BLS — Purchasing Managers Buyers and Purchasing Agents",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "materialsmanager-school-1",
            "label": "Bachelor’s degree — purchasing/supply-management route",
            "roleScope": "Materials Manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — purchasing/supply-management route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.ahrmm.org/education/academy",
                  "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
                  "https://www.aha.org/career-resources/certification-center/cmrp",
                  "https://www.ahrmm.org/education/fundamentals",
                  "https://www.ahrmm.org/resources/career-center/professional-development-matrix",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Several years purchasing experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.ahrmm.org/education/academy",
              "https://www.bls.gov/ooh/business-and-financial/purchasing-managers-buyers-and-purchasing-agents.htm",
              "https://www.aha.org/career-resources/certification-center/cmrp",
              "https://www.ahrmm.org/education/fundamentals",
              "https://www.ahrmm.org/resources/career-center/professional-development-matrix",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "patientnavigator": {
    "profileId": "patientnavigator",
    "title": "Patient Navigator",
    "contexts": [
      {
        "id": "patientnavigator-context-1",
        "label": "Nonclinical patient-experience navigation",
        "roleScope": "Nonclinical patient-experience navigation",
        "pay": [
          {
            "id": "patientnavigator-pay-1",
            "displayText": "$24.87–$29.84 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example full-time nonclinical patient-experience job.",
            "geography": "Newark, New Jersey",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 24.87,
              "max": 29.84,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 51729.6,
              "max": 62067.2,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.rwjbarnabashealthcareers.org/job/141685/patient-navigator-non-clinical-clerical-administrative-support-us-nj-newark-201-lyons-avenue/"
            ],
            "sources": [
              {
                "url": "https://www.rwjbarnabashealthcareers.org/job/141685/patient-navigator-non-clinical-clerical-administrative-support-us-nj-newark-201-lyons-avenue/",
                "title": "RWJBarnabas Health — Patient Experience Navigator Non Clinical, 0000223047",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientnavigator-school-1",
            "label": "Bachelor’s degree — Newark nonclinical navigator example",
            "roleScope": "Nonclinical patient-experience navigation",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — Newark nonclinical navigator example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.rwjbarnabashealthcareers.org/job/141685/patient-navigator-non-clinical-clerical-administrative-support-us-nj-newark-201-lyons-avenue/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2 years customer-service/acute-care experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.rwjbarnabashealthcareers.org/job/141685/patient-navigator-non-clinical-clerical-administrative-support-us-nj-newark-201-lyons-avenue/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "patientnavigator-context-2",
        "label": "Experienced nonclinical oncology navigation",
        "roleScope": "Experienced nonclinical oncology navigation",
        "pay": [
          {
            "id": "patientnavigator-pay-2",
            "displayText": "$65,000–$93,800 a year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example experienced nonclinical oncology navigator job.",
            "geography": "San Diego, California",
            "actualSchedule": null,
            "raw": {
              "min": 65000.0,
              "max": 93800.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 65000.0,
              "max": 93800.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-10-21",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://employment.ucsd.edu/non-clinical-patient-navigator-iii-oncology-141858/job/DB000CC7DB9B23F9A7DAA721181A1F0A"
            ],
            "sources": [
              {
                "url": "https://employment.ucsd.edu/non-clinical-patient-navigator-iii-oncology-141858/job/DB000CC7DB9B23F9A7DAA721181A1F0A",
                "title": "UC San Diego — Non-Clinical Patient Navigator III—Oncology141858",
                "referenceDateText": "2026-10-21"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "patientnavigator-school-2",
            "label": "Bachelor’s degree — UCSD oncology navigator example",
            "roleScope": "Experienced nonclinical oncology navigation",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — UCSD oncology navigator example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://employment.ucsd.edu/non-clinical-patient-navigator-iii-oncology-141858/job/DB000CC7DB9B23F9A7DAA721181A1F0A",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years related experience/training",
                "reason": "Employment, not formal degree"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://employment.ucsd.edu/non-clinical-patient-navigator-iii-oncology-141858/job/DB000CC7DB9B23F9A7DAA721181A1F0A",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "telehealthpresenter": {
    "profileId": "telehealthpresenter",
    "title": "Telehealth Presenter",
    "contexts": [
      {
        "id": "telehealthpresenter-context-1",
        "label": "VA Health Technician (Telehealth Clinical), GS5–6",
        "roleScope": "VA Health Technician (Telehealth Clinical), GS5–6",
        "pay": [
          {
            "id": "telehealthpresenter-pay-1",
            "displayText": "$40,736–$59,031 a year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example federal health-technician role with telehealth duties.",
            "geography": "La Crosse, Wisconsin",
            "actualSchedule": null,
            "raw": {
              "min": 40736.0,
              "max": 59031.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 40736.0,
              "max": 59031.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.usajobs.gov/job/887355000"
            ],
            "sources": [
              {
                "url": "https://www.usajobs.gov/job/887355000",
                "title": "VA/USAJOBS — Health Technician (Telehealth Clinical), La Crosse, WI, control 887355000, announcement CAZP-13069640-27-CD",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "telehealthpresenter-school-1",
            "label": "Four-year health-related bachelor’s route — VA example",
            "roleScope": "VA Health Technician (Telehealth Clinical), GS5–6",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Four-year health-related bachelor’s route — VA example",
                "min": 4,
                "max": 4,
                "basis": "Source-stated field/program duration",
                "sourceUrls": [
                  "https://www.usajobs.gov/job/887355000"
                ]
              }
            ],
            "excluded": [
              {
                "label": "GS6 requires1year GS5-equivalent experience",
                "reason": "Employment, not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.usajobs.gov/job/887355000"
            ]
          },
          {
            "id": "telehealthpresenter-school-2",
            "label": "Two-year healthcare study + experience — VA example",
            "roleScope": "VA Health Technician (Telehealth Clinical), GS5–6",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Two-year healthcare study + experience — VA example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.usajobs.gov/job/887355000",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "6months healthcare experience; GS6 adds grade-level experience",
                "reason": "Employment, not schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.usajobs.gov/job/887355000",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "telehealthpresenter-context-2",
        "label": "Telehealth Presenter",
        "roleScope": "Telehealth Presenter",
        "pay": [
          {
            "id": "telehealthpresenter-pay-1",
            "displayText": "$40,736–$59,031 a year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example federal health-technician role with telehealth duties.",
            "geography": "La Crosse, Wisconsin",
            "actualSchedule": null,
            "raw": {
              "min": 40736.0,
              "max": 59031.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 40736.0,
              "max": 59031.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.usajobs.gov/job/887355000"
            ],
            "sources": [
              {
                "url": "https://www.usajobs.gov/job/887355000",
                "title": "VA/USAJOBS — Health Technician (Telehealth Clinical), La Crosse, WI, control 887355000, announcement CAZP-13069640-27-CD",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "telehealthpresenter-school-3",
            "label": "Healthcare-experience route — VA example",
            "roleScope": "Telehealth Presenter",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.usajobs.gov/job/887355000"
            ]
          }
        ]
      }
    ]
  },
  "transporttechnician": {
    "profileId": "transporttechnician",
    "title": "Transport Technician",
    "contexts": [
      {
        "id": "transporttechnician-context-1",
        "label": "MetroHealth hospital patient-transporter high-school route",
        "roleScope": "MetroHealth hospital patient-transporter high-school route",
        "pay": [],
        "schooling": [
          {
            "id": "transporttechnician-school-1",
            "label": "Workplace training",
            "roleScope": "MetroHealth hospital patient-transporter high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://careers.metrohealth.org/search/jobdetails/patient-transporter-patient-transporters-40hrs-biweekly-dayeve/40d616cc-f695-4053-ba55-5b224c51cc85"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Patient-transport orientation and role-specific life-support instruction",
                "reason": "Workplace learning; BLS certification not converted to school years"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.metrohealth.org/search/jobdetails/patient-transporter-patient-transporters-40hrs-biweekly-dayeve/40d616cc-f695-4053-ba55-5b224c51cc85"
            ]
          }
        ]
      },
      {
        "id": "transporttechnician-context-2",
        "label": "Transport Technician",
        "roleScope": "Transport Technician",
        "pay": [
          {
            "id": "transporttechnician-pay-1",
            "displayText": "$24.27–$37.22 an hour",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Example hospital patient-transport job.",
            "geography": "Kirkland, Washington",
            "actualSchedule": "28hours/week",
            "raw": {
              "min": 24.27,
              "max": 37.22,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 50481.6,
              "max": 77417.6,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-09-30",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk"
            ],
            "sources": [
              {
                "url": "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk",
                "title": "EvergreenHealth — Patient Transport Technician (28 hrs/wk), req 55393, Kirkland, WA.",
                "referenceDateText": "2026-09-30"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "transporttechnician-school-2",
            "label": "Evergreen patient-transport preparation",
            "roleScope": "Transport Technician",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.evergreenhealth.com/jobs/18299386-patient-transport-technician-28-hrs-slash-wk"
            ]
          }
        ]
      }
    ]
  },
  "substanceabusecounselor": {
    "profileId": "substanceabusecounselor",
    "title": "Substance Abuse Counselor",
    "contexts": [
      {
        "id": "substanceabusecounselor-context-1",
        "label": "Substance Abuse Counselor",
        "roleScope": "Substance Abuse Counselor",
        "pay": [
          {
            "id": "substanceabusecounselor-pay-1",
            "displayText": "$59,350 a year",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Substance abuse, behavioral disorder, and mental health counselors combined.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 59350.0,
              "max": 59350.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 59350.0,
              "max": 59350.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "May 2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
                "title": "BLS — Substance Abuse Behavioral Disorder and Mental Health Counselors",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "substanceabusecounselor-school-1",
            "label": "Bachelor’s degree — substance-use counseling",
            "roleScope": "Substance Abuse Counselor",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — substance-use counseling",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
                  "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_066_0000_article/065_066_0010_section/065_066_0010_k/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postgraduate supervised experience for advanced clinical route",
                "reason": "Separate advanced route; not included in bachelor duration"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm",
              "https://www.kslegislature.gov/b2025_26/laws/065_000_0000_chapter/065_066_0000_article/065_066_0010_section/065_066_0010_k/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biochemist": {
    "profileId": "biochemist",
    "title": "Biochemist",
    "contexts": [
      {
        "id": "biochemist-context-1",
        "label": "Biochemist",
        "roleScope": "Biochemist",
        "pay": [
          {
            "id": "biochemist-pay-1",
            "displayText": "$127,410 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biochemists and Biophysicists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 127410.0,
              "max": 127410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 127410.0,
              "max": 127410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
                "title": "Bureau of Labor Statistics — Biochemists and Biophysicists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biochemist-school-1",
            "label": "Bachelor’s degree — entry laboratory roles",
            "roleScope": "Biochemist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — entry laboratory roles",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
                  "https://www.asbmb.org/education/accreditation",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
              "https://www.asbmb.org/education/accreditation",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "bioinformaticsassociate": {
    "profileId": "bioinformaticsassociate",
    "title": "Bioinformatics Associate",
    "contexts": [
      {
        "id": "bioinformaticsassociate-context-1",
        "label": "Bioinformatics Associate",
        "roleScope": "Bioinformatics Associate",
        "pay": [
          {
            "id": "bioinformaticsassociate-pay-1",
            "displayText": "$98,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Scientists, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.01"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/19-1029.01",
                "title": "O*NET OnLine — Bioinformatics Scientists, 19-1029.01.",
                "referenceDateText": "Updated 2026; 2025 wages and 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "bioinformaticsassociate-school-1",
            "label": "Bachelor’s + bioinformatics MS — Johns Hopkins example",
            "roleScope": "Bioinformatics Associate",
            "approximate": true,
            "years": {
              "min": 5.333333333333333,
              "max": 6,
              "bound": "range"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ]
              },
              {
                "label": "bioinformatics MS — Johns Hopkins example",
                "min": 1.3333333333333333,
                "max": 2,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ],
                "rawDuration": {
                  "min": 16,
                  "max": 24,
                  "unit": "months",
                  "statistic": "program completion range"
                }
              }
            ],
            "excluded": [
              {
                "label": "Additional research experience where required",
                "reason": "Employment/research experience outside degree, not added"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.rfcuny.org/careers/Print/MD-2412-006605",
              "https://www.ncbi.nlm.nih.gov/guide/training-tutorials/?locale=en",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "bioinformaticsscientist": {
    "profileId": "bioinformaticsscientist",
    "title": "Bioinformatics Scientist",
    "contexts": [
      {
        "id": "bioinformaticsscientist-context-1",
        "label": "Bioinformatics Scientist",
        "roleScope": "Bioinformatics Scientist",
        "pay": [
          {
            "id": "bioinformaticsscientist-pay-1",
            "displayText": "$98,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Scientists, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.01"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/19-1029.01",
                "title": "U.S. Department of Labor / O*NET — Bioinformatics Scientists 19-1029.01",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "bioinformaticsscientist-school-1",
            "label": "Bachelor’s + bioinformatics MS — Johns Hopkins example",
            "roleScope": "Bioinformatics Scientist",
            "approximate": true,
            "years": {
              "min": 5.333333333333333,
              "max": 6,
              "bound": "range"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ]
              },
              {
                "label": "bioinformatics MS — Johns Hopkins example",
                "min": 1.3333333333333333,
                "max": 2,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ],
                "rawDuration": {
                  "min": 16,
                  "max": 24,
                  "unit": "months",
                  "statistic": "program completion range"
                }
              }
            ],
            "excluded": [
              {
                "label": "Additional research experience where required",
                "reason": "Employment/research experience outside degree, not added"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://academic.oup.com/bioinformaticsadvances/article/4/1/vbae166/7903279",
              "https://www.onetonline.org/skills/zone/19-1029.01",
              "https://www.iscb.org/nucleus/education-and-training-resources",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "bioinformaticsspecialist": {
    "profileId": "bioinformaticsspecialist",
    "title": "Bioinformatics Specialist",
    "contexts": [
      {
        "id": "bioinformaticsspecialist-context-1",
        "label": "Bioinformatics Specialist",
        "roleScope": "Bioinformatics Specialist",
        "pay": [
          {
            "id": "bioinformaticsspecialist-pay-1",
            "displayText": "$98,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Scientists, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.01"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/19-1029.01",
                "title": "O*NET OnLine — Bioinformatics Scientists, 19-1029.01.",
                "referenceDateText": "Updated 2026; 2025 wages and 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "bioinformaticsspecialist-school-1",
            "label": "Bachelor’s + bioinformatics MS — Johns Hopkins example",
            "roleScope": "Bioinformatics Specialist",
            "approximate": true,
            "years": {
              "min": 5.333333333333333,
              "max": 6,
              "bound": "range"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ]
              },
              {
                "label": "bioinformatics MS — Johns Hopkins example",
                "min": 1.3333333333333333,
                "max": 2,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
                  "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/"
                ],
                "rawDuration": {
                  "min": 16,
                  "max": 24,
                  "unit": "months",
                  "statistic": "program completion range"
                }
              }
            ],
            "excluded": [
              {
                "label": "Additional research experience where required",
                "reason": "Employment/research experience outside degree, not added"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.mskcc.org/research-areas/labs/kenneth-offit/bioinformatics-specialist",
              "https://datascience.nih.gov/twice/training-resources",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/",
              "https://advanced.jhu.edu/academics/graduate/ms-bioinformatics/admission-application-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biomedicalchemist": {
    "profileId": "biomedicalchemist",
    "title": "Biomedical Chemist",
    "contexts": [
      {
        "id": "biomedicalchemist-context-1",
        "label": "Biomedical Chemist",
        "roleScope": "Biomedical Chemist",
        "pay": [
          {
            "id": "biomedicalchemist-pay-1",
            "displayText": "$91,240 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Chemists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 91240.0,
              "max": 91240.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 91240.0,
              "max": 91240.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Chemists and Materials Scientists.",
                "referenceDateText": "May 2025 wages; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biomedicalchemist-school-1",
            "label": "Chemistry bachelor’s degree",
            "roleScope": "Biomedical Chemist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Chemistry bachelor’s degree",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.acs.org/careers/chemical-sciences/fields/medicinal-chemistry-pharmaceuticals.html",
                  "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.acs.org/careers/chemical-sciences/fields/medicinal-chemistry-pharmaceuticals.html",
              "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biostatistician": {
    "profileId": "biostatistician",
    "title": "Biostatistician",
    "contexts": [
      {
        "id": "biostatistician-context-1",
        "label": "Biostatistician",
        "roleScope": "Biostatistician",
        "pay": [
          {
            "id": "biostatistician-pay-1",
            "displayText": "$105,650 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Statisticians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 105650.0,
              "max": 105650.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 105650.0,
              "max": 105650.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
                "title": "Bureau of Labor Statistics — Mathematicians and Statisticians",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biostatistician-school-1",
            "label": "Bachelor’s degree — some entry statistical roles",
            "roleScope": "Biostatistician",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — some entry statistical roles",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
                  "https://hsph.harvard.edu/program/sm-biostatistics/",
                  "https://hsph.harvard.edu/program/phd-biostatistics/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
              "https://hsph.harvard.edu/program/sm-biostatistics/",
              "https://hsph.harvard.edu/program/phd-biostatistics/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "biotechnicianassistant": {
    "profileId": "biotechnicianassistant",
    "title": "Biotechnician Assistant",
    "contexts": [
      {
        "id": "biotechnicianassistant-context-1",
        "label": "Biotechnician Assistant",
        "roleScope": "Biotechnician Assistant",
        "pay": [
          {
            "id": "biotechnicianassistant-pay-1",
            "displayText": "$57,510 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
                "title": "BLS — Biological Technicians.",
                "referenceDateText": "Modified 2026-08-27; wage May 2025; projections 2025–2035"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "biotechnicianassistant-school-1",
            "label": "Bachelor’s degree — biological-technician route",
            "roleScope": "Biotechnician Assistant",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — biological-technician route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "cellbiologist": {
    "profileId": "cellbiologist",
    "title": "Cell Biologist",
    "contexts": [
      {
        "id": "cellbiologist-context-1",
        "label": "Cell Biologist",
        "roleScope": "Cell Biologist",
        "pay": [
          {
            "id": "cellbiologist-pay-1",
            "displayText": "$127,410 per year · U.S. median · 2025",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Related occupational benchmark: Biochemists and Biophysicists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 127410.0,
              "max": 127410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 127410.0,
              "max": 127410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
                "title": "U.S. Bureau of Labor Statistics — Biochemists and Biophysicists.",
                "referenceDateText": "May 2025 wages; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "cellbiologist-school-1",
            "label": "Bachelor’s degree — related entry research roles",
            "roleScope": "Cell Biologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — related entry research roles",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
                  "https://www.ascb.org/career-development/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
              "https://www.ascb.org/career-development/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaldatamanagementassociateconsultant": {
    "profileId": "clinicaldatamanagementassociateconsultant",
    "title": "Clinical Data Management Associate/Consultant",
    "contexts": [
      {
        "id": "clinicaldatamanagementassociateconsultant-context-1",
        "label": "Experienced clinical-data standards consultant",
        "roleScope": "Experienced clinical-data standards consultant",
        "pay": [
          {
            "id": "clinicaldatamanagementassociateconsultant-pay-1",
            "displayText": "$120,230 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational benchmark: Data Scientists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/15-2051.02"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/15-2051.02",
                "title": "O*NET OnLine — Clinical Data Managers, 15-2051.02.",
                "referenceDateText": "Updated 2026"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaldatamanagementassociateconsultant-school-1",
            "label": "Bachelor’s route — undergraduate consulting requirement",
            "roleScope": "Experienced clinical-data standards consultant",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s route — undergraduate consulting requirement",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.iconplc.com/job/clinical-data-standards-consultant-in-germany-frankfurt-jid-51759",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least5 relevant industry years",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.iconplc.com/job/clinical-data-standards-consultant-in-germany-frankfurt-jid-51759",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicaldatamanagementassociateconsultant-context-2",
        "label": "Clinical Data Management Associate/Consultant",
        "roleScope": "Clinical Data Management Associate/Consultant",
        "pay": [
          {
            "id": "clinicaldatamanagementassociateconsultant-pay-1",
            "displayText": "$120,230 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational benchmark: Data Scientists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 120230.0,
              "max": 120230.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/15-2051.02"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/15-2051.02",
                "title": "O*NET OnLine — Clinical Data Managers, 15-2051.02.",
                "referenceDateText": "Updated 2026"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaldatamanagementassociateconsultant-school-2",
            "label": "Bachelor’s + clinical-informatics certificate",
            "roleScope": "Clinical Data Management Associate/Consultant",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://online.iu.edu/degrees/clinical-informatics-graduate.html"
            ]
          }
        ]
      }
    ]
  },
  "clinicalpharmacologist": {
    "profileId": "clinicalpharmacologist",
    "title": "Clinical Pharmacologist",
    "contexts": [
      {
        "id": "clinicalpharmacologist-context-1",
        "label": "Research-scientist clinical pharmacology pathway",
        "roleScope": "Research-scientist clinical pharmacology pathway",
        "pay": [
          {
            "id": "clinicalpharmacologist-pay-1",
            "displayText": "$103,410 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Medical Scientists, Except Epidemiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Medical Scientists",
                "referenceDateText": "Modified August 27, 2026; May 2025 wage / 2025–35 outlook"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicalpharmacologist-school-1",
            "label": "Bachelor’s + pharmacology PhD — UT Health example",
            "roleScope": "Research-scientist clinical pharmacology pathway",
            "approximate": true,
            "years": {
              "min": 9,
              "max": 9,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              },
              {
                "label": "pharmacology PhD — UT Health example",
                "min": 5,
                "max": 5,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral/fellowship training",
                "reason": "Research employment/fellowship separate from school"
              },
              {
                "label": "Physician and pharmacist practitioner routes",
                "reason": "Distinct alternatives; not combined with research PhD"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
              "https://www.jefferson.edu/academics/colleges-schools-institutes/skmc/departments/pharmacology/programs/fellowship.html",
              "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
              "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaltrialsmonitor": {
    "profileId": "clinicaltrialsmonitor",
    "title": "Clinical Trials Monitor",
    "contexts": [
      {
        "id": "clinicaltrialsmonitor-context-1",
        "label": "Field-based oncology CRA",
        "roleScope": "Field-based oncology CRA",
        "pay": [
          {
            "id": "clinicaltrialsmonitor-pay-3",
            "displayText": "$91,336–$114,170 per year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Archived advertised range; two to three years of monitoring experience and travel up to 50%.",
            "geography": "U.S. Midwest field role",
            "actualSchedule": null,
            "raw": {
              "min": 91336.0,
              "max": 114170.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 91336.0,
              "max": 114170.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494"
            ],
            "sources": [
              {
                "url": "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
                "title": "ICON — Clinical Research Associate — Oncology — Midwest — 2025-121673",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsmonitor-school-1",
            "label": "Bachelor’s route — undergraduate monitoring requirement",
            "roleScope": "Field-based oncology CRA",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s route — undergraduate monitoring requirement",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2–3 years monitoring experience; at least1 on-site year",
                "reason": "Employment; on-site component included, not added twice"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicaltrialsmonitor-context-2",
        "label": "Clinical Trials Monitor",
        "roleScope": "Clinical Trials Monitor",
        "pay": [
          {
            "id": "clinicaltrialsmonitor-pay-1",
            "displayText": "$64,100 annual minimum",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-minimum",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Published pay minimum for a role requiring three years of clinical-research experience.",
            "geography": "United States — university employer",
            "actualSchedule": null,
            "raw": {
              "min": 64100.0,
              "max": null,
              "bound": "lower-bound",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 64100.0,
              "max": null,
              "bound": "lower-bound",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22"
            ],
            "sources": [
              {
                "url": "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22",
                "title": "Emory University — Clinical Trials Monitor, SE22, grade 234.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsmonitor-school-2",
            "label": "Science bachelor’s degree — Emory monitor example",
            "roleScope": "Clinical Trials Monitor",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Science bachelor’s degree — Emory monitor example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years clinical-research experience including1 monitoring year",
                "reason": "Employment; included monitoring year not added again"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://apps.hr.emory.edu/JobDescriptions/class.jsp?code=SE22",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicaltrialsmonitor-context-3",
        "label": "Clinical Trials Monitor",
        "roleScope": "Clinical Trials Monitor",
        "pay": [
          {
            "id": "clinicaltrialsmonitor-pay-2",
            "displayText": "$74,900–$82,400 per year",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Advertised Monitor II range; five years of clinical-trial experience, including three in monitoring.",
            "geography": "Boston, Massachusetts",
            "actualSchedule": null,
            "raw": {
              "min": 74900.0,
              "max": 82400.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74900.0,
              "max": 82400.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers.dana-farber.org/job/887/clinical-trial-monitor-ii-clinical-trials-office-clinical-research-us-ma-boston-450-brookline-ave/"
            ],
            "sources": [
              {
                "url": "https://careers.dana-farber.org/job/887/clinical-trial-monitor-ii-clinical-trials-office-clinical-research-us-ma-boston-450-brookline-ave/",
                "title": "Dana-Farber Cancer Institute — Clinical Trial Monitor II — JR-3303",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsmonitor-school-3",
            "label": "Relevant bachelor’s degree — Dana-Farber Monitor II example",
            "roleScope": "Clinical Trials Monitor",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s degree — Dana-Farber Monitor II example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.dana-farber.org/job/887/clinical-trial-monitor-ii-clinical-trials-office-clinical-research-us-ma-boston-450-brookline-ave/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "5 years clinical-trials experience including3 monitoring years",
                "reason": "Employment; included monitoring years not added again"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.dana-farber.org/job/887/clinical-trial-monitor-ii-clinical-trials-office-clinical-research-us-ma-boston-450-brookline-ave/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaltrialsresearchassociate": {
    "profileId": "clinicaltrialsresearchassociate",
    "title": "Clinical Trials Research Associate",
    "contexts": [
      {
        "id": "clinicaltrialsresearchassociate-context-1",
        "label": "Field-based oncology clinical research associate",
        "roleScope": "Field-based oncology clinical research associate",
        "pay": [
          {
            "id": "clinicaltrialsresearchassociate-pay-1",
            "displayText": "$91,336–$114,170 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Archived field-based oncology CRA example; two–three years of monitoring experience.",
            "geography": "U.S. Midwest",
            "actualSchedule": null,
            "raw": {
              "min": 91336.0,
              "max": 114170.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 91336.0,
              "max": 114170.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494"
            ],
            "sources": [
              {
                "url": "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
                "title": "ICON — Clinical Research Associate — Oncology — Midwest — 2025-121673",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsresearchassociate-school-1",
            "label": "Bachelor’s route — undergraduate oncology CRA requirement",
            "roleScope": "Field-based oncology clinical research associate",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s route — undergraduate oncology CRA requirement",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2–3 years monitoring experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.iconplc.com/job/clinical-research-associate-oncology-midwest-field-based-in-united-states-st-louis-chicago-denver-minneapolis--jid-44494",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "clinicaltrialsresearchcoordinator": {
    "profileId": "clinicaltrialsresearchcoordinator",
    "title": "Clinical Trials Research Coordinator",
    "contexts": [
      {
        "id": "clinicaltrialsresearchcoordinator-context-1",
        "label": "Clinical Trials Research Coordinator",
        "roleScope": "Clinical Trials Research Coordinator",
        "pay": [
          {
            "id": "clinicaltrialsresearchcoordinator-pay-1",
            "displayText": "$55,400–$83,100 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time clinical research coordinator example.",
            "geography": "Omaha, Nebraska",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 55400.0,
              "max": 83100.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 55400.0,
              "max": 83100.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026-08-28",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://unmc.peopleadmin.com/postings/100452"
            ],
            "sources": [
              {
                "url": "https://unmc.peopleadmin.com/postings/100452",
                "title": "University of Nebraska Medical Center — Clinical Research Coordinator, Staff14957",
                "referenceDateText": "Requisition begin date: 2026-08-28"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsresearchcoordinator-school-1",
            "label": "Health-science bachelor’s degree — Omaha example",
            "roleScope": "Clinical Trials Research Coordinator",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Health-science bachelor’s degree — Omaha example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://unmc.peopleadmin.com/postings/100452",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2 years relevant research-data experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://unmc.peopleadmin.com/postings/100452",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "clinicaltrialsresearchcoordinator-context-2",
        "label": "Clinical Trials Research Coordinator",
        "roleScope": "Clinical Trials Research Coordinator",
        "pay": [
          {
            "id": "clinicaltrialsresearchcoordinator-pay-2",
            "displayText": "$27.99–$41.98 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Full-time cancer-center coordinator example.",
            "geography": "Rochester, Minnesota",
            "actualSchedule": "Full-time",
            "raw": {
              "min": 27.99,
              "max": 41.98,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 58219.2,
              "max": 87318.4,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-06-08",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480"
            ],
            "sources": [
              {
                "url": "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480",
                "title": "Mayo Clinic — Clinical Research Coordinator—Comprehensive Cancer Center384411",
                "referenceDateText": "2026-06-08"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "clinicaltrialsresearchcoordinator-school-2",
            "label": "Accredited clinical-research associate degree — Rochester example",
            "roleScope": "Clinical Trials Research Coordinator",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Accredited clinical-research associate degree — Rochester example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "clinicaltrialsresearchcoordinator-school-3",
            "label": "Bachelor’s degree — Rochester example",
            "roleScope": "Clinical Trials Research Coordinator",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — Rochester example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "1 year relevant experience or employer-sponsored internship",
                "reason": "Employment/development outside degree"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.mayoclinic.org/job/rochester/clinical-research-coordinator-comprehensive-cancer-center/33647/96193770480",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "geneticist": {
    "profileId": "geneticist",
    "title": "Geneticist",
    "contexts": [
      {
        "id": "geneticist-context-1",
        "label": "Human-genetics research scientist",
        "roleScope": "Human-genetics research scientist",
        "pay": [
          {
            "id": "geneticist-pay-1",
            "displayText": "$98,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Scientists, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.03"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/19-1029.03",
                "title": "U.S. Department of Labor / O*NET — Geneticists 19-1029.03",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "geneticist-school-1",
            "label": "Bachelor’s + genetics PhD — Johns Hopkins example",
            "roleScope": "Human-genetics research scientist",
            "approximate": true,
            "years": {
              "min": 9.3,
              "max": 9.3,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://e-catalogue.jhu.edu/medicine/graduate-programs/human-genetics-molecular-biology-phd/human-genetics-molecular-biology-phd.pdf"
                ]
              },
              {
                "label": "genetics PhD — Johns Hopkins example",
                "min": 5.3,
                "max": 5.3,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://e-catalogue.jhu.edu/medicine/graduate-programs/human-genetics-molecular-biology-phd/human-genetics-molecular-biology-phd.pdf"
                ],
                "rawDuration": {
                  "min": 5.3,
                  "max": 5.3,
                  "unit": "years",
                  "statistic": "average completion time"
                }
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral research, clinical-genetics residency/fellowship",
                "reason": "Separate research employment or clinical specialization"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.genome.gov/careers-in-genomics",
              "https://www.ashg.org/wp-content/uploads/2023/04/Discover-Genetic-Career-Paths-in-Genetics-factsheet.pdf",
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
              "https://www.abmgg.org/initial-certification/certification-pathways/",
              "https://www.bls.gov/ooh/healthcare/genetic-counselors.htm",
              "https://e-catalogue.jhu.edu/medicine/graduate-programs/human-genetics-molecular-biology-phd/human-genetics-molecular-biology-phd.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "laboratoryassistantgenetics": {
    "profileId": "laboratoryassistantgenetics",
    "title": "Laboratory Assistant-Genetics",
    "contexts": [
      {
        "id": "laboratoryassistantgenetics-context-1",
        "label": "Stanford genetics laboratory assistant: employer-trained route",
        "roleScope": "Stanford genetics laboratory assistant: employer-trained route",
        "pay": [
          {
            "id": "laboratoryassistantgenetics-pay-1",
            "displayText": "$30.65–$37 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "University genetics laboratory assistant.",
            "geography": "Stanford, CA",
            "actualSchedule": null,
            "raw": {
              "min": 30.65,
              "max": 37.0,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 63752.0,
              "max": 76960.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026",
              "kind": "posting-year"
            },
            "sourceUrls": [
              "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location"
            ],
            "sources": [
              {
                "url": "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location",
                "title": "Stanford — Laboratory Assistant I, job201254.",
                "referenceDateText": "2026-09-30"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "laboratoryassistantgenetics-school-1",
            "label": "Workplace training",
            "roleScope": "Stanford genetics laboratory assistant: employer-trained route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careersearch.stanford.edu/hcmUI/CandidateExperience/en/sites/Stanford/job/201254/?mode=location"
            ]
          }
        ]
      },
      {
        "id": "laboratoryassistantgenetics-context-2",
        "label": "Separate diagnostic laboratory-assistant high-school route",
        "roleScope": "Separate diagnostic laboratory-assistant high-school route",
        "pay": [],
        "schooling": [
          {
            "id": "laboratoryassistantgenetics-school-2",
            "label": "Workplace training",
            "roleScope": "Separate diagnostic laboratory-assistant high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://job-boards.greenhouse.io/natera/jobs/6190703004"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://job-boards.greenhouse.io/natera/jobs/6190703004"
            ]
          }
        ]
      }
    ]
  },
  "laboratorytechnician": {
    "profileId": "laboratorytechnician",
    "title": "Laboratory Technician",
    "contexts": [
      {
        "id": "laboratorytechnician-context-1",
        "label": "Laboratory Technician",
        "roleScope": "Laboratory Technician",
        "pay": [
          {
            "id": "laboratorytechnician-pay-1",
            "displayText": "$57,510 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics — Biological Technicians.",
                "referenceDateText": "Modified 2026-08-27; May 2025 wages and 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "laboratorytechnician-school-1",
            "label": "Bachelor’s degree — biological-technician route",
            "roleScope": "Laboratory Technician",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — biological-technician route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "medicaleditorwriter": {
    "profileId": "medicaleditorwriter",
    "title": "Medical Editor/Writer",
    "contexts": [
      {
        "id": "medicaleditorwriter-context-1",
        "label": "Technical and scientific writer",
        "roleScope": "Technical and scientific writer",
        "pay": [
          {
            "id": "medicaleditorwriter-pay-1",
            "displayText": "$90,390 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Technical Writers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 90390.0,
              "max": 90390.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 90390.0,
              "max": 90390.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
              "https://www.bls.gov/ooh/media-and-communication/editors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
                "title": "BLS — Technical Writers",
                "referenceDateText": null
              },
              {
                "url": "https://www.bls.gov/ooh/media-and-communication/editors.htm",
                "title": "BLS — Editors",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicaleditorwriter-school-1",
            "label": "Bachelor’s degree — technical/scientific writing",
            "roleScope": "Technical and scientific writer",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — technical/scientific writing",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
                  "https://info.amwa.org/a-comprehensive-guide-to-medical-editing",
                  "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Subject expertise and workplace training",
                "reason": "Not automatically extra formal schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
              "https://info.amwa.org/a-comprehensive-guide-to-medical-editing",
              "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "medicaleditorwriter-context-2",
        "label": "Editor",
        "roleScope": "Editor",
        "pay": [
          {
            "id": "medicaleditorwriter-pay-2",
            "displayText": "$77,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Editors.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 77920.0,
              "max": 77920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 77920.0,
              "max": 77920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
              "https://www.bls.gov/ooh/media-and-communication/editors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/media-and-communication/technical-writers.htm",
                "title": "BLS — Technical Writers",
                "referenceDateText": null
              },
              {
                "url": "https://www.bls.gov/ooh/media-and-communication/editors.htm",
                "title": "BLS — Editors",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "medicaleditorwriter-school-2",
            "label": "Bachelor’s degree — editing",
            "roleScope": "Editor",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — editing",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
                  "https://info.amwa.org/a-comprehensive-guide-to-medical-editing",
                  "https://www.bls.gov/ooh/media-and-communication/editors.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Writing/proofreading and specialist subject experience",
                "reason": "Employment and subject familiarity, not automatically extra schooling"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://info.amwa.org/ultimate-guide-to-becoming-a-medical-writer",
              "https://info.amwa.org/a-comprehensive-guide-to-medical-editing",
              "https://www.bls.gov/ooh/media-and-communication/editors.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "microbiologist": {
    "profileId": "microbiologist",
    "title": "Microbiologist",
    "contexts": [
      {
        "id": "microbiologist-context-1",
        "label": "Microbiologist",
        "roleScope": "Microbiologist",
        "pay": [
          {
            "id": "microbiologist-pay-1",
            "displayText": "$87,990 per year · U.S. median · 2025",
            "label": "U.S. median",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "occupation",
            "occupationContext": "Occupation: Microbiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 87990.0,
              "max": 87990.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 87990.0,
              "max": 87990.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm",
                "title": "Bureau of Labor Statistics — Microbiologists, Occupational Outlook Handbook",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "microbiologist-school-1",
            "label": "Microbiology bachelor’s degree",
            "roleScope": "Microbiologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Microbiology bachelor’s degree",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm",
                  "https://asm.org/articles/2018/november/careers-in-microbiology-and-the-microbial-sciences",
                  "https://asm.org/articles/2023/march/how-to-become-certified-in-the-clinical-microbiolo",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/microbiologists.htm",
              "https://asm.org/articles/2018/november/careers-in-microbiology-and-the-microbial-sciences",
              "https://asm.org/articles/2023/march/how-to-become-certified-in-the-clinical-microbiolo",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "molecularbiologist": {
    "profileId": "molecularbiologist",
    "title": "Molecular Biologist",
    "contexts": [
      {
        "id": "molecularbiologist-context-1",
        "label": "Molecular Biologist",
        "roleScope": "Molecular Biologist",
        "pay": [
          {
            "id": "molecularbiologist-pay-1",
            "displayText": "$98,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Biological Scientists, All Other.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 98920.0,
              "max": 98920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.02"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/19-1029.02",
                "title": "O*NET — Molecular and Cellular Biologists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "molecularbiologist-school-1",
            "label": "Bachelor’s degree — support/some scientific roles",
            "roleScope": "Molecular Biologist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — support/some scientific roles",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.onetonline.org/link/summary/19-1029.02",
                  "https://www.asbmb.org/getmedia/f7c551d5-682e-44b1-a7a3-0cb3bcef9eac/asbmb-career-brochure-2017.pdf",
                  "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/19-1029.02",
              "https://www.asbmb.org/getmedia/f7c551d5-682e-44b1-a7a3-0cb3bcef9eac/asbmb-career-brochure-2017.pdf",
              "https://www.bls.gov/ooh/life-physical-and-social-science/biochemists-and-biophysicists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "pharmaceuticalclinicalprojectmanager": {
    "profileId": "pharmaceuticalclinicalprojectmanager",
    "title": "Pharmaceutical/Clinical Project Manager",
    "contexts": [
      {
        "id": "pharmaceuticalclinicalprojectmanager-context-1",
        "label": "Experienced clinical project manager",
        "roleScope": "Experienced clinical project manager",
        "pay": [
          {
            "id": "pharmaceuticalclinicalprojectmanager-pay-1",
            "displayText": "$93,100–$232,800 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Experienced clinical project manager.",
            "geography": "US employer",
            "actualSchedule": null,
            "raw": {
              "min": 93100.0,
              "max": 232800.0,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 93100.0,
              "max": 232800.0,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://jobs.iqvia.com/fr/jobs/R1544882-0"
            ],
            "sources": [
              {
                "url": "https://jobs.iqvia.com/fr/jobs/R1544882-0",
                "title": "IQVIA — Clinical Project Manager, Immuno-Oncology–IQVIA Biotech, R1544882, U.S. home-based.",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmaceuticalclinicalprojectmanager-school-1",
            "label": "Bachelor’s degree — clinical project-manager example",
            "roleScope": "Experienced clinical project manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — clinical project-manager example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.iqvia.com/fr/jobs/R1544882-0",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least5 years research experience, including project management",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.iqvia.com/fr/jobs/R1544882-0",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "pharmaceuticalclinicalprojectmanager-context-2",
        "label": "Experienced pharmaceutical project manager",
        "roleScope": "Experienced pharmaceutical project manager",
        "pay": [],
        "schooling": [
          {
            "id": "pharmaceuticalclinicalprojectmanager-school-2",
            "label": "Bachelor’s degree — pharmaceutical project-manager example",
            "roleScope": "Experienced pharmaceutical project manager",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — pharmaceutical project-manager example",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://lilly.wd115.myworkdayjobs.com/LLY/job/ExploR-D-Pharma-Project-Manager--EPPM-_R-110060",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least4 years pharmaceutical-industry experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://lilly.wd115.myworkdayjobs.com/LLY/job/ExploR-D-Pharma-Project-Manager--EPPM-_R-110060",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "pharmaceuticalsalesrepresentative": {
    "profileId": "pharmaceuticalsalesrepresentative",
    "title": "Pharmaceutical Sales Representative",
    "contexts": [
      {
        "id": "pharmaceuticalsalesrepresentative-context-1",
        "label": "Pharmaceutical Sales Representative",
        "roleScope": "Pharmaceutical Sales Representative",
        "pay": [
          {
            "id": "pharmaceuticalsalesrepresentative-pay-1",
            "displayText": "$104,920 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Technical/Scientific Wholesale and Manufacturing Sales Representatives.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 104920.0,
              "max": 104920.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 104920.0,
              "max": 104920.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
                "title": "U.S. BLS — Wholesale and Manufacturing Sales Representatives",
                "referenceDateText": "modified 2026-08-27."
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmaceuticalsalesrepresentative-school-1",
            "label": "Science-related bachelor’s degree — technical sales",
            "roleScope": "Pharmaceutical Sales Representative",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Science-related bachelor’s degree — technical sales",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
                  "https://cdn.aglty.io/phrma/global/resources/import/pdfs/PhRMA%20Code%20-%20Final.pdf",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
              "https://cdn.aglty.io/phrma/global/resources/import/pdfs/PhRMA%20Code%20-%20Final.pdf",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "pharmaceuticalscientist": {
    "profileId": "pharmaceuticalscientist",
    "title": "Pharmaceutical Scientist",
    "contexts": [
      {
        "id": "pharmaceuticalscientist-context-1",
        "label": "Pharmaceutical Scientist",
        "roleScope": "Pharmaceutical Scientist",
        "pay": [
          {
            "id": "pharmaceuticalscientist-pay-1",
            "displayText": "$91,240 per year · U.S. median · 2025",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Related occupational benchmark: Chemists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 91240.0,
              "max": 91240.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 91240.0,
              "max": 91240.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
                "title": "BLS — Chemists and Materials Scientists.",
                "referenceDateText": "2026-08-27; May 2025 wage data; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmaceuticalscientist-school-1",
            "label": "Bachelor’s degree — pharmaceutical chemistry/laboratory route",
            "roleScope": "Pharmaceutical Scientist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — pharmaceutical chemistry/laboratory route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://web.uri.edu/pharmacy/academics/bsps/careers/",
                  "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://web.uri.edu/pharmacy/academics/bsps/careers/",
              "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "pharmacologist": {
    "profileId": "pharmacologist",
    "title": "Pharmacologist",
    "contexts": [
      {
        "id": "pharmacologist-context-1",
        "label": "Advanced pharmacology research scientist",
        "roleScope": "Advanced pharmacology research scientist",
        "pay": [
          {
            "id": "pharmacologist-pay-1",
            "displayText": "$103,410 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Medical Scientists, Except Epidemiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
                "title": "BLS — Medical Scientists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "pharmacologist-school-1",
            "label": "Bachelor’s + pharmacology PhD — UT Health example",
            "roleScope": "Advanced pharmacology research scientist",
            "approximate": true,
            "years": {
              "min": 9,
              "max": 9,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              },
              {
                "label": "pharmacology PhD — UT Health example",
                "min": 5,
                "max": 5,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral research",
                "reason": "Research employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
              "https://lsom.uthscsa.edu/physiology/education/phd/future-careers/",
              "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
              "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "productsafetyassociatescientist": {
    "profileId": "productsafetyassociatescientist",
    "title": "Product Safety Associate/Scientist",
    "contexts": [
      {
        "id": "productsafetyassociatescientist-context-1",
        "label": "Related product-safety data analyst",
        "roleScope": "Related product-safety data analyst",
        "pay": [
          {
            "id": "productsafetyassociatescientist-pay-1",
            "displayText": "$35–$38 per hour · advertised contract range",
            "label": "Related-role example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "related-employer-role",
            "occupationContext": "Related medical-product complaint-data analysis assignment; 12+ months, onsite.",
            "geography": "Alameda, California",
            "actualSchedule": "12+month onsite contract;weekly hours not stated",
            "raw": {
              "min": 35.0,
              "max": 38.0,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 72800.0,
              "max": 79040.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://www.livehire.com/careers/abbott/job/EEKN6/E4LV4KERS5/associate-data-analyst-product-safety"
            ],
            "sources": [
              {
                "url": "https://www.livehire.com/careers/abbott/job/EEKN6/E4LV4KERS5/associate-data-analyst-product-safety",
                "title": "Abbott contingent careers / Talent Solutions — Associate Data Analyst – Product Safety",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "productsafetyassociatescientist-school-1",
            "label": "Science/engineering bachelor’s degree — complaint-data role",
            "roleScope": "Related product-safety data analyst",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Science/engineering bachelor’s degree — complaint-data role",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.livehire.com/careers/abbott/job/EEKN6/E4LV4KERS5/associate-data-analyst-product-safety",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least1 year data-analysis experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.livehire.com/careers/abbott/job/EEKN6/E4LV4KERS5/associate-data-analyst-product-safety",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "productsafetyassociatescientist-context-2",
        "label": "Product Safety Associate/Scientist",
        "roleScope": "Product Safety Associate/Scientist",
        "pay": [],
        "schooling": [
          {
            "id": "productsafetyassociatescientist-school-2",
            "label": "Scientific/healthcare preparation — senior safety role",
            "roleScope": "Product Safety Associate/Scientist",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://acadia.com/en-us/careers/job-board/8815369002"
            ]
          }
        ]
      }
    ]
  },
  "processdevelopmentassociatescientist": {
    "profileId": "processdevelopmentassociatescientist",
    "title": "Process Development Associate/Scientist",
    "contexts": [
      {
        "id": "processdevelopmentassociatescientist-context-1",
        "label": "Process Development Associate",
        "roleScope": "Process Development Associate",
        "pay": [
          {
            "id": "processdevelopmentassociatescientist-pay-1",
            "displayText": "$74,503.35–$100,798.65 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Process development associate.",
            "geography": "Cambridge, MA",
            "actualSchedule": null,
            "raw": {
              "min": 74503.35,
              "max": 100798.65,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 74503.35,
              "max": 100798.65,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026",
              "kind": "posting-year"
            },
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440"
            ],
            "sources": [
              {
                "url": "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
                "title": "Amgen — Process Development Associate, Cambridge MA, R-253011",
                "referenceDateText": "Posted 2026-10-22"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "processdevelopmentassociatescientist-school-1",
            "label": "Bachelor’s degree — process-development associate",
            "roleScope": "Process Development Associate",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — process-development associate",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "No separate years specified for this degree option",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "processdevelopmentassociatescientist-school-2",
            "label": "Associate degree — process-development associate",
            "roleScope": "Process Development Associate",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — process-development associate",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2 years scientific experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          },
          {
            "id": "processdevelopmentassociatescientist-school-3",
            "label": "Workplace training",
            "roleScope": "Process Development Associate",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440"
                ]
              }
            ],
            "excluded": [
              {
                "label": "4 years scientific experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-associate/87/99951403440"
            ]
          }
        ]
      },
      {
        "id": "processdevelopmentassociatescientist-context-2",
        "label": "Process Development Scientist",
        "roleScope": "Process Development Scientist",
        "pay": [
          {
            "id": "processdevelopmentassociatescientist-pay-2",
            "displayText": "$111,940.75–$151,449.25 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Process development scientist.",
            "geography": "Cambridge, MA",
            "actualSchedule": null,
            "raw": {
              "min": 111940.75,
              "max": 151449.25,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 111940.75,
              "max": 151449.25,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026",
              "kind": "posting-year"
            },
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440"
            ],
            "sources": [
              {
                "url": "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440",
                "title": "Amgen — Process Development Scientist, Cambridge MA, R-256915",
                "referenceDateText": "Posted 2026-10-13"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "processdevelopmentassociatescientist-school-4",
            "label": "Bachelor’s degree — process-development scientist",
            "roleScope": "Process Development Scientist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — process-development scientist",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "4 years scientific experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "processdevelopmentassociatescientist-context-3",
        "label": "Process Development Associate/Scientist",
        "roleScope": "Process Development Associate/Scientist",
        "pay": [
          {
            "id": "processdevelopmentassociatescientist-pay-2",
            "displayText": "$111,940.75–$151,449.25 per year · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Process development scientist.",
            "geography": "Cambridge, MA",
            "actualSchedule": null,
            "raw": {
              "min": 111940.75,
              "max": 151449.25,
              "bound": "range",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 111940.75,
              "max": 151449.25,
              "bound": "range",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2026",
              "kind": "posting-year"
            },
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440"
            ],
            "sources": [
              {
                "url": "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440",
                "title": "Amgen — Process Development Scientist, Cambridge MA, R-256915",
                "referenceDateText": "Posted 2026-10-13"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "processdevelopmentassociatescientist-school-5",
            "label": "Master’s/doctoral alternatives — process-development scientist",
            "roleScope": "Process Development Associate/Scientist",
            "approximate": true,
            "years": {
              "min": null,
              "max": null,
              "bound": "unknown"
            },
            "components": [],
            "excluded": [],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.amgen.com/en/job/cambridge/process-development-scientist/87/101329953440"
            ]
          }
        ]
      }
    ]
  },
  "processingtechnician": {
    "profileId": "processingtechnician",
    "title": "Processing Technician",
    "contexts": [
      {
        "id": "processingtechnician-context-1",
        "label": "AlloSource tissue processor: high-school/workplace route",
        "roleScope": "AlloSource tissue processor: high-school/workplace route",
        "pay": [
          {
            "id": "processingtechnician-pay-1",
            "displayText": "$22 per hour + $2 night differential · $24 per hour total",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Dated tissue-processing night-shift example.",
            "geography": "Centennial, Colorado",
            "actualSchedule": "Night shift",
            "raw": {
              "min": 24,
              "max": 24,
              "bound": "point",
              "unit": "hour",
              "currency": "USD",
              "components": [
                {
                  "label": "Base hourly rate",
                  "min": 22,
                  "max": 22
                },
                {
                  "label": "Night differential",
                  "min": 2,
                  "max": 2
                }
              ]
            },
            "annualComparison": {
              "min": 49920,
              "max": 49920,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-10-05",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/"
            ],
            "sources": [
              {
                "url": "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/",
                "title": "AlloSource via Colorado Bioscience Association — Tissue Processing Technician—Nights",
                "referenceDateText": "2026-10-05"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "processingtechnician-school-1",
            "label": "Workplace training",
            "roleScope": "AlloSource tissue processor: high-school/workplace route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least1 year general work experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/"
            ]
          }
        ]
      },
      {
        "id": "processingtechnician-context-2",
        "label": "Processing Technician",
        "roleScope": "Processing Technician",
        "pay": [
          {
            "id": "processingtechnician-pay-1",
            "displayText": "$22 per hour + $2 night differential · $24 per hour total",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-rate",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Dated tissue-processing night-shift example.",
            "geography": "Centennial, Colorado",
            "actualSchedule": "Night shift",
            "raw": {
              "min": 24,
              "max": 24,
              "bound": "point",
              "unit": "hour",
              "currency": "USD",
              "components": [
                {
                  "label": "Base hourly rate",
                  "min": 22,
                  "max": 22
                },
                {
                  "label": "Night differential",
                  "min": 2,
                  "max": 2
                }
              ]
            },
            "annualComparison": {
              "min": 49920,
              "max": 49920,
              "bound": "point",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": "2026-10-05",
              "kind": "posting-date"
            },
            "sourceUrls": [
              "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/"
            ],
            "sources": [
              {
                "url": "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/",
                "title": "AlloSource via Colorado Bioscience Association — Tissue Processing Technician—Nights",
                "referenceDateText": "2026-10-05"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "processingtechnician-school-2",
            "label": "Life-science bachelor’s degree — AlloSource preferred route",
            "roleScope": "Processing Technician",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Life-science bachelor’s degree — AlloSource preferred route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least1 year general work experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://careers.cobioscience.com/job/5442/tissue-processing-technician-nights/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "qualityassurancetechnician": {
    "profileId": "qualityassurancetechnician",
    "title": "Quality Assurance Technician",
    "contexts": [
      {
        "id": "qualityassurancetechnician-context-1",
        "label": "Compounding-pharmacy QA",
        "roleScope": "Compounding-pharmacy QA",
        "pay": [
          {
            "id": "qualityassurancetechnician-pay-1",
            "displayText": "$24–$26 per hour + $2 night differential",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Overnight compounding-pharmacy QA example; two regulated quality/manufacturing years.",
            "geography": "Gilbert, Arizona",
            "actualSchedule": "Overnight",
            "raw": {
              "min": 26,
              "max": 28,
              "bound": "range",
              "unit": "hour",
              "currency": "USD",
              "components": [
                {
                  "label": "Base hourly range",
                  "min": 24,
                  "max": 26
                },
                {
                  "label": "Night differential",
                  "min": 2,
                  "max": 2
                }
              ]
            },
            "annualComparison": {
              "min": 54080,
              "max": 58240,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://job-boards.greenhouse.io/strivepharmacy/jobs/5238022007"
            ],
            "sources": [
              {
                "url": "https://job-boards.greenhouse.io/strivepharmacy/jobs/5238022007",
                "title": "Strive Pharmacy — Overnight Quality Assurance Technician",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "qualityassurancetechnician-school-1",
            "label": "Science associate degree — pharmacy QA example",
            "roleScope": "Compounding-pharmacy QA",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Science associate degree — pharmacy QA example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://job-boards.greenhouse.io/strivepharmacy/jobs/5238022007",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "At least2 years regulated quality/manufacturing experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://job-boards.greenhouse.io/strivepharmacy/jobs/5238022007",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      },
      {
        "id": "qualityassurancetechnician-context-2",
        "label": "Medical-device QA",
        "roleScope": "Medical-device QA",
        "pay": [],
        "schooling": [
          {
            "id": "qualityassurancetechnician-school-2",
            "label": "Associate degree — medical-device QA example",
            "roleScope": "Medical-device QA",
            "approximate": true,
            "years": {
              "min": 2,
              "max": 2,
              "bound": "point"
            },
            "components": [
              {
                "label": "Associate degree — medical-device QA example",
                "min": 2,
                "max": 2,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://jobs.lever.co/capstan-medical/1575b308-2f7b-4d90-9e32-f1f7f965070e",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years ClassIII device-manufacturing experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://jobs.lever.co/capstan-medical/1575b308-2f7b-4d90-9e32-f1f7f965070e",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "qualitycontroltechnician": {
    "profileId": "qualitycontroltechnician",
    "title": "Quality Control Technician",
    "contexts": [
      {
        "id": "qualitycontroltechnician-context-1",
        "label": "Medical-device QC high-school route",
        "roleScope": "Medical-device QC high-school route",
        "pay": [
          {
            "id": "qualitycontroltechnician-pay-1",
            "displayText": "$23–$31 per hour · advertised range",
            "label": "Employer example",
            "comparisonEligible": true,
            "statistic": "advertised-range",
            "sourceType": "employer-example",
            "scopeKind": "employer-role",
            "occupationContext": "Medical-device QC example; high school/equivalent plus three related years.",
            "geography": "Arden Hills, Minnesota",
            "actualSchedule": null,
            "raw": {
              "min": 23.0,
              "max": 31.0,
              "bound": "range",
              "unit": "hour",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 47840.0,
              "max": 64480.0,
              "bound": "range",
              "basis": "hourly-40x52",
              "hoursPerWeek": 40,
              "weeksPerYear": 52
            },
            "referencePeriod": {
              "value": null,
              "kind": "not-stated"
            },
            "sourceUrls": [
              "https://merit.wd503.myworkdayjobs.com/en-US/Merit/job/Quality-Control-Technician_JR116133"
            ],
            "sources": [
              {
                "url": "https://merit.wd503.myworkdayjobs.com/en-US/Merit/job/Quality-Control-Technician_JR116133",
                "title": "Merit Medical — Quality Control Technician, JR116133",
                "referenceDateText": null
              }
            ]
          },
          {
            "id": "qualitycontroltechnician-pay-2",
            "displayText": "$48,570 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader cross-industry benchmark: Quality Control Inspectors.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 48570.0,
              "max": 48570.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 48570.0,
              "max": 48570.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/production/quality-control-inspectors.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/production/quality-control-inspectors.htm",
                "title": "U.S. Bureau of Labor Statistics — Quality Control Inspectors",
                "referenceDateText": "May2025 wages;2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "qualitycontroltechnician-school-1",
            "label": "Workplace training",
            "roleScope": "Medical-device QC high-school route",
            "approximate": true,
            "years": {
              "min": 0,
              "max": 0,
              "bound": "point"
            },
            "components": [
              {
                "label": "Workplace training",
                "min": 0,
                "max": 0,
                "basis": "High-school/workplace preparation; no additional formal schooling in this documented route",
                "sourceUrls": [
                  "https://merit.wd503.myworkdayjobs.com/en-US/Merit/job/Quality-Control-Technician_JR116133"
                ]
              }
            ],
            "excluded": [
              {
                "label": "3 years related experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://merit.wd503.myworkdayjobs.com/en-US/Merit/job/Quality-Control-Technician_JR116133"
            ]
          }
        ]
      },
      {
        "id": "qualitycontroltechnician-context-2",
        "label": "Laboratory QC TechnicianII",
        "roleScope": "Laboratory QC TechnicianII",
        "pay": [],
        "schooling": [
          {
            "id": "qualitycontroltechnician-school-2",
            "label": "Biological-sciences bachelor’s degree — laboratory QC",
            "roleScope": "Laboratory QC TechnicianII",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Biological-sciences bachelor’s degree — laboratory QC",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://corningjobs.corning.com/job/Durham-Quality-Control-Technician-II-NC-27712/1424437400/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "2 years directly related laboratory experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://corningjobs.corning.com/job/Durham-Quality-Control-Technician-II-NC-27712/1424437400/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "regulatoryaffairsspecialist": {
    "profileId": "regulatoryaffairsspecialist",
    "title": "Regulatory Affairs Specialist",
    "contexts": [
      {
        "id": "regulatoryaffairsspecialist-context-1",
        "label": "Regulatory Affairs Specialist",
        "roleScope": "Regulatory Affairs Specialist",
        "pay": [
          {
            "id": "regulatoryaffairsspecialist-pay-1",
            "displayText": "$80,730 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Compliance Officers.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 80730.0,
              "max": 80730.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 80730.0,
              "max": 80730.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/13-1041.07",
              "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm"
            ],
            "sources": [
              {
                "url": "https://www.onetonline.org/link/summary/13-1041.07",
                "title": "O*NET — Regulatory Affairs Specialists",
                "referenceDateText": null
              },
              {
                "url": "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm",
                "title": "BLS — Compliance Officers",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "regulatoryaffairsspecialist-school-1",
            "label": "Bachelor’s degree — regulatory affairs",
            "roleScope": "Regulatory Affairs Specialist",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — regulatory affairs",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.onetonline.org/link/summary/13-1041.07",
                  "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/overview-device-regulation",
                  "https://www.raps.org/certify-advance/credentials/rac.html",
                  "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Product-area experience",
                "reason": "Employment, not school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.onetonline.org/link/summary/13-1041.07",
              "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/overview-device-regulation",
              "https://www.raps.org/certify-advance/credentials/rac.html",
              "https://www.bls.gov/ooh/business-and-financial/compliance-officers.htm",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "researchassistant": {
    "profileId": "researchassistant",
    "title": "Research Assistant",
    "contexts": [
      {
        "id": "researchassistant-context-1",
        "label": "Research Assistant",
        "roleScope": "Research Assistant",
        "pay": [
          {
            "id": "researchassistant-pay-1",
            "displayText": "$57,510 per year · U.S. median · 2025",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Related occupational benchmark: Biological Technicians.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 57510.0,
              "max": 57510.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm",
                "title": "U.S. Bureau of Labor Statistics — Biological Technicians.",
                "referenceDateText": "May 2025 wage data; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "researchassistant-school-1",
            "label": "Bachelor’s degree — postbaccalaureate research route",
            "roleScope": "Research Assistant",
            "approximate": true,
            "years": {
              "min": 4,
              "max": 4,
              "bound": "point"
            },
            "components": [
              {
                "label": "Bachelor’s degree — postbaccalaureate research route",
                "min": 4,
                "max": 4,
                "basis": "Supported relevant degree route; approximate U.S. undergraduate duration anchor",
                "sourceUrls": [
                  "https://www.training.nih.gov/research-training/pb/pb/",
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Time-limited postbaccalaureate research appointment",
                "reason": "Research work after degree, not added to formal school"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.training.nih.gov/research-training/pb/pb/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "researchscientist": {
    "profileId": "researchscientist",
    "title": "Research Scientist",
    "contexts": [
      {
        "id": "researchscientist-context-1",
        "label": "Biomedical research scientist",
        "roleScope": "Biomedical research scientist",
        "pay": [
          {
            "id": "researchscientist-pay-1",
            "displayText": "$103,410 per year · U.S. median · 2025",
            "label": "Broader occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "broader-occupation",
            "occupationContext": "Broader occupational group: Medical Scientists, Except Epidemiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
                "title": "U.S. Bureau of Labor Statistics — Medical Scientists.",
                "referenceDateText": "May 2025 wages; 2025–2035 projections"
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "researchscientist-school-1",
            "label": "Bachelor’s + biomedical PhD — UT Health example",
            "roleScope": "Biomedical research scientist",
            "approximate": true,
            "years": {
              "min": 9,
              "max": 9,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              },
              {
                "label": "biomedical PhD — UT Health example",
                "min": 5,
                "max": 5,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
                  "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/"
                ]
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral research and publication experience",
                "reason": "Employment/research development, not degree duration"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
              "https://careers.umich.edu/job_detail/282374/associate-research-scientist",
              "https://lsom.uthscsa.edu/physiology/wp-content/uploads/sites/27/2026/01/PP_handbook_revised-January-2026-LD.pdf",
              "https://lsom.uthscsa.edu/physiology/education/phd/admission-requirements/",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  },
  "toxicologist": {
    "profileId": "toxicologist",
    "title": "Toxicologist",
    "contexts": [
      {
        "id": "toxicologist-context-1",
        "label": "Toxicology research scientist",
        "roleScope": "Toxicology research scientist",
        "pay": [
          {
            "id": "toxicologist-pay-1",
            "displayText": "$103,410 per year · U.S. median · 2025",
            "label": "Related occupation",
            "comparisonEligible": true,
            "statistic": "median",
            "sourceType": "occupation-benchmark",
            "scopeKind": "related-occupation",
            "occupationContext": "Related occupational benchmark: Medical Scientists, Except Epidemiologists.",
            "geography": "United States",
            "actualSchedule": null,
            "raw": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "unit": "year",
              "currency": "USD"
            },
            "annualComparison": {
              "min": 103410.0,
              "max": 103410.0,
              "bound": "point",
              "basis": "reported-annual",
              "hoursPerWeek": null,
              "weeksPerYear": null
            },
            "referencePeriod": {
              "value": "2025",
              "kind": "wage-year"
            },
            "sourceUrls": [
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm"
            ],
            "sources": [
              {
                "url": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
                "title": "BLS — Medical Scientists",
                "referenceDateText": null
              }
            ]
          }
        ],
        "schooling": [
          {
            "id": "toxicologist-school-1",
            "label": "Bachelor’s + toxicology PhD — CU Anschutz example",
            "roleScope": "Toxicology research scientist",
            "approximate": true,
            "years": {
              "min": 9.5,
              "max": 9.5,
              "bound": "point"
            },
            "components": [
              {
                "label": "Relevant bachelor’s foundation",
                "min": 4,
                "max": 4,
                "basis": "Required prior undergraduate degree; approximate U.S. anchor",
                "sourceUrls": [
                  "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student",
                  "https://pharmacy.cuanschutz.edu/degreesandprograms/phd-programs/toxicology"
                ]
              },
              {
                "label": "toxicology PhD — CU Anschutz example",
                "min": 5.5,
                "max": 5.5,
                "basis": "Named program duration; not a universal graduate-degree duration",
                "sourceUrls": [
                  "https://pharmacy.cuanschutz.edu/degreesandprograms/phd-programs/toxicology"
                ],
                "rawDuration": {
                  "min": 5.5,
                  "max": 5.5,
                  "unit": "years",
                  "statistic": "average completion time"
                }
              }
            ],
            "excluded": [
              {
                "label": "Postdoctoral research/fellowship",
                "reason": "Employment or fellowship after degree, not formal-school total"
              }
            ],
            "requiredPreparation": [],
            "sourceUrls": [
              "https://www.toxicology.org/careers/toxicologist/becomeTox.asp",
              "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
              "https://pharmacy.cuanschutz.edu/degreesandprograms/phd-programs/toxicology",
              "https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate/what-us-undergraduate-student"
            ]
          }
        ]
      }
    ]
  }
};
