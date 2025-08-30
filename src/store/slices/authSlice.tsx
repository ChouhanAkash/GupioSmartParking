import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  employeeId: string | null;
  employeeName: string | null;
  generatedOtp: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  employeeId: null,
  employeeName: null,
  generatedOtp: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sendOtp(state, action: PayloadAction<{ employeeId: string }>) {
      state.employeeId = action.payload.employeeId;
      state.employeeName = `Employee ${action.payload.employeeId}`;
      state.generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    },
    verifyOtp(state, action: PayloadAction<{ entered: string }>) {
      if (state.generatedOtp && state.generatedOtp === action.payload.entered) {
        state.isAuthenticated = true;
        state.generatedOtp = null;
      }
    },
    logout(state) {
      state.isAuthenticated = false;
      state.employeeId = null;
      state.employeeName = null;
      state.generatedOtp = null;
    }
  }
});

export const { sendOtp, verifyOtp, logout } = authSlice.actions;
export default authSlice.reducer;
