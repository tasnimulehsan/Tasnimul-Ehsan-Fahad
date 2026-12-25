import * as migration_20261224_205952_initial from './20261224_205952_initial';
import * as migration_20261224_214500_totp from './20261224_214500_totp';
import * as migration_20261225_054500_r2_media_prefix from './20261225_054500_r2_media_prefix';
import * as migration_20261225_055000_r2_media_object_key from './20261225_055000_r2_media_object_key';
import * as migration_20261225_060000_r2_media_objectkey_fix from './20261225_060000_r2_media_objectkey_fix';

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
  {
    up: migration_20261225_054500_r2_media_prefix.up,
    down: migration_20261225_054500_r2_media_prefix.down,
    name: '20261225_054500_r2_media_prefix'
  },
  {
    up: migration_20261225_055000_r2_media_object_key.up,
    down: migration_20261225_055000_r2_media_object_key.down,
    name: '20261225_055000_r2_media_object_key'
  },
  {
    up: migration_20261225_060000_r2_media_objectkey_fix.up,
    down: migration_20261225_060000_r2_media_objectkey_fix.down,
    name: '20261225_060000_r2_media_objectkey_fix'
  },
];
