-- Create function SafeDiv
-- Divides a by b, returns 0 if b is 0
DELIMITER //

CREATE FUNCTION SafeDiv (
    a INT,
    b INT
)
RETURNS DECIMAL(16, 6)
DETERMINISTIC
NO SQL
BEGIN
    IF b = 0 THEN
        RETURN 0;
    END IF;

    RETURN a / b;
END //

DELIMITER ;
