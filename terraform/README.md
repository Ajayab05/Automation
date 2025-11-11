Terraform module guide:
- This is a starter. Add eks module like terraform-aws-modules/eks/aws and configure node groups, IAM roles, and OIDC providers.
- Jenkins will run terraform init, plan, and apply as part of pipeline (see jenkins/Jenkinsfile).
