import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import styles from './styles/ConfirmDialog.styles';

type Props = {
  visible: boolean;
  text: string;
  onYes: () => void;
  onNo: () => void;
};

export default function ConfirmDialog({ visible, text, onYes, onNo }: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onNo}>
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.text}>{text}</Text>
          <View style={styles.row}>
            <Pressable style={[styles.btn, styles.yes]} onPress={onYes}><Text style={styles.btnTxt}>Yes</Text></Pressable>
            <Pressable style={[styles.btn, styles.no]} onPress={onNo}><Text style={styles.btnTxt}>No</Text></Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
