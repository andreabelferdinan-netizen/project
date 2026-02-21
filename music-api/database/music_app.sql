CREATE DATABASE music_app;

USE music_app;

CREATE TABLE songs(
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    artist VARCHAR(255),
    filename VARCHAR(255)
);

INSERT INTO songs (title, artist, filename)
VALUES
('No surprises', 'Radiohead', 'radio.mp3'),
('The winner takes it all', 'ABBA', 'the.mp3');