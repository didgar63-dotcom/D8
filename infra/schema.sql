-- Example SQL schema (Postgres)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT,
  created_at TIMESTAMP DEFAULT now()
);
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES users(id),
  text TEXT,
  intent TEXT,
  location JSONB,
  preferred_time TEXT,
  status TEXT,
  price INTEGER,
  escrow_status TEXT,
  created_at TIMESTAMP DEFAULT now()
);
