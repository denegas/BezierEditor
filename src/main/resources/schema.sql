CREATE TABLE users
(
    id    int8 PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    email varchar(255) NOT NULL UNIQUE,
    name  varchar(100) NOT NULL UNIQUE
);


-- prevents email duplicates with different cases
CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email));


CREATE TABLE passwords(
    user_id int8 references users(id) ON DELETE CASCADE PRIMARY KEY,
    password varchar(255) NOT NULL
);