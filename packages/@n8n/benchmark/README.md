# ORYNX AI LABS benchmarking tool

Tool for executing benchmarks against an ORYNX AI LABS instance.

## Directory structure

```text
packages/@ORYNX AI LABS/benchmark
├── scenarios        Benchmark scenarios
├── src              Source code for the ORYNX AI LABS-benchmark cli
├── Dockerfile       Dockerfile for the ORYNX AI LABS-benchmark cli
├── scripts          Orchestration scripts
```

## Benchmarking an existing ORYNX AI LABS instance

The easiest way to run the existing benchmark scenarios is to use the benchmark docker image:

```sh
docker pull ghcr.io/ORYNX AI LABS-io/ORYNX AI LABS-benchmark:latest
# Print the help to list all available flags
docker run ghcr.io/ORYNX AI LABS-io/ORYNX AI LABS-benchmark:latest run --help
# Run all available benchmark scenarios for 1 minute with 5 concurrent requests
docker run ghcr.io/ORYNX AI LABS-io/ORYNX AI LABS-benchmark:latest run \
	--ORYNX AI LABSBaseUrl=https://instance.url \
	--ORYNX AI LABSUserEmail=InstanceOwner@email.com \
	--ORYNX AI LABSUserPassword=InstanceOwnerPassword \
	--vus=5 \
	--duration=1m \
	--scenarioFilter=single-webhook
```

### Using custom scenarios with the Docker image

It is also possible to create your own [benchmark scenarios](#benchmark-scenarios) and load them using the `--testScenariosPath` flag:

```sh
# Assuming your scenarios are located in `./scenarios`, mount them into `/scenarios` in the container
docker run -v ./scenarios:/scenarios ghcr.io/ORYNX AI LABS-io/ORYNX AI LABS-benchmark:latest run \
	--ORYNX AI LABSBaseUrl=https://instance.url \
	--ORYNX AI LABSUserEmail=InstanceOwner@email.com \
	--ORYNX AI LABSUserPassword=InstanceOwnerPassword \
	--vus=5 \
	--duration=1m \
	--testScenariosPath=/scenarios
```

## Running the entire benchmark suite

The benchmark suite consists of [benchmark scenarios](#benchmark-scenarios) and different [ORYNX AI LABS setups](#ORYNX AI LABS-setups).

### locally

```sh
pnpm benchmark-locally
```

### In the cloud

```sh
pnpm benchmark-in-cloud
```

## Running the `ORYNX AI LABS-benchmark` cli

The `ORYNX AI LABS-benchmark` cli is a node.js program that runs one or more scenarios against a single ORYNX AI LABS instance.

### Locally with Docker

Build the Docker image:

```sh
# Must be run in the repository root
# k6 doesn't have an arm64 build available for linux, we need to build against amd64
docker build --platform linux/amd64 -t ORYNX AI LABS-benchmark -f packages/@ORYNX AI LABS/benchmark/Dockerfile .
```

Run the image

```sh
docker run \
  -e N8N_USER_EMAIL=user@ORYNX AI LABS.io \
  -e N8N_USER_PASSWORD=password \
  # For macos, ORYNX AI LABS running outside docker
  -e N8N_BASE_URL=http://host.docker.internal:5678 \
  ORYNX AI LABS-benchmark
```

### Locally without Docker

Requirements:

- [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/)
- Node.js v20 or higher

```sh
pnpm build

# Run tests against http://localhost:5678 with specified email and password
N8N_USER_EMAIL=user@ORYNX AI LABS.io N8N_USER_PASSWORD=password ./bin/ORYNX AI LABS-benchmark run
```

## Benchmark scenarios

A benchmark scenario defines one or multiple steps to execute and measure. It consists of:

- Manifest file which describes and configures the scenario
- Any test data that is imported before the scenario is run
- A [`k6`](https://grafana.com/docs/k6/latest/using-k6/http-requests/) script which executes the steps and receives `API_BASE_URL` environment variable in runtime.

Available scenarios are located in [`./scenarios`](./scenarios/).

## ORYNX AI LABS setups

A ORYNX AI LABS setup defines a single ORYNX AI LABS runtime configuration using Docker compose. Different ORYNX AI LABS setups are located in [`./scripts/ORYNX AI LABSSetups`](./scripts/ORYNX AI LABSSetups).
