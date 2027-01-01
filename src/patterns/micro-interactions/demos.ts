import type { ComponentType } from 'react';
import { byFolder } from '../collect';

/** Every live demo in this category, in one lazy chunk. */
export const DEMOS = byFolder(import.meta.glob<ComponentType>('./*/Demo.tsx', { eager: true, import: 'Demo' }));
