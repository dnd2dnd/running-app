import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// TODO: 루트 상세/편집 화면 구현
// - useRouteStorage로 id에 해당하는 루트 불러오기
// - 지도에 루트 표시
// - 편집/삭제 기능
export default function RouteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>루트 상세 (준비 중)</Text>
      <Text style={styles.id}>ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  text: {
    fontSize: 18,
    color: '#888',
    marginBottom: 8,
  },
  id: {
    fontSize: 12,
    color: '#ccc',
  },
});
