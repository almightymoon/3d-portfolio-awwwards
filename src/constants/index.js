// index.js
export const servicesData = [
  {
    title: "FullStack Development",
    description:
      "Your business deserves a fast, secure, and future-proof digital foundation. I develop custom web apps with clean architecture, optimized databases, and seamless integrations—ensuring reliability at every layer.",
    items: [
      {
        title: "Backend Engineering",
        description: "(REST/GraphQL APIs, Microservices, Auth Systems)",
      },
      {
        title: "Frontend Excellence",
        description: "(React, Vue, TypeScript, Interactive UI/UX)",
      },
      {
        title: "Database Design",
        description: "(SQL/NoSQL Optimization, Scalable Structures)",
      },
    ],
  },
  {
    title: "DevOps & Cloud Solutions",
    description:
      "Deploying software shouldn't be a gamble. I automate infrastructure, enforce security, and leverage cloud platforms (AWS/Azure) to keep your app running smoothly—24/7, at any scale.",
    items: [
      {
        title: "CI/CD Pipelines",
        description: "(GitHub Actions, Docker, Kubernetes)",
      },
      {
        title: "Server Management ",
        description: "(Linux, Nginx, Load Balancing)",
      },
      {
        title: "Performance Tuning",
        description: "(Caching, Compression, Lighthouse 90+ Scores)",
      },
    ],
  },
  {
    title: "Security & Optimization",
    description:
      "Slow or hacked apps destroy trust. I harden security (XSS/SQLI protection, OAuth) and optimize bottlenecks so your app stays fast, safe, and scalable as you grow.",
    items: [
      {
        title: "Code Audits",
        description: "(Refactoring, Tech Debt Cleanup)",
      },
      {
        title: "Pen Testing",
        description: "(Vulnerability Assessments)",
      },
      {
        title: "SEO Tech Stack",
        description: "(SSR, Metadata, Structured Data)",
      },
    ],
  },
  {
    title: "Web & Mobile Apps",
    description:
      "A clunky interface can sink even the best ideas. I craft responsive, pixel perfect web and mobile apps (React Native/Flutter) that users love—bridging design and functionality seamlessly.",
    items: [
      {
        title: "Cross-Platform Apps",
        description: "(Single codebase for iOS/Android/Web)",
      },
      {
        title: "PWAs",
        description: "(Offline mode, Push Notifications)",
      },
      {
        title: "E-Commerce",
        description: "(Checkout flows, Payment Gateways, Inventory APIs)",
      },
    ],
  },
];
export const projects = [
  {
    id: 1,
    name: "Microservice Starter",
    description:
      "Full-stack microservice with FastAPI, Next.js, Docker, Kubernetes, Helm, and GitHub Actions CI/CD.",
    href: "https://github.com/almightymoon/microservice-starter",
    image: "/assets/projects/microservice-starter.png",
    bgImage: "/assets/projects/microservice-starter.png",
    frameworks: [
      { id: 1, name: "FastAPI" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Kubernetes" },
      { id: 4, name: "Docker" },
      { id: 5, name: "Helm" },
    ],
  },
  {
    id: 2,
    name: "DevOps Dashboard",
    description:
      "Real-time monitoring dashboard with Next.js, Prometheus metrics, and service health panels.",
    href: "https://github.com/almightymoon/devops-dashboard",
    image: "/assets/projects/devops-dashboard.png",
    bgImage: "/assets/projects/devops-dashboard.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Prometheus" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS" },
    ],
  },
  {
    id: 3,
    name: "Terraform AWS Platform",
    description:
      "Modular AWS IaC with VPC, EKS, and RDS modules plus Terraform CI validation.",
    href: "https://github.com/almightymoon/terraform-aws-platform",
    image: "/assets/projects/terraform-aws-platform.png",
    bgImage: "/assets/projects/terraform-aws-platform.png",
    frameworks: [
      { id: 1, name: "Terraform" },
      { id: 2, name: "AWS" },
      { id: 3, name: "EKS" },
      { id: 4, name: "GitHub Actions" },
    ],
  },
  {
    id: 4,
    name: "AI RAG Starter",
    description:
      "Production RAG API with FastAPI, ChromaDB vector search, and OpenAI-compatible LLMs.",
    href: "https://github.com/almightymoon/ai-rag-starter",
    image: "/assets/projects/ai-rag-starter.png",
    bgImage: "/assets/projects/ai-rag-starter.png",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "FastAPI" },
      { id: 3, name: "ChromaDB" },
      { id: 4, name: "Docker" },
    ],
  },
  {
    id: 5,
    name: "K8s GitOps Demo",
    description:
      "ArgoCD GitOps demo with Kustomize overlays, Helm charts, and manifest validation CI.",
    href: "https://github.com/almightymoon/k8s-gitops-demo",
    image: "/assets/projects/k8s-gitops-demo.png",
    bgImage: "/assets/projects/k8s-gitops-demo.png",
    frameworks: [
      { id: 1, name: "ArgoCD" },
      { id: 2, name: "Kustomize" },
      { id: 3, name: "Helm" },
      { id: 4, name: "Kubernetes" },
    ],
  },
  {
    id: 6,
    name: "3D Portfolio (this site)",
    description:
      "Awwwards-style 3D portfolio with React Three Fiber, GSAP scroll animations, and Docker deployment.",
    href: "https://github.com/almightymoon/3d-portfolio-awwwards",
    image: "/assets/projects/3d-portfolio.png",
    bgImage: "/assets/projects/3d-portfolio.png",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Three.js" },
      { id: 3, name: "GSAP" },
      { id: 4, name: "Vite" },
    ],
  },
];
export const socials = [
  { name: "GitHub", href: "https://github.com/almightymoon" },
  { name: "LinkedIn", href: "https://github.com/almightymoon" },
];
