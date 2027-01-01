const { exec } = require("node:child_process");

function checkPostgres() {
  exec(
    "docker exec postgres-dev pg_isready --host localhost",
    (error, stdout) => {
      if (!error && stdout.includes("accepting connections")) {
        console.log("\n🟢 Postgres is ready and accepting connections\n");
        return;
      }

      process.stdout.write(".");
      setTimeout(checkPostgres, 1000);
    },
  );
}

process.stdout.write("\n\n🔴 Waiting for Postgres to accept connections");

checkPostgres();
