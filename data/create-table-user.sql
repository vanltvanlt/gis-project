CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  user_name VARCHAR(255) UNIQUE NOT NULL,
  user_password TEXT NOT NULL,
  last_login TIMESTAMP
);
