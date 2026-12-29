import Image from "next/image";
import PixelCard from "./PixelCard";
import { imageSizes, blurDataURL } from "@/lib/imageLoader";

const luminanceData = [
  {
    name: "Falih",
    role: "Production Intern",
    image: "/images/falih-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Ara",
    role: "Community Intern",
    image: "/images/ara-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Daniel",
    role: "KOL Specialist Intern",
    image: "/images/daniel-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Kiki",
    role: "Frontend Developer Intern",
    image: "/images/qiqi-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Carlyn",
    role: "Content Creator Instagram Intern",
    image: "/images/carlyn-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Caca",
    role: "Video Editor Intern",
    image: "/images/caca-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Fadhil",
    role: "Video Editor Intern",
    image: "/images/fadhil-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Nawi",
    role: "Content Creator Tiktok Intern",
    image: "/images/nawi-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Aqza",
    role: "Content Creator Instagram Intern",
    image: "/images/aqza-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Bara",
    role: "Content Creator Tiktok Intern",
    image: "/images/bara-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Richa",
    role: "Copywriter Intern",
    image: "/images/richa-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Aqil",
    role: "Production Intern",
    image: "/images/aqil-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Anton",
    role: "Grapich Designer Intern",
    image: "/images/anton-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Sasa",
    role: "Grapich Designer Intern",
    image: "/images/sasa-foto.jpg",
    linkedin: "",
    instagram: "",
  },
  {
    name: "Daffa",
    role: "KOL Specialist Intern",
    image: "/images/daffa-foto.jpg",
    linkedin: "",
    instagram: "",
  },
];

export const ListMember = () => {
  return (
    <section className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-500 text-center mb-12">
          Luminance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {luminanceData.map((member) => (
            <PixelCard
              key={member.name}
              variant="default"
              gap={undefined}
              speed={undefined}
              colors="#71717a,#52525b,#3f3f46"
              noFocus={undefined}
              className="overflow-hidden bg-zinc-900"
            >
              <div className="aspect-square w-full overflow-hidden bg-zinc-800 relative">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes={imageSizes.member}
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  quality={85}
                />
              </div>
              <div className="p-6 bg-zinc-900">
                <h3 className="text-5xl font-bold text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-yellow-500 text-md mb-4">{member.role}</p>
                <div className="flex gap-3">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-yellow-500 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-yellow-500 transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
};
