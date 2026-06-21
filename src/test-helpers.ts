/**
 * Test helpers adapted from A-Frame's tests/helpers.js
 * https://github.com/aframevr/aframe/blob/master/tests/helpers.js
 */

interface FactoryOpts {
  assets?: HTMLElement[];
}

/**
 * Create a scene, create an entity, add entity to scene, add scene to document.
 */
export function entityFactory(opts: FactoryOpts = {}) {
  const scene = document.createElement('a-scene');
  const assets = document.createElement('a-assets');
  const entity = document.createElement('a-entity');

  scene.appendChild(assets);
  scene.appendChild(entity);

  if (opts.assets) {
    opts.assets.forEach(function (asset) {
      assets.appendChild(asset);
    });
  }

  document.body.appendChild(scene);
  return entity;
}

/**
 * Create an entity within a scene and resolve once the scene has loaded.
 */
export function elFactory(opts: FactoryOpts = {}): Promise<any> {
  const entity = entityFactory(opts) as any;
  return new Promise((resolve) => {
    if (entity.sceneEl) {
      if (entity.sceneEl.hasLoaded) {
        return resolve(entity);
      }
      entity.sceneEl.addEventListener('loaded', () => {
        resolve(entity);
      });
      return;
    }
    entity.addEventListener('nodeready', () => {
      if (entity.sceneEl.hasLoaded) {
        return resolve(entity);
      }
      entity.sceneEl.addEventListener('loaded', () => {
        resolve(entity);
      });
    });
  });
}
