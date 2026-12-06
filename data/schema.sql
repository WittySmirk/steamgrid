DROP TABLE IF EXISTS group11.puzzle_answers;
DROP TABLE IF EXISTS group11.puzzle_conditions;
DROP TABLE IF EXISTS group11.games;

CREATE TABLE group11.games (
    app_id bigint PRIMARY KEY,
    name text NOT NULL,
    price numeric NOT NULL CHECK (price >= 0),
    windows boolean NOT NULL,
    mac boolean NOT NULL,
    linux boolean NOT NULL,
    dlc_count numeric NOT NULL,
    developers text[] NOT NULL,
    publishers text[] NOT NULL,
    genres text[] NOT NULL,
    release_date date NOT NULL
);

CREATE TABLE group11.puzzle_conditions (
    puzzle_date date NOT NULL,
    axis text NOT NULL CHECK (axis IN ('row', 'col')),
    position smallint NOT NULL CHECK (position BETWEEN 1 AND 3),
    clue text NOT NULL,
    PRIMARY KEY (puzzle_date, axis, position)
);

CREATE TABLE group11.puzzle_answers (
    puzzle_date date NOT NULL,
    row_num smallint NOT NULL CHECK (row_num BETWEEN 1 AND 3),
    col_num smallint NOT NULL CHECK (col_num BETWEEN 1 AND 3),
    app_id bigint NOT NULL REFERENCES group11.games (app_id),
    PRIMARY KEY (puzzle_date, row_num, col_num, app_id)
);