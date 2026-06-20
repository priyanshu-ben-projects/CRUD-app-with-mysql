CREATE DATABASE delta_app;

USE delta_app;

CREATE TABLE
    user (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100),
        password VARCHAR(100)
    );