import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  isDrawing: boolean;
  hasPoints: boolean;
  onToggleDrawing: () => void;
  onUndo: () => void;
  onClear: () => void;
};

export function DrawingToolbar({ isDrawing, hasPoints, onToggleDrawing, onUndo, onClear }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.btn, isDrawing ? styles.btnActive : styles.btnDefault]}
        onPress={onToggleDrawing}
      >
        <Text style={styles.btnText}>{isDrawing ? '✏️ 그리는 중' : '✏️ 그리기'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnDefault, !hasPoints && styles.btnDisabled]}
        onPress={onUndo}
        disabled={!hasPoints}
      >
        <Text style={styles.btnText}>↩ 되돌리기</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnDanger, !hasPoints && styles.btnDisabled]}
        onPress={onClear}
        disabled={!hasPoints}
      >
        <Text style={styles.btnText}>🗑 초기화</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDefault: {
    backgroundColor: '#f0f0f0',
  },
  btnActive: {
    backgroundColor: '#FF6B35',
  },
  btnDanger: {
    backgroundColor: '#ffeaea',
  },
  btnDisabled: {
    opacity: 0.4,
  },
  btnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
});
