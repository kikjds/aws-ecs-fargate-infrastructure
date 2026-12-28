module "vpc" {
  source                     = "./modules/vpc"
  vpc_cidr_block             = var.vpc_cidr_block
  public_subnets_cidr_block  = var.public_subnets_cidr_block
  private_subnets_cidr_block = var.private_subnets_cidr_block
}

module "rds" {
  source         = "./modules/rds"
  subnet_ids     = module.vpc.private_subnet_ids
  vpc_id         = module.vpc.vpc_id
  instance_class = var.rds_instance_class
  engine         = var.rds_engine
  engine_version = var.rds_engine_version
}

module "ssm" {
  source           = "./modules/ssm"
  parameter_prefix = var.resource_tags["Environment"]
  rds_password_arn = module.rds.rds_password_arn
  rds_dns          = module.rds.rds_dns
  rds_port         = module.rds.rds_port
}

module "cache" {
  source             = "./modules/cache"
  vpc_id             = module.vpc.vpc_id
  private_subnets_id = module.vpc.private_subnet_ids
}