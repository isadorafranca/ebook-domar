import { Link } from "wouter";

interface ChapterCardProps {
  id: string;
  number: number;
  icon: string;
  title: string;
  description: string;
}

export default function ChapterCard({
  id,
  number,
  icon,
  title,
  description,
}: ChapterCardProps) {
  return (
    <Link href={`/${id}`}>
      <div 
          className="h-full p-6 rounded-lg border-2 border-dashed bg-white transition-all hover:shadow-lg cursor-pointer"
          style={{ borderColor: "#00DD00" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#F0E6F6";
            e.currentTarget.style.borderColor = "#5B2C6F";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#FFFFFF";
            e.currentTarget.style.borderColor = "#00DD00";
          }}
        >
          {/* Header com número */}
          <div className="flex items-start justify-between mb-4">
            <span className="inline-block font-bold px-3 py-1 rounded-full text-sm" style={{ backgroundColor: "#00DD00", color: "#5B2C6F" }}>
              {number}
            </span>
            <span className="text-3xl">{icon}</span>
          </div>

          {/* Título */}
          <h3 className="text-lg font-bold mb-2 transition-colors" style={{ color: "#5B2C6F" }}>
            {title}
          </h3>

          {/* Descrição */}
          <p className="text-sm line-clamp-3 leading-relaxed" style={{ color: "#333333" }}>
            {description}
          </p>

          {/* Footer com link */}
          <div className="mt-4 flex items-center gap-2 font-semibold text-sm group-hover:gap-3 transition-all" style={{ color: "#5B2C6F" }}>
            <span>Acessar</span>
            <span>→</span>
          </div>
      </div>
    </Link>
  );
}
