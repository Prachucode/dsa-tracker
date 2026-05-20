import {User} from "../models/profilemodel.js";

const updateStreak =
  async (userId) => {
    const user =
      await User.findById(
        userId
      );

    const today =
      new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    // First solve ever
    if (
      !user.lastSolvedDate
    ) {
      user.currentStreak = 1;

      user.longestStreak =
        1;

      user.lastSolvedDate =
        today;

      await user.save();

      return;
    }

    const lastSolved =
      new Date(
        user.lastSolvedDate
      );

    lastSolved.setHours(
      0,
      0,
      0,
      0
    );

    const difference =
      Math.floor(
        (today -
          lastSolved) /
          (
            1000 *
            60 *
            60 *
            24
          )
      );

    // Same day
    if (difference === 0) {
      return;
    }

    // Consecutive day
    if (difference === 1) {
      user.streak += 1;
    }

    // Missed days
    else {
      user.streak = 1;
    }

    user.longestStreak =
      Math.max(
        user.longestStreak,
        user.currentStreak
      );

    user.lastSolvedDate =
      today;

    await user.save();
  };

export default updateStreak;