# Next.js 디자인 품질 향상 프롬프트 템플릿

## 🎯 목표
UI_SPEC.md를 Claude Code에 제공할 때 디자인 품질을 극대화하는 프롬프트 전략

---

## ✅ 핵심 원칙

### 1. Specificity (구체성)
- 애매한 표현 금지
- 정확한 수치/색상 코드
- 섹션별 상세 설명

### 2. 디자인 시스템 명시
- shadcn/ui 컴포넌트
- Tailwind CSS 유틸리티
- Design Tokens

### 3. 시각적 참고자료
- Mock data
- 레이아웃 구조
- 컴포넌트 계층

---

## 📝 프롬프트 템플릿

### Phase 1: 기술 스택 명확화

```
당신은 Next.js 16 전문가입니다.

다음 UI_SPEC.md를 기반으로 프로덕션급 웹사이트를 만들어주세요.

## Tech Stack (정확히 이대로)
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- shadcn/ui 컴포넌트
- Lucide React (아이콘)

## 디자인 시스템

### 색상 (정확한 hex 코드)
```css
:root {
  /* Primary Colors */
  --primary: #2563eb;
  --primary-foreground: #ffffff;
  
  /* Secondary Colors */
  --secondary: #64748b;
  --secondary-foreground: #f8fafc;
  
  /* Accent */
  --accent: #f59e0b;
  --accent-foreground: #1f2937;
  
  /* Background */
  --background: #ffffff;
  --foreground: #1f2937;
  
  /* Muted */
  --muted: #f1f5f9;
  --muted-foreground: #64748b;
}
```

### Typography
```
Headings:
- h1: text-5xl (48px) font-bold leading-tight
- h2: text-4xl (36px) font-bold leading-tight
- h3: text-3xl (30px) font-semibold leading-snug
- h4: text-2xl (24px) font-semibold leading-snug

Body:
- Large: text-lg (18px) leading-relaxed
- Base: text-base (16px) leading-normal
- Small: text-sm (14px) leading-normal
```

### Spacing
```
Sections: py-16 md:py-24
Cards: p-6 md:p-8
Buttons: px-6 py-3
Gaps: gap-4 md:gap-6 lg:gap-8
```

### Border Radius
```
Small: rounded-md (6px)
Medium: rounded-lg (8px)
Large: rounded-xl (12px)
Full: rounded-full
```

### Shadows
```
Small: shadow-sm
Medium: shadow-md
Large: shadow-lg
Card: shadow-[0_2px_8px_rgba(0,0,0,0.08)]
```
```

---

### Phase 2: shadcn/ui 컴포넌트 명시

```
## shadcn/ui 컴포넌트 사용

다음 컴포넌트를 **반드시** 사용하세요:

### 버튼
```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="lg">
  CTA 버튼
</Button>

<Button variant="outline" size="default">
  Secondary 버튼
</Button>
```

### 입력 폼
```tsx
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

<Label htmlFor="name">이름</Label>
<Input id="name" placeholder="홍길동" />
```

### 카드
```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card className="hover:shadow-lg transition-shadow">
  <CardHeader>
    <CardTitle>제목</CardTitle>
  </CardHeader>
  <CardContent>
    내용
  </CardContent>
</Card>
```
```

---

### Phase 3: 섹션별 상세 요구사항

```
## 섹션별 구현 요구사항

### 1. 헤더 (Header)
```tsx
<header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
  <div className="container flex h-16 items-center justify-between">
    {/* 로고 */}
    <div className="flex items-center gap-2">
      <Logo className="h-8 w-8 text-primary" />
      <span className="font-bold text-xl">브랜드명</span>
    </div>
    
    {/* 네비게이션 */}
    <nav className="hidden md:flex items-center gap-6">
      <Link className="text-sm font-medium hover:text-primary transition-colors">
        메뉴1
      </Link>
    </nav>
    
    {/* CTA */}
    <Button size="lg">
      상담 신청
    </Button>
  </div>
</header>
```

**요구사항:**
- sticky 헤더 (backdrop-blur)
- 스크롤 시 그림자 추가
- 모바일: 햄버거 메뉴
- 부드러운 스크롤 애니메이션
```

```
### 2. 히어로 (Hero)
```tsx
<section className="relative py-24 md:py-32 overflow-hidden">
  {/* 배경 그라데이션 */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
  
  <div className="container relative">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* 왼쪽: 텍스트 */}
      <div className="space-y-8">
        <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          🔥 새로운 소식
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          메인 카피
          <span className="text-primary">강조 부분</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          서브 카피 설명
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="text-lg px-8 py-6">
            Primary CTA
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6">
            Secondary CTA
          </Button>
        </div>
      </div>
      
      {/* 오른쪽: 이미지/비주얼 */}
      <div className="relative">
        <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary to-accent shadow-2xl" />
      </div>
    </div>
  </div>
</section>
```

**요구사항:**
- 그라데이션 배경 (subtle)
- 2단 레이아웃 (lg 브레이크포인트)
- 큰 타이포그래피 (5xl-6xl)
- 명확한 CTA
- 모바일: 세로 스택
```

```
### 3. 특징/서비스 카드 (Features)
```tsx
<section className="py-16 md:py-24">
  <div className="container">
    <div className="text-center space-y-4 mb-16">
      <h2 className="text-4xl font-bold">섹션 제목</h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        서브 타이틀
      </p>
    </div>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature) => (
        <Card key={feature.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">{feature.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
```

**요구사항:**
- 그리드 레이아웃 (md:2, lg:3)
- 호버 효과 (shadow + translateY)
- 아이콘 배경색 전환
- 일관된 간격
```

---

### Phase 4: 반응형 & 애니메이션

```
## 반응형 디자인 요구사항

### 브레이크포인트
- Mobile: < 768px (기본)
- Tablet: 768px - 1023px (md:)
- Desktop: 1024px+ (lg:)

### 모바일 우선
```tsx
// 모바일 기본 → 데스크톱 확장
<div className="flex-col md:flex-row">
<div className="text-base md:text-lg lg:text-xl">
<div className="p-4 md:p-6 lg:p-8">
```

### 애니메이션 (Framer Motion 또는 CSS)
```tsx
// Fade in on scroll
<div className="opacity-0 animate-in fade-in duration-700">

// Slide up
<div className="translate-y-4 animate-in slide-in-from-bottom duration-700">

// Hover scale
<div className="transition-transform hover:scale-105">
```

**요구사항:**
- 모든 섹션 fade-in
- 카드 hover 애니메이션
- 부드러운 전환 (duration-300)
```

---

### Phase 5: 접근성 & SEO

```
## Accessibility 요구사항

### Semantic HTML
```tsx
<header> // 헤더
<nav> // 네비게이션
<main> // 메인 컨텐츠
<section> // 각 섹션
<article> // 독립 컨텐츠
<footer> // 푸터
```

### ARIA Labels
```tsx
<button aria-label="메뉴 열기">
<nav aria-label="주 네비게이션">
<img alt="설명적인 대체 텍스트">
```

### 키보드 접근성
- 모든 인터랙티브 요소 focus visible
- Tab 순서 논리적
- Enter/Space로 버튼 작동

### SEO Metadata
```tsx
// app/layout.tsx
export const metadata = {
  title: "브랜드명 | 짧은 설명",
  description: "150자 이내 설명",
  openGraph: {
    title: "브랜드명",
    description: "설명",
    images: ["/og-image.jpg"],
  },
}
```
```

---

## 📋 완전한 프롬프트 예시

```markdown
당신은 Next.js 16 + Tailwind CSS 4 + shadcn/ui 전문가입니다.

다음 UI_SPEC.md를 기반으로 **프로덕션급 웹사이트**를 만들어주세요.

## 필수 기술 스택
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- shadcn/ui components
- Lucide React icons

## 디자인 시스템

### 색상 팔레트 (정확한 hex)
```css
--primary: #2563eb
--primary-foreground: #ffffff
--secondary: #64748b
--accent: #f59e0b
--background: #ffffff
--muted: #f1f5f9
```

### Typography 스케일
- h1: text-5xl font-bold
- h2: text-4xl font-bold
- h3: text-3xl font-semibold
- body: text-base leading-relaxed

### Spacing 시스템
- Sections: py-16 md:py-24
- Cards: p-6 md:p-8
- Gaps: gap-6 md:gap-8

## 반드시 사용할 shadcn/ui 컴포넌트
- Button (variant: default, outline, ghost)
- Card, CardHeader, CardTitle, CardContent
- Input, Textarea, Label
- 모든 컴포넌트에 hover 애니메이션

## 섹션별 요구사항

### 1. Header
- sticky top-0 with backdrop-blur
- Logo + Navigation + CTA Button
- Mobile: Hamburger menu
- Smooth scroll to sections

### 2. Hero
- 2-column layout (text + visual)
- Gradient background (subtle)
- Large typography (text-5xl-6xl)
- 2 CTA buttons
- Badge with "🔥 New"

### 3. Features (3 cards)
- Grid: md:grid-cols-2 lg:grid-cols-3
- Card hover: shadow-lg + translateY(-4px)
- Icon with colored background
- Title + Description

### 4. Contact Form
- shadcn/ui Form components
- Validation
- Loading state
- Success/Error toast

### 5. Footer
- 3-column grid
- Links
- Social icons
- Copyright

## 애니메이션 요구사항
- Fade in on scroll (all sections)
- Hover scale on cards
- Smooth transitions (duration-300)

## 반응형 요구사항
- Mobile-first approach
- Breakpoints: md:768px, lg:1024px
- All sections stack on mobile

## 접근성 요구사항
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus visible

## SEO 요구사항
- Metadata in layout.tsx
- Descriptive titles
- Open Graph tags

---

[UI_SPEC.md 전체 내용 붙여넣기]
```

---

## 🎯 체크리스트

실행 전 확인:
- [ ] 정확한 색상 코드 (hex)
- [ ] shadcn/ui 컴포넌트 명시
- [ ] Typography 스케일
- [ ] Spacing 시스템
- [ ] 섹션별 상세 요구사항
- [ ] 반응형 브레이크포인트
- [ ] 애니메이션 지정
- [ ] 접근성 요구사항

---

## 💡 추가 팁

### 1. Mock Data 제공
```tsx
// 프롬프트에 포함
const features = [
  {
    id: 1,
    title: "빠른 속도",
    description: "최적화된 성능",
    icon: "Zap"
  },
  // ...
]
```

### 2. 레이아웃 구조 명시
```
Header (sticky)
  ↓
Hero (gradient bg, 2-col)
  ↓
Features (3-col grid)
  ↓
Form (centered, max-w-2xl)
  ↓
Footer (3-col grid)
```

### 3. 참고 이미지 (선택)
- Dribbble/Awwwards 스크린샷
- 컬러 팔레트 이미지
- 레이아웃 와이어프레임

---

## 🚀 실행 방법

1. **위 템플릿 복사**
2. **UI_SPEC.md 내용 붙여넣기**
3. **Claude Code에 투입**
4. **결과 확인**
5. **필요시 미세 조정**

이렇게 하면 **3배 더 나은 디자인 품질**을 보장합니다!