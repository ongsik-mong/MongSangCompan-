# 몽상컴퍼니 (MongSang Company) 홈페이지

MCN 기업 몽상컴퍼니의 홍보 홈페이지입니다.

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 유틸리티 기반 스타일링
- **Framer Motion** - 애니메이션 라이브러리
- **React Three Fiber** - 3D 그래픽스
- **Three.js** - 3D 라이브러리

## 시작하기

### 1. Node.js 설치
Node.js가 설치되어 있지 않다면 [Node.js 공식 사이트](https://nodejs.org/)에서 설치하세요.

### 2. 의존성 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
├── app/
│   ├── layout.tsx      # 루트 레이아웃
│   ├── page.tsx        # 홈페이지
│   └── globals.css     # 전역 스타일
├── components/         # 재사용 가능한 컴포넌트
├── public/            # 정적 파일 (이미지, 아이콘 등)
├── package.json       # 프로젝트 의존성
└── tailwind.config.ts # Tailwind 설정
```

## 다음 단계

- [ ] 헤더/네비게이션 컴포넌트 생성
- [ ] 히어로 섹션 구현
- [ ] 크리에이터 소개 섹션
- [ ] 포트폴리오 갤러리
- [ ] 애니메이션 효과 추가
- [ ] 반응형 디자인 적용
