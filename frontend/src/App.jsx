import { useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "./components/Navbar.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { StatsBar } from "./components/StatsBar.jsx";
import { ToolkitSection } from "./components/ToolkitSection.jsx";
import { WhyDevBoxSection } from "./components/WhyDevBoxSection.jsx";
import { CtaBanner } from "./components/CtaBanner.jsx";
import { Footer } from "./components/Footer.jsx";
import { ToolModal } from "./components/ToolModal.jsx";
import { ToolPage } from "./pages/ToolPage.jsx";
import { fetchHealth, fetchTools } from "./services/api.js";
import { TOOL_REGISTRY } from "./tools/registry.js";

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [activeTool, setActiveTool] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const healthQuery = useQuery({
    queryKey: ["api-health"],
    queryFn: fetchHealth,
  });

  useQuery({
    queryKey: ["api-tools"],
    queryFn: () => fetchTools(),
  });

  const apiConnected = Boolean(healthQuery.data && healthQuery.data.status === "ok");

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TOOL_REGISTRY;
    return TOOL_REGISTRY.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const scrollToTools = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  };

  const quickOpenTool = (toolId) => {
    const found = TOOL_REGISTRY.find((t) => t.id === toolId) ?? TOOL_REGISTRY[0];
    if (found) setActiveTool(found);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        apiConnected={apiConnected}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection
                  onExploreTools={scrollToTools}
                  onQuickOpenTool={quickOpenTool}
                />
                <StatsBar />
                <ToolkitSection
                  tools={filteredTools}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery("")}
                  onSelectTool={setActiveTool}
                />
                <WhyDevBoxSection />
                <CtaBanner onGetStarted={scrollToTools} />
              </>
            }
          />
          <Route path="/tools/:toolId" element={<ToolPage />} />
        </Routes>
      </main>

      <Footer />

      <ToolModal
        key={activeTool?.id ?? "closed"}
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />
    </div>
  );
}

export default App;
