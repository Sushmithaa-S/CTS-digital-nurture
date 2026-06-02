SELECT 
    e.event_id,
    e.title AS event_title,
    e.status AS event_status,
    COUNT(r.registration_id) AS total_registrations
FROM Events e
JOIN Registrations r ON e.event_id = r.event_id
GROUP BY 
    e.event_id, 
    e.title,
    e.status
ORDER BY 
    total_registrations DESC
LIMIT 3;