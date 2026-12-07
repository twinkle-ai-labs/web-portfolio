# 포트폴리오 작업 지침

> 루트 지침(`../../CLAUDE.md`)을 따르고, 여기에는 이 저장소에서 늘 지킬 것만 적는다.
> 자세한 법은 [`docs/rules.md`](docs/rules.md) 에 있고, 그 일을 하기 전에 해당 절을 읽는다(4. 먼저 읽을 것).

---

## 1. 무엇인가

### 1.1 포트폴리오 사이트

김희정(Twinkle) 포트폴리오 사이트다.
- React + TypeScript + webpack 이다.
- GitHub Pages 로 배포한다.
- 프로젝트의 데모는 `demos/<이름>/` 에 제 빌드로 둔다. 사이트 빌드(`src/`)는 이 폴더를 읽지 않는다: `demos/orda-stamp/`(오르다 스탬프, Vite).

### 1.2 머지가 곧 배포다

`master` 에 push 되면 `.github/workflows/cicd.yml` 이 빌드 후 `gh-pages` 브랜치로 배포한다.
- **머지 = 즉시 실서비스 반영**이다.
- `master` 로 직접 push 하지 않는다. 브랜치를 따서 PR 로 올린다.

---

## 2. 명령

1. `npm start`: 개발 서버(webpack-dev-server, 9000 포트)
2. `npm run build`: 프로덕션 번들 → `dist/`
3. `npx tsc --noEmit`: 타입 검사
4. `node scripts/encrypt-files.mjs`: `src/assets/pdf/*.pdf` 를 봉해 `src/assets/sealed/` 에 둔다(키는 `.files-key`).

고친 뒤에는 이렇게 확인한다.
- 테스트 러너는 설정만 있고 실제 테스트는 없다. `npx tsc --noEmit` 과 `npm run build` 로 확인한다.
- 빌드 경고 2건(`main` 481 KiB, webpack 권장치 초과)은 의도된 것이다. 새로 경고가 늘었다면 확인한다(«번들 크기»).

---

## 3. 늘 지킬 것

### 3.1 컴포넌트는 쓰는 자리에 둔다

- 한 페이지에서만 쓰는 컴포넌트는 `pages/<page>/components/` 에 둔다.
- `components/` 최상위는 **두 페이지 이상이 실제로 import 하는 것**만 남긴다.
- 한데 몰아 두면 아무도 안 쓰는 컴포넌트가 섞여 있어도 티가 나지 않는다.

### 3.2 경로 별칭은 두 곳이 한 벌이다

- 별칭: `@Components` `@Layout` `@Pages` `@Data` `@Store` `@Style` `@Utils` `@Images`
- `webpack.config.js` 와 `tsconfig.json` 양쪽에 정의한다. 하나만 고치지 않는다.

### 3.3 Space 3D 는 모듈을 하나 더 만든다

- 새 요소를 넣을 때도 render 루프(`index.tsx`)를 건드리지 않고 모듈을 하나 더 만든다.
- **모델은 `assets.ts` 를 통해서만 로드한다.**
- **실제 광원(PointLight)을 늘리지 않는다.** «불빛이 많아 보이는» 연출은 additive 스프라이트(`fireflies.ts`)로 한다.
- 까닭은 «Space 3D 월드».

### 3.4 CSS 는 `clamp()` 와 토큰으로 쓴다

- **크기 · 여백은 `clamp()`, 미디어 쿼리는 레이아웃 구조를 바꿀 때만** 쓴다. 브레이크포인트에서 고정값을 갈아 끼우면 폭에 따라 값이 계단식으로 튀어 반응형처럼 보이지 않는다.
- 색 · 반경 · 간격은 `:root` 토큰을 쓰고 값을 직접 적지 않는다. 다크 테마가 `dark.css` 의 토큰 덮어쓰기로 서기 때문이다.
- `.section > *` 가 직계 자식에 콘텐츠 폭과 `margin: auto` 를 강제한다. 좌측 정렬 머리글은 `.section-head` 처럼 한 겹 감싼다.

### 3.5 주석은 한국어로, 왜를 적는다

- 한국어로, **무엇이 아니라 왜**를 적는다.
- 좌표 계산이나 캡 보정처럼 "이 숫자가 왜 이 값인지" 코드만 봐서는 알 수 없는 곳에 남긴다.

### 3.6 i18n 은 인터페이스부터 더한다

- 새 문자열은 `ITranslations` 인터페이스 → `ko` → `en` 순으로 더한다. 인터페이스에 먼저 넣어야 한쪽 언어 누락이 타입 에러로 잡힌다.
- 사람 이름 · 회사명 같은 고유 데이터는 `config.tsx` 에서 가져오고 i18n 에 중복해 적지 않는다.

### 3.7 문서함의 PDF 원본은 커밋하지 않는다

- 원본은 `src/assets/pdf/` 에 두고 **커밋하지 않는다**. 저장소가 공개라 원본이 올라가면 봉한 것이 뜻이 없다.
- PDF 를 바꾸면 `node scripts/encrypt-files.mjs` 를 돌려 `.enc` 와 `manifest.json` 을 갱신하고 그것을 커밋한다.
- 나머지 법은 «문서함».

### 3.8 라이트 테마를 확인했다고 말하지 않는다

- `template/index.html` 에 `data-theme="dark"` 가 고정되어 있어 **라이트 테마는 실제로 렌더되지 않는다**.
- 라이트 토큰은 방어적으로만 유지 중이며 검증되지 않았다. 확인했다고 말하지 않는다.

### 3.9 폭을 바꿔 가며 본다

- 브라우저 미리보기로 확인할 때는 `375`(모바일) · `768`(태블릿) · `1280`(데스크톱)으로 본다.
- `.section` 이 `overflow: hidden` 이라 가로 넘침이 스크롤 대신 잘려 나간다.
- 그래서 `document.documentElement.scrollWidth` 만으로는 넘침을 잡을 수 없다.

---

## 4. 먼저 읽을 것

[`docs/rules.md`](docs/rules.md) 의 절과 함께 볼 문서다.

1. 폴더 · 파일이 어디 사나: «구조»
2. 3D 월드(`pages/space/three/`): «Space 3D 월드»
3. 키로 여는 문서함(`/files`): «문서함»
4. 헤더 · 번들 크기: «손대기 전에 알아야 할 것»
5. 헤더 · 반응형 · 섹션 머리글 · 토큰 · i18n 의 까닭: [`docs/DESIGN.md`](docs/DESIGN.md)
6. DevOps ∞ 다이어그램(`pages/main/components/devops`): 건드리기 전에 [`docs/DESIGN.md`](docs/DESIGN.md) 5장. 함정이 있다.
7. 콘텐츠 · 성과의 근거: [`docs/content-plan.md`](docs/content-plan.md)
8. 검색 · 메타데이터: [`docs/seo.md`](docs/seo.md)
