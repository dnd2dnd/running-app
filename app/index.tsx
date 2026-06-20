import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

// TODO: 루트 목록 화면으로 확장 (useRouteStorage 연동, 카드 목록 표시)
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>나의 러닝 루트</Text>
      <Text style={styles.subtitle}>지도에서 루트를 그려 저장하세요</Text>

      <TouchableOpacity style={styles.createBtn} onPress={() => router.push('/route/create')}>
        <Text style={styles.createBtnText}>+ 새 루트 만들기</Text>
      </TouchableOpacity>

      {/* TODO: 저장된 루트 목록 */}
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>저장된 루트가 없습니다</Text>
        <Text style={styles.emptyHint}>위 버튼을 눌러 첫 루트를 만들어보세요!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
    marginBottom: 24,
  },
  createBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  createBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 13,
    color: '#ccc',
  },
});
