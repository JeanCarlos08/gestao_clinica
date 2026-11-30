import { sql } from "./db";

type Migration = {
  version: number;
  up: () => Promise<void>;
  down?: () => Promise<void>;
};

const migrations: Migration[] = [
  {
    version: 1,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username VARCHAR(100) UNIQUE NOT NULL,
          display_name VARCHAR(200) DEFAULT '',
          email VARCHAR(200) DEFAULT '',
          password_hash VARCHAR(500) NOT NULL,
          role VARCHAR(50) DEFAULT 'admin',
          created_at TIMESTAMPTZ DEFAULT NOW(),
          last_login TIMESTAMPTZ
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS users CASCADE`;
    },
  },
  {
    version: 2,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS pacientes (
          id SERIAL PRIMARY KEY,
          nome VARCHAR(300) NOT NULL,
          slug VARCHAR(300) NOT NULL,
          cpf VARCHAR(20),
          telefone VARCHAR(30),
          email VARCHAR(200),
          data_nascimento DATE,
          sexo VARCHAR(20),
          estado_civil VARCHAR(50),
          profissao VARCHAR(200),
          convenio VARCHAR(200),
          numero_convenio VARCHAR(100),
          empresa VARCHAR(200),
          endereco TEXT,
          contato_emergencia VARCHAR(300),
          telefone_emergencia VARCHAR(30),
          observacoes TEXT,
          foto TEXT,
          ativo INTEGER DEFAULT 1,
          criado_em TIMESTAMPTZ DEFAULT NOW(),
          atualizado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS pacientes CASCADE`;
    },
  },
  {
    version: 3,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS atendimentos (
          id SERIAL PRIMARY KEY,
          empresa VARCHAR(200) NOT NULL,
          nome VARCHAR(300) NOT NULL,
          modalidade VARCHAR(100) NOT NULL,
          data DATE NOT NULL,
          hora TIME NOT NULL,
          status VARCHAR(50) DEFAULT 'Agendado',
          paciente_id INTEGER REFERENCES pacientes(id) ON DELETE SET NULL,
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS atendimentos CASCADE`;
    },
  },
  {
    version: 4,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS arquivos (
          id SERIAL PRIMARY KEY,
          filename VARCHAR(500) NOT NULL,
          content BYTEA,
          content_type VARCHAR(100),
          size INTEGER DEFAULT 0,
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS arquivos CASCADE`;
    },
  },
  {
    version: 5,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS auditoria (
          id SERIAL PRIMARY KEY,
          acao VARCHAR(200) NOT NULL,
          entidade VARCHAR(100),
          entidade_id VARCHAR(50),
          detalhes TEXT,
          usuario VARCHAR(200),
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS auditoria CASCADE`;
    },
  },
  {
    version: 6,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS user_preferences (
          id SERIAL PRIMARY KEY,
          pref_key VARCHAR(200) UNIQUE NOT NULL,
          pref_value TEXT,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS user_preferences CASCADE`;
    },
  },
  {
    version: 7,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS documentos (
          id SERIAL PRIMARY KEY,
          titulo VARCHAR(500) NOT NULL,
          google_doc_id VARCHAR(200),
          tipo VARCHAR(100) DEFAULT 'laudo',
          atendimento_id INTEGER REFERENCES atendimentos(id) ON DELETE SET NULL,
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS documentos CASCADE`;
    },
  },
  {
    version: 8,
    up: async () => {
      await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS conteudo_html TEXT`;
      await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS atualizado_em TIMESTAMPTZ DEFAULT NOW()`;
      await sql`ALTER TABLE documents ALTER COLUMN google_doc_id DROP NOT NULL`;
    },
    down: async () => {},
  },
  {
    version: 9,
    up: async () => {
      await sql`ALTER TABLE patients ADD COLUMN IF NOT EXISTS rg VARCHAR(30)`;
      await sql`ALTER TABLE patients ADD COLUMN IF NOT EXISTS ativo INTEGER DEFAULT 1`;
    },
    down: async () => {},
  },
  {
    version: 10,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS anamnese (
          id SERIAL PRIMARY KEY,
          paciente_id INTEGER NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
          queixa_principal TEXT,
          historico_doenca TEXT,
          historico_familiar TEXT,
          medicamentos TEXT,
          alergias TEXT,
          habitos TEXT,
          observacoes TEXT,
          criado_em TIMESTAMPTZ DEFAULT NOW(),
          atualizado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS anamnese CASCADE`;
    },
  },
  {
    version: 11,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS temporary_permissions (
          id SERIAL PRIMARY KEY,
          google_doc_id VARCHAR(200) NOT NULL,
          permission_id VARCHAR(200) NOT NULL,
          expires_at TIMESTAMPTZ NOT NULL,
          revoked BOOLEAN DEFAULT FALSE,
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS temporary_permissions CASCADE`;
    },
  },
  {
    version: 12,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS consentimentos (
          id SERIAL PRIMARY KEY,
          titular_nome VARCHAR(300),
          titular_email VARCHAR(200),
          finalidade VARCHAR(200) NOT NULL,
          base_legal VARCHAR(100) NOT NULL,
          aceito BOOLEAN DEFAULT TRUE,
          revogado BOOLEAN DEFAULT FALSE,
          ip_origem VARCHAR(100),
          user_agent TEXT,
          criado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS consentimentos CASCADE`;
    },
  },
  {
    version: 13,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS login_attempts (
          id SERIAL PRIMARY KEY,
          username VARCHAR(200) NOT NULL,
          ip_address VARCHAR(100),
          sucesso BOOLEAN DEFAULT FALSE,
          tentado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS login_attempts CASCADE`;
    },
  },
  {
    version: 14,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS lgpd_esquecimentos (
          id SERIAL PRIMARY KEY,
          titular_email VARCHAR(200) NOT NULL,
          titular_hash VARCHAR(200) NOT NULL,
          consentimentos_removidos INTEGER DEFAULT 0,
          atendimentos_anonimizados INTEGER DEFAULT 0,
          executado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS lgpd_esquecimentos CASCADE`;
    },
  },
  {
    version: 15,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS lgpd_config (
          id SERIAL PRIMARY KEY,
          chave VARCHAR(200) UNIQUE NOT NULL,
          valor TEXT,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS lgpd_config CASCADE`;
    },
  },
  {
    version: 16,
    up: async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS notas (
          id SERIAL PRIMARY KEY,
          titulo VARCHAR(300) NOT NULL,
          conteudo TEXT,
          tags TEXT,
          favorita BOOLEAN DEFAULT FALSE,
          criado_em TIMESTAMPTZ DEFAULT NOW(),
          atualizado_em TIMESTAMPTZ DEFAULT NOW()
        )`;
    },
    down: async () => {
      await sql`DROP TABLE IF EXISTS notas CASCADE`;
    },
  },
  {
    version: 17,
    up: async () => {
      await sql`
        CREATE INDEX IF NOT EXISTS idx_atend_paciente ON atendimentos(paciente_id);
        CREATE INDEX IF NOT EXISTS idx_atend_data_hora ON atendimentos(data DESC, hora DESC);
        CREATE INDEX IF NOT EXISTS idx_atend_status ON atendimentos(status);
        CREATE INDEX IF NOT EXISTS idx_atend_empresa ON atendimentos(empresa);
        CREATE INDEX IF NOT EXISTS idx_atend_modalidade ON atendimentos(modalidade);
        CREATE INDEX IF NOT EXISTS idx_pacientes_nome ON pacientes(nome);
        CREATE INDEX IF NOT EXISTS idx_pacientes_empresa ON pacientes(empresa);
        CREATE INDEX IF NOT EXISTS idx_documentos_tipo ON documentos(tipo);
        CREATE INDEX IF NOT EXISTS idx_documentos_criado ON documentos(criado_em DESC);
        CREATE INDEX IF NOT EXISTS idx_auditoria_criado ON auditoria(criado_em DESC)`;
      await sql`CREATE EXTENSION IF NOT EXISTS pg_trgm`;
      await sql`CREATE INDEX IF NOT EXISTS idx_pac_nome_trgm ON pacientes USING gin (nome gin_trgm_ops)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_pac_empresa_trgm ON pacientes USING gin (empresa gin_trgm_ops)`;
    },
    down: undefined,
  },
];

let currentVersion = 0;

export async function getSchemaVersion(): Promise<number> {
  try {
    const result = await sql`
      SELECT COALESCE(MAX(version), 0) as version FROM schema_migrations
    `;
    return (result[0] as any).version;
  } catch {
    return 0;
  }
}

export async function migrateUp(): Promise<void> {
  const targetVersion = await getSchemaVersion();

  for (let v = targetVersion + 1; v <= migrations.length; v++) {
    const migration = migrations[v - 1];
    if (!migration) break;

    console.log(`Running migration v${v}...`);
    try {
      await migration.up();
      await sql`
        INSERT INTO schema_migrations (version) VALUES (${v})
      `;
      currentVersion = v;
      console.log(`Migration v${v} completed`);
    } catch (e) {
      console.error(`Migration v${v} failed:`, e);
      throw e;
    }
  }
}

export async function migrateDown(toVersion: number): Promise<void> {
  if (toVersion >= migrations.length) {
    console.log("Nothing to rollback");
    return;
  }

  for (let v = currentVersion; v > toVersion; v--) {
    const migration = migrations[v - 1];
    if (!migration || !migration.down) continue;

    console.log(`Rolling back migration v${v}...`);
    try {
      await migration.down();
      await sql`
        DELETE FROM schema_migrations WHERE version = ${v}
      `;
      currentVersion = v - 1;
      console.log(`Migration v${v} rolled back`);
    } catch (e) {
      console.error(`Rollback v${v} failed:`, e);
      throw e;
    }
  }
}

export async function ensureInitialized(): Promise<void> {
  // Create schema_migrations table if not exists
  await sql`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      version INTEGER UNIQUE NOT NULL,
      applied_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  const current = await getSchemaVersion();

  if (current === 0) {
    // First run: apply all migrations
    await migrateUp();
  } else if (current < migrations.length) {
    // Apply missing migrations
    await migrateUp();
  } else {
    // All migrations applied
    console.log(`Schema already at version ${current}`);
  }
}