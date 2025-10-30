import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, songs, playlists, playlistSongs, listeningHistory, userPreferences, InsertUserPreferences } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Music-related queries
export async function getSongById(songId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(songs).where(eq(songs.id, songId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserPlaylists(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(playlists).where(eq(playlists.userId, userId));
}

export async function getPlaylistSongs(playlistId: number) {
  const db = await getDb();
  if (!db) return [];
  const result = await db
    .select()
    .from(playlistSongs)
    .leftJoin(songs, eq(playlistSongs.songId, songs.id))
    .where(eq(playlistSongs.playlistId, playlistId))
    .orderBy(playlistSongs.position);
  return result;
}

export async function createPlaylist(userId: number, name: string, description?: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const result = await db.insert(playlists).values({
    userId,
    name,
    description,
  });
  return result;
}

export async function addSongToPlaylist(playlistId: number, songId: string, position: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  return await db.insert(playlistSongs).values({
    playlistId,
    songId,
    position,
  });
}

export async function recordListeningHistory(userId: number, songId: string, duration: number) {
  const db = await getDb();
  if (!db) return;
  await db.insert(listeningHistory).values({
    userId,
    songId,
    duration,
  });
}

export async function getUserPreferences(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserPreferences(userId: number, preferences: Partial<InsertUserPreferences>) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const existing = await getUserPreferences(userId);
  if (existing) {
    await db.update(userPreferences).set(preferences).where(eq(userPreferences.userId, userId));
  } else {
    await db.insert(userPreferences).values({ userId, ...preferences });
  }
}
