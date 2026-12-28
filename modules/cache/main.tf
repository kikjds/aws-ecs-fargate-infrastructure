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
  daily_snapshot_time      = "03:00"
  description              = "Products data cache"
  major_engine_version     = "9.2"
  snapshot_retention_limit = 1
  security_group_ids       = [aws_security_group.cache_sg.id]
  subnet_ids               = var.private_subnets_id
}
