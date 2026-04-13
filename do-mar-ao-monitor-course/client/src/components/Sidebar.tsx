import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface SidebarProps {
  currentPage: string;
}

const chapters = [
  { id: "intro", label: "Introdução", icon: "🌊" },
  { id: "cap1", label: "Cap. 1 - Acessando Dados", icon: "🌍" },
  { id: "cap2", label: "Cap. 2 - Estruturando Bancos", icon: "📊" },
  { id: "cap3", label: "Cap. 3 - Limpeza de Dados", icon: "🧹" },
  { id: "cap4", label: "Cap. 4 - Padrões Ecológicos", icon: "🔍" },
  { id: "cap5", label: "Cap. 5 - Visualizações", icon: "📈" },
  { id: "cap6", label: "Cap. 6 - Google Colab", icon: "💻" },
  { id: "cap7", label: "Cap. 7 - Dados Abertos", icon: "🔓" },
  { id: "resources", label: "Recursos Adicionais", icon: "📚" },
];

export default function Sidebar({ currentPage }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-56 text-white overflow-y-auto border-r-2 border-dashed shadow-lg" style={{ backgroundColor: '#5B2C6F', borderColor: '#00DD00' }}>
      {/* Header */}
      <div className="p-6 border-b-2 border-dashed" style={{ borderColor: '#00DD00' }}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">🐚</span>
          <h1 className="font-bold text-lg leading-tight">Do Mar ao Monitor</h1>
        </div>
        <p className="text-xs" style={{ color: '#E8D5F2' }}>Organização de dados para conservação</p>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {chapters.map((chapter) => {
          const isActive = currentPage === chapter.id;
          return (
            <Link key={chapter.id} href={`/${chapter.id}`}>
              <a
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all`}
                style={isActive ? { backgroundColor: '#00DD00', color: '#5B2C6F', fontWeight: '600' } : { color: '#E8D5F2' }}
                onMouseEnter={(e) => !isActive && (e.currentTarget.style.backgroundColor = '#3D1E47')}
                onMouseLeave={(e) => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <span className="text-xl">{chapter.icon}</span>
                <span className="text-sm font-medium flex-1">{chapter.label}</span>
                {isActive && <ChevronRight size={16} />}
              </a>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t-2 border-dashed space-y-2" style={{ borderColor: '#00DD00', backgroundColor: 'rgba(61, 30, 71, 0.5)' }}>
        <a
          href="https://www.gbif.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs transition-colors flex items-center gap-1"
          style={{ color: '#E8D5F2' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#00DD00')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#E8D5F2')}
        >
          GBIF ↗
        </a>
        <p className="text-xs" style={{ color: '#C4A5D6' }}>v1.0 - 2024</p>
      </div>
    </aside>
  );
}
