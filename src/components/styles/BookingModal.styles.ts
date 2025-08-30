import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  modal: { width: '90%', backgroundColor: '#0b1220', padding: 16, borderRadius: 12 },
  title: { color: '#fff', fontWeight: '700', fontSize: 18 },
  status: { color: '#cbd5e1', marginTop: 8 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  btn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, marginLeft: 8 },
  confirm: { backgroundColor: '#16a34a' },
  close: { backgroundColor: '#334155' },
  btnTxt: { color: '#fff', fontWeight: '700' }
});
