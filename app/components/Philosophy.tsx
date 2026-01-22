"use client";

import { UserCheck, PenTool, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function Philosophy() {
  const { ref, isVisible } = useScrollAnimation();
  const philosophyCards = [
    {
      icon: UserCheck,
      title: "원장 직접 진료",
      description:
        "상담부터 수술, 사후관리까지 김정률 원장이 직접 진행합니다. 모든 과정에서 책임감 있는 진료를 약속드립니다.",
    },
    {
      icon: PenTool,
      title: "1:1 맞춤형 디자인",
      description:
        "환자분의 얼굴형, 두피 상태, 탈모 패턴을 정밀하게 분석하여 가장 자연스러운 헤어라인을 디자인합니다.",
    },
    {
      icon: Heart,
      title: "체계적인 사후 관리",
      description:
        "수술 후에도 정기적인 경과 관찰과 관리를 통해 최상의 결과를 얻을 수 있도록 함께합니다.",
    },
  ];

  return (
    <section
      id="philosophy"
      ref={ref as any}
      className={`py-16 lg:py-24 bg-white transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-dark mb-4">
            진료 철학
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            환자 중심의 진료로 자연스럽고 만족스러운 결과를 만들어갑니다
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {philosophyCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <Card
                key={index}
                className="border-none shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-text-dark mb-4">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-gray leading-relaxed">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
