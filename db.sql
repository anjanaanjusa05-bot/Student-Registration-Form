CREATE DATABASE registration_db;

USE registration_db;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(50),
    semester VARCHAR(10),
    sgpa DECIMAL(4,2),
    message TEXT
);

SELECT * FROM students;
