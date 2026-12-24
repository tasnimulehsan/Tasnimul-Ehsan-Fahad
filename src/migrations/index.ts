import * as migration_20261224_205952_initial from './20261224_205952_initial';
import * as migration_20261224_214500_totp from './20261224_214500_totp';

export const migrations = [
  {
    up: migration_20261224_205952_initial.up,
    down: migration_20261224_205952_initial.down,
    name: '20261224_205952_initial'
  },
  {
    up: migration_20261224_214500_totp.up,
    down: migration_20261224_214500_totp.down,
    name: '20261224_214500_totp'
  },
];
