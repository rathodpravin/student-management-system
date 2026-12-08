-- Optional: Hibernate (ddl-auto=update) creates the table automatically.
-- Run this only if you want to create it yourself / load sample data.
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

CREATE TABLE IF NOT EXISTS students (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name    VARCHAR(50)  NOT NULL,
    last_name     VARCHAR(50)  NOT NULL,
    email         VARCHAR(100) NOT NULL,
    phone         VARCHAR(15),
    date_of_birth DATE,
    course        VARCHAR(100),
    department    VARCHAR(100),
    address       VARCHAR(255),
    created_at    DATETIME(6),
    updated_at    DATETIME(6),
    CONSTRAINT uk_student_email UNIQUE (email)
);

INSERT INTO students (first_name, last_name, email, phone, date_of_birth, course, department, address, created_at, updated_at) VALUES
('Rahul','Sharma','rahul.sharma@example.com','9876543210','2002-05-14','B.Tech','Computer Science','Hyderabad',NOW(),NOW()),
('Priya','Reddy','priya.reddy@example.com','9123456780','2001-11-02','B.Tech','Electronics','Warangal',NOW(),NOW()),
('Arjun','Kumar','arjun.kumar@example.com','9988776655','2003-01-20','MBA','Management','Vijayawada',NOW(),NOW());
