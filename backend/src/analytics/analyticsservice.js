import { Problem } from "../models/problemmodel.js";
import { User } from "../models/profilemodel.js";
import mongoose from "mongoose";

export const getDashboardAnalytics = async (userId) => {
  const [
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalProblems,
  ] = await Promise.all([
    Problem.countDocuments({ user: userId, status: "Solved" }),
    Problem.countDocuments({ user: userId, status: "Solved", difficulty: "Easy" }),
    Problem.countDocuments({ user: userId, status: "Solved", difficulty: "Medium" }),
    Problem.countDocuments({ user: userId, status: "Solved", difficulty: "Hard" }),
    Problem.countDocuments({ user: userId }),
  ]);

  const userstreak = await User.findById(userId).select("streak");
  return {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalProblems,
    streak: userstreak?.streak || 0,
  };
};

export const getDifficultyAnalytics = async (userId) => {
  const difficultyStats = await Problem.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId), status: "Solved" } },
    { $group: { _id: "$difficulty", count: { $sum: 1 } } },
  ]);

  const result = {
    easy: { count: 0, percentage: 0 },
    medium: { count: 0, percentage: 0 },
    hard: { count: 0, percentage: 0 },
  };
  const totalsolved = difficultyStats.reduce((sum, el) => sum + el.count, 0);

  difficultyStats.forEach((el) => {
    const diff = el._id?.toLowerCase();
    if (!diff || !result[diff]) return;
    result[diff] = { count: el.count, percentage: totalsolved ? (el.count / totalsolved) * 100 : 0 };
  });

  return { ...result, totalsolved };
};

export const getTopicAnalytics = async (userId) => {
  const topics = await Problem.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId), status: "Solved" } },
    { $unwind: "$topic" },
    { $group: { _id: "$topic", solved: { $sum: 1 } } },
    { $sort: { solved: -1 } },
    { $project: { _id: 0, topic: "$_id", solved: 1 } },
  ]);

  return topics;
};

export const getweaktopicanalytics = async (userId) => {
  const topicAgg = await Problem.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId) } },
    { $unwind: "$topic" },
    {
      $group: {
        _id: { topic: "$topic", difficulty: "$difficulty" },
        totalsolved: { $sum: 1 },
        Avgattempts: { $avg: "$attempts" },
        solvedproblems: {
          $sum: { $cond: [{ $eq: ["$status", "Solved"] }, 1, 0] },
        },
      },
    },
    { $project: { _id: 0, topic: "$_id.topic", difficulty: "$_id.difficulty", totalsolved: 1, Avgattempts: 1, solvedproblems: 1 } },
  ]);

  const topicMap = {};
  topicAgg.forEach((el) => {
    const topicname = el.topic;
    const difficulty = el.difficulty ? el.difficulty.toLowerCase() : null;
    if (!topicMap[topicname]) {
      topicMap[topicname] = { topicname, solvedproblems: 0, attempts: 0, difficulty: { easy: 0, medium: 0, hard: 0 } };
    }

    const completionRate = el.totalsolved ? (el.solvedproblems / el.totalsolved) * 100 : 0;
    topicMap[topicname].solvedproblems += el.solvedproblems || 0;
    topicMap[topicname].attempts += el.Avgattempts || 0;
    if (difficulty && typeof topicMap[topicname].difficulty[difficulty] !== "undefined") {
      topicMap[topicname].difficulty[difficulty] += Math.round(completionRate);
    }
  });

  const weaktopics = Object.values(topicMap).map((topic) => {
    const easy = topic.difficulty.easy;
    const medium = topic.difficulty.medium;
    const hard = topic.difficulty.hard;
    const weaknessScore = topic.attempts + (100 - medium) / 20 + (100 - hard) / 10 - topic.solvedproblems;
    return { topic: topic.topicname, solved: topic.solvedproblems, avgattempts: Math.round(topic.attempts), weaknessScore: Math.round(weaknessScore) };
  });

  weaktopics.sort((a, b) => b.weaknessScore - a.weaknessScore);
  return weaktopics.slice(0, 3);
};
