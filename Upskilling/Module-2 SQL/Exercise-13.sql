SELECT 
    e.city AS event_city,
    ROUND(AVG(f.rating), 2) AS average_feedback_rating,
    COUNT(f.feedback_id) AS total_feedback_submissions
FROM Events e
JOIN Feedback f ON e.event_id = f.event_id
GROUP BY 
    e.city
ORDER BY 
    average_feedback_rating DESC;