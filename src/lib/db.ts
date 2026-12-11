import { Pool, type PoolClient } from "pg";

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  pricePerDay: number;
  currency: string;
  image: string;
  fuel: string;
  transmission: string;
  seats: number;
  doors: number;
  airConditioning: boolean;
  available: boolean;
  location: string;
  description: string;
}

function mapRowToCar(row: Record<string, unknown>): Car {
  return {
    id: String(row.id ?? ""),
    make: String(row.make ?? ""),
    model: String(row.model ?? ""),
    year: Number(row.year ?? 0),
    pricePerDay: Number(row.price_per_day ?? 0),
    currency: String(row.currency ?? "EUR"),
    image: String(row.image ?? ""),
    fuel: String(row.fuel ?? ""),
    transmission: String(row.transmission ?? ""),
    seats: Number(row.seats ?? 0),
    doors: Number(row.doors ?? 0),
    airConditioning: Boolean(row.air_conditioning ?? false),
    available: Boolean(row.available ?? false),
    location: String(row.location ?? ""),
    description: String(row.description ?? ""),
  };
}

let pool: Pool | null = null;
let poolError: Error | null = null;

export function getPool(): Pool {
  if (poolError) throw poolError;
  if (!pool) {
    try {
      const connectionString = process.env.DATABASE_URL;
      if (!connectionString) {
        const err = new Error(
          "DATABASE_URL no está definida. Crea un archivo .env.local con tu cadena de conexión a PostgreSQL.",
        );
        poolError = err;
        throw err;
      }
      pool = new Pool({
        connectionString,
        ssl:
          process.env.DATABASE_SSL === "true"
            ? { rejectUnauthorized: false }
            : false,
        connectionTimeoutMillis: 5000,
      });
    } catch (err) {
      poolError = err as Error;
      throw err;
    }
  }
  return pool;
}

export async function getCars(): Promise<Car[]> {
  const client = await getPool().connect();
  try {
    const result = await client.query(
      `SELECT id, make, model, year, price_per_day, currency, image, fuel,
              transmission, seats, doors, air_conditioning, available, location, description
       FROM cars
       ORDER BY id ASC`,
    );
    return result.rows.map(mapRowToCar);
  } finally {
    client.release();
  }
}

export async function withClient<T>(
  callback: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await getPool().connect();
  try {
    return await callback(client);
  } finally {
    client.release();
  }
}
