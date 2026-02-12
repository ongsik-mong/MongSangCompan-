# Vercel로 몽상컴퍼니 배포하기 (GitHub 없이)

GitHub 없이 **지금 컴퓨터 폴더에서 바로** Vercel로 배포하는 방법입니다.

---

## 1단계: Vercel 가입 (한 번만)

1. 브라우저에서 **https://vercel.com** 접속
2. **Sign Up** 클릭
3. **Email**로 가입하거나, **Google / GitLab / Bitbucket** 중 하나로 로그인

(GitHub 선택 안 해도 됩니다.)

---

## 2단계: Vercel CLI 설치 (한 번만)

**명령 프롬프트(cmd)** 또는 **PowerShell**을 열고:

```bash
npm install -g vercel
```

끝나면 `vercel` 명령어를 쓸 수 있습니다.

---

## 3단계: 프로젝트 폴더에서 로그인 & 배포

### 3-1. 프로젝트 폴더로 이동

```bash
cd D:\project\MongSangCompany
```

### 3-2. Vercel 로그인

```bash
vercel login
```

- 브라우저가 열리면 방금 가입한 **이메일** 입력 후 받은 **인증 링크** 클릭
- 또는 **Continue with Google** 등으로 로그인
- 터미널에 "Success! Authentication complete" 나오면 성공

### 3-3. 배포 실행

```bash
vercel
```

처음 실행하면 이런 질문이 나올 수 있습니다:

| 질문 | 입력 |
|------|------|
| Set up and deploy? | **Y** 입력 후 Enter |
| Which scope? | 본인 계정 선택 (화살표 + Enter) |
| Link to existing project? | **N** 입력 후 Enter |
| What's your project's name? | **mongsang-company** 또는 그냥 Enter |
| In which directory is your code located? | **./** 그대로 Enter |

그 다음 빌드가 돌아가고, 끝나면 터미널에 이런 식으로 나옵니다:

```
✅ Production: https://mongsang-company-xxxx.vercel.app
```

**이 주소가 배포된 사이트 주소**입니다. 브라우저에서 열어보면 됩니다.

---

## 4단계: 나중에 수정 후 다시 배포

코드나 이미지 수정한 뒤, 같은 폴더에서:

```bash
cd D:\project\MongSangCompany
vercel --prod
```

실행하면 **같은 URL**에 최신 내용으로 다시 배포됩니다.

---

## (선택) 나만의 도메인 연결

1. **https://vercel.com** 로그인 → 대시보드
2. **MongSangCompany** 프로젝트 클릭
3. **Settings** → **Domains**
4. 본인 도메인(예: `mongsangcompany.com`) 입력
5. 화면에 나오는 대로 **도메인 판매처(가비아 등)** DNS에 CNAME 또는 A 레코드 설정

---

## 요약

- **GitHub 안 써도 됨** → Vercel 가입 + CLI로 로컬 폴더에서 바로 배포
- **순서:** Vercel 가입 → `npm install -g vercel` → `vercel login` → `vercel`
- **다시 배포:** `vercel --prod`

문제 생기면 터미널에 나오는 에러 메시지를 그대로 복사해서 보내주시면 됩니다.
