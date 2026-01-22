"use client";

import { BookOpen, Briefcase } from "lucide-react";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function DirectorIntro() {
  const { ref, isVisible } = useScrollAnimation();
  const academicAffiliations = [
    "서울대학교 의과대학 졸업",
    "대한의사협회 정회원",
    "대한모발이식학회 정회원",
    "국제모발이식학회(ISHRS) 정회원",
    "대한피부과학회 정회원",
  ];

  const careerHistory = [
    "서울대학교병원 피부과 전문의",
    "강남 모발이식센터 원장 (現)",
  ];

  return (
    <section
      id="director"
      ref={ref as any}
      className={`py-16 lg:py-24 bg-light-gray transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Director Photo */}
          <div className="relative">
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl bg-white">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg
                      className="w-12 h-12 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-text-muted">Director Photo Placeholder</p>
                  <p className="text-sm text-text-muted mt-1">400 x 500px</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-text-dark mb-2">
                김정률 책임원장
              </h2>
              <p className="text-lg text-primary font-semibold">
                대한모발이식학회 정회원
              </p>
            </div>

            {/* Bio Message */}
            <div className="space-y-4 text-text-gray">
              <p>
                안녕하십니까. 김정률 모발이식센터 김정률 원장입니다.
              </p>
              <p>
                저는 20년 넘게 모발이식 분야에서 환자 한 분 한 분과 진심으로 소통하며,
                자연스러운 헤어라인과 안정적인 생착률을 위해 노력해왔습니다.
                모발이식은 단순한 시술이 아닌, 환자분의 삶의 질을 높이는 중요한 과정입니다.
              </p>
              <p>
                상담부터 수술, 그리고 사후관리까지 원장이 직접 책임지고 진행합니다.
                환자분 개개인의 두피 상태와 탈모 진행 패턴을 면밀히 분석하여
                가장 적합한 맞춤형 솔루션을 제공하겠습니다.
              </p>
            </div>

            {/* Academic Affiliations */}
            <div>
              <h3 className="text-xl font-semibold text-text-dark mb-3 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-primary" />
                학력 및 소속
              </h3>
              <ul className="space-y-2">
                {academicAffiliations.map((item, index) => (
                  <li key={index} className="flex items-start text-text-gray">
                    <span className="text-primary mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career History */}
            <div>
              <h3 className="text-xl font-semibold text-text-dark mb-3 flex items-center">
                <Briefcase className="w-5 h-5 mr-2 text-primary" />
                경력
              </h3>
              <ul className="space-y-2">
                {careerHistory.map((item, index) => (
                  <li key={index} className="flex items-start text-text-gray">
                    <span className="text-primary mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
