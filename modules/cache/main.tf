resource "aws_security_group" "cache_sg" {
  vpc_id = var.vpc_id
  name   = "elastic-cache-sg"
  ingress {
    cidr_blocks = ["0.0.0.0/0"]
    from_port   = "6379"
    to_port     = "6379"
    protocol    = "tcp"
  }
}

resource "aws_elasticache_serverless_cache" "cache" {
  engine = "valkey"
  name   = "valkey-cache"
  cache_usage_limits {
    data_storage {
      maximum = 1
      unit    = "GB"
    }
    ecpu_per_second {
      maximum = 1000
    }

  }
  daily_snapshot_time      = var.cache_snapshot_time
  description              = "Products data cache"
  major_engine_version     = var.cache_valkey_engine_version
  snapshot_retention_limit = var.cache_snapshot_retention_limit
  security_group_ids       = [aws_security_group.cache_sg.id]
  subnet_ids               = var.private_subnets_id
}
