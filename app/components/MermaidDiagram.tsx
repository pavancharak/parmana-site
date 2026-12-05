"use client";

import { useEffect, useId, useState } from "react";

// Renders a Mermaid diagram on the client. Mermaid is loaded only here, so other pages do not pay for it.
// The fallback text is the diagram's own description, so the content is readable before or without rendering.
export function MermaidDiagram({
  code,
  label,
  fallback,
}: {
  code: string;
  label: string;
  fallback: string;
}) {
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
          fontSize: 16,
          themeVariables: {
            primaryColor: "#ffffff",
            primaryBorderColor: "#cbc8bd",
            primaryTextColor: "#0e1116",
            lineColor: "#5a6373",
            clusterBkg: "#f2f1ec",
            clusterBorder: "#0b6e66",
          },
        });
        const { svg: rendered } = await mermaid.render(diagramId, code);
        if (!cancelled) setSvg(rendered);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, diagramId]);

  if (failed) {
    return <p className="diagram-fallback">{fallback}</p>;
  }

  return (
    <div className="mermaid-diagram" role="img" aria-label={label}>
      {svg ? (
        // The SVG comes from Mermaid rendering our own fixed source with securityLevel "strict".
        <div className="mermaid-svg" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <p className="diagram-fallback">{fallback}</p>
      )}
    </div>
  );
}
