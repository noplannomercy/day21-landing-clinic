"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

interface FormData {
  name: string;
  phone: string;
  email: string;
  age: string;
  date: string;
  time: string;
  message: string;
  privacyAgreed: boolean;
}

export default function ConsultationForm() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    age: "",
    date: "",
    time: "",
    message: "",
    privacyAgreed: false,
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    // Name validation
    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = "이름은 2자 이상 입력해주세요.";
    }

    // Phone validation
    const phonePattern = /^01[0-9]-[0-9]{4}-[0-9]{4}$/;
    if (!formData.phone) {
      newErrors.phone = "전화번호를 입력해주세요.";
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = "올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)";
    }

    // Email validation (optional but must be valid if provided)
    if (formData.email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(formData.email)) {
        newErrors.email = "올바른 이메일 형식이 아닙니다.";
      }
    }

    // Message validation
    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = "상담 내용은 10자 이상 입력해주세요.";
    }

    // Privacy agreement validation
    if (!formData.privacyAgreed) {
      newErrors.privacyAgreed = true as any;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call with 2 second delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowSuccess(true);

    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      age: "",
      date: "",
      time: "",
      message: "",
      privacyAgreed: false,
    });

    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const handleInputChange = (
    field: keyof FormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <section
      id="consultation"
      ref={ref as any}
      className={`py-16 lg:py-24 bg-white transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-dark mb-4">
            상담 신청
          </h2>
          <p className="text-lg text-text-gray">
            전문 상담을 통해 맞춤형 솔루션을 제안해드립니다
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          {showSuccess && (
            <div className="mb-6 p-4 bg-primary/10 border-2 border-primary rounded-lg">
              <p className="text-primary font-semibold text-center">
                상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-text-dark">
                이름 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={errors.name ? "border-red-500" : ""}
                placeholder="홍길동"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="text-text-dark">
                전화번호 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={errors.phone ? "border-red-500" : ""}
                placeholder="010-1234-5678"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-text-dark">
                이메일
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={errors.email ? "border-red-500" : ""}
                placeholder="example@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Age */}
            <div>
              <Label htmlFor="age" className="text-text-dark">
                나이
              </Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                placeholder="예: 35"
              />
            </div>

            {/* Date and Time Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <Label htmlFor="date" className="text-text-dark">
                  희망 상담일
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                />
              </div>

              {/* Time */}
              <div>
                <Label htmlFor="time" className="text-text-dark">
                  희망 시간대
                </Label>
                <Select
                  value={formData.time}
                  onValueChange={(value) => handleInputChange("time", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="시간대 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">오전 (10:00 - 12:00)</SelectItem>
                    <SelectItem value="afternoon">오후 (14:00 - 17:00)</SelectItem>
                    <SelectItem value="evening">저녁 (17:00 - 19:00)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="text-text-dark">
                상담 내용 <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className={`min-h-[120px] ${errors.message ? "border-red-500" : ""}`}
                placeholder="상담받고 싶은 내용을 자세히 적어주세요."
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* Privacy Agreement */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="privacy"
                checked={formData.privacyAgreed}
                onCheckedChange={(checked) =>
                  handleInputChange("privacyAgreed", checked as boolean)
                }
                className={errors.privacyAgreed ? "border-red-500" : ""}
              />
              <Label
                htmlFor="privacy"
                className="text-sm text-text-gray leading-relaxed cursor-pointer"
              >
                개인정보 수집 및 이용에 동의합니다. (필수){" "}
                <span className="text-red-500">*</span>
              </Label>
            </div>
            {errors.privacyAgreed && (
              <p className="text-red-500 text-sm">
                개인정보 수집 및 이용에 동의해주세요.
              </p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6"
            >
              {isSubmitting ? "전송 중..." : "상담 신청하기"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
