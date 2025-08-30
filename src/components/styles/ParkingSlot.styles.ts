import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  box: {
    width: 72,
    height: 52,
    borderRadius: 10,
    margin: 6,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2
  },
  available: { backgroundColor: '#16a34a' },
  booked: { backgroundColor: '#ef4444' },
  txt: { color: '#fff', fontWeight: '700' }
});
