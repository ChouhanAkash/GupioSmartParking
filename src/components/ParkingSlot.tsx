import React from 'react';
import { Pressable, Text } from 'react-native';
import type { ParkingSlot as PS } from '../types';
import styles from './styles/ParkingSlot.styles';

type Props = {
  slot: PS;
  onPress: (s: PS) => void;
};

export default function ParkingSlot({ slot, onPress }: Props) {
  const isBooked = slot.status === 'booked';
  return (
    <Pressable onPress={() => !isBooked && onPress(slot)} style={({ pressed }) => [
      styles.box,
      isBooked ? styles.booked : styles.available,
      pressed ? { opacity: 0.8 } : {}
    ]}>
      <Text style={styles.txt}>{slot.id}</Text>
    </Pressable>
  );
}
