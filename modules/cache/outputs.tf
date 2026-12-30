output "cache_dns" {
  value = aws_elasticache_serverless_cache.cache.endpoint[0].address
}

output "cache_port" {
  value = aws_elasticache_serverless_cache.cache.endpoint[0].port
}