import { coordsToSvg } from '../../src/utils/exportSvg';

const sampleCoords = [
  { lat: 37.5757, lng: 126.9769 },
  { lat: 37.5700, lng: 126.9730 },
  { lat: 37.5547, lng: 126.9706 },
];

describe('coordsToSvg', () => {
  it('좌표가 1개 이하이면 빈 문자열을 반환한다', () => {
    expect(coordsToSvg([])).toBe('');
    expect(coordsToSvg([{ lat: 37.5, lng: 127.0 }])).toBe('');
  });

  it('SVG 태그를 반환한다', () => {
    const svg = coordsToSvg(sampleCoords);
    expect(svg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain('</svg>');
  });

  it('polyline 태그를 포함한다', () => {
    const svg = coordsToSvg(sampleCoords);
    expect(svg).toContain('<polyline');
    expect(svg).toContain('points=');
  });

  it('시작점(초록)과 종료점(빨강) 원을 포함한다', () => {
    const svg = coordsToSvg(sampleCoords);
    expect(svg).toContain('fill="#4CAF50"');
    expect(svg).toContain('fill="#F44336"');
  });

  it('기본 size 500으로 viewBox를 설정한다', () => {
    const svg = coordsToSvg(sampleCoords);
    expect(svg).toContain('viewBox="0 0 500 500"');
  });

  it('커스텀 size를 적용한다', () => {
    const svg = coordsToSvg(sampleCoords, 800);
    expect(svg).toContain('viewBox="0 0 800 800"');
  });

  it('동일 좌표 두 개에서도 에러 없이 동작한다', () => {
    const c = { lat: 37.5, lng: 127.0 };
    expect(() => coordsToSvg([c, c])).not.toThrow();
  });
});
