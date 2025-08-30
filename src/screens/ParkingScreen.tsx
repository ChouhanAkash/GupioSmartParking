import React, { useState, useEffect, useRef } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import ParkingSlot from '../components/ParkingSlot';
import BookingModal from '../components/BookingModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { bookSlot, cancelBooking } from '../store/slices/parkingSlice';
import Toast from 'react-native-toast-message';
import { nowISO } from '../utils/time';
import styles from './ParkingScreen.styles';

export default function ParkingScreen(): JSX.Element {
  const dispatch = useDispatch();
  const { slots, activeBookings } = useSelector((s: RootState) => s.parking);
  const { employeeName } = useSelector((s: RootState) => s.auth);

  const [selected, setSelected] = useState<typeof slots[0] | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState<string | null>(null);

  const inactivityTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    return () => {
      Object.values(inactivityTimers.current).forEach(clearTimeout);
    };
  }, []);

  const openModal = (slot: typeof slots[number]) => {
    setSelected(slot);
    setModalVisible(true);
  };

  const handleConfirm = () => {
    if (!selected) return;
    const iso = nowISO();
    dispatch(bookSlot({ slotId: selected.id, bookedBy: employeeName ?? 'User', nowISO: iso }));
    setModalVisible(false);
    Toast.show({ type: 'info', text1: 'Waiting…', text2: 'Thank you for your patience.' });

    // Demo inactivity: 10s
    const t = setTimeout(() => {
      setConfirmCancel(selected.id);
    }, 10000);
    inactivityTimers.current[selected.id] = t;
  };

  const handleCancelNow = (slotId: string) => {
    if (inactivityTimers.current[slotId]) {
      clearTimeout(inactivityTimers.current[slotId]);
      delete inactivityTimers.current[slotId];
    }
    dispatch(cancelBooking({ slotId }));
    Toast.show({ type: 'success', text1: 'Booking cancelled' });
    setConfirmCancel(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parking Layout</Text>
      <Text style={styles.legend}>Green = Available, Red = Booked</Text>

      <FlatList
        data={slots}
        keyExtractor={(item) => item.id}
        numColumns={4}
        renderItem={({ item }) => <ParkingSlot slot={item} onPress={openModal} />}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

      <BookingModal visible={modalVisible} slot={selected} onClose={() => setModalVisible(false)} onConfirm={handleConfirm} />

      <ConfirmDialog visible={!!confirmCancel} text={"You haven't parked your vehicle yet. Would you like to cancel this?"} onYes={() => confirmCancel && handleCancelNow(confirmCancel)} onNo={() => setConfirmCancel(null)} />

      <View style={{ marginTop: 12 }}>
        {activeBookings.map((b) => (
          <View key={b.slotId} style={{ marginBottom: 8 }}>
            <Text style={{ color: '#fff' }}>{b.slotId} — {new Date(b.bookedAt).toLocaleTimeString()}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
