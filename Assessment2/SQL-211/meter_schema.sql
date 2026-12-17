CREATE DATABASE meter_reading_and_billing;
USE meter_reading_and_billing;

CREATE TABLE consumers (
    consumer_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    category ENUM('DOMESTIC', 'COMMERCIAL') NOT NULL,
    area VARCHAR(50) NOT NULL
);

CREATE TABLE tariffs (
    category ENUM('DOMESTIC', 'COMMERCIAL') PRIMARY KEY,
    rate_per_unit DECIMAL(10, 2) NOT NULL,
    fixed_charge DECIMAL(10, 2) NOT NULL,
    CHECK (rate_per_unit >= 0),
    CHECK (fixed_charge >= 0)
);

DROP TABLE IF EXISTS meter_readings;
CREATE TABLE meter_readings (
    reading_id INT PRIMARY KEY,
    consumer_id INT NOT NULL,
    reading_date DATE NOT NULL,
    reading BIGINT NOT NULL,
	FOREIGN KEY (consumer_id) REFERENCES consumers(consumer_id),
    UNIQUE (consumer_id, reading_date),
    CHECK (reading >= 0)
);

CREATE TABLE payments (
    payment_id INT PRIMARY KEY,
    consumer_id INT NOT NULL,
    bill_month CHAR(7) NOT NULL,
    amount_paid DECIMAL(12, 2) NOT NULL,
    paid_on DATE,
    FOREIGN KEY (consumer_id) REFERENCES consumers(consumer_id),
    CHECK (amount_paid >= 0)
);

INSERT INTO consumers(consumer_id, name, category, area) VALUES
	(1, 'Ravi Kumar', 'DOMESTIC', 'Tambaram'),
	(2, 'Lakshmi Stores', 'COMMERCIAL', 'T Nagar'),
	(3, 'Fatima', 'DOMESTIC', 'Adyar'),
	(4, 'Senthil', 'DOMESTIC', 'Tambaram'),
	(5, 'Sun Bakery', 'COMMERCIAL', 'Adyar');
    
INSERT INTO tariffs (category, rate_per_unit, fixed_charge) VALUES
	('DOMESTIC', 3.50, 50.00),
	('COMMERCIAL', 8.00, 150.00);
    
INSERT INTO meter_readings (reading_id, consumer_id, reading_date, reading) VALUES
	(1,  1, '2026-09-01', 1200),
	(2,  1, '2026-10-01', 1390),
	(3,  1, '2026-11-01', 1610),
	(4,  1, '2026-12-01', 1790),
	(5,  2, '2026-09-01', 40200),
	(6,  2, '2026-10-01', 41150),
	(7,  2, '2026-11-01', 42010),
	(8,  2, '2026-12-01', 43005),
	(9,  3, '2026-10-01', 500),
	(10, 3, '2026-11-01', 620),
	(11, 3, '2026-12-01', 790),
	(12, 4, '2026-09-01', 7700),
	(13, 4, '2026-10-01', 7820),
	(14, 4, '2026-11-01', 7810),
    (15, 4, '2026-12-01', 7990),
	(16, 5, '2026-12-01', 100);
    
INSERT INTO payments (payment_id, consumer_id, bill_month, amount_paid, paid_on) VALUES
	(1, 1, '2026-10',  715.00, '2026-10-12'),
	(2, 2, '2026-10', 7750.00, '2026-10-15'),
	(3, 1, '2026-11',  820.00, '2026-11-10'),
	(4, 3, '2026-11',  470.00, '2026-11-09'),
	(5, 4, '2026-10',  470.00, '2026-10-14');