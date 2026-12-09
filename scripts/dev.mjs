import { spawn } from "node:child_process";

const processes = [
  spawn("npm", ["--workspace=@devbox/backend", "run", "dev"], {
    stdio: "inherit",
    shell: true,
  }),
  spawn("npm", ["--workspace=@devbox/frontend", "run", "dev"], {
    stdio: "inherit",
    shell: true,
  }),
];

function shutdown() {
  for (const child of processes) {
    if (!child.killed) {
      child.kill();
    }
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

for (const child of processes) {
  child.on("exit", (code) => {
    if (code && code !== 0) {
      shutdown();
    }
  });
}
