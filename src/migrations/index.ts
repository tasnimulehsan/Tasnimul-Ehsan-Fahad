import * as migration_20261224_205952_initial from './20261224_205952_initial';

export const migrations = [
  {
    up: migration_20261224_205952_initial.up,
    down: migration_20261224_205952_initial.down,
    name: '20261224_205952_initial'
  },
];
