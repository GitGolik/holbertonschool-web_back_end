-- Create view need_meeting
-- Lists students with score below 80 and no last meeting or last meeting more than one month ago
CREATE OR REPLACE VIEW need_meeting AS
SELECT name
FROM students
WHERE score < 80
AND (
    last_meeting IS NULL
    OR last_meeting < DATE_SUB(CURDATE(), INTERVAL 1 MONTH)
);
