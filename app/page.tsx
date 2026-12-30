import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <LetterCarousel />
      <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 w-full text-center">
        <h2 className="text-xl font-bold">
          SkillKwiz – Verified Skills, Simplified Hiring
        </h2>
      </div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}