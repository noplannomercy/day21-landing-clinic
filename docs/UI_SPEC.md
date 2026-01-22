# 김정률 모발이식센터 랜딩페이지 제작 프롬프트

## 기본 설정
Next.js 16 + Tailwind CSS 4로 구성된 페이지
깔끔한 병원 소개 사이트

### 전체 컬러 스킴
- 주 배경: 흰색 (#ffffff)
- 포인트 색상: 민트색 (#10b981, #14b8a6, #06b6d4)
- 텍스트: 검은색/회색 계열 (#1f2937, #4b5563, #6b7280)
- CTA 버튼: 민트색 (#10b981)
- 신뢰감 강조: 부드러운 톤

---

## 1. 헤더 (Header)

### 구성
- **왼쪽**: 로고 "김정률 모발이식센터" (민트색 강조)
- **중앙**: 네비게이션 메뉴
  - 원장 소개
  - 진료 철학
  - 오시는 길
  - 상담 신청
- **우측**: "📞 02-123-4567" 전화 버튼 (민트색 배경)

### 동작
- 스크롤 시 상단 고정 (sticky)
- 스크롤 내릴 때 배경 흰색 + 그림자 추가
- 메뉴 클릭 시 해당 섹션으로 부드러운 스크롤
- 모바일: 햄버거 메뉴
- 전화 버튼 클릭 시 전화 걸기 (tel:02-123-4567)

---

## 2. 히어로 섹션 (Hero)

### 레이아웃 (좌우 2단)

#### 왼쪽: 텍스트 내용
**메인 카피**
```
자연스러운 헤어라인,
안정적인 생착률
```

**서브 카피**
```
김정률 책임원장이 직접 진행하는
1:1 맞춤형 모발이식
```

**특징 (3가지, 체크 아이콘)**
✓ 상담부터 수술까지 원장 직접 진행
✓ 개인 맞춤형 헤어라인 디자인
✓ 체계적인 사후 관리 시스템

**CTA 버튼 (2개, 가로 배치)**
1. "무료 상담 신청" (primary, 민트색)
2. "전화 상담 📞 02-123-4567" (secondary, 흰색 배경 + 테두리)

#### 오른쪽: 이미지
- Placeholder 이미지 (600x400px)
- 둥근 모서리
- 그림자 효과
- Alt: "김정률 모발이식센터 시술실"

### 스타일
- 넉넉한 padding (py-20 ~ py-32)
- 메인 카피: 크고 굵게 (text-5xl ~ text-6xl, font-bold)
- 서브 카피: 중간 크기 (text-xl ~ text-2xl)
- 배경: 순수 흰색

---

## 3. 원장 소개 섹션 (Director Introduction)

### 섹션 타이틀
```
원장 소개
```

### 서브 타이틀
```
풍부한 경험과 전문성으로
환자 한 분 한 분을 정성껏 진료합니다
```

### 레이아웃 (좌우 반대 - 이미지 왼쪽, 내용 오른쪽)

#### 왼쪽: 원장 사진
- Placeholder 이미지 (400x500px)
- 둥근 모서리
- 그림자 효과
- Alt: "김정률 책임원장"

#### 오른쪽: 내용

**이름 및 직함**
```
김정률 책임원장
```

**원장 소개 메시지**
```
모발이식 진료를 중심으로 자연스러운 결과와 안정적인 생착을 
중요하게 생각하며 진료하고 있습니다. 

환자 개개인의 두피 상태와 얼굴 균형을 세밀하게 고려해 
수술을 계획하고, 상담부터 수술, 사후 관리까지 
전 과정을 직접 책임지고 시행합니다.
```

**학회 및 경력 (아이콘 + 텍스트)**
📋 **주요 학회 활동**
- 대한모발이식학회 (KSHRS) 정회원
- 대한레이저피부모발학회 (KASDAT) 정회원
- 대한미용외과학회 (KSAS) 정회원
- 대한임상미용학회 (KACAS) 정회원
- 대한미용성형레이저학회 정회원

🏥 **주요 경력**
- 명지병원 응급의학과 레지던트 수료
- 적십자 병원 인턴 수료

### 스타일
- 배경: 살짝 회색 (#f9fafb)
- 내용 왼쪽 정렬
- 학회/경력 리스트: 아이콘 + 텍스트
- 간격 넉넉히

---

## 4. Medical Philosophy 섹션 (진료 철학)

### 섹션 타이틀
```
김정률 모발이식센터의 진료 철학
```

### 서브 타이틀
```
환자 중심의 안전하고 정확한 진료를 약속합니다
```

### 3가지 특장점 카드 (가로 3개)

#### 카드 1: 원장 직접 진료
**아이콘**: 👨‍⚕️ (또는 의사 아이콘)
**제목**: "원장 직접 진료"
**설명**:
```
상담부터 수술, 사후관리까지
김정률 원장이 직접 책임지고 진행합니다.
대리 수술 없이 처음부터 끝까지
한 분의 원장이 모든 과정을 담당합니다.
```

#### 카드 2: 맞춤형 디자인
**아이콘**: ✏️ (또는 디자인 아이콘)
**제목**: "1:1 맞춤형 디자인"
**설명**:
```
환자 개개인의 두피 상태, 얼굴 윤곽,
헤어라인 선호도를 세밀하게 분석하여
가장 자연스럽고 조화로운 헤어라인을
설계합니다.
```

#### 카드 3: 체계적 사후관리
**아이콘**: 💚 (또는 하트 아이콘)
**제목**: "체계적인 사후 관리"
**설명**:
```
수술 후에도 정기적인 경과 관찰과
모낭 생착률 체크를 통해
최상의 결과를 유지할 수 있도록
지속적으로 관리합니다.
```

### 카드 스타일
- 흰색 배경
- 둥근 모서리
- 호버 시 살짝 위로 (transform translateY(-8px))
- 그림자
- 아이콘 크게 (text-5xl), 민트색
- 제목 굵게 (text-xl, font-bold)
- 설명 회색 (text-gray-600)
- 균등한 간격

---

## 5. 네이버 지도 섹션 (Location)

### 섹션 타이틀
```
오시는 길
```

### 서브 타이틀
```
편리한 교통으로 쉽게 방문하실 수 있습니다
```

### 레이아웃 (좌우 2단, 모바일은 세로)

#### 왼쪽: 네이버 지도
- **네이버 Maps API 연동**
- 지도 영역: 600x400px (반응형)
- 중심 좌표: **서울 강남구 논현로 (챗과장 빌딩)**
  - 위도(lat): `37.5048` (대략적 좌표, 실제는 주소로 조회 필요)
  - 경도(lng): `127.0388`
- 마커 표시: "김정률 모발이식센터"
- 줌 레벨: 16
- 지도 타입: 일반 지도
- 둥근 모서리, 그림자

#### 오른쪽: 위치 정보

**📍 주소:**
```
서울 강남구 논현로 챗과장 빌딩
4층, 6층
```

**🚇 찾아오시는 방법:**

**지하철**
- 논현역 5번 출구 (도보 5분)
- 강남역 11번 출구 (도보 10분)

**🚌 버스**
- 간선: 146, 341, 360
- 지선: 4319, 4419

**🚗 자가용**
- 건물 지하 주차장 이용 가능
- 네비게이션: "챗과장 빌딩" 또는 "김정률 모발이식센터"

**⏰ 진료 시간:**
```
월 - 금: 09:30 ~ 18:30
토요일: 09:30 ~ 16:30
일요일 및 공휴일: 휴진
```

**📞 문의:**
```
전화: 02-123-4567
```

### 네이버 지도 API 구현 요구사항
1. 환경 변수로 Client ID 관리
   ```
   NEXT_PUBLIC_NAVER_MAP_CLIENT_ID=your_client_id_here
   ```

2. Script 태그로 네이버 지도 API 로드
   ```
   https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId={CLIENT_ID}
   ```

3. useEffect 훅으로 지도 초기화
   ```javascript
   const map = new naver.maps.Map('map', {
     center: new naver.maps.LatLng(37.5048, 127.0388),
     zoom: 16,
     mapTypeId: naver.maps.MapTypeId.NORMAL
   });
   
   const marker = new naver.maps.Marker({
     position: new naver.maps.LatLng(37.5048, 127.0388),
     map: map,
     title: '김정률 모발이식센터'
   });
   ```

4. 로딩 상태 처리 (스켈레톤)
5. 에러 처리 (API 로드 실패 시)

### 스타일
- 배경: 살짝 회색 (#f9fafb)
- 지도: 그림자, 둥근 모서리
- 정보 섹션: 아이콘 + 텍스트
- 모바일: 지도 위, 정보 아래

---

## 6. 무료 상담 신청 섹션 (Consultation Form)

### 섹션 타이틀
```
무료 상담 신청
```

### 서브 타이틀
```
간단한 정보만 남겨주시면 빠르게 연락드리겠습니다
```

### 폼 구성 (중앙 정렬, 최대 너비 600px)

**입력 필드 (7개):**

1. **이름** (필수)
   - placeholder: "홍길동"
   - type: text
   - required

2. **연락처** (필수)
   - placeholder: "010-1234-5678"
   - type: tel
   - pattern: 전화번호 형식
   - required

3. **이메일** (선택)
   - placeholder: "example@email.com"
   - type: email

4. **나이** (선택)
   - placeholder: "만 30세"
   - type: text

5. **상담 희망 날짜** (선택)
   - type: date

6. **상담 희망 시간** (선택)
   - type: select
   - 옵션: 오전(09:30-12:00), 오후(13:00-16:00), 저녁(16:00-18:30)

7. **상담 내용** (필수)
   - placeholder: "상담 받고 싶은 내용을 자유롭게 작성해주세요"
   - type: textarea
   - rows: 5
   - required

**개인정보 동의 (필수)**
- [ ] 개인정보 수집 및 이용에 동의합니다
- 작은 텍스트: "상담 신청을 위한 최소한의 정보만 수집하며, 목적 달성 후 즉시 파기됩니다."

**제출 버튼**
- "상담 신청하기" (민트색, 크게)
- 전체 너비
- 호버 시 색상 변화

### RESEND API 구현 요구사항

1. 환경 변수 설정
   ```
   RESEND_API_KEY=your_resend_api_key_here
   ```

2. API Route 생성 (`/app/api/consultation/route.ts`)
   ```typescript
   import { Resend } from 'resend';
   
   const resend = new Resend(process.env.RESEND_API_KEY);
   
   export async function POST(request: Request) {
     const body = await request.json();
     
     const { name, phone, email, age, date, time, message } = body;
     
     try {
       const data = await resend.emails.send({
         from: 'onboarding@resend.dev', // Resend 도메인 인증 필요
         to: 'mynameistk@naver.com',
         subject: `[상담신청] ${name}님의 상담 신청`,
         html: `
           <h2>새로운 상담 신청이 있습니다</h2>
           <p><strong>이름:</strong> ${name}</p>
           <p><strong>연락처:</strong> ${phone}</p>
           <p><strong>이메일:</strong> ${email || '미입력'}</p>
           <p><strong>나이:</strong> ${age || '미입력'}</p>
           <p><strong>희망 날짜:</strong> ${date || '미입력'}</p>
           <p><strong>희망 시간:</strong> ${time || '미입력'}</p>
           <p><strong>상담 내용:</strong></p>
           <p>${message}</p>
         `
       });
       
       return Response.json({ success: true, data });
     } catch (error) {
       return Response.json({ success: false, error }, { status: 500 });
     }
   }
   ```

3. 프론트엔드에서 호출
   ```typescript
   const handleSubmit = async (e: FormEvent) => {
     e.preventDefault();
     
     const response = await fetch('/api/consultation', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
     });
     
     const result = await response.json();
     
     if (result.success) {
       alert('상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.');
       // 폼 초기화
     } else {
       alert('신청 중 오류가 발생했습니다. 다시 시도해주세요.');
     }
   };
   ```

4. 유효성 검증
   - 필수 필드 확인
   - 전화번호 형식 검증
   - 이메일 형식 검증
   - 개인정보 동의 체크 확인

### 스타일
- 배경: 순수 흰색
- 입력 필드: 둥근 모서리, 테두리 회색
- Focus 시: 민트색 테두리
- 버튼: 민트색 배경, 호버 시 진하게
- 에러 메시지: 빨간색 작은 텍스트

---

## 7. 푸터 (Footer)

### 레이아웃 (3단 구성)

#### 상단: 병원 정보

**왼쪽: 로고 및 병원명**
```
김정률 모발이식센터
```

**중앙: 병원 정보**
```
📍 주소: 서울 강남구 논현로 챗과장 빌딩 (4층, 6층)
📞 전화: 02-123-4567
⏰ 진료시간: 
   월~금 09:30 ~ 18:30
   토 09:30 ~ 16:30
   일요일 및 공휴일 휴진
```

**우측: 진료과목**
```
진료과목: 모발이식
```

#### 하단: 카피라이트
```
© 2025 김정률 모발이식센터. All rights reserved.
```

### 스타일
- 배경: 어두운 회색 (#1f2937)
- 텍스트: 흰색/회색
- 링크 호버: 민트색
- padding 적절히
- 2단 레이아웃 (정보 / 카피라이트)

---

## 추가 요구사항

### 1. 반응형 디자인
- **데스크톱** (1024px 이상): 가로 레이아웃
- **태블릿** (768-1023px): 2열 그리드
- **모바일** (375-767px): 세로 레이아웃, 햄버거 메뉴

### 2. 애니메이션
- 섹션 진입 시 fade-in 효과 (Intersection Observer)
- 카드 호버 시 살짝 확대 (scale-105)
- 버튼 호버 시 색상 변화
- 스크롤 시 부드러운 이동

### 3. 인터랙션
- 헤더 메뉴 클릭 → 해당 섹션으로 스크롤
- 전화번호 클릭 → 전화 걸기 (tel:)
- 폼 제출 → 로딩 상태 표시 → 성공/실패 알림
- 네이버 지도 인터랙션

### 4. 아이콘
- Heroicons 또는 Lucide React 사용
- 일관된 스타일 유지

### 5. 타이포그래피
- 제목: font-bold, text-3xl ~ text-5xl
- 본문: text-base ~ text-lg
- 작은 텍스트: text-sm
- 라인 하이트: leading-relaxed

### 6. 색상 일관성
- 주 색상: 민트색 (#10b981, #14b8a6)
- 회색: #f9fafb (배경), #6b7280 (텍스트)
- 흰색: #ffffff
- 검은색: #1f2937

### 7. SEO
- 메타 태그 설정
  - title: "김정률 모발이식센터 | 자연스러운 헤어라인, 안정적인 생착률"
  - description: "김정률 책임원장이 직접 진행하는 1:1 맞춤형 모발이식. 상담부터 수술, 사후관리까지 원장이 직접 책임집니다."
  - keywords: "모발이식, 헤어라인, 탈모치료, 강남모발이식, 김정률"

---

## 기술 스택

### 필수
- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **TypeScript**
- **Resend** (이메일 전송)
- **네이버 Maps API** (지도)

### 선택
- **Framer Motion** (애니메이션)
- **React Hook Form** (폼 관리)
- **Zod** (유효성 검증)
- **React Icons** 또는 **Lucide React** (아이콘)

---

## 환경 변수

```env
# 네이버 지도 API
NEXT_PUBLIC_NAVER_MAP_CLIENT_ID=your_naver_map_client_id

# Resend API
RESEND_API_KEY=your_resend_api_key
```

---

## 폴더 구조 (App Router)

```
app/
├── page.tsx                    # 메인 페이지
├── layout.tsx                  # 루트 레이아웃
├── globals.css                 # 전역 스타일
├── api/
│   └── consultation/
│       └── route.ts            # 상담 신청 API
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── DirectorIntro.tsx
│   ├── Philosophy.tsx
│   ├── LocationMap.tsx
│   ├── ConsultationForm.tsx
│   └── Footer.tsx
```

---

## 최종 체크리스트

- [ ] 모든 섹션 구현 완료
- [ ] 반응형 디자인 테스트
- [ ] 네이버 지도 API 연동
- [ ] Resend API 이메일 전송 테스트
- [ ] 모든 링크 동작 확인
- [ ] 폼 유효성 검증 작동
- [ ] 애니메이션 부드럽게 작동
- [ ] 접근성 (시맨틱 HTML)
- [ ] SEO 메타 태그
- [ ] 성능 최적화 (이미지, 폰트)
- [ ] 모바일 테스트
- [ ] 크로스 브라우저 테스트

---

## 참고사항

### 이미지 Placeholder
실제 구현 시 다음 placeholder 서비스 사용 가능:
- https://via.placeholder.com/600x400
- https://placehold.co/600x400/10b981/ffffff

### 네이버 지도 API 발급
1. 네이버 클라우드 플랫폼 가입
2. Application 등록
3. Client ID 발급
4. Web Dynamic Map 사용 설정

### Resend 설정
1. https://resend.com 가입
2. API Key 발급
3. 도메인 인증 (선택, 없으면 onboarding@resend.dev 사용)
4. 무료 tier: 월 100건 전송 가능