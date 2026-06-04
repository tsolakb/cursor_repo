CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE dance_styles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(64) NOT NULL UNIQUE,
    label VARCHAR(128) NOT NULL
);

CREATE TABLE events (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description CLOB NOT NULL,
    starts_at TIMESTAMP NOT NULL,
    ends_at TIMESTAMP,
    venue_name VARCHAR(255) NOT NULL,
    address VARCHAR(512),
    city VARCHAR(128) NOT NULL,
    country VARCHAR(128) NOT NULL,
    event_type VARCHAR(32) NOT NULL,
    price DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'USD',
    banner_url VARCHAR(2048) NOT NULL,
    external_url VARCHAR(2048),
    user_id VARCHAR(36) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_events_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE event_dance_styles (
    event_id VARCHAR(36) NOT NULL,
    dance_style_id BIGINT NOT NULL,
    PRIMARY KEY (event_id, dance_style_id),
    CONSTRAINT fk_eds_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    CONSTRAINT fk_eds_style FOREIGN KEY (dance_style_id) REFERENCES dance_styles(id)
);

CREATE INDEX idx_events_city_starts ON events(city, starts_at);
CREATE INDEX idx_events_starts ON events(starts_at);
