import config from '../payload.config'
import { getPayload } from 'payload'
import { runSeed } from './run-seed'

async function seed() {
  const payload = await getPayload({ config })
  const result = await runSeed(payload)
  console.log(result.skipped ? 'Seed skipped: projects already exist.' : `Seed complete: ${JSON.stringify(result.counts)}`)
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
