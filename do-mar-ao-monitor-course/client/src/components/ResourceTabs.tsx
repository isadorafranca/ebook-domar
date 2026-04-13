import { useState } from "react";
import ResourceCard from "./ResourceCard";

interface Resource {
  id: string;
  icon: string;
  title: string;
  description: string;
  url?: string;
  downloadUrl?: string;
  type: "dataset" | "article" | "code" | "tool" | "guide";
  relevance?: string[];
}

interface ResourceTabsProps {
  tabs: {
    id: string;
    label: string;
    icon: string;
    resources: Resource[];
  }[];
}

export default function ResourceTabs({ tabs }: ResourceTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "");

  const activeResources = tabs.find((tab) => tab.id === activeTab)?.resources || [];

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-8 border-b-2 border-dashed border-lime-400 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-lime-400 text-purple-900 shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeResources.map((resource) => (
          <ResourceCard key={resource.id} {...resource} />
        ))}
      </div>

      {/* Empty State */}
      {activeResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhum recurso disponível nesta categoria.</p>
        </div>
      )}
    </div>
  );
}
