import { useCallback, useEffect, useState } from 'react';
import { Alert, RefreshControl, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import Screen from '../components/Screen';
import { useAuth } from '../context/AuthContext';
import { getAttendanceHistory, punchInRequest, punchOutRequest } from '../services/attendanceService';
import { getApiErrorMessage } from '../utils/apiError';
import { colors, shadow } from '../utils/theme';
import { currentMonthYear, dateKey, formatTime } from '../utils/date';

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [now, setNow] = useState(new Date());
  const [todayRecord, setTodayRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [screenError, setScreenError] = useState('');

  const loadToday = useCallback(async () => {
    const records = await getAttendanceHistory(currentMonthYear());
    const today = records.find((record) => record.date === dateKey());
    setTodayRecord(today || null);
    setScreenError('');
  }, []);

  useEffect(() => {
    loadToday().catch((error) => setScreenError(getApiErrorMessage(error)));
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [loadToday]);

  const refresh = async () => {
    setRefreshing(true);
    try {
      await loadToday();
    } catch (error) {
      setScreenError(getApiErrorMessage(error));
    } finally {
      setRefreshing(false);
    }
  };

  const punchIn = async () => {
    setLoading(true);
    try {
      const data = await punchInRequest();
      setTodayRecord(data.attendance);
      Alert.alert('Success', data.message);
    } catch (error) {
      Alert.alert('Punch in failed', getApiErrorMessage(error));
      await loadToday().catch(() => {});
    } finally {
      setLoading(false);
    }
  };

  const punchOut = async () => {
    setLoading(true);
    try {
      const data = await punchOutRequest();
      setTodayRecord(data.attendance);
      Alert.alert('Success', `${data.message}. Total hours: ${data.attendance.totalHours}`);
    } catch (error) {
      Alert.alert('Punch out failed', getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const punchedIn = Boolean(todayRecord);
  const completed = todayRecord?.status === 'Completed';

  return (
    <Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.accent} />}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Welcome back</Text>
          <Text style={styles.name}>{user?.displayName || user?.username}</Text>
        </View>
        <AppButton title="Logout" variant="ghost" onPress={logout} style={styles.logout} />
      </View>

      {screenError ? <Text style={styles.errorText}>{screenError}</Text> : null}

      <View style={styles.clockCard}>
        <Text style={styles.time}>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</Text>
        <Text style={styles.date}>{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Today Status</Text>
        <Text style={[styles.status, completed ? styles.done : styles.active]}>
          {todayRecord?.status || 'Ready to Punch In'}
        </Text>
        <View style={styles.metrics}>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>Punch In</Text>
            <Text style={styles.metricValue}>{formatTime(todayRecord?.punchInTime)}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>Punch Out</Text>
            <Text style={styles.metricValue}>{formatTime(todayRecord?.punchOutTime)}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>Hours</Text>
            <Text style={styles.metricValue}>{todayRecord?.totalHours || '0.00'}</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <AppButton title="Punch In" onPress={punchIn} loading={loading && !punchedIn} disabled={punchedIn} style={styles.actionButton} />
        <AppButton title="Punch Out" variant="danger" onPress={punchOut} loading={loading && punchedIn && !completed} disabled={!punchedIn || completed} style={styles.actionButton} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24
  },
  eyebrow: {
    color: colors.muted,
    fontWeight: '700'
  },
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 4
  },
  logout: {
    minHeight: 44,
    paddingHorizontal: 16
  },
  errorText: {
    color: colors.warning,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 14
  },
  clockCard: {
    backgroundColor: colors.panel,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 22,
    marginBottom: 16,
    ...shadow
  },
  time: {
    color: colors.text,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 0
  },
  date: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 8
  },
  statusCard: {
    backgroundColor: colors.panel,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 18
  },
  statusLabel: {
    color: colors.muted,
    fontWeight: '800'
  },
  status: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 8
  },
  active: {
    color: colors.warning
  },
  done: {
    color: colors.success
  },
  metrics: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18
  },
  metric: {
    flex: 1,
    backgroundColor: colors.panelSoft,
    borderRadius: 16,
    padding: 12
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800'
  },
  metricValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 8
  },
  actions: {
    gap: 14
  },
  actionButton: {
    minHeight: 72,
    borderRadius: 22
  }
});
