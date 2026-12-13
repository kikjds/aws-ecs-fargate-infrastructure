# AWS ECS Fargate Infrastructure

Building a serverless application infrastructure on AWS using **ECS Fargate**, **Amazon RDS**, **Application Load Balancer**, **VPC Interface Endpoints**, **AWS Secrets Manager**, and more.

## Architecture Overview

The infrastructure includes:

- **VPC** with public and private subnets across 3 Availability Zones
- **Application Load Balancer** for traffic distribution
- **ECS Fargate** for containerized workloads
- **Amazon RDS** (MySQL/PostgreSQL) for persistent data
- **AWS Secrets Manager** for secure credential management
- **VPC Endpoints** for private AWS service access

## Prerequisites

- Terraform 1.0+
- AWS CLI configured with appropriate credentials

## Getting Started

```bash
cp terraform.tfvars.example terraform.tfvars

terraform init
terraform plan
terraform apply
```

The RDS module creates a private database instance. Configure it with
`rds_instance_class`, `rds_engine`, and `rds_engine_version`. The master
password is managed by RDS in Secrets Manager. The database security group initially
allows no inbound traffic. Add an ingress rule from the application security group
when the application is deployed.

Deletion creates a final snapshot named `main-db-final`. If a snapshot with
that name already exists, change the identifier before deleting the instance.

---
