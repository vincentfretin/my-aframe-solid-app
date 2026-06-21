import { beforeAll, describe, expect, it } from 'vitest';
import { elFactory } from '../test-helpers.ts';

declare global {
  interface Window {
    AFRAME_ASYNC: boolean;
    AFRAME: any;
  }
}

beforeAll(async () => {
  window.AFRAME_ASYNC = true;
  await import('aframe');

  // Asynchronously register components/systems
  await import('./selectable-node-graph.ts');

  window.AFRAME.emitReady();
});

describe('selectable-node-graph component', () => {
  it('registers the component', () => {
    expect(window.AFRAME.components['selectable-node-graph']).toBeDefined();
  });

  it('can be set on an entity in a scene', async () => {
    const el = await elFactory();
    el.setAttribute('selectable-node-graph', '');

    expect(el.components['selectable-node-graph']).toBeDefined();
  });
});
