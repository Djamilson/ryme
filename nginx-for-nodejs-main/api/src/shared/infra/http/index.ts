import cluster from 'cluster'
import os from 'os'

const isPrimary = (cluster as any).isPrimary ?? (cluster as any).isMaster

const runPrimaryProcess = () => {
  const processesCount = Number(process.env.WORKER_COUNT) || os.cpus().length
  console.log(`Primary ${process.pid} running with ${processesCount} workers\n`)

  for (let i = 0; i < processesCount; i++) cluster.fork()

  cluster.on('exit', (worker, code, signal) => {
    if (code !== 0 && !worker.exitedAfterDisconnect) {
      console.log(`Worker ${worker.process.pid} died, restarting...`)
      cluster.fork()
    }
  })
}

const runWorkerProcess = async () => {
  await import('./server')
}

isPrimary ? runPrimaryProcess() : runWorkerProcess()
