variable "vpc_cidr_block" {
  type = string
}

variable "private_subnets_cidr_block" {
  type = list(string)
}

variable "public_subnets_cidr_block" {
  type = list(string)
}