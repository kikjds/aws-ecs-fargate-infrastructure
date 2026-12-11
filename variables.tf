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