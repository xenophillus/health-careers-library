import {finderContentVersion as version,finderDimensionHash as dimensionHash} from './finder-questions.js';
// Evidence reviewed 2026-11-16. These are activities, not guaranteed duties or suitability scores.
const onet=code=>`https://www.onetonline.org/link/summary/${code}.00`;
const claim=(dimension,explanation,source,group,setting='Tasks vary with the practice setting')=>({dimension,explanation,source,group,setting});
function option(id,label,source,claims,{roleId='default',settingId='default',applicability='whole-reviewed-role'}={}){
 const cues={};for(const c of claims){const e={version,dimensionHash,dimension:c.dimension,roleId,settingId,verification:'reviewed',source:c.source,explanation:c.explanation,scope:'exact',status:'activity-present',frequency:null,annotationState:'supported',annotationUse:'soft-candidate',setting:c.setting,preferenceValue:null,claimId:`specialties-20261116:${id}:${c.group}`,independenceGroup:`${id}:${c.group}`,hardExclusionEligible:false,hard_exclusion_eligible:false,reviewId:`specialties-20261116:${id}:${c.dimension}`,sourceBasis:'directly-read-primary',accessedAt:'2026-11-16',sourceLocator:'Tasks or professional role definition'};(cues[c.dimension]??=[]).push(e);}
 return {version,dimensionHash,roleId,settingId,label,roleScope:'exact',applicability,verification:'reviewed',source,hardExclusionEligible:false,legacyExposureInheritance:false,reviewId:`specialties-20261116:${id}`,cues};
}
const profiles=[
 ['hcl-familymedicinephysician','Family Medicine Physician','29-1215',[
 ['clinical-assessment','Family physicians use examinations, records and tests to assess health conditions.','assessment'],
 ['explain','Family physicians explain results, treatment and prevention to patients.','education'],
 ['continuity-care','Family medicine includes continuing care across the lifespan.','continuity','https://www.aafp.org/about/policies/family-medicine-definition'],
 ['children-care','Family medicine can include care for children as part of lifespan care.','lifespan','https://www.aafp.org/about/policies/family-medicine-definition']]],
 ['hcl-pediatrician','Pediatrician','29-1221',[
 ['clinical-assessment','Pediatricians examine children and assess their growth, development and health.','children-assessment'],
 ['children-care','Pediatricians assess and treat children and adolescents.','children-assessment'],
 ['explain','Pediatricians explain results and treatment and advise parents or guardians.','education'],
 ['continuity-care','General pediatric practice can include repeated growth and development examinations.','follow-up']]],
 ['hcl-internalmedicinephysician','Internal Medicine Physician','29-1216',[
 ['clinical-assessment','Internists diagnose and manage adult conditions, including coexisting illnesses.','adult-assessment'],
 ['adult-complex-care','Internal medicine includes adults with multiple complex or chronic conditions.','adult-assessment','https://www.acponline.org/about-acp/about-internal-medicine/the-cornerstone-of-comprehensive-health-care'],
 ['explain','Internists explain results, treatment and preventive care.','education'],
 ['continuity-care','Outpatient internal medicine can include longitudinal care; hospitalist work differs.','follow-up','https://www.acponline.org/about-acp/about-internal-medicine/the-cornerstone-of-comprehensive-health-care']]],
 ['hcl-emergencymedicinephysician','Emergency Medicine Physician','29-1214',[
 ['clinical-assessment','Emergency physicians assess patients and prioritize interventions using examinations and test results.','assessment'],
 ['hands-on-treatment','Emergency physicians perform procedures to resuscitate and stabilize patients.','urgent-treatment'],
 ['urgency','Emergency physicians provide time-critical resuscitation and stabilization.','urgent-treatment'],
 ['explain','Emergency physicians communicate diagnoses, treatment and outcomes to patients or families.','education']]],
 ['hcl-anesthesiologist','Anesthesiologist','29-1211',[
 ['clinical-assessment','Anesthesiologists evaluate patients before anesthesia.','assessment'],
 ['hands-on-treatment','Anesthesiologists administer anesthetics and provide airway support.','treatment'],
 ['procedure-monitoring','Anesthesiologists monitor patients before, during and after anesthesia and respond to changes.','monitoring']]],
 ['hcl-diagnosticradiologist','Diagnostic Radiologist','29-1224',[
 ['clinical-assessment','Diagnostic radiologists use medical images to evaluate health conditions.','imaging'],
 ['medical-images','Diagnostic radiologists interpret medical images and describe the findings.','imaging'],
 ['explain','Radiologists teach radiologic staff the techniques, positions and projections required for imaging.','staff-instruction']]]
];
export const specialtyAssessmentEvidence=Object.fromEntries(profiles.map(([id,title,code,rows])=>[id,{profileId:id,exactTitle:title,options:[option(id,title+' — reviewed clinical activities',onet(code),rows.map(([d,e,g,url])=>claim(d,e,url||onet(code),g)))]}]));
export const specialtyAssessmentIds=new Set(profiles.map(([id])=>id));
export const additionalRoleOptions={
 registerednurse:[option('rn-procedural','Registered nurse — procedural care',onet('29-1141'),[
 claim('procedure-monitoring','Registered nurses in procedural care monitor patients during treatments and procedures.',onet('29-1141'),'monitoring','Selected procedural-care setting'),
 claim('clinical-assessment','Registered nurses assess patient conditions and care needs.',onet('29-1141'),'assessment','Selected procedural-care setting')],{roleId:'registered-nurse',settingId:'procedural-care',applicability:'requires-explicit-selection'})],
 nursepractitioner:[option('np-pediatric-primary','Nurse practitioner — pediatric primary-care track', 'https://www.aanp.org/about/all-about-nps/whats-a-nurse-practitioner',[
 claim('children-care','Pediatric nurse practitioners focus on care for children.','https://www.aanp.org/about/all-about-nps/whats-a-nurse-practitioner','population','Selected pediatric primary-care track'),
 claim('clinical-assessment','Nurse practitioners assess patients and manage care within their population focus.',onet('29-1171'),'assessment','Selected pediatric primary-care track'),
 claim('continuity-care','Primary-care nurse practitioners provide follow-up visits and chronic-care guidance.',onet('29-1171'),'follow-up','Selected primary-care track')],{roleId:'pediatric-np',settingId:'primary-care',applicability:'requires-explicit-selection'})]
};
export function addReviewedOptionalEvidence(records){
 const sonographer=records.diagnosticmedicalsonographer;
 for(const o of sonographer?.options||[])if(o.roleScope==='exact'&&o.applicability==='whole-reviewed-role'){
 const e=option('sonographer-imaging','Diagnostic medical sonographer',onet('29-2032'),[claim('medical-images','Sonographers examine images and report technical findings to help the physician diagnose; this is not independent medical diagnosis.',onet('29-2032'),'image-review')]).cues['medical-images'][0];
 // Tie image review to an existing imaging/assessment claim where available, preventing double counting.
 const existing=o.cues['clinical-assessment']?.[0];if(existing){e.claimId=existing.claimId;e.independenceGroup=existing.independenceGroup;}e.roleId=o.roleId;e.settingId=o.settingId;o.cues['medical-images']=[e];
 }
 for(const [id,options] of Object.entries(additionalRoleOptions))if(records[id])records[id].options.push(...options);
}
