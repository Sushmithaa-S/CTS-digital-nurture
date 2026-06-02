SELECT 
    u.city,
    COUNT(DISTINCT r.user_id) AS distinct_registered_users,
    COUNT(r.registration_id) AS total_registrations -- Optional: Included to show overall volume
FROM Users u
JOIN Registrations r ON u.user_id = r.user_id
GROUP BY 
    u.city
ORDER BY 
    distinct_registered_users DESC, 
    u.city ASC
LIMIT 5;