CREATE TABLE users
(
    id    int8 PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    email varchar(255) NOT NULL UNIQUE,
    name  varchar(100) NOT NULL UNIQUE
);


-- prevents email duplicates with different cases
CREATE UNIQUE INDEX users_email_lower_idx ON users (LOWER(email));


CREATE TABLE passwords
(
    user_id  int8 references users (id) ON DELETE CASCADE PRIMARY KEY NOT NULL,
    password varchar(255)                                             NOT NULL
);

CREATE TABLE histories
(
    id         int8 PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id    int8 references users (id) ON DELETE CASCADE NOT NULL,
    graph      JSONB                                        NOT NULL,
    title      varchar(50)                                  NOT NULL,
    created_at TIMESTAMPTZ                                  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX unique_user_title ON histories (user_id, LOWER(title));