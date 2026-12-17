import { registerPlugin } from "@capacitor/core";

export type ScamAlertState = {
  enabled: boolean;
  accessGranted: boolean;
  notificationsAllowed: boolean;
};

type ScamAlertPlugin = {
  getState(): Promise<ScamAlertState>;
  enableAlerts(): Promise<ScamAlertState>;
  disableAlerts(): Promise<ScamAlertState>;
};

export const ScamAlert = registerPlugin<ScamAlertPlugin>("ScamAlert");
