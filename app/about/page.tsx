import Image from "next/image";
import SignupButton from "@/components/signup-button";

const cards = [
  { title: "OUR VISION", image: "eye.gif" },
  { title: "OUR MISSION", image: "mission.gif" },
  { title: "OUR PURPOSE", image: "purpose.gif" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">ELEVATE YOUR BUSINESS</h1>
          <p className="max-w-3xl mx-auto text-sm mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust, Respect And Security. Our Objective Is To Provide You With Accurate Insights Into The Skill Levels Of Your Current And Prospective Workforce.
          </p>
          <SignupButton />
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none">
          <Image src="/images/homepage/home_globe.gif" alt="" width={600} height={400} className="w-full h-auto" />
        </div>
      </section>

      <section className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.title} className="group bg-white hover:bg-[#00418d] transition-all p-6 rounded-lg shadow-lg flex flex-col items-center text-center">
              <Image src={`/images/aboutpage/${card.image}`} alt={card.title} width={200} height={200} className="w-auto h-28 object-contain mb-4" />
              <h3 className="font-bold text-[#272727] group-hover:text-white">{card.title}</h3>
              <p className="mt-3 text-sm text-[#272727] group-hover:text-white">
                We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-2">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/2 text-[#272727]">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-3">Who We Are ?</h2>
            <p className="mb-3">We are your partner in skill assessment. Our expertise lies in assessing skill levels in people and quantifying them...</p>
            <p className="text-sm mb-3">&quot;SkillKwiz has a single purpose and that is to create stakeholder value...&quot;</p>
            <p className="text-sm">-Venugopal B A<br />CEO, SkillKwiz</p>
          </div>
          <div className="w-full md:w-1/2 flex justify-center gap-4">
            {[0, 1, 2].map((n) => (
              <Image key={n} src={`/images/aboutpage/about_who_we_are-${n}.png`} alt="Team collaboration" width={120} height={260} className="rounded-lg w-[120px] h-[260px] object-cover" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3 bg-[#f73e5d] p-4">
            <Image src="/images/aboutpage/Venugopal.png" alt="CEO" width={300} height={300} className="w-full h-auto" />
            <div className="text-white text-center pt-3 font-bold text-xl">CEO</div>
          </div>
          <div className="w-full md:w-2/3 text-[#272727]">
            <p className="mb-6">Venugopal B A, a veteran leader in the IT industry with experience spanning 24 years in senior leadership roles, has chosen to take on the mantle of leading SkillKwiz. His understanding of one of the key challenges faced by the services sector gave birth to the vision that is SkillKwiz today.</p>
            <p>With a rich background in the technology industry, he aims to establish SkillKwiz as an AI first and foremost company. He is poised to take SkillKwiz to its next level of growth by turning it into a company that is shaped entirely by the market it serves.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          {/* #t=5 shows the frame at 5 seconds as the thumbnail */}
          <video className="w-full h-auto rounded-lg" controls preload="metadata" playsInline>
            <source src="/images/aboutpage/about_video.mp4#t=5" type="video/mp4" />
          </video>
        </div>
      </section>
    </>
  );
}