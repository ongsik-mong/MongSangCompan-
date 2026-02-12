# Cloudflare Pages에 배포하기

프로젝트 **전체 폴더를 그대로** 올리면 안 됩니다.  
**빌드한 결과물(`out` 폴더)** 만 올려야 합니다.

---

## 1단계: 정적 빌드 (로컬에서 한 번 실행)

프로젝트 폴더에서 터미널 열고:

```bash
cd D:\project\MongSangCompany
npm run build
```

끝나면 프로젝트 안에 **`out`** 폴더가 생깁니다.  
이 **`out` 폴더 안의 내용**이 실제로 올릴 파일입니다.

---

## 2단계: Cloudflare Pages에서 올리기

### 방법 A: Direct Upload (폴더 업로드)

1. **https://dash.cloudflare.com** 로그인
2. 왼쪽 메뉴 **Workers & Pages** → **Create** → **Pages** → **Upload assets** 선택
3. **Project name**에 예: `mongsang-company` 입력
4. **Select folder** 클릭 후 → **`D:\project\MongSangCompany\out` 폴더** 선택  
   (프로젝트 전체가 아니라 **반드시 `out` 폴더**를 선택)
5. **Deploy site** 클릭

곧 `https://mongsang-company.프로젝트이름.pages.dev` 같은 주소로 사이트가 열립니다.

### 방법 B: ZIP으로 올리기

1. **`out` 폴더 안의 파일만** 전부 선택해서 ZIP으로 압축  
   (폴더 이름 `out` 자체를 넣지 말고, 그 **안에 있는** index.html, _next 폴더 등만 넣기)
2. Cloudflare Pages → **Create** → **Pages** → **Upload assets**
3. **Select from computer**에서 방금 만든 ZIP 선택
4. **Deploy site** 클릭

---

## 3단계: 수정 후 다시 배포

코드나 이미지를 수정했으면:

1. 로컬에서 다시 **`npm run build`** 실행
2. Cloudflare Pages 대시보드 → 해당 프로젝트 → **Create deployment** (또는 **Deployments** 탭에서 새 배포)
3. 다시 **`out` 폴더** 선택해서 업로드

---

## 요약

| 올리면 안 됨 | 올려야 하는 것 |
|--------------|----------------|
| 프로젝트 전체 (MongSangCompany 폴더) | **`out` 폴더** 안의 내용만 |

- 먼저 **`npm run build`** → `out` 폴더 생성
- Cloudflare Pages **Select folder** → **`out`** 폴더 선택 후 배포

이미 `next.config.js`에 정적 내보내기(`output: 'export'`) 설정해 두었으니, 위 순서대로 하면 됩니다.
