"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation();
  const features = [
    "김정률 원장의 직접 진료",
    "20년 이상의 풍부한 임상 경험",
    "상담부터 사후관리까지 책임 진료",
  ];

  const handleConsultationClick = () => {
    const element = document.querySelector("#consultation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLocationClick = () => {
    const element = document.querySelector("#location");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={ref as any}
      className={`py-16 lg:py-24 bg-white transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-text-dark leading-tight">
              자연스러운 헤어라인,
              <br />
              <span className="text-primary">안정적인 생착률</span>
            </h1>
            <p className="text-lg lg:text-xl text-text-gray">
              김정률 책임원장이 직접 진행하는 1:1 맞춤형 모발이식
            </p>

            {/* Features */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-text-dark">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleConsultationClick}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6"
              >
                무료 상담 신청
              </Button>
              <Button
                onClick={handleLocationClick}
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg px-8 py-6"
              >
                오시는 길
              </Button>
            </div>
          </div>

          {/* Right: Image Placeholder */}
          <div className="relative">
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl bg-light-gray">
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
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-text-muted">Hero Image Placeholder</p>
                  <p className="text-sm text-text-muted mt-1">600 x 500px</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
