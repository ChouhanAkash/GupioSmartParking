import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ParkingSlot, ActiveBooking, Section } from '../../types';

const makeSlots = (): ParkingSlot[] => {
  const sections: Section[] = ['US', 'LS', 'B3'];
  const slots: ParkingSlot[] = [];
  sections.forEach((sec) => {
    for (let i = 1; i <= 20; i++) {
      slots.push({ id: `${sec}-P${i}`, section: sec, status: 'available' });
    }
  });
  return slots;
};

interface ParkingState {
  slots: ParkingSlot[];
  activeBookings: ActiveBooking[];
  availableCount: number;
}

const initialSlots = makeSlots();

const initialState: ParkingState = {
  slots: initialSlots,
  activeBookings: [],
  availableCount: initialSlots.length
};

const parkingSlice = createSlice({
  name: 'parking',
  initialState,
  reducers: {
    bookSlot(state, action: PayloadAction<{ slotId: string; bookedBy: string; nowISO: string }>) {
      const slot = state.slots.find((s) => s.id === action.payload.slotId);
      if (!slot || slot.status === 'booked') return;
      slot.status = 'booked';
      slot.bookedBy = action.payload.bookedBy;
      slot.bookedAt = action.payload.nowISO;
      state.availableCount -= 1;
      state.activeBookings.unshift({ slotId: slot.id, bookedBy: action.payload.bookedBy, bookedAt: action.payload.nowISO });
    },
    cancelBooking(state, action: PayloadAction<{ slotId: string }>) {
      const slot = state.slots.find((s) => s.id === action.payload.slotId);
      if (!slot) return;
      if (slot.status === 'booked') {
        slot.status = 'available';
        delete slot.bookedBy;
        delete slot.bookedAt;
        state.availableCount += 1;
      }
      state.activeBookings = state.activeBookings.filter((b) => b.slotId !== action.payload.slotId);
    }
  }
});

export const { bookSlot, cancelBooking } = parkingSlice.actions;
export default parkingSlice.reducer;
