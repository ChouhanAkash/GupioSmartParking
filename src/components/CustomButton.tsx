import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from './styles/CustomButton.styles';

type Props = {
  title: string;
  onPress?: () => void;
  bg?: string;
};

export default function CustomButton({ title, onPress, bg }: Props): JSX.Element {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, bg ? { backgroundColor: bg } : {}]}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}
