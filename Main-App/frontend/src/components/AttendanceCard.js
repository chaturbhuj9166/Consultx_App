import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../utils/theme';
import { formatTime } from '../utils/date';

export default function AttendanceCard({ item }) {
  const complete = item.status === 'Completed';

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.details}>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.meta}>In {formatTime(item.punchInTime)} | Out {formatTime(item.punchOutTime)}</Text>
        </View>
        <View style={[styles.badge, complete ? styles.complete : styles.active]}>
          <Text style={styles.badgeText}>{complete ? 'Completed' : 'Active'}</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.hours}>{item.totalHours ? `${item.totalHours}h` : 'In progress'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12
  },
  details: {
    flex: 1
  },
  date: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800'
  },
  meta: {
    color: colors.muted,
    marginTop: 6
  },
  badge: {
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 10
  },
  complete: {
    backgroundColor: 'rgba(34, 197, 94, 0.16)'
  },
  active: {
    backgroundColor: 'rgba(245, 158, 11, 0.16)'
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800'
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: 14,
    paddingTop: 12
  },
  hours: {
    color: colors.accent,
    fontWeight: '900',
    fontSize: 18
  }
});
