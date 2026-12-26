export type ResearchDirection = {
  id: string;
  area: string;
  theme: string;
  question: string;
  approach: string;
  evaluation: string;
  link: string;
  linkText: string;
  status: string;
};

export const researchDirections: ResearchDirection[] = [
  {
    id: "agentic-ai", area: "Agentic AI", theme: "Intelligence & software",
    question: "How can autonomous AI agents diagnose faults and coordinate reliable recovery?",
    approach: "Investigate multi-agent causal reasoning, role-based decision policies and human oversight using controlled fault scenarios.",
    evaluation: "Diagnostic accuracy, recovery time, unsafe actions and explanation quality.",
    link: "/platforms/analytical-intelligence", linkText: "Analytical Intelligence", status: "Research direction",
  },
  {
    id: "digital-twins", area: "Digital twins", theme: "Intelligence & software",
    question: "How can real-time sensor data improve predictive maintenance and infrastructure resilience?",
    approach: "Connect physical sensors to digital asset models, test changing conditions and compare simulated states with observed telemetry.",
    evaluation: "Model accuracy, telemetry latency, stale-data detection and fault prediction.",
    link: "/platforms/digital-twin#evidence", linkText: "Digital Twin project & evidence", status: "Prototype in development",
  },
  {
    id: "rf-radar", area: "RF & radar", theme: "Sensing & connectivity",
    question: "How can AI improve through-material imaging and signal reconstruction?",
    approach: "Explore signal-processing and reconstruction methods using controlled material samples and calibrated baseline measurements.",
    evaluation: "Reconstruction error, resolution, signal-to-noise ratio and repeatability.",
    link: "/services", linkText: "RF and sensing capabilities", status: "Research direction",
  },
  {
    id: "networks", area: "5G & 6G", theme: "Sensing & connectivity",
    question: "How can intelligent agents improve network resilience and autonomous fault recovery?",
    approach: "Model network faults and compare agent-assisted diagnosis and recovery with conventional rule-based approaches in simulations or testbeds.",
    evaluation: "Recovery time, service availability, false alarms and intervention rate.",
    link: "/services", linkText: "Networks & communications capabilities", status: "Research direction",
  },
  {
    id: "renewable-energy", area: "Renewable energy", theme: "Applied engineering",
    question: "How can intelligent monitoring improve renewable energy efficiency and system reliability?",
    approach: "Explore sensor-based monitoring and digital models of generation, storage and power electronics across changing operating conditions.",
    evaluation: "Energy yield, detection accuracy, model error and system downtime.",
    link: "/services", linkText: "Applied engineering capabilities", status: "Proposed investigation",
  },
  {
    id: "drones", area: "Drone technology", theme: "Applied engineering",
    question: "How can autonomous aerial systems improve infrastructure inspection and environmental monitoring?",
    approach: "Investigate aerial sensing, path planning and embedded control in simulation before evaluating a physical prototype in appropriate test conditions.",
    evaluation: "Coverage, inspection accuracy, endurance and safe mission completion.",
    link: "/services", linkText: "Autonomous systems capabilities", status: "Proposed investigation",
  },
  {
    id: "space-intelligence", area: "Space intelligence", theme: "Sensing & connectivity",
    question: "How can satellite-derived data support environmental monitoring and infrastructure planning?",
    approach: "Explore geospatial change detection and fusion of satellite observations with available ground measurements.",
    evaluation: "Spatial accuracy, change-detection precision, observation coverage and uncertainty.",
    link: "/platforms/space-intelligence", linkText: "Space Intelligence platform", status: "Platform in development",
  },
  {
    id: "electronics", area: "Electronics & chip development", theme: "Applied engineering",
    question: "How can energy-efficient embedded systems improve autonomous sensing?",
    approach: "Explore low-power circuit architecture, sensor interfaces and embedded processing using simulation and staged bench testing.",
    evaluation: "Power consumption, signal quality, processing latency and reliability.",
    link: "/services", linkText: "Electronics and embedded systems capabilities", status: "Proposed investigation",
  },
];

export const researchThemes = ["All research", "Intelligence & software", "Sensing & connectivity", "Applied engineering"] as const;
export const collaborationTypes = ["Academic research", "Industrial collaboration", "Joint funding proposal", "Prototype development", "Training & workshops", "Other"];
