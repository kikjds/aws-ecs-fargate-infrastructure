variable "vpc_id" {
  type = string
}

variable "private_subnets_id" {
  type = list(string)
}

variable "cache_snapshot_time" {
  type = string
}

variable "cache_valkey_engine_version" {
  type = string
}

variable "cache_snapshot_retention_limit" {
  type = number
}

variable "parameter_prefix" {
  type = string
}