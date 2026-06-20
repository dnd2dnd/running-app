import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import type { Coordinate } from '@/types/route';
import { coordsToSvg } from '@/utils/exportSvg';
import { coordsToGpx } from '@/utils/exportGpx';

type Props = {
  coordinates: Coordinate[];
  routeName: string;
};

export function ExportButtons({ coordinates, routeName }: Props) {
  const [isExporting, setIsExporting] = useState(false);
  const disabled = coordinates.length < 2 || isExporting;

  async function exportFile(
    content: string,
    filename: string,
    mimeType: string,
  ) {
    setIsExporting(true);
    try {
      const file = new File(Paths.cache, filename);
      file.write(content);
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        Alert.alert('공유 불가', '이 기기에서는 파일 공유를 지원하지 않습니다.');
        return;
      }
      await Sharing.shareAsync(file.uri, { mimeType, dialogTitle: `${routeName} 내보내기` });
    } catch {
      Alert.alert('내보내기 실패', '파일 생성 중 오류가 발생했습니다.');
    } finally {
      setIsExporting(false);
    }
  }

  function handleSvg() {
    const svg = coordsToSvg(coordinates);
    exportFile(svg, `${routeName}.svg`, 'image/svg+xml');
  }

  function handleGpx() {
    const gpx = coordsToGpx(coordinates, routeName);
    exportFile(gpx, `${routeName}.gpx`, 'application/gpx+xml');
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.btn, disabled && styles.btnDisabled]}
        onPress={handleSvg}
        disabled={disabled}
      >
        <Text style={styles.btnText}>SVG 저장</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, disabled && styles.btnDisabled]}
        onPress={handleGpx}
        disabled={disabled}
      >
        <Text style={styles.btnText}>GPX 저장</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
  },
  btnDisabled: {
    backgroundColor: '#ccc',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
