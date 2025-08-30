import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { sendOtp } from '../store/slices/authSlice';
import type { RootState } from '../store';
import Toast from 'react-native-toast-message';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import styles from './LoginScreen.styles';
import { loginSchema } from '../utils/validators';

export default function LoginScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const auth = useSelector((s: RootState) => s.auth);

  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');

  const handleSendOtp = () => {
    const parsed = loginSchema.safeParse({ employeeId, password });
    if (!parsed.success) {
      Toast.show({ type: 'error', text1: parsed.error.issues[0].message });
      return;
    }
    dispatch(sendOtp({ employeeId }));
    Toast.show({ type: 'success', text1: 'OTP sent (mock)' , text2: `OTP: ${auth.generatedOtp ?? '(check state)'} `});
    navigation.navigate('OTP');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gupio Smart Parking Services</Text>
      <CustomInput value={employeeId} onChangeText={setEmployeeId} placeholder="Employee ID" />
      <CustomInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
      <CustomButton title="Send OTP" onPress={handleSendOtp} />
      <Text style={styles.forgot}>Forgot Password?</Text>
    </View>
  );
}
