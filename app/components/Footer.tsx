"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Clinic Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">김정률 모발이식센터</h3>
            <p className="text-gray-300 mb-4">
              자연스러운 헤어라인과 안정적인 생착률을 위한 1:1 맞춤형 모발이식
            </p>
          </div>

          {/* Business Information */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">진료 안내</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-primary" />
                <span>서울특별시 강남구 테헤란로 123 건물명 5층</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 text-primary" />
                <a href="tel:02-123-4567" className="hover:text-primary transition-colors">
                  02-123-4567
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-primary" />
                <div>
                  <p>평일: 10:00 - 19:00</p>
                  <p>토요일: 10:00 - 15:00</p>
                  <p>일요일 및 공휴일 휴진</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">주요 진료과목</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-primary transition-colors cursor-pointer">
                • 모발이식 (FUE/FUT)
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                • 헤어라인 교정
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                • 정수리 탈모 치료
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                • M자 탈모 치료
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                • 여성 탈모 치료
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {year} 김정률 모발이식센터. All rights reserved.</p>
          <p className="mt-2 text-sm">
            사업자등록번호: 123-45-67890 | 대표: 김정률 | 전화: 02-123-4567
          </p>
        </div>
      </div>
    </footer>
  );
}
