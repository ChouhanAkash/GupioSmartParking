import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, Text, View } from 'react-native';
import type { ParkingSlot } from '../types';
import styles from './styles/BookingModal.styles';

type Props = {
  visible: boolean;
  slot: ParkingSlot | null;
  onClose: () => void;
  onConfirm: () => void;
};

export default function BookingModal({ visible, slot, onClose, onConfirm }: Props) {
  const slide = useRef(new Animated.Value(50)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true })
      ]).start();
    } else {
      slide.setValue(50);
      opacity.setValue(0);
    }
  }, [visible, slide, opacity]);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Animated.View style={[styles.modal, { transform: [{ translateY: slide }], opacity }]}>
          <Text style={styles.title}>{slot?.id}</Text>
          <Text style={styles.status}>Status: {slot?.status}</Text>
          <View style={styles.row}>
            <Pressable onPress={onConfirm} style={[styles.btn, styles.confirm]}>
              <Text style={styles.btnTxt}>Confirm</Text>
            </Pressable>
            <Pressable onPress={onClose} style={[styles.btn, styles.close]}>
              <Text style={styles.btnTxt}>Close</Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
