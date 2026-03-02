-- liquibase formatted sql

-- changeset antigravity:9-bank-accounts-schema
CREATE TABLE IF NOT EXISTS tiers_comptes_bancaires (
    id          UUID PRIMARY KEY,
    tiers_id    UUID NOT NULL,
    label       VARCHAR(255),
    iban        VARCHAR(255) NOT NULL,
    swift_bic   VARCHAR(30),
    bank_name   VARCHAR(255),
    currency    VARCHAR(10) DEFAULT 'XAF',
    is_primary  BOOLEAN DEFAULT false,
    created_at  TIMESTAMPTZ,
    updated_at  TIMESTAMPTZ,
    
    CONSTRAINT fk_tiers_comptes_bancaires_tiers FOREIGN KEY (tiers_id) REFERENCES tiers(id) ON DELETE CASCADE
);

-- rollback DROP TABLE IF EXISTS tiers_comptes_bancaires;
