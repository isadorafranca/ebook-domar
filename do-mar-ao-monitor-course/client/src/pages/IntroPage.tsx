import { Link } from "wouter";
import ChapterCard from "@/components/ChapterCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function IntroPage() {
  const chapters = [
    {
      id: "cap1",
      number: 1,
      icon: "🌍",
      title: "Acessando Dados Ambientais Reais",
      description: "Conecte-se com GBIF, dados climáticos, oceanográficos e genéticos de fontes globais confiáveis.",
    },
    {
      id: "cap2",
      number: 2,
      icon: "📊",
      title: "Estruturando Bancos Científicos",
      description: "Organize dados seguindo princípios de Tidy Data com metadados completos e formatos recomendados.",
    },
    {
      id: "cap3",
      number: 3,
      icon: "🧹",
      title: "Limpeza de Dados",
      description: "Trate valores ausentes, padronize taxonomia e detecte erros de coordenadas e outliers.",
    },
    {
      id: "cap4",
      number: 4,
      icon: "🔍",
      title: "Padrões Ecológicos",
      description: "Explore riqueza, abundância, distribuição espacial e correlações ambientais em seus dados.",
    },
    {
      id: "cap5",
      number: 5,
      icon: "📈",
      title: "Visualizações Úteis",
      description: "Crie mapas de calor, gráficos de séries temporais e exporte figuras para publicações.",
    },
    {
      id: "cap6",
      number: 6,
      icon: "💻",
      title: "Google Colab",
      description: "Configure um ambiente Python na nuvem com Pandas, GeoPandas e bibliotecas de visualização.",
    },
    {
      id: "cap7",
      number: 7,
      icon: "🔓",
      title: "Bases Abertas e Ética",
      description: "Entenda licenciamento, citação de dados e o futuro da ciência aberta na conservação.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="text-white py-16 px-8" style={{ background: "linear-gradient(to right, #5B2C6F, #3D1E47)" }}>
        <div className="max-w-4xl mx-auto">
          <div className="inline-block font-bold px-4 py-2 rounded-full mb-6 text-sm" style={{ backgroundColor: "#00DD00", color: "#5B2C6F" }}>
            MINICURSO ONLINE
          </div>
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "#FFFFFF" }}>
            Do Mar ao Monitor
          </h1>
          <p className="text-xl mb-6 leading-relaxed" style={{ color: "#E8D5F2" }}>
            Organização de Dados para a Conservação
          </p>
          <p className="max-w-2xl leading-relaxed mb-8" style={{ color: "#D4B5E8" }}>
            Transforme dados brutos em insights valiosos para proteger ecossistemas oceânicos. 
            Este guia prático o levará desde o acesso a bases globais de biodiversidade até a 
            criação de visualizações científicas impactantes.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/cap1">
              <Button className="font-bold px-6 py-3 text-base" style={{ backgroundColor: "#00DD00", color: "#5B2C6F" }}>
                Começar o curso <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/cap1">
              <Button variant="outline" className="font-bold px-6 py-3 text-base" style={{ borderColor: "#00DD00", color: "#00DD00" }}>
                Ir para o Capítulo 1
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-8 py-12">
        <div className="border-l-4 pl-6 py-4 rounded-r-lg" style={{ borderColor: "#5B2C6F", backgroundColor: "#F0E6F6" }}>
          <p className="leading-relaxed" style={{ color: "#333333" }}>
            Este e-book faz parte de uma iniciativa de educação em ciência de dados aplicada à conservação marinha. 
            O material é ideal para pesquisadores, estudantes e entusiastas que desejam aprender a organizar, 
            limpar e analisar dados ambientais de forma prática e acolhedora.
          </p>
        </div>
      </section>

      {/* Chapters Grid */}
      <section className="max-w-6xl mx-auto px-8 py-12">
        <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "#5B2C6F" }}>
          Conteúdo do Curso
        </h2>
        <div className="h-1 w-24 rounded-full mb-12" style={{ background: "linear-gradient(to right, #00DD00, #5B2C6F)" }}></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => (
            <ChapterCard key={chapter.id} {...chapter} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-8 mt-12" style={{ backgroundColor: "#F0E6F6" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#5B2C6F" }}>
            Pronto para começar?
          </h2>
          <p className="mb-6" style={{ color: "#333333" }}>
            Explore os capítulos e transforme dados em conhecimento para a conservação marinha.
          </p>
          <Link href="/cap1">
            <Button className="font-bold px-8 py-3 text-base" style={{ backgroundColor: "#5B2C6F", color: "#FFFFFF" }}>
              Acessar Capítulo 1 →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
