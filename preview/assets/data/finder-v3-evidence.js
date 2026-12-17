import {finderV3Evidence as base} from './finder-base-evidence.js';
import {finderContentVersion as version,finderDimensionHash as dimensionHash} from './finder-questions.js';
import {addReviewedOptionalEvidence} from './specialty-assessment.js';
export {finderV3EvidenceStatus} from './finder-base-evidence.js';
// Additive contract migration. All pre-existing question IDs, meanings and evidence remain unchanged.
export const finderV3Evidence=structuredClone(base);
for(const record of Object.values(finderV3Evidence))for(const option of record.options||[]){
 option.version=version;option.dimensionHash=dimensionHash;
 for(const raw of Object.values(option.cues||{}))for(const cue of Array.isArray(raw)?raw:[raw]){cue.version=version;cue.dimensionHash=dimensionHash;}
}
addReviewedOptionalEvidence(finderV3Evidence);
