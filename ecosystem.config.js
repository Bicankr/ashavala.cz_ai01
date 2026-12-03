module.exports = {
  apps: [
    {
      name: "new.ashavala.cz",
      cwd: __dirname,
      script: "pnpm",
      args: "start --hostname 127.0.0.1 --port 5002",
      interpreter: "none",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
