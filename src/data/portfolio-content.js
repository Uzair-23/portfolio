export const portfolioData = {
    // Personal Profile Metadata
    profile: {
        name: "Uzair Khan",
        headline: "Full-Stack & AI Systems Engineer",
        location: "Mumbai, Maharashtra, India",
        education: "B.Tech in Information Technology from K.J. Somaiya College of Engineering, Mumbai",
        bio: "Passionate full-stack developer specializing in scalable backend systems, AI integration, and cloud-native applications. Focused on engineering autonomous multi-agent pipelines, robust APIs, and deterministic safety layers for large language models.",
        skills: [
            "Python",
            "TypeScript",
            "JavaScript (ES6+)",
            "Node.js",
            "React.js",
            "MongoDB",
            "Redis",
            "LangGraph",
            "Gemini API",
            "Docker",
            "AWS EC2"
        ]
    },

    // Home Screen App Grid Configuration
    apps: [
        {
            id: "projects",
            name: "Projects",
            type: "internal",
            iconType: "lucide",
            iconName: "FolderGit2",
            gradient: "from-blue-500 to-indigo-600",
            dock: false
        },
        {
            id: "about",
            name: "About Me",
            type: "internal",
            iconType: "lucide",
            iconName: "User",
            gradient: "from-purple-500 to-pink-500",
            dock: false
        },
        {
            id: "skills",
            name: "Skills",
            type: "internal",
            iconType: "lucide",
            iconName: "Cpu",
            gradient: "from-emerald-400 to-teal-600",
            dock: false
        },
        {
            id: "resume",
            name: "Resume",
            type: "external",
            url: "https://drive.google.com/file/d/1zAW5mJGe-5F1wge7sNxa0EoZObm8O1Ue/view?usp=sharing",
            iconType: "lucide",
            iconName: "FileText",
            gradient: "from-rose-500 to-red-600",
            dock: false
        },
        {
            id: "github",
            name: "GitHub",
            type: "external",
            url: "https://github.com/Uzair-23",
            iconType: "simple-icons",
            iconSlug: "siGithub",
            gradient: "from-neutral-700 to-neutral-900",
            dock: true
        },
        {
            id: "linkedin",
            name: "LinkedIn",
            type: "external",
            url: "https://www.linkedin.com/in/uzair-khan231205",
            iconType: "simple-icons",
            iconSlug: "siLinkedin",
            gradient: "from-blue-500 to-blue-700",
            dock: true
        },
        {
            id: "x",
            name: "X",
            type: "external",
            url: "https://x.com/uzair_twt",
            iconType: "simple-icons",
            iconSlug: "siX",
            gradient: "from-gray-800 to-black",
            dock: true
        },
        {
            id: "contact",
            name: "Mail",
            type: "external",
            url: "mailto:uzairworks7@gmail.com",
            iconType: "lucide",
            iconName: "Mail",
            gradient: "from-sky-400 to-blue-500",
            dock: true
        }
    ],

    // Deep-Dive Content for the "Projects" App
    projects: [
        {
            id: "agentic-sre",
            title: "Agentic SRE",
            tagline: "Multi-Agent Autonomous Incident Response Platform",
            description: "Architected an autonomous multi-agent orchestration pipeline using LangGraph and FastAPI, reducing simulated DevOps investigation time from minutes to seconds via LLM workflows.",
            tags: ["Python", "React", "FastAPI", "LangGraph", "Docker", "Pytest"],
            metrics: ["Reduced mitigation time to seconds", "100% deterministic safety against hallucinations"],
            githubUrl: "https://github.com/Uzair-23/agentic-sre",
            liveUrl: ""
        },
        {
            id: "llm-gateway",
            title: "Multi-Tenant LLM API Gateway",
            tagline: "Production-grade API gateway for LLM providers",
            description: "Architected a secure API gateway for Groq and Gemini with JWT authentication, role-based authorization, and distributed rate limiting using Redis and Lua scripts.",
            tags: ["TypeScript", "Node.js", "Redis", "Docker", "AWS EC2", "Nginx"],
            metrics: ["Reduced upstream calls by 65%", "Sub-12ms latency on cache hits"],
            githubUrl: "https://github.com/Uzair-23/llm-api-gateway",
            liveUrl: ""
        },
        {
            id: "event-management",
            title: "AI-Powered Event Management Platform",
            tagline: "Full Stack Web App with real-time orchestration",
            description: "Deployed Gemini 1.5 Flash to automate event generation and architected a scalable real-time notification system using Socket.io and Clerk for RBAC.",
            tags: ["Python", "React.js", "Node.js", "MongoDB", "Gemini API", "Socket.io"],
            metrics: ["Real-time synchronization", "Optimized MongoDB text indexing"],
            githubUrl: "https://github.com/Uzair-23/Ai_event_management",
            liveUrl: ""
        }
    ]
};