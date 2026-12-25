export const PROFILE = {
  name: "Shreyas K M",
  monogram: "SKM",
  location: "Bagalkot, Karnataka",
  phone: "+91 63631 71766",
  email: "shreyasmulimani43@gmail.com",
  links: {
    linkedin: {
      label: "linkedin.com/in/shreyasmulimani",
      href: "https://linkedin.com/in/shreyasmulimani",
    },
    github: {
      label: "github.com/shreyasmulimani",
      href: "https://github.com/shreyasmulimani",
    },
    leetcode: {
      label: "shreyasmulimani",
      href: "https://leetcode.com/u/shreyas__k__mulimani/",
    },
  },
  roleTitle: "Application Security & Software Engineer",
  summary:
    "Application security engineer (B.E. Information Science, 2026) who has assessed 30+ web applications for XSS, insecure headers, and exposed services, and built 20+ automated security checks in Python that turn findings into risk-rated remediation reports. Built an AI log-analysis assistant on ClickHouse and MCP. Works across React, REST APIs, and AWS to collaborate with developers on secure design. Solved 150+ LeetCode problems.",
  resumePdfPath: "/SHREYAS_CV_2026.pdf",
  resumeDownloadName: "Shreyas_KM_Resume_2026.pdf",
};

export const KEY_FIGURES = [
  {
    value: "30+",
    label: "Web Apps Assessed",
    note: "XSS, weak headers & exposed services",
  },
  {
    value: "20+",
    label: "Python Security Checks",
    note: "Automated risk-rated reports",
  },
  {
    value: "150+",
    label: "LeetCode Problems",
    note: "Algorithms & data structures",
  },
  {
    value: "8.80",
    label: "B.E. CGPA (2026)",
    note: "Basaveshwara Engineering College",
  },
];

export const EXPERIENCE = [
  {
    id: "string-stack",
    index: "01",
    role: "Web Development Intern",
    company: "String Stack",
    period: "Aug 2026 – Present",
    status: "CURRENT",
    domain: "Frontend & APIs",
    bullets: [
      "Build responsive interfaces and reusable React components using HTML, CSS, and JavaScript.",
      "Integrate REST APIs into the course dashboard and user-profile modules, supporting active learners and the internal content team.",
    ],
    stack: ["React", "JavaScript", "HTML", "CSS", "REST APIs"],
  },
  {
    id: "barracuda",
    index: "02",
    role: "Application Security Intern",
    company: "Barracuda Networks",
    period: "Sep 2025 – Mar 2026",
    status: "COMPLETED",
    domain: "AppSec & AI",
    bullets: [
      "Assessed 30+ web applications and identified vulnerabilities, including XSS and missing security headers, with remediation guidance for developers.",
      "Built 20+ security checks for a Python scanning platform covering misconfigurations, weak headers, and exposed services.",
      "Mapped target technology stacks through reconnaissance to prioritize risk.",
      "Developed an AI assistant (Python, ClickHouse, MCP) for natural-language log analysis; generated OpenAPI specs with AI to speed up API documentation.",
      "Partnered with product managers to turn findings into security improvements.",
    ],
    stack: ["Python", "OWASP", "XSS", "ClickHouse", "MCP", "OpenAPI"],
  },
];

export const PROJECTS = [
  {
    id: "vuln-platform",
    index: "01",
    title: "Vulnerability Assessment Platform",
    subtitle: "Non-intrusive web security scanner",
    year: "2025",
    org: "Barracuda",
    diagramKey: "scanner",
    category: "Security",
    stack: ["Python", "Django", "React.js", "REST APIs"],
    summary:
      "Built a non-intrusive web scanner detecting misconfigurations, weak headers, exposed services, and application-layer flaws, aligned with OWASP guidelines.",
    highlights: [
      "Built a non-intrusive web scanner detecting misconfigurations, weak headers, exposed services, and application-layer flaws, aligned with OWASP guidelines.",
      "Generated reports with risk ratings and remediation steps for each finding.",
    ],
    artifactTag: "FIG. 01 · SCAN PIPELINE",
  },
  {
    id: "ai-log-chatbot",
    index: "02",
    title: "AI Log Analysis Chatbot",
    subtitle: "Natural-language security telemetry",
    year: "2026",
    org: "Barracuda",
    diagramKey: "logbot",
    category: "AI",
    stack: ["Python", "ClickHouse", "SQL", "MCP"],
    summary:
      "Built an assistant that analyzes large-scale application logs for security insights and automates OpenAPI specification generation.",
    highlights: [
      "Built an assistant that analyzes large-scale application logs for security insights.",
      "Automated OpenAPI specification generation to improve API documentation and analysis.",
    ],
    artifactTag: "FIG. 02 · MCP QUERY FLOW",
  },
  {
    id: "multi-az-vpc",
    index: "03",
    title: "Secure Multi-AZ VPC on AWS",
    subtitle: "Fault-tolerant private cloud network",
    year: "2025",
    org: "Bagalkot",
    diagramKey: "vpc",
    category: "Cloud & DevOps",
    stack: ["VPC", "ALB", "Auto Scaling", "NAT Gateway"],
    summary:
      "Architected a multi-AZ VPC with private subnets and NAT gateways so application servers reach the internet without public exposure.",
    highlights: [
      "Architected a multi-AZ VPC with private subnets and NAT gateways so servers reach the internet without public exposure.",
      "Configured an Application Load Balancer with Auto Scaling to handle traffic changes and survive an AZ failure.",
    ],
    artifactTag: "FIG. 03 · NETWORK TOPOLOGY",
  },
];

export const SKILL_GROUPS = [
  {
    id: "security",
    index: "A",
    label: "Security",
    items: [
      "Vulnerability assessment",
      "OWASP",
      "XSS",
      "HTTP security headers",
      "Reconnaissance",
    ],
    linkedProject: "vuln-platform",
  },
  {
    id: "backend",
    index: "B",
    label: "Backend",
    items: [
      "Python",
      "Django",
      "REST APIs",
      "SQL",
      "ClickHouse",
      "C",
      "C++",
      "Postman",
    ],
    linkedProject: "ai-log-chatbot",
  },
  {
    id: "frontend",
    index: "C",
    label: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
    linkedProject: "vuln-platform",
  },
  {
    id: "cloud",
    index: "D",
    label: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, IAM, Lambda, VPC, CloudWatch)",
      "Docker",
      "Linux",
    ],
    linkedProject: "multi-az-vpc",
  },
  {
    id: "ai",
    index: "E",
    label: "AI",
    items: ["MCP", "LangChain", "LangGraph", "RAG", "Prompt engineering"],
    linkedProject: "ai-log-chatbot",
  },
];

export const EDUCATION = [
  {
    school: "Basaveshwara Engineering College, Bagalkot",
    credential: "B.E. in Information Science and Engineering",
    period: "Graduated 2026",
    score: "CGPA: 8.80",
  },
  {
    school: "Dr. R. B. Patil Mahesh PU College, Hubli",
    credential: "Karnataka Pre-University Education Board",
    period: "2021",
    score: "91%",
  },
  {
    school: "Adarsha Vidyalaya, Sindagi",
    credential: "Karnataka Secondary Education Examination Board",
    period: "2019",
    score: "91%",
  },
];

export const CERTIFICATIONS = [
  {
    name: "AWS Builder Series – AWS",
    date: "Aug 2025",
  },
  {
    name: "Docker Course",
    date: "Aug 2026",
  },
];
