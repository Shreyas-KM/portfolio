import React from "react";

export function ProjectDiagram({ type }) {
  if (type === "scanner") {
    return (
      <svg
        viewBox="0 0 460 190"
        className="w-full h-auto"
        role="img"
        aria-label="Vulnerability assessment scan pipeline diagram"
      >
        <defs>
          <marker
            id="arrow-light"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E8DAC3" />
          </marker>
          <marker
            id="arrow-accent"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E06C4A" />
          </marker>
        </defs>

        <line x1="16" y1="22" x2="444" y2="22" stroke="rgba(242,237,228,0.22)" strokeDasharray="2 4" />
        <text x="16" y="15" fontFamily="Space Mono, monospace" fontSize="9" fill="#B5AB9A">
          NON-INTRUSIVE OWASP SCAN PIPELINE
        </text>

        {/* Box 1: Target */}
        <rect x="16" y="64" width="90" height="58" fill="#191D18" stroke="#E8DAC3" strokeWidth="1.2" />
        <text x="61" y="88" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" fontWeight="700" fill="#F2EDE4">
          TARGET
        </text>
        <text x="61" y="103" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="9" fill="#B5AB9A">
          Web App / API
        </text>

        <line x1="106" y1="93" x2="136" y2="93" stroke="#E8DAC3" strokeWidth="1.2" markerEnd="url(#arrow-light)" />

        {/* Box 2: Recon + Checks */}
        <rect x="138" y="46" width="132" height="94" fill="#212620" stroke="#E8DAC3" strokeWidth="1.2" />
        <rect x="138" y="46" width="132" height="20" fill="#F2EDE4" />
        <text x="204" y="60" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="8.5" fontWeight="700" fill="#171614">
          DJANGO + PYTHON
        </text>
        <text x="150" y="82" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#F2EDE4">
          · Weak headers
        </text>
        <text x="150" y="98" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#F2EDE4">
          · Exposed services
        </text>
        <text x="150" y="114" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#F2EDE4">
          · Misconfigurations
        </text>
        <text x="150" y="130" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#E06C4A">
          · App-layer flaws
        </text>

        <line x1="270" y1="93" x2="300" y2="93" stroke="#E06C4A" strokeWidth="1.2" markerEnd="url(#arrow-accent)" />

        {/* Box 3: Report */}
        <rect x="302" y="54" width="142" height="78" fill="#191D18" stroke="#E06C4A" strokeWidth="1.3" />
        <text x="314" y="75" fontFamily="Space Mono, monospace" fontSize="9" fontWeight="700" fill="#E06C4A">
          RISK REPORT
        </text>
        <line x1="314" y1="81" x2="432" y2="81" stroke="rgba(242,237,228,0.18)" strokeWidth="1" />
        <rect x="314" y="90" width="24" height="8" fill="#E06C4A" />
        <text x="344" y="97" fontFamily="Albert Sans, sans-serif" fontSize="8.5" fill="#F2EDE4">
          High · Remediation
        </text>
        <rect x="314" y="105" width="38" height="8" fill="#E4B363" />
        <text x="358" y="112" fontFamily="Albert Sans, sans-serif" fontSize="8.5" fill="#F2EDE4">
          Med · Fix steps
        </text>
        <rect x="314" y="119" width="52" height="5" fill="#7CC49E" />

        <text x="16" y="170" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#B5AB9A">
          REACT.JS UI  ←  REST API  ←  20+ AUTOMATED CHECKS
        </text>
      </svg>
    );
  }

  if (type === "logbot") {
    return (
      <svg
        viewBox="0 0 460 190"
        className="w-full h-auto"
        role="img"
        aria-label="AI log analysis chatbot using ClickHouse and MCP"
      >
        <defs>
          <marker
            id="arrow-light-2"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E8DAC3" />
          </marker>
        </defs>

        <line x1="16" y1="22" x2="444" y2="22" stroke="rgba(242,237,228,0.22)" strokeDasharray="2 4" />
        <text x="16" y="15" fontFamily="Space Mono, monospace" fontSize="9" fill="#B5AB9A">
          CLICKHOUSE × MCP LOG INTELLIGENCE
        </text>

        {/* Left: Log store */}
        <rect x="16" y="48" width="108" height="90" fill="#191D18" stroke="#E8DAC3" strokeWidth="1.2" />
        <text x="70" y="68" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" fontWeight="700" fill="#F2EDE4">
          CLICKHOUSE
        </text>
        {[80, 92, 104, 116].map((y, idx) => (
          <line
            key={y}
            x1="28"
            y1={y}
            x2={idx === 2 ? 98 : 112}
            y2={y}
            stroke={idx === 2 ? "#E06C4A" : "rgba(242,237,228,0.3)"}
            strokeWidth={idx === 2 ? "2.5" : "2"}
          />
        ))}
        <text x="70" y="131" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="7.5" fill="#B5AB9A">
          SQL · APP LOGS
        </text>

        <line x1="124" y1="93" x2="162" y2="93" stroke="#E8DAC3" strokeWidth="1.2" markerEnd="url(#arrow-light-2)" />

        {/* Center: MCP Bridge */}
        <rect x="164" y="58" width="122" height="70" fill="#F2EDE4" />
        <text x="225" y="84" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="10" fontWeight="700" fill="#171614">
          MCP SERVER
        </text>
        <text x="225" y="100" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="9" fill="#575046">
          Python tool layer
        </text>
        <text x="225" y="114" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="8" fill="#B83B24">
          NL → SQL → Insight
        </text>

        <line x1="286" y1="78" x2="322" y2="66" stroke="#E8DAC3" strokeWidth="1.2" markerEnd="url(#arrow-light-2)" />
        <line x1="286" y1="108" x2="322" y2="120" stroke="#E8DAC3" strokeWidth="1.2" markerEnd="url(#arrow-light-2)" />

        {/* Output top: Security Insights */}
        <rect x="324" y="42" width="120" height="44" fill="#191D18" stroke="#7CC49E" strokeWidth="1.2" />
        <text x="384" y="61" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="8.5" fontWeight="700" fill="#7CC49E">
          SEC INSIGHTS
        </text>
        <text x="384" y="75" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="8.5" fill="#B5AB9A">
          Anomaly summaries
        </text>

        {/* Output bottom: OpenAPI */}
        <rect x="324" y="100" width="120" height="44" fill="#191D18" stroke="#E06C4A" strokeWidth="1.2" />
        <text x="384" y="119" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="8.5" fontWeight="700" fill="#E06C4A">
          OPENAPI SPEC
        </text>
        <text x="384" y="133" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="8.5" fill="#B5AB9A">
          Auto-documented
        </text>

        <text x="16" y="170" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#B5AB9A">
          LARGE-SCALE LOG TRIAGE  ·  ZERO MANUAL SCHEMA DRIFT
        </text>
      </svg>
    );
  }

  // Multi-AZ VPC Diagram
  return (
    <svg
      viewBox="0 0 460 190"
      className="w-full h-auto"
      role="img"
      aria-label="AWS Multi-AZ VPC architecture diagram"
    >
      <line x1="16" y1="22" x2="444" y2="22" stroke="rgba(242,237,228,0.22)" strokeDasharray="2 4" />
      <text x="16" y="15" fontFamily="Space Mono, monospace" fontSize="9" fill="#B5AB9A">
        AWS MULTI-AZ VPC · PRIVATE EGRESS TOPOLOGY
      </text>

      {/* Outer VPC Boundary */}
      <rect x="16" y="34" width="428" height="122" fill="none" stroke="rgba(232,218,195,0.55)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="26" y="48" fontFamily="Space Mono, monospace" fontSize="8" fill="#E8DAC3">
        VPC (2 AVAILABILITY ZONES)
      </text>

      {/* ALB */}
      <rect x="172" y="44" width="116" height="24" fill="#E06C4A" />
      <text x="230" y="59" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="8.5" fontWeight="700" fill="#121511">
        APP LOAD BALANCER
      </text>

      {/* Connecting lines to AZ-a & AZ-b */}
      <line x1="200" y1="68" x2="124" y2="86" stroke="#E8DAC3" strokeWidth="1" />
      <line x1="260" y1="68" x2="336" y2="86" stroke="#E8DAC3" strokeWidth="1" />

      {/* AZ-a */}
      <rect x="30" y="84" width="186" height="62" fill="#191D18" stroke="rgba(242,237,228,0.22)" strokeWidth="1" />
      <text x="40" y="97" fontFamily="Space Mono, monospace" fontSize="7.5" fill="#B5AB9A">
        AZ-A
      </text>
      <rect x="40" y="104" width="76" height="32" fill="#252B23" stroke="#E8DAC3" strokeWidth="1" />
      <text x="78" y="118" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="7.5" fontWeight="700" fill="#F2EDE4">
        NAT GW
      </text>
      <text x="78" y="129" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="7.5" fill="#B5AB9A">
        Public subnet
      </text>
      <rect x="128" y="104" width="78" height="32" fill="#F2EDE4" />
      <text x="167" y="118" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="7.5" fontWeight="700" fill="#171614">
        APP (ASG)
      </text>
      <text x="167" y="129" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="7.5" fill="#575046">
        Private subnet
      </text>
      <line x1="128" y1="120" x2="116" y2="120" stroke="#E06C4A" strokeWidth="1.2" />

      {/* AZ-b */}
      <rect x="244" y="84" width="186" height="62" fill="#191D18" stroke="rgba(242,237,228,0.22)" strokeWidth="1" />
      <text x="254" y="97" fontFamily="Space Mono, monospace" fontSize="7.5" fill="#B5AB9A">
        AZ-B
      </text>
      <rect x="254" y="104" width="78" height="32" fill="#F2EDE4" />
      <text x="293" y="118" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="7.5" fontWeight="700" fill="#171614">
        APP (ASG)
      </text>
      <text x="293" y="129" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="7.5" fill="#575046">
        Private subnet
      </text>
      <rect x="344" y="104" width="76" height="32" fill="#252B23" stroke="#E8DAC3" strokeWidth="1" />
      <text x="382" y="118" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="7.5" fontWeight="700" fill="#F2EDE4">
        NAT GW
      </text>
      <text x="382" y="129" textAnchor="middle" fontFamily="Albert Sans, sans-serif" fontSize="7.5" fill="#B5AB9A">
        Public subnet
      </text>
      <line x1="332" y1="120" x2="344" y2="120" stroke="#E06C4A" strokeWidth="1.2" />

      <text x="16" y="174" fontFamily="Space Mono, monospace" fontSize="8.5" fill="#B5AB9A">
        NO PUBLIC INSTANCE EXPOSURE  ·  FAILS OVER ACROSS ZONES
      </text>
    </svg>
  );
}
