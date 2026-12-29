variable "aws_region" {
  type = string
}

variable "resource_tags" {
  type        = map(string)
  description = "Common tags applied to every AWS resource that supports tags"
  nullable    = false
  validation {
    condition = alltrue([
      for required_tag in ["Project", "Environment", "ManagedBy"] :
      contains(keys(var.resource_tags), required_tag)
    ])
    error_message = "resource_tags must include Project, Environment and ManagedBy."
  }
}

variable "vpc_cidr_block" {
  type        = string
  description = "CIDR block for the VPC"
}

variable "public_subnets_cidr_block" {
  type        = list(string)
  description = "CIDR blocks for public subnets, one per available AZ extra entries are unused"
}

variable "private_subnets_cidr_block" {
  type        = list(string)
  description = "CIDR blocks for private subnets, one per available AZ extra entries are unused"
}

variable "rds_instance_class" {
  type        = string
  description = "RDS DB instance class"
  default     = "db.t3.micro"
}

variable "rds_engine" {
  type        = string
  description = "RDS database engine"
  default     = "mysql"
}

variable "rds_engine_version" {
  type        = string
  description = "RDS database engine version"
  default     = "8.4.11"
}

variable "cache_snapshot_time" {
  type        = string
  description = "Time of the day that snapshot is created"
  default     = "03:00"
}

variable "cache_valkey_engine_version" {
  type        = string
  description = "Cache valkey engine version"
  default     = "9.2"
}

variable "cache_snapshot_retention_limit" {
  type        = number
  description = "Retention of cache in days"
  default     = 1
}