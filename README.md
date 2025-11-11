# Stock App Scaffold (React + Node.js + MySQL) — Full CI/CD + Infra

This scaffold includes:
- frontend/ : React app (minimal).
- backend/ : Node.js + Express + MySQL example.
- docker/ : Dockerfiles for frontend & backend.
- helm/stock-app : Helm chart with multi-environment values (dev/staging/prod).
- k8s/grafana-prometheus : Simple manifests to install Prometheus & Grafana (sample).
- terraform/ : AWS VPC + EKS starter using Terraform modules (placeholders).
- jenkins/ : Jenkinsfile and helper scripts that run Terraform, build Docker images, run Sonar scan, push to DockerHub/JFrog/Nexus, and deploy via Helm.
- ci/ : Sonar properties, Nexus/JFrog sample pipeline steps.
- docs/ : Notes and steps to run locally and on AWS.

**Important:** This is a scaffold. Replace placeholders (like AWS account IDs, DockerHub repo names, credentials) before running in production.

