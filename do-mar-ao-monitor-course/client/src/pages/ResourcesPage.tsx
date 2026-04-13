import { Link } from "wouter";
import ResourceTabs from "@/components/ResourceTabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ResourcesPage() {
  const resourceTabs = [
    {
      id: "databases",
      label: "Bases de Dados",
      icon: "🌍",
      resources: [
        {
          id: "gbif",
          icon: "🦋",
          title: "GBIF - Global Biodiversity Information Facility",
          description:
            "Maior plataforma de dados de biodiversidade. Acesso a milhões de registros de ocorrências de espécies marinhas e terrestres.",
          url: "https://www.gbif.org",
          type: "dataset" as const,
          relevance: ["Cap. 1", "Cap. 4"],
        },
        {
          id: "copernicus",
          icon: "🌡️",
          title: "Copernicus Climate Data Store",
          description:
            "Dados climáticos globais, temperatura do mar, salinidade, variáveis atmosféricas e oceanográficas históricas.",
          url: "https://cds.climate.copernicus.eu",
          type: "dataset" as const,
          relevance: ["Cap. 1"],
        },
        {
          id: "noaa",
          icon: "🌊",
          title: "NOAA - Oceanographic Data",
          description:
            "Dados oceanográficos, previsão de clima, correntes marinhas, temperatura da superfície do mar e variáveis oceanográficas.",
          url: "https://www.noaa.gov",
          type: "dataset" as const,
          relevance: ["Cap. 1"],
        },
        {
          id: "ncbi",
          icon: "🧬",
          title: "NCBI GenBank",
          description:
            "Sequências de DNA de organismos marinhos. Banco de dados genético com ferramentas de busca e análise (BLAST).",
          url: "https://www.ncbi.nlm.nih.gov/genbank/",
          type: "dataset" as const,
          relevance: ["Cap. 1"],
        },
        {
          id: "worms",
          icon: "📋",
          title: "World Register of Marine Species (WoRMS)",
          description:
            "Taxonomia padronizada de espécies marinhas. Ferramenta essencial para validação e padronização de nomes científicos.",
          url: "https://www.marinespecies.org",
          type: "dataset" as const,
          relevance: ["Cap. 3"],
        },
        {
          id: "zenodo",
          icon: "📦",
          title: "Zenodo - Open Research Data",
          description:
            "Repositório de dados abertos para pesquisa. Compartilhe datasets, código e resultados com a comunidade científica.",
          url: "https://zenodo.org",
          type: "dataset" as const,
          relevance: ["Cap. 7"],
        },
      ],
    },
    {
      id: "articles",
      label: "Artigos Científicos",
      icon: "📄",
      resources: [
        {
          id: "tidy-data",
          icon: "📊",
          title: "Tidy Data - Hadley Wickham (2014)",
          description:
            "Artigo fundamental sobre organização de dados. Define os princípios de Tidy Data que estruturam toda a análise científica moderna.",
          url: "https://www.jstatsoft.org/article/view/v059i10",
          type: "article" as const,
          relevance: ["Cap. 2"],
        },
        {
          id: "data-cleaning",
          icon: "🧹",
          title: "Data Cleaning: A Practical Perspective",
          description:
            "Guia prático sobre limpeza de dados, tratamento de valores ausentes e detecção de erros em datasets científicos.",
          url: "#",
          type: "article" as const,
          relevance: ["Cap. 3"],
        },
        {
          id: "biodiversity",
          icon: "🌿",
          title: "Biodiversity Metrics and Indices",
          description:
            "Revisão de índices de biodiversidade (Shannon, Simpson) e como calculá-los a partir de dados de ocorrências.",
          url: "#",
          type: "article" as const,
          relevance: ["Cap. 4"],
        },
        {
          id: "visualization",
          icon: "📈",
          title: "Effective Visualization of Scientific Data",
          description:
            "Princípios de visualização científica. Como criar gráficos, mapas e figuras que comunicam dados de forma clara e impactante.",
          url: "#",
          type: "article" as const,
          relevance: ["Cap. 5"],
        },
        {
          id: "open-science",
          icon: "🔓",
          title: "Open Science: The Benefits of Openness",
          description:
            "Artigo sobre ciência aberta, dados abertos e reprodutibilidade em pesquisa científica moderna.",
          url: "#",
          type: "article" as const,
          relevance: ["Cap. 7"],
        },
      ],
    },
    {
      id: "code",
      label: "Templates de Código",
      icon: "💻",
      resources: [
        {
          id: "gbif-template",
          icon: "🦋",
          title: "Template: Importação de Dados GBIF",
          description:
            "Script Python para baixar e processar dados do GBIF via API. Inclui tratamento de erros e formatação de dados.",
          downloadUrl: "/templates/gbif_download_template.py",
          type: "code" as const,
          relevance: ["Cap. 1"],
        },
        {
          id: "cleaning-template",
          icon: "🧹",
          title: "Template: Pipeline de Limpeza de Dados",
          description:
            "Pipeline completo em Python para limpeza de dados. Trata valores ausentes, outliers e valida coordenadas geográficas.",
          downloadUrl: "/templates/data_cleaning_template.py",
          type: "code" as const,
          relevance: ["Cap. 3"],
        },
        {
          id: "ecology-template",
          icon: "🔍",
          title: "Template: Análise Ecológica",
          description:
            "Script para cálculo de índices de biodiversidade (Shannon, Simpson) e análise de distribuição espacial de espécies.",
          downloadUrl: "/templates/ecological_analysis_template.py",
          type: "code" as const,
          relevance: ["Cap. 4"],
        },
        {
          id: "viz-template",
          icon: "📈",
          title: "Template: Visualizações com Matplotlib",
          description:
            "Exemplos de mapas de calor, gráficos de séries temporais e figuras científicas prontas para publicação.",
          downloadUrl: "/templates/visualization_template.py",
          type: "code" as const,
          relevance: ["Cap. 5"],
        },
        {
          id: "map-template",
          icon: "🗺️",
          title: "Template: Mapas com Folium",
          description:
            "Script para criar mapas interativos de distribuição de espécies usando Folium e GeoPandas.",
          downloadUrl: "/templates/mapping_template.py",
          type: "code" as const,
          relevance: ["Cap. 5"],
        },
        {
          id: "colab-notebook",
          icon: "📓",
          title: "Notebook Google Colab Starter",
          description:
            "Notebook completo pronto para executar no Google Colab. Inclui todas as bibliotecas necessárias e exemplos práticos.",
          downloadUrl: "/templates/colab_starter_notebook.ipynb",
          type: "code" as const,
          relevance: ["Cap. 6"],
        },
      ],
    },
    {
      id: "tools",
      label: "Ferramentas",
      icon: "🔧",
      resources: [
        {
          id: "colab",
          icon: "☁️",
          title: "Google Colab",
          description:
            "Ambiente Jupyter na nuvem, gratuito e integrado com Google Drive. Ideal para análise de dados sem instalação local.",
          url: "https://colab.research.google.com",
          type: "tool" as const,
          relevance: ["Cap. 6"],
        },
        {
          id: "qgis",
          icon: "🗺️",
          title: "QGIS - Sistema de Informação Geográfica",
          description:
            "Software SIG de código aberto para análise espacial, criação de mapas e visualização de dados geográficos.",
          url: "https://www.qgis.org",
          type: "tool" as const,
          relevance: ["Cap. 5"],
        },
        {
          id: "python",
          icon: "🐍",
          title: "Python 3.9+",
          description:
            "Linguagem de programação essencial para análise de dados. Recomenda-se versão 3.9 ou superior.",
          url: "https://www.python.org",
          type: "tool" as const,
          relevance: ["Cap. 6"],
        },
        {
          id: "jupyter",
          icon: "📓",
          title: "Jupyter Notebook",
          description:
            "Ambiente interativo para análise de dados, documentação e apresentação de resultados de forma integrada.",
          url: "https://jupyter.org",
          type: "tool" as const,
          relevance: ["Cap. 6"],
        },
        {
          id: "github",
          icon: "🐙",
          title: "GitHub",
          description:
            "Plataforma de versionamento de código. Essencial para compartilhar código, colaborar e manter histórico de projetos.",
          url: "https://github.com",
          type: "tool" as const,
          relevance: ["Cap. 7"],
        },
      ],
    },
    {
      id: "guides",
      label: "Guias e Documentação",
      icon: "📚",
      resources: [
        {
          id: "pandas-docs",
          icon: "📊",
          title: "Documentação Pandas",
          description:
            "Referência completa da biblioteca Pandas para manipulação e análise de dados tabulares em Python.",
          url: "https://pandas.pydata.org/docs/",
          type: "guide" as const,
          relevance: ["Cap. 2", "Cap. 3"],
        },
        {
          id: "geopandas-docs",
          icon: "🗺️",
          title: "Documentação GeoPandas",
          description:
            "Guia completo para trabalhar com dados geográficos em Python usando GeoPandas.",
          url: "https://geopandas.org/",
          type: "guide" as const,
          relevance: ["Cap. 4", "Cap. 5"],
        },
        {
          id: "matplotlib-docs",
          icon: "📈",
          title: "Documentação Matplotlib",
          description:
            "Referência de visualização estática em Python. Crie gráficos, mapas de calor e figuras científicas.",
          url: "https://matplotlib.org/stable/contents.html",
          type: "guide" as const,
          relevance: ["Cap. 5"],
        },
        {
          id: "gbif-guide",
          icon: "🦋",
          title: "Guia de Uso GBIF",
          description:
            "Guia oficial do GBIF sobre como usar dados, citação apropriada e boas práticas na utilização da plataforma.",
          url: "https://www.gbif.org/data-use",
          type: "guide" as const,
          relevance: ["Cap. 1", "Cap. 7"],
        },
        {
          id: "osf-guide",
          icon: "🔓",
          title: "Open Science Framework (OSF)",
          description:
            "Plataforma para pesquisa aberta e colaborativa. Compartilhe projetos, dados e resultados com a comunidade.",
          url: "https://osf.io",
          type: "guide" as const,
          relevance: ["Cap. 7"],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white py-8 px-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/intro">
            <a className="inline-flex items-center gap-2 text-purple-200 hover:text-white mb-4 transition-colors">
              <ArrowLeft size={18} />
              Voltar
            </a>
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">📚</span>
            <div>
              <h1 className="text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Recursos Adicionais
              </h1>
              <p className="text-purple-200 mt-1">
                Datasets, artigos, templates de código e ferramentas para aprofundar seu aprendizado
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        <ResourceTabs tabs={resourceTabs} />
      </div>

      {/* Footer CTA */}
      <div className="bg-purple-100 py-12 px-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">
            Pronto para explorar os recursos?
          </h2>
          <p className="text-gray-700 mb-6">
            Comece com os templates de código ou acesse as bases de dados para seus próprios projetos.
          </p>
          <Link href="/cap1">
            <Button className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-8 py-3 text-base">
              Voltar aos Capítulos →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
