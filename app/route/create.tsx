import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { MapDrawer } from '@/components/MapDrawer';
import { RouteStats } from '@/components/RouteStats';
import { ExportButtons } from '@/components/ExportButtons';
import { useRouteDrawing } from '@/hooks/useRouteDrawing';
import { useRouteStorage } from '@/hooks/useRouteStorage';

export default function CreateRouteScreen() {
  const [routeName, setRouteName] = useState('');
  const { coordinates, isDrawing, distanceMeters, estimatedMinutes, toggleDrawing, addCoordinate, removeLastPoint, clearAll } =
    useRouteDrawing();
  const { saveRoute } = useRouteStorage();

  async function handleSave() {
    const name = routeName.trim();
    if (!name) {
      Alert.alert('이름 필요', '루트 이름을 입력해주세요.');
      return;
    }
    if (coordinates.length < 2) {
      Alert.alert('포인트 부족', '지도에 최소 2개 이상의 포인트를 찍어주세요.');
      return;
    }
    await saveRoute({
      id: crypto.randomUUID(),
      name,
      coordinates,
      distanceMeters,
      estimatedMinutes,
      createdAt: new Date().toISOString(),
    });
    Alert.alert('저장 완료', `"${name}" 루트가 저장되었습니다.`, [
      { text: '확인', onPress: () => router.back() },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* 루트 이름 입력 */}
      <View style={styles.nameBar}>
        <TextInput
          style={styles.nameInput}
          placeholder="루트 이름을 입력하세요"
          placeholderTextColor="#aaa"
          value={routeName}
          onChangeText={setRouteName}
          maxLength={40}
        />
        <TouchableOpacity
          style={[styles.saveBtn, coordinates.length < 2 && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={coordinates.length < 2}
        >
          <Text style={styles.saveBtnText}>저장</Text>
        </TouchableOpacity>
      </View>

      {/* 통계 */}
      <RouteStats
        distanceMeters={distanceMeters}
        estimatedMinutes={estimatedMinutes}
        pointCount={coordinates.length}
      />

      {/* 지도 + 드로잉 */}
      <MapDrawer
        coordinates={coordinates}
        isDrawing={isDrawing}
        onToggleDrawing={toggleDrawing}
        onAddCoordinate={addCoordinate}
        onUndo={removeLastPoint}
        onClear={clearAll}
      />

      {/* 내보내기 */}
      <ExportButtons coordinates={coordinates} routeName={routeName || '내 루트'} />

      {/* 그리기 힌트 */}
      {isDrawing && (
        <View style={styles.hint}>
          <Text style={styles.hintText}>지도를 탭하여 루트를 그리세요</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  nameBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    gap: 8,
  },
  nameInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  saveBtn: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  saveBtnDisabled: {
    backgroundColor: '#ccc',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  hint: {
    position: 'absolute',
    bottom: 160,
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  hintText: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    fontSize: 13,
  },
});
