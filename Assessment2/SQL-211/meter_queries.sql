/*SQL-211 Task 3*/

SELECT consumer_id, consumer, category, bill_month, units, rate_per_unit, fixed_charge,
    ROUND(fixed_charge + units * rate_per_unit, 2) AS bill_amount
FROM (
    SELECT
        c.consumer_id, c.name AS consumer, c.category,
        DATE_FORMAT(mr.reading_date, '%Y-%m') AS bill_month,
        mr.reading - LAG(mr.reading) OVER (
            PARTITION BY mr.consumer_id
            ORDER BY mr.reading_date
        ) AS units, t.rate_per_unit, t.fixed_charge
    FROM consumers c
    JOIN meter_readings mr ON c.consumer_id = mr.consumer_id
    JOIN tariffs t ON c.category = t.category
) AS monthly_data
WHERE units IS NOT NULL AND units >= 0 ORDER BY consumer_id, bill_month;

/*SQL-211 Task 5*/

CREATE VIEW monthly_consumption AS
SELECT c.name AS consumer,
    DATE_FORMAT(mr.reading_date, '%Y-%m') AS bill_month,
    mr.reading - LAG(mr.reading) OVER (
        PARTITION BY mr.consumer_id
        ORDER BY mr.reading_date
    ) AS units
FROM consumers c JOIN meter_readings mr ON c.consumer_id = mr.consumer_id;