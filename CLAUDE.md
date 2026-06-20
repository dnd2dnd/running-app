# running-app

React Native + Expo 기반 러닝 루트 생성 앱.

## 빌드 & 실행

```bash
npm run start       # Expo 개발 서버 시작 (Expo Go 앱으로 확인)
npm run ios         # iOS 시뮬레이터
npm run android     # Android 에뮬레이터
```

## 검증 루프 (항상 3개 모두 통과해야 함)

```bash
npm run lint        # ESLint
npm run type-check  # TypeScript strict 검사
npm run test        # Jest 단위 테스트
```

## 디렉토리 구조

```
app/                # expo-router 라우트 (화면)
  _layout.tsx       # Stack navigator 루트
  index.tsx         # 홈 (루트 목록 - TODO)
  route/
    create.tsx      # 루트 생성 화면
    [id].tsx        # 루트 상세 (TODO)

src/
  types/route.ts    # 공유 타입 (RunningRoute, Coordinate)
  utils/geo.ts      # Haversine 거리/시간 계산
  utils/exportSvg.ts  # 좌표 → SVG 변환
  utils/exportGpx.ts  # 좌표 → GPX XML
  hooks/useRouteDrawing.ts   # 터치 → 좌표 배열
  hooks/useRouteStorage.ts   # AsyncStorage CRUD
  components/
    MapDrawer/      # 지도 + 드로잉 컨트롤
    RouteStats.tsx  # 거리/시간 카드
    ExportButtons.tsx # SVG/GPX 내보내기

__tests__/          # 유틸리티 단위 테스트
```

## 코딩 컨벤션

- 좌표는 항상 `Coordinate` 타입 (`{ lat, lng }`) 사용 — react-native-maps의 `{ latitude, longitude }`와 구분
- 모든 유틸리티 함수는 `__tests__/utils/` 에 테스트 필수
- `crypto.randomUUID()` 로 ID 생성
- `AsyncStorage` 키: `running_routes` (JSON 배열)

## TODO (미구현 기능)

- [ ] GPS 실시간 추적 (expo-location 백그라운드)
- [ ] 루트 목록 화면 (app/index.tsx 완성)
- [ ] 루트 상세/편집 (app/route/[id].tsx)
- [ ] Spring Boot 백엔드 연동
- [ ] 로그인 / 루트 공유
- [ ] 고도 정보 (GPX ele 태그)
