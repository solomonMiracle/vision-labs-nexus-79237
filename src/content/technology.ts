import { BrainCircuit, Radio, Network, Boxes, ScanEye, Watch, Bot } from "lucide-react";

export const coreTechnology = [
  { id: "agentic-ai", icon: BrainCircuit, title: "Agentic and multi-agent AI", summary: "Specialised agents that diagnose problems, plan responses and coordinate action, with human oversight built in.", detail: "Multi-agent causal reasoning sits at the centre of our work. It explores why a fault occurred, not only that it occurred. Each agent has a defined role, tools and limits, so decisions can be checked.", methods: "Multi-agent orchestration, causal inference, retrieval-augmented generation, observability and evaluation.", applications: "Network operations, engineering decision support and Delda research intelligence." },
  { id: "rf-radar", icon: Radio, title: "RF, radar and sensing", summary: "Through-material radar imaging, non-destructive inspection and energy-harvesting sensor research.", detail: "Our RF and non-destructive testing work investigates objects and defects inside walls, structures and composites without opening them. Sensor research combines low-power embedded design with energy harvesting.", methods: "Radar signal processing, AI image reconstruction, piezoelectric and pico-hydro harvesting, RF front-end design.", applications: "Radar imaging prototypes, inspection systems and self-powered sensor nodes." },
  { id: "networks", icon: Network, title: "Next-generation networks", summary: "Research into autonomous resilience across Open RAN, private 5G and cloud-native networks, towards 6G.", detail: "Disaggregated networks can fail at the joins between vendors and systems. We research agents that find root causes and coordinate recovery, using network models to evaluate a response before acting.", methods: "Multi-agent causal reasoning, O-RAN interfaces and xApps, network digital twins.", applications: "Network resilience, private network design and integrated sensing and communication research." },
  { id: "digital-twins", icon: Boxes, title: "Digital twins and IoT", summary: "Sensor-fed models of materials, assets and environments that test decisions before they reach the physical world.", detail: "Physics-informed and data-driven models connect sensor observations to simulation. Agents can use these representations to explore interventions before a physical change is made.", methods: "Physics-informed modelling, IoT sensor networks, predictive analytics and scenario simulation.", applications: "Low-carbon construction materials, agricultural monitoring, energy and environmental assets." },
];

export const appliedEngineering = [
  { icon: ScanEye, title: "Computer vision", summary: "Optical, thermal and X-ray image analysis for inspection, anomaly detection and robotic guidance at the edge." },
  { icon: Watch, title: "Wearable technology", summary: "Flexible sensors, textile antennas and low-power wireless links for worker safety, monitoring and field operations." },
  { icon: Bot, title: "Robotic engineering", summary: "Vision-guided inspection research for confined or hazardous spaces, combining embedded control and AI perception." },
];

export const developments = [
  { name: "VizionResilience", area: "Next-generation networks", description: "Our flagship research application of multi-agent causal reasoning for diagnosing network faults and coordinating recovery across vendors." },
  { name: "Delda", area: "Agentic AI", description: "Our agentic research intelligence platform in development. Agents help research teams find funding calls, assemble evidence and prepare proposals.", url: "https://xotic-matter.vercel.app/" },
  { name: "Through-material RF imaging", area: "RF, radar and sensing", description: "Radar and AI reconstruction research for inspecting walls, structures and composites without opening them." },
  { name: "Self-powered sensor nodes", area: "RF, radar and sensing", description: "Piezoelectric and pico-hydro harvesting with AI-assisted power management for autonomous sensor nodes." },
  { name: "Cross-medium communication", area: "Next-generation networks", description: "Research into data links through water, soil and concrete for buried and underwater infrastructure." },
  { name: "Digital twins for materials and crops", area: "Digital twins and IoT", description: "Sensor-fed models for low-carbon concrete and agricultural monitoring." },
];

export const appliedProjects = [
  { name: "AI-assisted X-ray inspection", area: "Computer vision", description: "Vision models that highlight anomalies in X-ray imagery to support inspection operators." },
  { name: "Smart wearable sensing", area: "Wearable technology", description: "Flexible sensors and textile antennas for movement and environmental monitoring research." },
  { name: "Inspection micro-robotics", area: "Robotic engineering", description: "Small vision-guided robots for inspection in confined or hazardous spaces." },
];

export const developmentPath = [
  { name: "Research", description: "Define the question, investigate the method and establish a technical baseline with research partners." },
  { name: "Prototype", description: "Bring RF, materials and AI engineering together to test hardware and software against the problem." },
  { name: "Pilot", description: "Evaluate a system with partners under real conditions, with agreed measures and human oversight." },
  { name: "Product", description: "Develop validated technology towards platforms and licensable capabilities." },
];

export const partners = ["Manchester Metropolitan University", "University of Salford", "University of East London", "University of Uyo", "TISG Ltd", "Twin-Insight"];
