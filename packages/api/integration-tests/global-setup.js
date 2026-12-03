const net = require("net")

module.exports = async () => {
  const host = process.env.DB_HOST
  const port = Number(process.env.DB_PORT ?? 5432)
  const upstreamPort = Number(process.env.DB_UPSTREAM_PORT ?? port)
  const local = host === "localhost" || host === "127.0.0.1"
  if (!host || (local && port === upstreamPort)) {
    return
  }

  const server = net.createServer((client) => {
    const upstream = net.connect(upstreamPort, host)
    client.pipe(upstream).pipe(client)
    client.on("error", () => upstream.destroy())
    upstream.on("error", () => client.destroy())
  })
  await new Promise((resolve, reject) => {
    server.once("error", reject)
    server.listen(port, "127.0.0.1", resolve)
  })
  server.unref()

  globalThis.__DB_FORWARD__ = server
  process.env.DB_HOST = "localhost"
}
