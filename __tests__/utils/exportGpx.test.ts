import { coordsToGpx } from '../../src/utils/exportGpx';

const sampleCoords = [
  { lat: 37.5757, lng: 126.9769 },
  { lat: 37.5700, lng: 126.9730 },
  { lat: 37.5547, lng: 126.9706 },
];

describe('coordsToGpx', () => {
  it('GPX 1.1 헤더를 포함한다', () => {
    const gpx = coordsToGpx(sampleCoords, '테스트 루트');
    expect(gpx).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(gpx).toContain('<gpx version="1.1"');
  });

  it('루트 이름을 포함한다', () => {
    const gpx = coordsToGpx(sampleCoords, '광화문 루트');
    expect(gpx).toContain('<name>광화문 루트</name>');
  });

  it('모든 좌표를 trkpt 태그로 포함한다', () => {
    const gpx = coordsToGpx(sampleCoords, '테스트');
    expect(gpx).toContain('lat="37.5757000" lon="126.9769000"');
    expect(gpx).toContain('lat="37.5700000" lon="126.9730000"');
    expect(gpx).toContain('lat="37.5547000" lon="126.9706000"');
  });

  it('XML 특수문자를 이스케이프한다', () => {
    const gpx = coordsToGpx(sampleCoords, '<Test & "Route">');
    expect(gpx).toContain('&lt;Test &amp; &quot;Route&quot;&gt;');
    expect(gpx).not.toContain('<Test');
  });

  it('좌표가 없어도 유효한 GPX 구조를 반환한다', () => {
    const gpx = coordsToGpx([], '빈 루트');
    expect(gpx).toContain('<trkseg>');
    expect(gpx).toContain('</trkseg>');
  });
});
