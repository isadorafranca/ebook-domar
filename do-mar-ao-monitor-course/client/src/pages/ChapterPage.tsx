import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Streamdown } from "streamdown";

const chapterData: Record<string, any> = {
  cap1: {
    number: 1,
    icon: "🌍",
    title: "Acessando Dados Ambientais Reais",
    content: `## Introdução

Dados são o combustível da ciência moderna. Felizmente, existe um vasto ecossistema de bases de dados abertas que disponibilizam informações sobre biodiversidade, clima, oceanos e genética. Neste capítulo, você aprenderá a localizar, acessar e baixar dados de fontes confiáveis e globalmente reconhecidas.

## GBIF: Global Biodiversity Information Facility

O GBIF é a maior plataforma de dados de biodiversidade do mundo, agregando informações sobre ocorrências de espécies de milhares de instituições. Você pode acessar dados sobre onde espécies foram observadas, quando foram registradas e por quem.

**Como usar:** Visite [gbif.org](https://www.gbif.org), busque uma espécie de interesse e baixe os dados em formato CSV. Cada registro inclui coordenadas geográficas, data de observação e identificação da espécie.

## Dados Climáticos e Oceanográficos

Plataformas como **Copernicus** (da Agência Espacial Europeia) e **NOAA** (Administração Nacional Oceânica e Atmosférica dos EUA) disponibilizam dados sobre temperatura da superfície do mar, salinidade, correntes oceânicas e variáveis atmosféricas.

**Como usar:** Acesse o Climate Data Store do Copernicus ou o portal NOAA, selecione variáveis de interesse (ex: temperatura do mar), defina um intervalo espacial e temporal, e baixe os dados em formatos como NetCDF ou GeoTIFF.

## Dados Genéticos

O NCBI (National Center for Biotechnology Information) e o GenBank disponibilizam sequências de DNA de organismos marinhos. Esses dados são valiosos para estudos de diversidade genética, evolução e identificação de espécies.

**Como usar:** Acesse [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov), use a ferramenta BLAST para buscar sequências similares ou baixe conjuntos de dados genômicos completos para análises comparativas.`,
    nextChapter: "cap2",
    prevChapter: "intro",
  },
  cap2: {
    number: 2,
    icon: "📊",
    title: "Estruturando Bancos Científicos do Zero",
    content: `## Princípios de Tidy Data

Dados bem organizados são a base de análises confiáveis. O conceito de **Tidy Data** define três princípios fundamentais:

1. **Cada variável em uma coluna:** Temperatura, salinidade, profundidade—cada medida em sua própria coluna.
2. **Cada observação em uma linha:** Cada registro de coleta de dados ocupa uma linha.
3. **Cada tipo de dado em uma tabela:** Dados de espécies em uma tabela, dados ambientais em outra.

## Estrutura de Metadados

Metadados são dados sobre dados. Eles descrevem a origem, qualidade e contexto de seus dados. Um banco de dados bem documentado deve incluir:

- **Título:** Nome descritivo do conjunto
- **Descrição:** Resumo do conteúdo
- **Data de Coleta:** Período coberto
- **Localização:** Área geográfica
- **Responsável:** Quem coletou/mantém
- **Licença:** Termos de uso
- **Unidades:** Escalas de medida

## Formatos Recomendados

Diferentes formatos servem para diferentes propósitos:

- **CSV:** Simples, universal, legível em qualquer editor de texto.
- **Parquet:** Formato binário comprimido, excelente para grandes volumes.
- **GeoPackage:** Combina dados geográficos com atributos.
- **NetCDF:** Padrão em climatologia e oceanografia.`,
    nextChapter: "cap3",
    prevChapter: "cap1",
  },
  cap3: {
    number: 3,
    icon: "🧹",
    title: "Limpeza de Dados e Erros Comuns",
    content: `## Tratamento de Valores Ausentes

Dados reais sempre contêm lacunas. Valores ausentes podem surgir por falhas de equipamento, erros de entrada ou simplesmente porque uma medida não foi coletada. As estratégias incluem:

1. **Remoção:** Se menos de 5% dos dados estão ausentes, remover linhas pode ser apropriado.
2. **Imputação:** Substituir valores ausentes pela média, mediana ou usando modelos preditivos.
3. **Indicador:** Criar uma coluna booleana marcando dados imputados para transparência.

## Padronização Taxonômica

Nomes de espécies variam. Um peixe pode ser registrado como "Lutjanus analis", "Lutjanus anallis" (erro de digitação) ou "Vermelho-do-Atlântico" (nome comum). A base **World Register of Marine Species (WoRMS)** fornece nomes padronizados e válidos.

**Abordagem:** Use APIs do WoRMS para validar e padronizar nomes de espécies em seus dados.

## Erros de Coordenadas Geográficas

Coordenadas incorretas são comuns. Validações incluem:

1. **Verificação de limites:** Latitude entre -90 e 90, longitude entre -180 e 180.
2. **Verificação de contexto:** Coordenadas devem estar em ambiente apropriado.
3. **Detecção de outliers:** Pontos muito distantes de outros registros podem ser erros.`,
    nextChapter: "cap4",
    prevChapter: "cap2",
  },
  cap4: {
    number: 4,
    icon: "🔍",
    title: "Explorando Padrões Ecológicos",
    content: `## Riqueza e Abundância

**Riqueza** é o número de espécies diferentes em um local. **Abundância** é quantos indivíduos de cada espécie existem. Juntas, essas métricas descrevem a biodiversidade.

Você pode calcular:

- **Riqueza total:** Número de espécies únicas.
- **Índice de Shannon:** Mede riqueza e equitabilidade.
- **Índice de Simpson:** Probabilidade de dois indivíduos aleatórios serem da mesma espécie.

## Distribuição Espacial

Onde as espécies ocorrem? Mapas de calor mostram concentrações de biodiversidade. Análises de agrupamento (clustering) identificam "hotspots" de conservação—áreas com alta riqueza e endemismo.

## Correlações Ambientais

Espécies não ocorrem aleatoriamente. Elas preferem certas temperaturas, profundidades e tipos de substrato. Análises de correlação revelam essas preferências, ajudando a prever onde espécies ocorrerão sob diferentes cenários climáticos.`,
    nextChapter: "cap5",
    prevChapter: "cap3",
  },
  cap5: {
    number: 5,
    icon: "📈",
    title: "Visualizações Simples e Úteis",
    content: `## Mapas de Calor de Biodiversidade

Um mapa de calor sobrepõe dados de riqueza de espécies em uma grade geográfica, usando cores para representar intensidade. Áreas vermelhas indicam alta biodiversidade; áreas azuis, baixa biodiversidade.

**Ferramentas:** Matplotlib, Folium (Python) ou QGIS (software de SIG).

## Gráficos de Séries Temporais

Dados oceanográficos variam ao longo do tempo. Gráficos de linha mostram tendências em temperatura, salinidade ou concentração de nutrientes. Adicione intervalos de confiança para comunicar incerteza.

## Exportação para Publicações

Figuras de alta qualidade são essenciais para artigos científicos. Exporte em formato vetorial (PDF, SVG) para manter qualidade em qualquer tamanho. Inclua legendas descritivas e barras de escala em mapas.`,
    nextChapter: "cap6",
    prevChapter: "cap4",
  },
  cap6: {
    number: 6,
    icon: "💻",
    title: "Google Colab como Ambiente de Trabalho",
    content: `## Configuração Inicial

Google Colab é um ambiente Jupyter gratuito na nuvem. Não requer instalação local—você trabalha direto no navegador.

**Primeiros passos:** Acesse [colab.research.google.com](https://colab.research.google.com), crie um novo notebook e comece a escrever código Python.

## Importação de Bibliotecas Essenciais

As bibliotecas fundamentais para análise de dados ambientais incluem:

- **Pandas:** Manipulação e análise de dados tabulares.
- **GeoPandas:** Extensão do Pandas para dados geográficos.
- **Matplotlib e Seaborn:** Visualização estática.
- **Folium:** Mapas interativos.
- **NumPy:** Computação numérica.

## Compartilhamento e Reprodutibilidade

Um dos maiores benefícios do Colab é a facilidade de compartilhamento. Você pode compartilhar um notebook com colegas, que podem executar o código e reproduzir seus resultados. Documente cada célula com comentários explicativos.`,
    nextChapter: "cap7",
    prevChapter: "cap5",
  },
  cap7: {
    number: 7,
    icon: "🔓",
    title: "Bases Abertas de Dados e Ética",
    content: `## O Ecossistema de Dados Abertos

Dados abertos são acessíveis, reutilizáveis e redistribuíveis. Instituições como GBIF, NOAA e NCBI adotam essa filosofia, acelerando a pesquisa científica e democratizando o acesso ao conhecimento.

## Licenciamento

Dados abertos não significam "sem restrições". Licenças definem como você pode usar os dados:

- **Creative Commons BY:** Você pode usar, desde que cite a fonte.
- **Creative Commons BY-SA:** Além de citar, você deve compartilhar derivados sob a mesma licença.
- **Public Domain:** Sem restrições.

## Citação de Fontes

Sempre cite os dados que você usa. Uma citação típica inclui: autor, ano, título, fonte, URL e data de acesso.

## O Futuro da Ciência Aberta na Conservação

A tendência global é clara: dados abertos e reprodutibilidade são pilares da ciência moderna. Plataformas como Zenodo, OSF e repositórios institucionais facilitam o compartilhamento de dados, código e resultados.`,
    nextChapter: null,
    prevChapter: "cap6",
  },
};

const navigationOrder = ["intro", "cap1", "cap2", "cap3", "cap4", "cap5", "cap6", "cap7"];

export default function ChapterPage() {
  const [, params] = useRoute("/:chapter");
  const chapterId = params?.chapter || "intro";
  const chapter = chapterData[chapterId];

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-purple-900 mb-4">Capítulo não encontrado</h1>
          <Link href="/intro">
            <Button>Voltar para a Introdução</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white py-8 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{chapter.icon}</span>
            <div>
              <div className="text-sm font-semibold text-purple-200">CAPÍTULO {chapter.number}</div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {chapter.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-8 py-12">
        <div className="prose prose-lg max-w-none text-gray-800">
          <Streamdown>{chapter.content}</Streamdown>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-4xl mx-auto px-8 py-8 border-t border-gray-200">
        <div className="flex justify-between items-center gap-4">
          {chapter.prevChapter ? (
            <Link href={`/${chapter.prevChapter}`}>
              <Button variant="outline" className="flex items-center gap-2">
                <ChevronLeft size={18} />
                Capítulo Anterior
              </Button>
            </Link>
          ) : (
            <div />
          )}

          <Link href="/intro">
            <Button variant="outline">Voltar para Introdução</Button>
          </Link>

          {chapter.nextChapter ? (
            <Link href={`/${chapter.nextChapter}`}>
              <Button className="bg-purple-700 hover:bg-purple-800 text-white flex items-center gap-2">
                Próximo Capítulo
                <ChevronRight size={18} />
              </Button>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="bg-purple-50 py-8 px-8 mt-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-600 mb-3">Progresso do Curso</p>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-lime-400 to-purple-600 h-2 rounded-full transition-all"
              style={{
                width: `${((navigationOrder.indexOf(chapterId) + 1) / navigationOrder.length) * 100}%`,
              }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-2">
            {navigationOrder.indexOf(chapterId) + 1} de {navigationOrder.length}
          </p>
        </div>
      </div>
    </div>
  );
}
