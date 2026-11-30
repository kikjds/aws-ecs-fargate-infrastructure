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

---
