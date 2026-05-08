import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import AttendanceCard from '../components/AttendanceCard';
import Screen from '../components/Screen';
import { getAttendanceHistory } from '../services/attendanceService';
import { getApiErrorMessage } from '../utils/apiError';
import { colors } from '../utils/theme';
import { currentMonthYear } from '../utils/date';

export default function HistoryScreen() {
  const [{ month, year }] = useState(currentMonthYear());
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const loadHistory = useCallback(async () => {
    const data = await getAttendanceHistory({ month, year });
    setRecords(data);
    setErrorMessage('');
  }, [month, year]);

  useEffect(() => {
    loadHistory()
      .catch((error) => {
        const message = getApiErrorMessage(error, 'Unable to load attendance history.');
        setErrorMessage(message);
        Alert.alert('History unavailable', message);
      })
      .finally(() => setLoading(false));
  }, [loadHistory]);

  const refresh = async () => {
    setRefreshing(true);
    try {
      await loadHistory();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Unable to refresh attendance history.'));
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Screen scroll={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Monthly Attendance</Text>
        <Text style={styles.subtitle}>
          {new Date(year, month - 1).toLocaleDateString([], { month: 'long', year: 'numeric' })}
        </Text>
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.accent} />
          </View>
        ) : (
          <FlatList
            data={records}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <AttendanceCard item={item} />}
            contentContainerStyle={records.length ? styles.list : styles.emptyList}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.accent} />}
            ListEmptyComponent={
              <View style={styles.empty}>
                <Text style={styles.emptyTitle}>No attendance yet</Text>
                <Text style={styles.emptyText}>Punch in from the dashboard to start this month's log.</Text>
              </View>
            }
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 6,
    marginBottom: 20
  },
  errorText: {
    color: colors.warning,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 14
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  list: {
    paddingBottom: 28
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center'
  },
  empty: {
    alignItems: 'center',
    backgroundColor: colors.panel,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900'
  },
  emptyText: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21
  }
});
