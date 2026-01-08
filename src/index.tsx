import { NitroModules } from 'react-native-nitro-modules';
import type { Mediastore } from './Mediastore.nitro';

const MediastoreHybridObject =
  NitroModules.createHybridObject<Mediastore>('Mediastore');

export function multiply(a: number, b: number): number {
  return MediastoreHybridObject.multiply(a, b);
}
