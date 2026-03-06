FROM 452336408843.dkr.ecr.us-west-2.amazonaws.com/node-demo-app:dev

USER root

# Remove npm from the Google node runtime layer
RUN rm -rf \
  /layers/google.nodejs.runtime/node/lib/node_modules/npm \
  /layers/google.nodejs.runtime/node/bin/npm \
  /layers/google.nodejs.runtime/node/bin/npx \
  2>/dev/null || true

# Remove CNB lifecycle binaries if you are not using the launcher anymore
RUN rm -rf /cnb/lifecycle 2>/dev/null || true

# Run the app directly instead of through the CNB launcher
WORKDIR /workspace
ENTRYPOINT ["/layers/google.nodejs.runtime/node/bin/node", "server.js"]

USER 1000:1000