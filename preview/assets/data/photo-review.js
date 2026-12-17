// Profile photos held back from display because they don't show the work of the career
// (posed portraits, ceremonies, group shots, speeches, buildings or an unrelated activity).
// Their records stay in profile-photos.js; a replacement photo should overwrite the record,
// then the id can be removed from this list. Reviewed 2026-12-17.
export const heldPhotoEmoji = Object.freeze({
  decisionsupportanalyst: '📊',
  healthcareeconomist: '💹',
  clinicalpharmacologist: '💊',
  pharmaceuticalsalesrepresentative: '💼',
  clinicaldatamanagementassociateconsultant: '🗂️',
  clinicaldatamanagementspecialist: '🗂️',
  clinicaldataspecialist: '🗃️',
  cancerregistrar: '🗂️',
  regulatoryaffairsspecialist: '📜',
  pharmaceuticalclinicalprojectmanager: '📋',
  unitcoordinator: '📋',
  clinicaldataminer: '⛏️',
  informationprivacyofficer: '🔐',
  clinicaltrialsmonitor: '🧾',
  clinicaltrialsresearchassociate: '🧪',
  managedcarecontractanalyst: '📑',
  productsafetyassociatescientist: '🧯',
  certifiedcardiogenictechniciancct: '🫀',
  certifiedrhythmanalysistechniciancrat: '📈',
});
export const heldPhotoIds = new Set(Object.keys(heldPhotoEmoji));
