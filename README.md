# AWS ECS Fargate Infrastructure

This project builds a container-based application on AWS using **Terraform**, with Amazon ECS Fargate, Amazon ECR, an Application Load Balancer, Amazon RDS, and Amazon SQS as the intended core services.

The infrastructure is in progress. The VPC, RDS database, serverless Valkey cache, and Systems Manager parameters are currently defined in Terraform. The repository also contains a Next.js frontend and a products API.

## Terraform variables

Copy the example variables file and adjust the values for your environment:

```bash
cp terraform.tfvars.example terraform.tfvars
```

Set the AWS region, VPC and subnet CIDRs, and RDS configuration. Provide a public and private subnet CIDR for each available Availability Zone in the selected region. `terraform.tfvars` is ignored by Git. Keep secrets and personal values out of the example file.

## Resource tagging

Configure common resource tags through the required `resource_tags` map in `terraform.tfvars`. The AWS provider applies them to resources that support tags. The `Environment` value is also used as the prefix for Systems Manager parameters.

```hcl
resource_tags = {
  Project     = "aws-ecs-fargate-infrastructure"
  Environment = "development"
  ManagedBy   = "Terraform"
}
```

## Architecture - Overview

The current configuration defines the following resources in a VPC, using `10.10.0.0/16` in the example configuration:

- **Networking:**
  - Public and private subnets across the available Availability Zones.
  - An Internet Gateway for public subnet connectivity.
  - A regional NAT Gateway for outbound traffic from private subnets.
- **Data layer:**
  - A private, Multi-AZ RDS instance using MySQL by default.
  - An RDS-managed master password in Secrets Manager.
  - Systems Manager parameters containing the password secret ARN, database DNS name, and port.
  - An Amazon ElastiCache Serverless cache running Valkey (Redis-compatible) in private subnets. Its endpoint and port are stored in Systems Manager Parameter Store.
- **Application:**
  - A Next.js frontend and an Express products API, each with a Dockerfile.

The RDS security group currently has no inbound rules. An application security group rule will be needed before services can connect to the database. Deleting the database creates a final snapshot named `main-db-final`; Change the identifier if a snapshot with that name already exists.

## Product caching

The Valkey cache is provisioned for product data. The planned products API integration will cache frequently requested products to avoid repeatedly querying MySQL for the same data. The API does not yet use the cache. Application-side cache reads, writes, and invalidation still need to be implemented.

## Planned components

The planned architecture includes an ECS cluster running Fargate services, ECR repositories, an Application Load Balancer, SQS queues, an order service, and a notification service. These components are not yet implemented.
