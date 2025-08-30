export type Section = 'US' | 'LS' | 'B3';

export type SlotStatus = 'available' | 'booked';

export type ParkingSlot = {
  id: string;
  section: Section;
  status: SlotStatus;
  bookedBy?: string;
  bookedAt?: string;
};

export type ActiveBooking = {
  slotId: string;
  bookedBy: string;
  bookedAt: string;
};
