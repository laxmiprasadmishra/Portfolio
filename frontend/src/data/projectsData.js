export const projectsData = [
  {
    id: 1,
    title: "Enterprise COVID-19 Data Analytics Pipeline",
    description: "Designed and engineered an automated, end-to-end data pipeline on Microsoft Azure for ingestion, processing, and visualization of global epidemiological datasets. Integrates Azure Data Factory with PySpark on Databricks to transform unstructured ECDC data into analytics-ready Delta Lake tables.",
    longDescription: "This project implements a scalable, lambda-like data engineering pipeline. It orchestrates automated ETL workflows using Azure Data Factory, while executing distributed PySpark processing on auto-scaling Databricks clusters. The system cleanses and structures raw JSON/CSV feeds into schema-conforming Delta Lake tables (Gold layer), enabling high-performance SQL queries and interactive Power BI analytical dashboards.",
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
    title: "Edge AI Search & Rescue Human Detection",
    description: "Investigated post-disaster search-and-rescue human detection by benchmarking quantization-induced accuracy degradation in edge-based YOLOv11 models. Quantized neural networks to INT8 precision, reducing footprint and latency on low-power edge TPUs.",
    longDescription: "A final-year research initiative focused on deploying computer vision models in resource-constrained environments. Benchmarked YOLOv11 architectures under FP32, FP16, and INT8 precisions. By executing post-training quantization, model size was reduced by 4x and inference speed accelerated to 22ms on low-power edge nodes (such as Google Coral and Raspberry Pi) while retaining a 94% mAP detection accuracy for autonomous search-and-rescue missions.",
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
    title: "Predictive Academic Analytics System",
    description: "Developed a predictive machine learning system using scikit-learn classifiers to analyze student socio-economic and behavioral factors. Optimized decision trees and random forests to accurately forecast academic outcomes and identify at-risk students.",
    longDescription: "This predictive modeling system processes diverse student datasets to identify primary behavioral indicators of academic success. Leveraging scikit-learn, the application trains and optimizes Random Forest and Gradient Boosting classifiers. By evaluating features like classroom engagement and attendance, the model predicts final student grade distributions with 89% accuracy, enabling timely administrative intervention.",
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
    title: "Interactive DSA Visualization Engine",
    description: "Designed and built an interactive web-based algorithm visualizer game in React and TypeScript. Implemented step-by-step state animations for sorting, pathfinding, and graph traversal algorithms, rendering at 60 FPS to help students intuitively grasp complex computational behaviors.",
    longDescription: "An interactive, React and TypeScript-based web simulator created to demystify complex data structures and algorithms. The engine queues and renders step-by-step state transitions of sorting (Merge, Quick, Heap), pathfinding (Dijkstra, A*), and tree traversals. Engineered with a custom playback controller to support pause, speed scaling, and code execution highlighting, maintaining a smooth 60 FPS rendering path.",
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
