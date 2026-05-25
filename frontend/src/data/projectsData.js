export const projectsData = [
  {
    id: 1,
    title: "End-to-End COVID Analytics Pipeline",
    description: "A scalable, enterprise-grade data pipeline on Microsoft Azure processing global COVID-19 datasets. Combines Azure Data Factory ETL and distributed PySpark on Databricks to transform raw ECDC data into gold-zone analytics.",
    longDescription: "This project implements a hybrid approach to data engineering—integrating Azure Data Factory for orchestration and low-code ETL with Azure Databricks (PySpark) for high-code distributed cluster computation. It transforms raw unstructured European Centre for Disease Prevention and Control (ECDC) datasets into schema-validated Delta Lake tables ready for Power BI dashboard queries.",
    tags: ["Azure", "PySpark", "Databricks", "Data Factory", "SQL"],
    github: "https://github.com/laxmiprasadmishra/End-to-End-COVID-Analytics-Pipeline",
    demo: "https://github.com/laxmiprasadmishra/End-to-End-COVID-Analytics-Pipeline",
    metrics: {
      speed: "~45s raw-to-gold ETL",
      throughput: "Millions of records",
      efficiency: "50% lower compute costs"
    }
  },
  {
    id: 2,
    title: "Edge AI Human Detection (YOLOv11)",
    description: "Investigates quantization-induced accuracy degradation in edge-based YOLOv11-tiny neural network models optimized for post-disaster search and rescue human detection.",
    longDescription: "Developed as a final-year research project, this system benchmarks YOLOv11-tiny models quantized to INT8 precision. It measures performance degradation, inference latency, and memory footprint when deployed on low-power edge nodes (micro-drones, edge TPUs) for autonomous post-disaster survivor search.",
    tags: ["YOLOv11", "Edge AI", "Python", "Quantization", "Computer Vision"],
    github: "https://github.com/laxmiprasadmishra/FINAL-YEAR-RESEARCH-PROJECT",
    demo: "https://github.com/laxmiprasadmishra/FINAL-YEAR-RESEARCH-PROJECT",
    metrics: {
      latency: "~22ms inference speed",
      compression: "4x weight size reduction",
      accuracy: "94% target detection"
    }
  },
  {
    id: 3,
    title: "Academic Performance ML Predictor",
    description: "A machine learning system applying classification algorithms to analyze socio-economic and behavioral factors predicting student academic success and final grades.",
    longDescription: "This project utilizes scikit-learn models (including Decision Trees and Random Forests) to process diverse educational datasets. It identifies key behavioral variables—such as classroom participation and study habits—to predict final grades with high accuracy, helping educators identify at-risk students proactively.",
    tags: ["Python", "Machine Learning", "Scikit-Learn", "Data Mining"],
    github: "https://github.com/laxmiprasadmishra/PerformancePrediction-machine-learning",
    demo: "https://github.com/laxmiprasadmishra/PerformancePrediction-machine-learning",
    metrics: {
      accuracy: "89% classification accuracy",
      computeTime: "< 2s training time",
      features: "15+ behavioral variables"
    }
  },
  {
    id: 4,
    title: "DSA Game Visualizer",
    description: "An interactive, web-based visualizer game designed to help developers learn and debug complex data structures and algorithms dynamically.",
    longDescription: "Built with React, TypeScript, and Tailwind CSS. This tool provides step-by-step game-like visual simulations of sorting algorithms, trees, and pathfinding models, helping computer science students gain intuitive visual understandings of algorithmic behaviors.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Data Structures"],
    github: "https://github.com/laxmiprasadmishra/DtaStructure_Game",
    demo: "https://github.com/laxmiprasadmishra/DtaStructure_Game",
    metrics: {
      fps: "60 FPS rendering speed",
      algorithms: "8+ interactive visualizers",
      responsiveness: "Mobile & desktop optimized"
    }
  }
];
