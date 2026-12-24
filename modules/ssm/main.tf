resource "aws_ssm_parameter" "rds_password_arn_parameter" {
  name  = "/${var.parameter_prefix}/rds-password-arn"
  type  = "String"
  value = var.rds_password_arn
}

resource "aws_ssm_parameter" "rds_dns_parameter" {
  name  = "/${var.parameter_prefix}/rds-dns"
  type  = "String"
  value = var.rds_dns
}

resource "aws_ssm_parameter" "rds_dns_port" {
  name  = "/${var.parameter_prefix}/rds-port"
  type  = "String"
  value = tostring(var.rds_port)
}