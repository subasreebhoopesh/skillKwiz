import Image from "next/image";

const left = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working at night" },
  { src: "/images/homepage/skills_2.png", alt: "Professional in tech environment" },
];
const right = [
  { src: "/images/homepage/skills_3.png", alt: "Professional at workstation" },
  { src: "/images/homepage/skills_4.png", alt: "Business professional looking at digital interface" },
];

const float = `
@keyframes skill-float { 0%, 100% { transform: translateY(-12px); } 50% { transform: translateY(12px); } }
.skill-float { animation: skill-float 4s ease-in-out infinite; }
`;

function Pair({ images }: { images: typeof left }) {
  return (
    <div className="grid grid-cols-2 gap-3 w-full md:w-[34%] items-center">
      {images.map((img, i) => (
        <div key={img.src} className="skill-float" style={{ animationDelay: `${i * -2}s` }}>
          <Image
            src={img.src}
            alt={img.alt}
            width={350}
            height={500}
            className="w-full h-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 bg-white">
      <style>{float}</style>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <Pair images={left} />

        <div className="w-full md:w-[28%] text-center">
          <h2 className="text-3xl font-bold text-[#00418d] mb-4">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="text-gray-700">
            SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers
            provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need
            for lengthy technical interviews.
          </p>
        </div>

        <Pair images={right} />
      </div>
    </section>
  );
}