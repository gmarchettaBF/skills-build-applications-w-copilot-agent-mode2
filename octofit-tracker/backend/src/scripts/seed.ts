import mongoose from 'mongoose';
import { Activity } from '../models/Activity';
import { LeaderboardEntry } from '../models/LeaderboardEntry';
import { Team } from '../models/Team';
import { User } from '../models/User';
import { Workout } from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

const users = [
  {
    username: 'maya_runner',
    email: 'maya.rivera@example.com',
    firstName: 'Maya',
    lastName: 'Rivera',
    age: 29,
    fitnessGoal: 'Train for a half marathon',
    team: 'OctoDashers',
  },
  {
    username: 'liam_lifts',
    email: 'liam.chen@example.com',
    firstName: 'Liam',
    lastName: 'Chen',
    age: 34,
    fitnessGoal: 'Build full-body strength',
    team: 'Core Crushers',
  },
  {
    username: 'ava_flow',
    email: 'ava.patel@example.com',
    firstName: 'Ava',
    lastName: 'Patel',
    age: 26,
    fitnessGoal: 'Improve flexibility and recovery',
    team: 'Zen Octos',
  },
];

const teams = [
  {
    name: 'Core Crushers',
    motto: 'Every rep counts.',
    captain: 'liam_lifts',
    memberCount: 8,
    weeklyGoalMinutes: 900,
  },
  {
    name: 'OctoDashers',
    motto: 'Move fast, finish strong.',
    captain: 'maya_runner',
    memberCount: 11,
    weeklyGoalMinutes: 1200,
  },
  {
    name: 'Zen Octos',
    motto: 'Balance the body, steady the mind.',
    captain: 'ava_flow',
    memberCount: 6,
    weeklyGoalMinutes: 720,
  },
];

const activities = [
  {
    username: 'maya_runner',
    activityType: 'Run',
    durationMinutes: 48,
    caloriesBurned: 430,
    activityDate: new Date('2026-07-01T13:30:00.000Z'),
  },
  {
    username: 'liam_lifts',
    activityType: 'Strength Training',
    durationMinutes: 55,
    caloriesBurned: 390,
    activityDate: new Date('2026-07-02T22:00:00.000Z'),
  },
  {
    username: 'ava_flow',
    activityType: 'Yoga',
    durationMinutes: 40,
    caloriesBurned: 180,
    activityDate: new Date('2026-07-03T12:15:00.000Z'),
  },
  {
    username: 'maya_runner',
    activityType: 'Cycling',
    durationMinutes: 60,
    caloriesBurned: 520,
    activityDate: new Date('2026-07-04T15:45:00.000Z'),
  },
];

const leaderboard = [
  {
    username: 'maya_runner',
    team: 'OctoDashers',
    rank: 1,
    points: 1840,
    totalMinutes: 108,
  },
  {
    username: 'liam_lifts',
    team: 'Core Crushers',
    rank: 2,
    points: 1390,
    totalMinutes: 55,
  },
  {
    username: 'ava_flow',
    team: 'Zen Octos',
    rank: 3,
    points: 980,
    totalMinutes: 40,
  },
];

const workouts = [
  {
    title: 'Starter Strength Circuit',
    focusArea: 'Full body',
    difficulty: 'Beginner',
    durationMinutes: 30,
    exercises: ['Bodyweight squats', 'Incline push-ups', 'Glute bridges', 'Plank holds'],
  },
  {
    title: 'Tempo Run Builder',
    focusArea: 'Cardio endurance',
    difficulty: 'Intermediate',
    durationMinutes: 45,
    exercises: ['Warm-up jog', 'Tempo intervals', 'Recovery jog', 'Cooldown walk'],
  },
  {
    title: 'Mobility Reset',
    focusArea: 'Recovery',
    difficulty: 'Beginner',
    durationMinutes: 25,
    exercises: ['Cat-cow', 'Worlds greatest stretch', 'Hip openers', 'Box breathing'],
  },
];

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    await Promise.all([
      User.insertMany(users),
      Team.insertMany(teams),
      Activity.insertMany(activities),
      LeaderboardEntry.insertMany(leaderboard),
      Workout.insertMany(workouts),
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
