import dns from "node:dns";
import { MongoClient, Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    if (!global._mongoClientPromise) {
      // Ensure SRV records resolve reliably on Windows networks
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      global._mongoClientPromise = client.connect();
    }
    const client = await global._mongoClientPromise;
    return client.db("spirit");
  } catch {
    global._mongoClientPromise = undefined;
    return null;
  }
}
