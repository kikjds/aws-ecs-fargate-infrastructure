output "rds_password_arn" {
  value = aws_db_instance.db_instance.master_user_secret[0].secret_arn
}

output "rds_dns" {
  value = aws_db_instance.db_instance.listener_endpoint[0].address
}

output "rds_port" {
  value = aws_db_instance.db_instance.listener_endpoint[0].port
}
