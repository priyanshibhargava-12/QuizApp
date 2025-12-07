import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  scores: JSON.parse(localStorage.getItem("scores")) || [],
};

const leaderboardSlice = createSlice({
  name: "leaderboard",
  initialState,
  reducers: {
    addScore: (state, action) => {
      state.scores.push({
        ...action.payload,
        timestamp: new Date().toISOString(),
      });

      state.scores.sort((a, b) => b.score - a.score);

      localStorage.setItem("scores", JSON.stringify(state.scores));
    },

    clearLeaderboard: (state) => {
      state.scores = [];
      localStorage.removeItem("scores");
    },
    replaceScores: (state, action) => {
      state.scores = action.payload;
    },
  },
});

export const { addScore, clearLeaderboard } = leaderboardSlice.actions;
export default leaderboardSlice.reducer;
