import { MongoClient } from "mongodb";

const options = {};

// Use a global variable to preserve the client across hot reloads in development.
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromiseInstance: Promise<MongoClient> | undefined;

async function connectClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env or .env.local");
  }

  const client = new MongoClient(uri, options);
  return client.connect();
}

function getClientPromise(): Promise<MongoClient> {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = connectClient().catch((err) => {
        global._mongoClientPromise = undefined;
        throw err;
      });
    }
    return global._mongoClientPromise;
  }

  if (!clientPromiseInstance) {
    clientPromiseInstance = connectClient().catch((err) => {
      clientPromiseInstance = undefined;
      throw err;
    });
  }
  return clientPromiseInstance;
}

// Defer connection until awaited at runtime so `next build` does not require MONGODB_URI.
const clientPromise: Promise<MongoClient> = {
  then: (onfulfilled, onrejected) => getClientPromise().then(onfulfilled, onrejected),
  catch: (onrejected) => getClientPromise().catch(onrejected),
  finally: (onfinally) => getClientPromise().finally(onfinally),
  [Symbol.toStringTag]: "Promise",
};

export default clientPromise;