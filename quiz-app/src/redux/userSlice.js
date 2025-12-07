import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  email: "",
  isRegistered: false,
  score: 0,
  totalQuestions: 0,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    registerUser: (state, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.isRegistered = true;
    },
    saveScore: (state, action) => {
      state.score = action.payload.score;
      state.totalQuestions = action.payload.totalQuestions;
    },
    resetUser: (state) => {
      state.name = "";
      state.email = "";
      state.score = 0;
      state.isRegistered = false;
    },
  },
});

export const { registerUser, saveScore, resetUser } = userSlice.actions;
export default userSlice.reducer;
