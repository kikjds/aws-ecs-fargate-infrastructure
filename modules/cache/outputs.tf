output "cache_dns" {
  value = aws_elasticache_serverless_cache.cache[0].endpoint.address
}

output "cache_port" {
  value = aws_elasticache_serverless_cache.cache[0].endpoint.port
}