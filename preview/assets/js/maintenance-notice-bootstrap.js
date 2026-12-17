// Independent of app boot: notice failure must never interrupt career browsing.
import {watchMaintenanceNotice} from './maintenance-notice.js';
watchMaintenanceNotice();
