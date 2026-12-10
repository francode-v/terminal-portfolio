import { profile } from "../../data/profile";

const { linkedin, github } = profile.socials;

export const commands: Record<string, () => string> = {
  help: () => `
    <div class="text-code space-y-1">
      <p class="text-accent-2 font-semibold">Comandos disponibles:</p>
      <p><span class="text-accent-3">whoami</span> - Resumen rápido</p>
      <p><span class="text-accent-3">about</span> - Sobre mí</p>
      <p><span class="text-accent-3">stack</span> - Tecnologías</p>
      <p><span class="text-accent-3">contact</span> - Contacto</p>
      <p><span class="text-accent-3">clear</span> - Limpiar pantalla</p>
    </div>`,
  whoami: () =>
    `<p class="text-ink"><span class="text-accent font-semibold">${profile.name}</span> — ${profile.role}.</p>`,
  about: () => `<p>${profile.bio}</p>`,
  stack: () => `<p>• ${profile.stack.knowledge.join(" • ")}</p>`,
  contact: () => `
    <div class="space-y-1">
      <p>LinkedIn: <a href="${linkedin.url}" target="_blank" rel="noopener noreferrer" class="text-accent-2 underline">${linkedin.url.split("/").filter(Boolean).pop()}</a></p>
      <p>GitHub: <a href="${github.url}" target="_blank" rel="noopener noreferrer" class="text-accent-2 underline">${github.url.split("/").filter(Boolean).pop()}</a></p>
      <p>Email: <a href="mailto:${profile.email}" class="text-accent-2 underline">${profile.email}</a></p>
    </div>`,
};
