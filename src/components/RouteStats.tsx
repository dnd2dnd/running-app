import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatDistance, formatDuration } from '@/utils/geo';

type Props = {
  distanceMeters: number;
  estimatedMinutes: number;
  pointCount: number;
};

export function RouteStats({ distanceMeters, estimatedMinutes, pointCount }: Props) {
  return (
    <View style={styles.container}>
      <StatItem label="거리" value={formatDistance(distanceMeters)} />
      <View style={styles.divider} />
      <StatItem label="예상 시간" value={formatDuration(estimatedMinutes)} />
      <View style={styles.divider} />
      <StatItem label="포인트" value={`${pointCount}개`} />
    </View>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.item}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 4,
  },
  label: {
    fontSize: 11,
    color: '#888',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
});
