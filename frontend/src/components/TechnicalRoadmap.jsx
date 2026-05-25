import { useState, useEffect } from 'react';
import { ArrowLeft, Cpu, Layers, GitFork, ShieldAlert, Zap, Milestone } from 'lucide-react';

export default function TechnicalRoadmap() {
  const [activeTab, setActiveTab] = useState(1);

  // Scroll to top when page mounts or tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const roadmaps = [
    {
      id: 1,
      title: "Enterprise COVID-19 Data Analytics Pipeline",
      subtitle: "Azure Data Factory, Databricks (PySpark), & Delta Lake",
      architecture: [
        { stage: "Ingestion & Sync", details: "Azure Data Factory (ADF) triggers daily orchestration runs to fetch raw ECDC global epidemiological datasets via REST APIs, dumping raw JSON/CSV feeds into Azure Data Lake Storage (ADLS) Gen2 Raw container." },
        { stage: "Cleansing & Bronze Layer", details: "ADF triggers Azure Databricks cluster runs. A PySpark ETL job mounts ADLS Gen2, parses schemas, structures datatypes, and appends raw data to Delta Lake Bronze tables." },
        { stage: "Enrichment & Silver Layer", details: "PySpark applies validation schemas, filters anomalies (null coordinates or invalid dates), joins geographical dimensions, and writes optimized Delta tables partitioned by Year and Month." },
        { stage: "Aggregation & Gold Layer", details: "Distributed Spark SQL aggregates global daily counts into moving averages, weekly trends, and mortality ratios, writing performance-optimized Gold tables indexed via Z-Ordering." },
        { stage: "Reporting & BI", details: "Power BI imports Gold-zone aggregates using DirectQuery over Azure Synapse serverless SQL pools, maintaining sub-second dashboard rendering times." }
      ],
      milestones: [
        { date: "Stage 1", text: "Established ADF REST connectors and ADLS Gen2 storage container policies." },
        { date: "Stage 2", text: "Optimized Spark cluster cold-start latency from 4.5 minutes to 1.5 minutes using pool pre-allocation." },
        { date: "Stage 3", text: "Benchmarks showed a 55% reduction in query execution times on Gold tables after applying Delta Z-Order clustering." }
      ],
      challenges: [
        {
          problem: "Schema Drift & API Changes",
          solution: "Implemented runtime dynamic schema validation in PySpark using StructType enforcement. Any schema mismatch is automatically isolated into a quarantine ADLS folder, triggering a webhook notification."
        },
        {
          problem: "High Compute Costs during Idle Periods",
          solution: "Configured Databricks cluster policies with a 15-minute auto-termination rule and migrated ingestion runs to single-node job clusters, reducing Azure consumption costs by 50%."
        }
      ]
    },
    {
      id: 2,
      title: "Edge AI Search & Rescue Human Detection",
      subtitle: "YOLOv11-tiny, Post-Training Quantization, & Edge TPUs",
      architecture: [
        { stage: "Model Selection", details: "Evaluated YOLOv11-tiny for its optimal trade-off between inference accuracy and structural parameter size suitable for micro-UAV processors." },
        { stage: "Quantization (INT8)", details: "Converted PyTorch model weights to ONNX, followed by full post-training INT8 quantization using a representative calibration dataset to map weights from FP32 parameters to integer mappings." },
        { stage: "Edge TPU Compiling", details: "Compiled the quantized ONNX file into Edge-compatible bytecodes specifically targetting the Edge TPU tensor core operations." },
        { stage: "Inference Engine", details: "Deployed the compiled network using Coral LibEdgePy libraries to perform real-time video stream processing on board a companion drone computer." }
      ],
      milestones: [
        { date: "Milestone 1", text: "Successfully trained baseline YOLOv11-tiny model reaching 96.2% mAP on custom human detection sets." },
        { date: "Milestone 2", text: "Quantized weights down to INT8, shrinking file capacity from 22MB (FP32) to 5.4MB (INT8)." },
        { date: "Milestone 3", text: "Measured inference speed improvements: accelerated from ~85ms on CPU to ~22ms on Edge TPU nodes." }
      ],
      challenges: [
        {
          problem: "Quantization-Induced Precision Loss",
          solution: "Observed a 6% drop in target precision during standard quantization. Restored accuracy to 94.1% by implementing Quantization-Aware Training (QAT) for 10 epochs, fine-tuning the model's sensitivity to integer boundaries."
        },
        {
          problem: "Thermal Throttling on Edge Nodes",
          solution: "Engineered a low-level telemetry loop that monitors edge node thermals. If temperatures cross 75°C, the inference pipeline dynamically drops processing to every third frame, maintaining system reliability."
        }
      ]
    },
    {
      id: 3,
      title: "Predictive Academic Analytics System",
      subtitle: "Python, Scikit-Learn Classifiers, & SMOTE Balancing",
      architecture: [
        { stage: "Ingestion & Cleanse", details: "Processes raw multi-source student datasets, normalizes grade scales, encodes categorical socio-demographics, and imputes missing profile indicators." },
        { stage: "SMOTE Over-sampling", details: "Addresses high class imbalance (low frequency of failing students) by synthesizing minority class records using SMOTE in the train splits." },
        { stage: "Feature Engineering", details: "Filters noisy inputs by selecting features through Chi-square tests and Random Forest Gini impurity coefficients." },
        { stage: "Model Tuning", details: "Trains Random Forest and XGBoost classifiers; runs grid search cross-validation to select parameters (max_depth, estimators) while monitoring recall." }
      ],
      milestones: [
        { date: "Milestone 1", text: "Established data ingestion pipes mapping socio-economic and classroom engagement variables." },
        { date: "Milestone 2", text: "Balanced training partitions via SMOTE, elevating classification recall for at-risk profiles from 58% to 92%." },
        { date: "Milestone 3", text: "Optimized Random Forest hyperparameters, ensuring overall forecast accuracy is sustained at 89%." }
      ],
      challenges: [
        {
          problem: "High Class Imbalance",
          solution: "Failing students were highly under-represented, causing standard classifiers to over-predict success. Balanced train partitions using synthetic over-sampling (SMOTE) to prioritize recall."
        },
        {
          problem: "Decision Tree Overfitting",
          solution: "High variance decision trees overfit small student samples. Controlled variance by limiting tree depth (max_depth=6) and applying cost-complexity pruning (ccp_alpha)."
        }
      ]
    },
    {
      id: 4,
      title: "Interactive DSA Visualization Engine",
      subtitle: "React Virtual DOM, State-Queue Transitions, & High-FPS Animations",
      architecture: [
        { stage: "Algorithm Layer", details: "Pure JavaScript implementations of sorting, searching, and pathfinding algorithms. Instead of performing rendering directly, they yield step-by-step state arrays." },
        { stage: "Transition Queue", details: "A state coordinator queue parses the algorithm's execution frames and feeds them sequentially to the render driver based on custom speed modifiers." },
        { stage: "Animation Engine", details: "Translates structural state updates into CSS transitions and CSS transform values, avoiding heavy DOM reconstructions." },
        { stage: "Playback Control", details: "State listeners manage play, pause, rewind, and fast-forward controls by indexing back and forth within the pre-generated transition array." }
      ],
      milestones: [
        { date: "Milestone 1", text: "Implemented functional visual state array queues for classic Bubble and Selection sorts." },
        { date: "Milestone 2", text: "Engineered Dijkstra and A* pathfinding simulators mapping grid nodes to matrix transitions." },
        { date: "Milestone 3", text: "Refactored CSS animations to run exclusively on GPU compositor threads, maintaining 60 FPS under 200+ array element counts." }
      ],
      challenges: [
        {
          problem: "React State Batching Latency",
          solution: "Rapid React state updates triggered layout thrashing during sorting iterations. Solved by bypassing standard state ticks for individual element animations, manipulating the DOM nodes directly via refs, and syncing the master state only at logical boundaries."
        },
        {
          problem: "Graph Animation Complexity",
          solution: "Simulating graph traversals caused overlapping line animations. Designed an adjacency-list mapper that computes line coordinates using relative SVGs, ensuring clean rendering on responsive grids."
        }
      ]
    },
    {
      id: 5,
      title: "College Database Management System",
      subtitle: "Java, JDBC, SQL Relational Schemas, & JDBC Connections",
      architecture: [
        { stage: "ER Schema Modeling", details: "Designed normal-form relational schemas mapping Student, Faculty, Course, Enrollment, Fees, and Grades, enforcing cascade updates and delete constraints." },
        { stage: "Secure Connection Pool", details: "Implemented a database connection manager establishing JDBC connectivity with statement pooling to recycle connection sockets." },
        { stage: "MVC Controller Layer", details: "Modular Java classes handling transactional operations (e.g., student course enrollments, grade updates) with rollback safety." },
        { stage: "Desktop GUI Console", details: "Swing/JavaFX client displaying structured data panels with query filters, capacity charts, and pdf-export invoice print engines." }
      ],
      milestones: [
        { date: "Milestone 1", text: "Designed relational database schema in 3NF, eliminating redundant enrollment fields." },
        { date: "Milestone 2", text: "Wrote JDBC transaction boundaries securing enrollment operations, verifying capacity limit checks before inserts." },
        { date: "Milestone 3", text: "Secured all database input paths against SQL injection by using PreparedStatements." }
      ],
      challenges: [
        {
          problem: "Concurrent Enrollment Collisions",
          solution: "Simultaneous class enrollments occasionally exceeded maximum course limits. Solved by placing SQL locks (`SELECT ... FOR UPDATE`) on the Course capacity check, forcing serialized transaction commits."
        },
        {
          problem: "Fee Transaction Integrity",
          solution: "Interrupted network connections caused partial fee payments to log without record receipts. Implemented SQL transactions with custom Savepoints, rolling back student balance updates if receipt outputs failed."
        }
      ]
    },
    {
      id: 6,
      title: "E-commerce Platform storefront",
      subtitle: "React SPA, Global Cart State Context, & API Sync",
      architecture: [
        { stage: "SPA Routing Grid", details: "Implements React Router DOM client routing to map Product Catalog, Details, Shopping Cart, and Checkout flows under a single root container." },
        { stage: "Dynamic Catalog", details: "Queries Mock REST API endpoints to load product inventories, applying local state filters for categorizations and search keywords." },
        { stage: "Global Cart Context", details: "Coordinates cart modifications, quantites, and item additions using React Context hooks, synchronizing values across deep DOM layers." },
        { stage: "Checkout validation", details: "Simulates order validation checks, stores transactions, clears cart context states, and renders printable invoices." }
      ],
      milestones: [
        { date: "Milestone 1", text: "Structured multi-view client router mapping layouts and search parameters." },
        { date: "Milestone 2", text: "Implemented Cart Context API with local storage sync, resolving state loss upon refresh." },
        { date: "Milestone 3", text: "Optimized card assets with React lazy loading, improving Catalog layout speeds." }
      ],
      challenges: [
        {
          problem: "Rehydration State Loss",
          solution: "Manual page refreshes cleared client memory, resetting checkout selections and cart items. Resolved by adding a localStorage synchronizer hook that mounts cached states on page load."
        },
        {
          problem: "Re-rendering Bottlenecks in Catalog Grids",
          solution: "Adding items to the cart triggered re-renders across all visible catalog cards, introducing rendering lag. Solved by using React.memo wrappers on product cards and isolating context state updates."
        }
      ]
    }
  ];

  const handleBack = () => {
    if (window.location.protocol === 'file:') {
      window.location.hash = '#projects';
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new Event('popstate'));
      setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const activeRoadmap = roadmaps.find(r => r.id === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-dark-bg dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Navigation & Header */}
        <div className="flex justify-between items-center bg-white/70 dark:bg-dark-surface/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200/50 dark:border-gray-800/50 shadow-md">
          <button 
            onClick={handleBack}
            className="flex items-center space-x-2 text-sm font-semibold text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors duration-150 cursor-pointer bg-transparent border-none outline-none"
          >
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </button>
          
          <div className="text-xs font-mono text-gray-400 dark:text-gray-500">
            // Technical System Roadmaps
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-left space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Engineering & System Architecture
          </h1>
          <p className="text-base text-gray-655 dark:text-gray-400 max-w-3xl leading-relaxed">
            Deep dive into technical project architectures, benchmarked milestones, and resolution of complex engineering challenges.
          </p>
        </div>

        {/* Tabs Selection */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3">
          {roadmaps.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveTab(r.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                activeTab === r.id
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white hover:bg-gray-100 dark:bg-dark-surface dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-800/50'
              }`}
            >
              {r.title.split(' ')[0]} {r.title.split(' ')[1] || ""}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        {activeRoadmap && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Project Overview and Architecture Pipeline */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Architecture block */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
                <div className="space-y-1 text-left">
                  <span className="text-xs font-mono text-primary">// System Architecture Flow</span>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activeRoadmap.title}
                  </h2>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 font-mono">
                    {activeRoadmap.subtitle}
                  </p>
                </div>

                {/* Workflow Roadmap */}
                <div className="relative border-l border-gray-200 dark:border-gray-800 ml-3.5 pl-6 space-y-8 text-left mt-6">
                  {activeRoadmap.architecture.map((step, idx) => (
                    <div key={idx} className="relative">
                      {/* step marker */}
                      <span className="absolute -left-9.5 top-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold shadow-md">
                        {idx + 1}
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-bold text-gray-900 dark:text-white text-base">
                          {step.stage}
                        </h3>
                        <p className="text-sm text-gray-655 dark:text-gray-400 leading-relaxed">
                          {step.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Milestones & Key Challenges */}
            <div className="lg:col-span-4 space-y-6 text-left">
              
              {/* Milestones Card */}
              <div className="glass-panel p-6 rounded-2xl shadow-xl space-y-4">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg border-b border-gray-150 dark:border-gray-800 pb-2 flex items-center space-x-2">
                  <Milestone className="text-primary" size={18} />
                  <span>Engineering Milestones</span>
                </h3>
                
                <div className="space-y-4">
                  {activeRoadmap.milestones.map((m, idx) => (
                    <div key={idx} className="space-y-1">
                      <span className="inline-block bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light text-[10px] font-bold px-2 py-0.5 rounded">
                        {m.date}
                      </span>
                      <p className="text-xs text-gray-655 dark:text-gray-400 leading-relaxed font-medium">
                        {m.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges Card */}
              <div className="glass-panel p-6 rounded-2xl shadow-xl space-y-4">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg border-b border-gray-150 dark:border-gray-800 pb-2 flex items-center space-x-2">
                  <ShieldAlert className="text-rose-500" size={18} />
                  <span>Resolved Challenges</span>
                </h3>
                
                <div className="space-y-5">
                  {activeRoadmap.challenges.map((c, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-start space-x-1.5">
                        <Zap className="text-yellow-500 shrink-0 mt-0.5" size={14} />
                        <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
                          {c.problem}
                        </h4>
                      </div>
                      <p className="text-xs text-gray-655 dark:text-gray-400 leading-relaxed border-l-2 border-gray-200 dark:border-gray-800 pl-2.5">
                        {c.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
