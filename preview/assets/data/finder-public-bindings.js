import {publicBindings as base} from './finder-base-bindings.js';
import {finderContentVersion as version,finderDimensionHash as dimensionHash} from './finder-questions.js';
// Keep reviewed scope bindings valid for the additive, backwards-compatible question contract.
export const publicBindings=Object.fromEntries(Object.entries(base).map(([id,b])=>[id,{...b,...('version' in b?{version}:{}),...('dimensionHash' in b?{dimensionHash}:{})}]));
