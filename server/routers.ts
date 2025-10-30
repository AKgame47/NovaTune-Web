import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getUserPlaylists, getPlaylistSongs, createPlaylist, addSongToPlaylist, recordListeningHistory, getUserPreferences, updateUserPreferences } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Music features
  music: router({
    // Get user's playlists
    playlists: protectedProcedure.query(({ ctx }) =>
      getUserPlaylists(ctx.user.id)
    ),
    
    // Get songs in a playlist
    playlistSongs: protectedProcedure
      .input(z.object({ playlistId: z.number() }))
      .query(({ input }) => getPlaylistSongs(input.playlistId)),
    
    // Create a new playlist
    createPlaylist: protectedProcedure
      .input(z.object({
        name: z.string().min(1).max(255),
        description: z.string().optional(),
      }))
      .mutation(({ ctx, input }) =>
        createPlaylist(ctx.user.id, input.name, input.description)
      ),
    
    // Add song to playlist
    addToPlaylist: protectedProcedure
      .input(z.object({
        playlistId: z.number(),
        songId: z.string(),
        position: z.number(),
      }))
      .mutation(({ input }) =>
        addSongToPlaylist(input.playlistId, input.songId, input.position)
      ),
    
    // Record listening history
    recordPlay: protectedProcedure
      .input(z.object({
        songId: z.string(),
        duration: z.number(),
      }))
      .mutation(({ ctx, input }) =>
        recordListeningHistory(ctx.user.id, input.songId, input.duration)
      ),
  }),
  
  // User preferences
  preferences: router({
    get: protectedProcedure.query(({ ctx }) =>
      getUserPreferences(ctx.user.id)
    ),
    
    update: protectedProcedure
      .input(z.object({
        theme: z.enum(["light", "dark"]).optional(),
        language: z.string().optional(),
        notificationsEnabled: z.boolean().optional(),
      }))
      .mutation(({ ctx, input }) =>
        updateUserPreferences(ctx.user.id, {
          theme: input.theme,
          language: input.language,
          notificationsEnabled: input.notificationsEnabled ? 1 : 0,
        })
      ),
  }),
});

export type AppRouter = typeof appRouter;
