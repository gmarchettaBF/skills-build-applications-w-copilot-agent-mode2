import { Schema, model } from 'mongoose';

const leaderboardEntrySchema = new Schema(
  {
    username: { type: String, required: true },
    team: { type: String, required: true },
    rank: { type: Number, required: true },
    points: { type: Number, required: true },
    totalMinutes: { type: Number, required: true },
  },
  { timestamps: true },
);

export const LeaderboardEntry = model('LeaderboardEntry', leaderboardEntrySchema, 'leaderboard');