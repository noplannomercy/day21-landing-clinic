"use client";

import { MapPin, Train, Bus, Car, Clock, Phone } from "lucide-react";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function LocationMap() {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section
      id="location"
      ref={ref as any}
      className={`py-16 lg:py-24 bg-light-gray transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-dark mb-4">
            오시는 길
          </h2>
          <p className="text-lg text-text-gray">
            편리한 교통으로 쉽게 방문하실 수 있습니다
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Map Placeholder */}
          <div className="relative">
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-xl bg-white">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-text-muted">Map Placeholder</p>
                  <p className="text-sm text-text-muted mt-1">600 x 400px</p>
                  <p className="text-xs text-text-muted mt-2">
                    Naver Maps API Integration
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Location Information */}
          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  주소
                </h3>
                <p className="text-text-gray">
                  서울특별시 강남구 테헤란로 123 건물명 5층
                </p>
              </div>
            </div>

            {/* Subway */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Train className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  지하철
                </h3>
                <p className="text-text-gray">
                  2호선 강남역 3번 출구에서 도보 5분
                  <br />
                  9호선 신논현역 1번 출구에서 도보 8분
                </p>
              </div>
            </div>

            {/* Bus */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Bus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  버스
                </h3>
                <p className="text-text-gray">
                  간선: 146, 401, 472
                  <br />
                  지선: 3413, 4412
                </p>
              </div>
            </div>

            {/* Parking */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  주차
                </h3>
                <p className="text-text-gray">
                  건물 지하 주차장 이용 가능 (2시간 무료)
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  진료시간
                </h3>
                <div className="text-text-gray space-y-1">
                  <p>평일: 10:00 - 19:00</p>
                  <p>토요일: 10:00 - 15:00</p>
                  <p>점심시간: 13:00 - 14:00</p>
                  <p className="text-primary font-medium">일요일 및 공휴일 휴진</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-text-dark mb-1">
                  전화문의
                </h3>
                <a
                  href="tel:02-123-4567"
                  className="text-primary text-xl font-semibold hover:underline"
                >
                  02-123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
