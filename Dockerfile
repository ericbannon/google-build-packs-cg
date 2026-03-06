FROM cgr.dev/chainguard/node:latest-dev

ARG STACK_ID=io.buildpacks.stacks.cg-node
LABEL io.buildpacks.stack.id="${STACK_ID}"

ENV CNB_USER_ID=1000 CNB_GROUP_ID=1000

USER 1000:1000
WORKDIR /home/nonroot