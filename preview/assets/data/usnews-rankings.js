// Overall 100 Best Jobs ranks, not the separate health-care category ranks.
// Occupational titles are preserved from the source; only reviewed equivalent
// local profiles are mapped. Unverified roles are deliberately not inferred.
export const usNews2026 = Object.freeze({
  year: 2026,
  title: '2026 100 Best Jobs',
  publisher: 'U.S. News & World Report',
  sourceUrl: 'https://careers.usnews.com/best-jobs/rankings/the-100-best-jobs',
  checkedAt: '2026-11-08'
});
const official = 'https://www.prnewswire.com/news-releases/us-news--world-report-announces-the-2026-best-jobs-302659229.html';
const rt = 'https://respiratory-therapy.com/products-treatment/industry-regulatory-news/business-news/respiratory-therapist-2026-best-job/';
const continued = 'https://www.continued.com/blog/post/us-news-world-report-releases-100-best-jobs-2026';
const dental = 'https://www.beckersdental.com/benchmarking/4-dental-roles-ranked-among-best-healthcare-jobs/';
const radiology = 'https://radiologybusiness.com/topics/healthcare-management/radiologist-salary/radiology-among-americas-5-highest-paid-professions-us-news-world-report-says';
const pharmacy = 'https://www.pba.edu/news/graduating-student-spotlight-dioscora-figueroa/';
const entry = (rank, title, verificationUrl) => Object.freeze({rank, title, verificationUrl});
export const usNews2026Ranks = Object.freeze({
  nursepractitioner: entry(1, 'Nurse Practitioner', official),
  physicianassistant: entry(5, 'Physician Assistant', official),
  healthcareadministrator: entry(6, 'Medical and Health Services Manager', rt),
  speechlanguagepathologist: entry(9, 'Speech-Language Pathologist', rt),
  respiratorytherapist: entry(12, 'Respiratory Therapist', rt),
  certifiedrnanesthetistcrna: entry(14, 'Nurse Anesthetist', rt),
  occupationaltherapist: entry(20, 'Occupational Therapist', continued),
  dentalhygienist: entry(21, 'Dental Hygienist', dental),
  biomedicalclinicaltechnician: entry(27, 'Medical Equipment Repairer', radiology),
  registerednurse: entry(31, 'Registered Nurse', rt),
  diagnosticmedicalsonographer: entry(34, 'Diagnostic Medical Sonographer', radiology),
  physicaltherapist: entry(37, 'Physical Therapist', continued),
  psychologist: entry(57, 'Psychologist', continued),
  pharmacist: entry(58, 'Pharmacist', pharmacy),
  massagetherapist: entry(61, 'Massage Therapist', continued),
  physicaltherapyassistant: entry(65, 'Physical Therapist Assistant', continued),
  dentist: entry(68, 'Dentist', dental),
  radiologictechnician: entry(78, 'Radiologic Technologist', radiology),
  magneticresonancemrtechnologist: entry(98, 'MRI Technologist', radiology),
  occupationaltherapyassistant: entry(100, 'Occupational Therapy Assistant', continued),
  occupationaltherapistassistant: entry(100, 'Occupational Therapy Assistant', continued)
});
