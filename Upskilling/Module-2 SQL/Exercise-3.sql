SELECT 
    user_id,
    full_name,
    email,
    city,
    registration_date
FROM Users u
WHERE NOT EXISTS (
    SELECT 1 
    FROM Registrations r 
    WHERE r.user_id = u.user_id 
      AND r.registration_date >= DATE_SUB('2026-06-01', INTERVAL 90 DAY)
)
ORDER BY registration_date DESC;