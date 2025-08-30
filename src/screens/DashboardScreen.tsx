import React from 'react';
import { View, Text, Pressable, SafeAreaView, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import ActiveBookingCard from '../components/ActiveBookingCard';
import CustomButton from '../components/CustomButton';
import styles from './DashboardScreen.styles';
import { TOTAL_SPOTS } from '../utils/constants';
import { RootState } from '../store';
import { cancelBooking } from '../store/slices/parkingSlice';

export default function DashboardScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const { availableCount, activeBookings } = useSelector(
    (s: RootState) => s.parking,
  );
  const { employeeName } = useSelector((s: RootState) => s.auth);

  const greet = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Good Morning' : h < 18 ? 'Good Afternoon' : 'Good Evening';
  })();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.row}>
        <Text style={styles.greet}>
          {greet}
          {employeeName ? `, ${employeeName}` : ''}
        </Text>
        <Pressable onPress={() => dispatch(logout())}>
          <Text style={styles.logout}>Logout</Text>
        </Pressable>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Spots</Text>
          <Text style={styles.statValue}>{TOTAL_SPOTS}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Available</Text>
          <Text style={styles.statValue}>{availableCount}</Text>
        </View>
      </View>

      <CustomButton
        title="Open Parking Layout"
        onPress={() => navigation.navigate('Parking')}
      />

      {/* Active Bookings List */}
      <FlatList
        data={activeBookings}
        keyExtractor={(item) => item.slotId.toString()}
        renderItem={({ item }) => (
          <ActiveBookingCard
            bookingId={item.slotId.toString()}
            vehicle={item.vehicle || 'Car'}
            slot={item.slotId.toString()}
            startTime={new Date(item.bookedAt).toLocaleTimeString()}
            endTime={
              item.endTime
                ? new Date(item.endTime).toLocaleTimeString()
                : 'Ongoing'
            }
            onCancel={() => dispatch(cancelBooking(item.slotId))}
          />
        )}
        contentContainerStyle={{ marginTop: 14 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No Active Bookings
          </Text>
        }
      />
    </SafeAreaView>
  );
}
