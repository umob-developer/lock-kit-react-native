import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type ResultObject = {
  status: string;
  code?: string;
  detail?: string;
};

export interface Spec extends TurboModule {
  setLogLevel(logLevel: number): void;
  setEnvironment(isTestEnvironment: boolean): void;
  initializeSdk(sdkToken: string, callback: (result: ResultObject) => void): void;
  initializeLock(
    deviceName: string,
    eKey: string,
    passkey: string,
    callback: (result: ResultObject) => void
  ): void;
  lock(deviceName: string, callback: (result: ResultObject) => void): void;
  unlock(deviceName: string, callback: (result: ResultObject) => void): void;
  prepareEndRental(deviceName: string, callback: (result: ResultObject) => void): void;
  finalizeLock(deviceName: string, callback: (result: ResultObject) => void): void;
  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DonkeyLockKit');
