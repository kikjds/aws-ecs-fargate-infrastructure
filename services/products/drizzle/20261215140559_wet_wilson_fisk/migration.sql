CREATE TABLE `products` (
	`id` int AUTO_INCREMENT PRIMARY KEY,
	`name` varchar(255) NOT NULL,
	`description` varchar(255),
	`price` decimal(10,2) NOT NULL,
	`stock` int NOT NULL
);
