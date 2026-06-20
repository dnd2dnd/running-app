import {
  calcDistanceMeters,
  calcEstimatedMinutes,
  formatDistance,
  formatDuration,
} from '../../src/utils/geo';

describe('calcDistanceMeters', () => {
  it('좌표가 1개 이하이면 0을 반환한다', () => {
    expect(calcDistanceMeters([])).toBe(0);
    expect(calcDistanceMeters([{ lat: 37.5, lng: 127.0 }])).toBe(0);
  });

  it('동일 좌표 두 개이면 0을 반환한다', () => {
    const c = { lat: 37.5, lng: 127.0 };
    expect(calcDistanceMeters([c, c])).toBe(0);
  });

  it('서울 광화문 → 서울역 약 1.5km를 계산한다', () => {
    const gwanghwamun = { lat: 37.5757, lng: 126.9769 };
    const seoulStation = { lat: 37.5547, lng: 126.9706 };
    const dist = calcDistanceMeters([gwanghwamun, seoulStation]);
    // 실제 직선 거리 약 2.4km → 오차 범위 넉넉하게
    expect(dist).toBeGreaterThan(1500);
    expect(dist).toBeLessThan(3500);
  });
});

describe('calcEstimatedMinutes', () => {
  it('1km = 6분을 반환한다', () => {
    expect(calcEstimatedMinutes(1000)).toBe(6);
  });

  it('5km = 30분을 반환한다', () => {
    expect(calcEstimatedMinutes(5000)).toBe(30);
  });

  it('0m = 0분을 반환한다', () => {
    expect(calcEstimatedMinutes(0)).toBe(0);
  });
});

describe('formatDistance', () => {
  it('1000m 미만은 m 단위로 표시한다', () => {
    expect(formatDistance(500)).toBe('500m');
  });

  it('1000m 이상은 km 단위로 표시한다', () => {
    expect(formatDistance(1500)).toBe('1.50km');
  });
});

describe('formatDuration', () => {
  it('60분 미만은 분으로 표시한다', () => {
    expect(formatDuration(30)).toBe('30분');
  });

  it('60분은 1시간으로 표시한다', () => {
    expect(formatDuration(60)).toBe('1시간');
  });

  it('90분은 1시간 30분으로 표시한다', () => {
    expect(formatDuration(90)).toBe('1시간 30분');
  });
});
