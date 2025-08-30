import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface ActiveBookingCardProps {
  bookingId: string;
  vehicle: string;
  slot: string;
  startTime: string;
  endTime: string;
  onCancel?: () => void;
}

const ActiveBookingCard: React.FC<ActiveBookingCardProps> = ({
  bookingId,
  vehicle,
  slot,
  startTime,
  endTime,
  onCancel,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Booking ID: {bookingId}</Text>
      <Text style={styles.text}>Vehicle: {vehicle}</Text>
      <Text style={styles.text}>Slot: {slot}</Text>
      <Text style={styles.text}>Start: {startTime}</Text>
      <Text style={styles.text}>End: {endTime}</Text>

      {onCancel && (
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel Booking</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
    color: "#555",
  },
  cancelBtn: {
    marginTop: 10,
    backgroundColor: "#ff4444",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default ActiveBookingCard;
