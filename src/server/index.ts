import { createApp } from './app'
import { loadConfig } from './config/env'

const config = loadConfig()
const app = createApp({ corsOrigin: config.corsOrigin, clientDistDir: config.clientDistDir })

app.listen(config.port, () => {
  console.log(`[server] API listening on http://localhost:${config.port}`)
})
