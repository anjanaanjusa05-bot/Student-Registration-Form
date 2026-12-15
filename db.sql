1) aCREATE DATABASE registration_db;

2) USE registration_db;

3) CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(50),
    semester VARCHAR(10),
    message TEXT
);

4) SELECT * FROM students;
