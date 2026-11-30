-- Create table users if not exists
-- id: auto increment primary key
-- email: not null and unique
-- name: optional string
-- country: enumeration with US, CO and TN; default is US
CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    country ENUM('US', 'CO', 'TN') NOT NULL DEFAULT 'US',
    PRIMARY KEY (id),
    UNIQUE KEY email (email)
);
