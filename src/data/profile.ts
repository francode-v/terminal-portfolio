export const profile = {
  name: "Franco Oyarzún",
  role: "Backend Developer",
  bio: "Estudiante universitario enfocado en desarrollo backend, APIs REST y arquitectura limpia. Buscando aportar con soluciones sólidas en mi práctica industrial.",
  education: "Ingeniería en Informática",
  focus: [
    "Desarrollo Backend & APIs REST",
    "Bases de Datos Relacionales & Docker",
    "Desarrollo Frontend & UI Responsiva",
  ],
  stack: {
    main: ["Go", "Astro", "PostgreSQL", "Docker"],
    knowledge: [
      "PostgreSQL",
      "MySQL",
      "Docker",
      "Linux (CLI)",
      "Git & GitHub",
      "Java / Spring Boot",
    ],
  },
  skills: [
    {
      name: "Go (net/http)",
      role: "Backend",
      description: "APIs REST, middlewares & concurrencia",
      progress: 75,
    },
    {
      name: "Astro + TypeScript",
      role: "Frontend",
      description: "Webs rápidas, SSR & HTML/CSS/JS",
      progress: 55,
    },
  ],
  email: "francoo.oyarzun@gmail.com",
  socials: {
    linkedin: {
      url: "https://www.linkedin.com/in/francooyarzun/",
      label: "Franco Oyarzún",
    },
    github: {
      url: "https://github.com/francode-v",
      label: "francode-v",
    },
  },
  openToWork: true,
} as const;
