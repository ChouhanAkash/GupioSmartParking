import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { verifyOtp } from '../store/slices/authSlice';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import Toast from 'react-native-toast-message';
import styles from './OtpScreen.styles';

export default function OtpScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    if (!/^\d{6}$/.test(otp)) {
      Toast.show({ type: 'error', text1: 'OTP must be 6 digits' });
      return;
    }
    dispatch(verifyOtp({ entered: otp }));
    Toast.show({ type: 'success', text1: 'Verified (mock)' });
    navigation.replace('Dashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Enter 6-digit OTP</Text>
      <CustomInput value={otp} onChangeText={setOtp} placeholder="------" keyboardType="numeric" />
      <CustomButton title="Verify & Continue" onPress={handleVerify} />
    </View>
  );
}
