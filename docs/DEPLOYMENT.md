# Deployment notes (quick)

## Local (development)
- Start MySQL: `docker run --name mysql -e MYSQL_ROOT_PASSWORD=change_me -e MYSQL_DATABASE=stockdb -d mysql:8`
- Start backend: `cd backend && npm install && node index.js`
- Start frontend: `cd frontend && npm install && npm start` (proxy configured in React app to /api)

## With Docker
- Build images and run with docker-compose (not included). Use Jenkins pipeline to build and push.

## AWS (Terraform + EKS)
- Update terraform variables and AWS provider credentials.
- Jenkins should run terraform init/plan/apply in a secure agent with AWS creds.
- Use eks module to create cluster and nodegroups and configure kubeconfig for Jenkins to run helm.

## CI/CD components
- SonarQube: run sonar-scanner stage.
- Nexus/JFrog: use pipeline steps to upload artifacts (example placeholders in jenkins/Jenkinsfile).
- DockerHub: credentialed push from Jenkins.
- GitOps: ArgoCD Application manifests in gitops/argocd.

Replace placeholders with your real config before running in production.
