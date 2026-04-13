import { ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResourceCardProps {
  icon: string;
  title: string;
  description: string;
  url?: string;
  downloadUrl?: string;
  type: "dataset" | "article" | "code" | "tool" | "guide";
  relevance?: string[];
}

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  dataset: { bg: "#E3F2FD", text: "#1565C0", border: "#90CAF9" },
  article: { bg: "#F3E5F5", text: "#6A1B9A", border: "#CE93D8" },
  code: { bg: "#E8F5E9", text: "#2E7D32", border: "#81C784" },
  tool: { bg: "#FFF3E0", text: "#E65100", border: "#FFB74D" },
  guide: { bg: "#FCE4EC", text: "#C2185B", border: "#F48FB1" },
};

const typeLabels: Record<string, string> = {
  dataset: "📊 Dataset",
  article: "📄 Artigo",
  code: "💻 Código",
  tool: "🔧 Ferramenta",
  guide: "📚 Guia",
};

export default function ResourceCard({
  icon,
  title,
  description,
  url,
  downloadUrl,
  type,
  relevance,
}: ResourceCardProps) {
  return (
    <div className="p-5 rounded-lg border-2 border-dashed bg-white hover:shadow-lg transition-all" style={{ borderColor: "#00DD00" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#F0E6F6"; e.currentTarget.style.borderColor = "#5B2C6F"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#FFFFFF"; e.currentTarget.style.borderColor = "#00DD00"; }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <span
          className="text-xs font-bold px-2 py-1 rounded-full border"
          style={{
            backgroundColor: typeColors[type].bg,
            color: typeColors[type].text,
            borderColor: typeColors[type].border,
          }}
        >
          {typeLabels[type]}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold mb-2" style={{ color: "#5B2C6F" }}>{title}</h3>

      {/* Description */}
      <p className="text-sm mb-4 line-clamp-2" style={{ color: "#333333" }}>{description}</p>

      {/* Relevance Tags */}
      {relevance && relevance.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {relevance.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className="flex-1">
            <div className="w-full px-3 py-2 text-sm font-medium rounded-md border border-purple-600 text-purple-600 hover:bg-purple-50 cursor-pointer inline-flex items-center justify-center">
              <ExternalLink size={14} className="mr-1" />
              Acessar
            </div>
          </a>
        )}
        {downloadUrl && (
          <a href={downloadUrl} download className="flex-1">
            <div className="w-full px-3 py-2 text-sm font-medium rounded-md bg-lime-400 text-purple-900 hover:bg-lime-300 cursor-pointer inline-flex items-center justify-center">
              <Download size={14} className="mr-1" />
              Download
            </div>
          </a>
        )}
      </div>
    </div>
  );
}
