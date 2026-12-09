import React from 'react';
import './ProjectVisual.css';

export default function ProjectVisual({ type, title }) {
  return (
    <div className="project-visual" aria-label={`${title} architectural schematic`}>
      <div className="project-visual__grid-bg" aria-hidden="true" />
      {type === 'rag-pipeline' && <RagPipelineSvg />}
      {type === 'vision-grid' && <VisionGridSvg />}
      {type === 'orbital-system' && <OrbitalSystemSvg />}
      {type === 'ocr-matrix' && <OcrMatrixSvg />}
      {type === 'face-geometry' && <FaceGeometrySvg />}
      {type === 'network-nodes' && <NetworkNodesSvg />}
    </div>
  );
}

function RagPipelineSvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="Chef Guru RAG microservices architecture">
      <defs>
        <marker id="arrowBrass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#C2B280" />
        </marker>
      </defs>
      {/* Frame */}
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        CHEF GURU // RAG + QLORA MICROSERVICES
      </text>
      <text x="425" y="52" fill="#C2B280" fontSize="10" fontFamily="JetBrains Mono, monospace">
        F1: 0.91
      </text>

      {/* Nodes */}
      <g className="pv-node">
        <rect x="46" y="102" width="112" height="68" fill="#17261F" stroke="#687352" strokeWidth="1.2" />
        <text x="60" y="128" fill="#C2B280" fontSize="9.5" fontFamily="JetBrains Mono, monospace">01. VECTOR</text>
        <text x="60" y="148" fill="#EAE4D3" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">ChromaDB</text>
      </g>

      <g className="pv-node">
        <rect x="218" y="84" width="124" height="104" fill="#1F3329" stroke="#C2B280" strokeWidth="1.4" />
        <text x="234" y="112" fill="#C2B280" fontSize="9.5" fontFamily="JetBrains Mono, monospace">02. FINE-TUNED</text>
        <text x="234" y="135" fill="#EAE4D3" fontSize="13.5" fontFamily="Syne, sans-serif" fontWeight="700">Phi-3 QLoRA</text>
        <text x="234" y="156" fill="#B8B19E" fontSize="10" fontFamily="JetBrains Mono, monospace">RecipeNLG +</text>
        <text x="234" y="170" fill="#B8B19E" fontSize="10" fontFamily="JetBrains Mono, monospace">DistilBERT</text>
      </g>

      <g className="pv-node">
        <rect x="402" y="102" width="112" height="68" fill="#17261F" stroke="#687352" strokeWidth="1.2" />
        <text x="416" y="128" fill="#C2B280" fontSize="9.5" fontFamily="JetBrains Mono, monospace">03. EDGE</text>
        <text x="416" y="148" fill="#EAE4D3" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">RPi 5 · 20 Lang</text>
      </g>

      {/* Connectors */}
      <line x1="158" y1="136" x2="212" y2="136" stroke="#C2B280" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#arrowBrass)" />
      <line x1="342" y1="136" x2="396" y2="136" stroke="#C2B280" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#arrowBrass)" />

      {/* Bottom Stack Bar */}
      <rect x="46" y="232" width="468" height="72" fill="#17261F" stroke="#2B4135" strokeWidth="1" />
      <text x="64" y="256" fill="#909C78" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
        OBSERVABILITY & CACHE BUS
      </text>
      <text x="64" y="282" fill="#EAE4D3" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
        Flask · Spring Boot · Redis · MongoDB · Nginx · Prometheus · Grafana
      </text>
    </svg>
  );
}

function VisionGridSvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="VigiLens multi-feed surveillance schematic">
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        VIGILENS // MULTI-FEED INTRUDER TELEMETRY
      </text>
      <text x="404" y="52" fill="#C2B280" fontSize="10" fontFamily="JetBrains Mono, monospace">
        NATIONAL WINNER
      </text>

      {/* Camera Quadrant Grid */}
      <line x1="280" y1="74" x2="280" y2="306" stroke="#2B4135" strokeWidth="1" />
      <line x1="46" y1="190" x2="514" y2="190" stroke="#2B4135" strokeWidth="1" />

      <text x="56" y="96" fill="#687352" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CAM_01 // ACTIVE</text>
      <text x="296" y="96" fill="#687352" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CAM_02 // ACTIVE</text>
      <text x="56" y="214" fill="#687352" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CAM_03 // ACTIVE</text>
      <text x="296" y="214" fill="#C2B280" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CAM_04 // ALERT_HOOK</text>

      {/* Detection Bounding Box */}
      <g className="pv-pulse">
        <rect x="336" y="226" width="128" height="68" fill="rgba(194,178,128,0.08)" stroke="#C2B280" strokeWidth="1.5" />
        <path d="M 336 238 L 336 226 L 348 226 M 452 226 L 464 226 L 464 238 M 336 282 L 336 294 L 348 294 M 452 294 L 464 294 L 464 282" stroke="#EAE4D3" strokeWidth="2" fill="none" />
        <text x="346" y="244" fill="#EAE4D3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">YOLO + CNN</text>
        <text x="346" y="278" fill="#C2B280" fontSize="9" fontFamily="JetBrains Mono, monospace">LOW-LATENCY STREAM</text>
      </g>

      {/* Silhouette Target Wireframe */}
      <circle cx="160" cy="130" r="28" fill="none" stroke="#687352" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="120" y1="130" x2="200" y2="130" stroke="#687352" strokeWidth="0.8" />
      <line x1="160" y1="90" x2="160" y2="170" stroke="#687352" strokeWidth="0.8" />
    </svg>
  );
}

function OrbitalSystemSvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="Cosmex 3D celestial and RAG schematic">
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        COSMEX // THREE.JS ORBITAL + NASA RAG
      </text>

      {/* Elliptical Orbits */}
      <g transform="translate(280, 190)">
        <circle cx="0" cy="0" r="20" fill="#C2B280" opacity="0.85" />
        <circle cx="0" cy="0" r="32" fill="none" stroke="#C2B280" strokeWidth="0.8" opacity="0.4" />
        <ellipse cx="0" cy="0" rx="84" ry="42" transform="rotate(-14)" fill="none" stroke="#687352" strokeWidth="1" />
        <ellipse cx="0" cy="0" rx="142" ry="68" transform="rotate(-14)" fill="none" stroke="#687352" strokeWidth="1" strokeDasharray="4 4" />
        <ellipse cx="0" cy="0" rx="205" ry="96" transform="rotate(-14)" fill="none" stroke="#2B4135" strokeWidth="1.2" />

        <circle cx="76" cy="-28" r="7" fill="#EAE4D3" />
        <circle cx="-130" cy="36" r="10" fill="#909C78" />
        <circle cx="176" cy="-54" r="5" fill="#C2B280" />
      </g>

      <text x="42" y="314" fill="#B8B19E" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Spring Boot · PostgreSQL (JSONB) · LangChain · NASA APIs
      </text>
    </svg>
  );
}

function OcrMatrixSvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="Medical OCR document extraction schematic">
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        MEDICAL OCR // CLINICAL EXTRACTION PIPELINE
      </text>

      {/* Document Sheet */}
      <rect x="52" y="84" width="176" height="218" fill="#17261F" stroke="#687352" strokeWidth="1.2" />
      <line x1="72" y1="114" x2="188" y2="114" stroke="#C2B280" strokeWidth="2" />
      <line x1="72" y1="142" x2="206" y2="142" stroke="#2B4135" strokeWidth="6" />
      <line x1="72" y1="164" x2="174" y2="164" stroke="#2B4135" strokeWidth="6" />
      <rect x="70" y="186" width="138" height="28" fill="rgba(194,178,128,0.12)" stroke="#C2B280" strokeWidth="1" />
      <text x="80" y="204" fill="#EAE4D3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LAB_METRIC_PARSE</text>
      <line x1="72" y1="236" x2="196" y2="236" stroke="#2B4135" strokeWidth="6" />
      <line x1="72" y1="258" x2="162" y2="258" stroke="#2B4135" strokeWidth="6" />

      {/* Extraction Bridge */}
      <line x1="228" y1="198" x2="296" y2="198" stroke="#C2B280" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Structured JSON Output */}
      <rect x="296" y="84" width="214" height="218" fill="#1F3329" stroke="#C2B280" strokeWidth="1.2" />
      <text x="316" y="114" fill="#C2B280" fontSize="10" fontFamily="JetBrains Mono, monospace">{'{'}</text>
      <text x="328" y="140" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace">"ocr": ["Donut", "Tesseract"],</text>
      <text x="328" y="168" fill="#EAE4D3" fontSize="10" fontFamily="JetBrains Mono, monospace">"reasoner": "Gemini",</text>
      <text x="328" y="196" fill="#EAE4D3" fontSize="10" fontFamily="JetBrains Mono, monospace">"service": "Flask API",</text>
      <text x="328" y="224" fill="#C2B280" fontSize="10" fontFamily="JetBrains Mono, monospace">"output": "Structured Insights"</text>
      <text x="316" y="252" fill="#C2B280" fontSize="10" fontFamily="JetBrains Mono, monospace">{'}'}</text>
    </svg>
  );
}

function FaceGeometrySvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="Nethra facial landmark attendance schematic">
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        NETHRA (AUTOATTEND) // LANDMARK PREPROCESSING
      </text>

      {/* Biometric Frame */}
      <g transform="translate(280, 188)">
        <polygon points="0,-84 62,-42 54,48 0,88 -54,48 -62,-42" fill="none" stroke="#687352" strokeWidth="1.2" />
        <polygon points="0,-52 38,-22 32,32 0,56 -32,32 -38,-22" fill="none" stroke="#C2B280" strokeWidth="1" strokeDasharray="3 3" />
        {/* Landmark Points */}
        <circle cx="-24" cy="-22" r="3.5" fill="#EAE4D3" />
        <circle cx="24" cy="-22" r="3.5" fill="#EAE4D3" />
        <circle cx="0" cy="4" r="3.5" fill="#C2B280" />
        <circle cx="-18" cy="30" r="3" fill="#909C78" />
        <circle cx="18" cy="30" r="3" fill="#909C78" />
        <line x1="-24" y1="-22" x2="24" y2="-22" stroke="#C2B280" strokeWidth="0.9" />
        <line x1="-24" y1="-22" x2="0" y2="4" stroke="#687352" strokeWidth="0.9" />
        <line x1="24" y1="-22" x2="0" y2="4" stroke="#687352" strokeWidth="0.9" />
        <line x1="0" y1="4" x2="-18" y2="30" stroke="#687352" strokeWidth="0.9" />
        <line x1="0" y1="4" x2="18" y2="30" stroke="#687352" strokeWidth="0.9" />
      </g>

      <text x="42" y="314" fill="#B8B19E" fontSize="10" fontFamily="JetBrains Mono, monospace">
        OpenCV · Face Recognition · Flask REST · Structured Reports
      </text>
    </svg>
  );
}

function NetworkNodesSvg() {
  return (
    <svg viewBox="0 0 560 360" className="project-visual__svg" role="img" aria-label="Virtual Vidhya distributed learning node map">
      <rect x="24" y="24" width="512" height="312" fill="none" stroke="#2B4135" strokeWidth="1" />
      <text x="42" y="52" fill="#909C78" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        VIRTUAL VIDHYA // ACCESSIBLE MERN ARCHITECTURE
      </text>

      {/* Hub and Spokes */}
      <g stroke="#687352" strokeWidth="1.1">
        <line x1="280" y1="185" x2="112" y2="115" />
        <line x1="280" y1="185" x2="448" y2="115" />
        <line x1="280" y1="185" x2="128" y2="262" />
        <line x1="280" y1="185" x2="432" y2="262" />
      </g>

      <circle cx="280" cy="185" r="42" fill="#1F3329" stroke="#C2B280" strokeWidth="1.5" />
      <text x="249" y="182" fill="#EAE4D3" fontSize="11" fontFamily="Syne, sans-serif" fontWeight="700">MERN</text>
      <text x="246" y="198" fill="#C2B280" fontSize="9" fontFamily="JetBrains Mono, monospace">CORE_HUB</text>

      {[
        { x: 112, y: 115, label: 'MongoDB' },
        { x: 448, y: 115, label: 'Express.js' },
        { x: 128, y: 262, label: 'React UI' },
        { x: 432, y: 262, label: 'Node.js' }
      ].map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="28" fill="#17261F" stroke="#687352" strokeWidth="1.2" />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fill="#EAE4D3"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
