import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1220', padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greet: { color: '#fff', fontSize: 20, fontWeight: '800' },
  logout: { color: '#fda4af' },
  stats: { flexDirection: 'row', marginTop: 12, gap: 12 },
  statBox: { flex: 1, backgroundColor: '#111827', padding: 12, borderRadius: 12, marginRight: 8 },
  statLabel: { color: '#94a3b8' },
  statValue: { color: '#fff', fontSize: 22, fontWeight: '800' }
});
