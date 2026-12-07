# 포트폴리오 자세한 규칙

> `CLAUDE.md` 가 가리키는 자세한 법이다. 그 일을 하기 전에 해당 절을 읽는다.
> 결정의 까닭과 시행착오는 [`DESIGN.md`](DESIGN.md) 에 있다.

---

## 1. 구조

### 1.1 폴더

```
src/
  pages/main/
    section/            home · profile · career · project · skill  (각 섹션 = #s_xxx)
    components/         console · countup · devops(∞ 다이어그램)
  pages/space/
    section/home.tsx    로딩 화면 + ThreeSpace 마운트
    components/         SpaceLoading · TwinkleBadge
    three/              3D 월드. index.tsx 가 오케스트레이터이고 나머지는 전부
                        {create*() → {update(time|delta), dispose()}} 형태의 모듈:
                        sky · starfield · fireflies · entrances · city ·
                        ground-repair · astronaut · character · camera-rig ·
                        keyboard · assets(모델 프로미스 캐시) · hud.tsx
  components/           페이지 두 곳 이상이 쓰는 것만: layout/ · logo · language ·
                        modal · project
  pages/files/          /files: 키로 여는 문서함. FileVault 가 WebCrypto 로 브라우저 안에서 푼다
  data/
    files.ts            /files 의 목록. 이름·설명만. 크기·날짜는 assets/sealed/manifest.json
    i18n.ts             UI 문자열 카탈로그 (ko / en)
    config.tsx          프로필 · 사이트 메타
    career.tsx  project.tsx  link.tsx
  assets/css/
    style.css           토큰 + 전체 스타일 (단일 출처)
    dark.css            body[data-theme="dark"] 토큰 덮어쓰기
    mobile.css          미디어 쿼리 (1200 / 900 / 767 / 480)
    transition.css
  store/slice/          redux: offset · language · drawer · modal · loading
  utils/crypto.ts       봉한 파일을 여는 쪽. 컨테이너 꼴은 scripts/encrypt-files.mjs 와 한 벌
  assets/pdf/           PDF 원본. **git 밖**(.gitignore). 공개 저장소라 원본을 올리면 암호화가 뜻이 없다
  assets/sealed/        봉한 .enc + manifest.json. 이것만 추적되고 dist/sealed/ 로 나간다
```

### 1.2 경로 별칭

- `@Components` `@Layout` `@Pages` `@Data` `@Store` `@Style` `@Utils` `@Images`
- `webpack.config.js` 와 `tsconfig.json` 양쪽에 정의한다. 하나만 고치면 안 된다.

---

## 2. Space 3D 월드

### 2.1 모듈은 팩토리다

- `pages/space/three/` 의 모듈은 씬 그래프에 제 오브젝트를 더하고 `update`/`dispose` 를 돌려주는 팩토리다.
- render 루프(`index.tsx`)는 프레임마다 그 `update` 만 부른다.
- 새 요소를 넣을 때도 루프를 건드리지 않고 모듈을 하나 더 만든다.

### 2.2 모델은 `assets.ts` 를 통해서만 로드한다

- 완성된 씬이 아니라 로딩 *프로미스*를 캐시한다.
- 같은 GLTF 를 동시에 두 번 파싱하면 `THREE.Cache` 를 두고 경쟁하다 진 쪽 텍스처가 빈 채로 남아 밤하늘이 통째로 검게 나온다.

### 2.3 실제 광원(PointLight)을 늘리지 않는다

- forward 렌더러라 조명 하나가 130만 삼각형 도시 전체의 프래그먼트 비용에 곱해진다.
- «불빛이 많아 보이는» 연출은 additive 스프라이트(`fireflies.ts`)로 한다.

---

## 3. 문서함

### 3.1 봉한 채 싣는다

PDF 는 **암호화된 채** 저장소와 배포물에 실린다.
- 열쇠는 비밀구절 하나(`.files-key`, ignore)다.
- 페이지에서 사람이 넣으면 브라우저 안에서 PBKDF2 → AES-256-GCM 으로 푼다.
- 서버도, 키가 가는 곳도 없다.

### 3.2 원본과 봉한 것

1. 원본은 `src/assets/pdf/` 에 두고 **커밋하지 않는다**. 저장소가 공개라 원본이 올라가면 봉한 것이 뜻이 없다.
2. PDF 를 바꾸면 `node scripts/encrypt-files.mjs` 를 돌려 `.enc` 와 `manifest.json` 을 갱신하고 그것을 커밋한다. 원본이 그 맥에 없는 파일은 봉한 것과 목록의 줄을 그대로 둔다.
3. 새 PDF 는 `data/files.ts` 에 이름 · 설명 한 줄을 더한다.
4. 키를 바꾸면 `.files-key` 를 고치고 원본을 모두 모아 전부 다시 봉한다. 한 키로 전부 연다(Founder 결정).
5. 컨테이너 꼴(`TWKF` 머리 37바이트)은 스크립트와 `utils/crypto.ts` 가 한 벌이다. 한쪽만 고치지 않는다.

### 3.3 입구

- 이 페이지는 `noindex` 다.
- 메뉴의 Files 가 유일한 입구다.

### 3.4 배포물에 라우트와 같은 이름의 폴더를 두지 않는다

- `dist/files/` 가 있으면 `/files` 를 가린다. Pages 가 `/files/` 로 301 보내고, 상대 경로 번들이 그 아래서 404 가 나 화면이 검게 선다.
- 로컬 `serve -s` 는 301 을 하지 않아 못 잡는다.
- 그래서 봉한 파일은 `sealed/` 에 살고 `publicPath` 는 `/` 다.

---

## 4. 손대기 전에 알아야 할 것

### 4.1 헤더

- `scrollY > 0` 일 때만 유리판이 깔린다.
- 판이 없는 동안에는 어두운 히어로 위에 글자가 놓이므로 `.header:not(.scrolled)` 에서 전경색을 밝은 톤으로 뒤집는다.
- 이 뒤집기는 라이트 테마에도 적용된다. 히어로가 어둡다는 사실은 테마와 무관하다.
- 규칙 표와 주의할 점은 [`DESIGN.md`](DESIGN.md) 1장.

### 4.2 번들 크기

- `main` 481 KiB 로 webpack 권장치를 넘는다(경고 2건).
- 큰 덩이는 MUI 와 three-mesh-bvh 이며 의도된 상태다.
- 새로 경고가 늘었다면 확인이 필요하다.

### 4.3 DevOps ∞ 다이어그램

- 자리는 `pages/main/components/devops` 다.
- 건드리기 전에 [`DESIGN.md`](DESIGN.md) 5장을 읽는다. 함정(정원 두 개 · 교차 밴드 · 캡 보정 · `4s + 3g = L` · `textPath` · 재서 쓰는 좌표)이 거기 있다.
