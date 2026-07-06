import {
  siPython,
  siPytorch,
  siScikitlearn,
  siPandas,
  siNumpy,
  siFastapi,
  siDocker,
  siCelery,
  siRedis,
  siGit,
  siLinux,
  siPostgresql,
  siMongodb,
  siScipy,
  siJupyter,
  siOwasp,
  siLangchain,
  siLanggraph,
  siHuggingface,
  siOllama,
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siVercel,
  siGithub
} from "simple-icons";

export const techIcons: Record<string, string> = {
  python: siPython.path,
  pytorch: siPytorch.path,
  scikitlearn: siScikitlearn.path,
  pandas: siPandas.path,
  numpy: siNumpy.path,
  fastapi: siFastapi.path,
  docker: siDocker.path,
  celery: siCelery.path,
  redis: siRedis.path,
  git: siGit.path,
  linux: siLinux.path,
  postgresql: siPostgresql.path,
  postgres: siPostgresql.path,
  mongodb: siMongodb.path,
  scipy: siScipy.path,
  jupyter: siJupyter.path,
  owasp: siOwasp.path,
  langchain: siLangchain.path,
  langgraph: siLanggraph.path,
  huggingface: siHuggingface.path,
  ollama: siOllama.path,
  html: siHtml5.path,
  html5: siHtml5.path,
  css: siCss.path,
  css3: siCss.path,
  javascript: siJavascript.path,
  typescript: siTypescript.path,
  react: siReact.path,
  nextjs: siNextdotjs.path,
  nextdotjs: siNextdotjs.path,
  tailwindcss: siTailwindcss.path,
  vercel: siVercel.path,
  github: siGithub.path,
};

export const getIconPath = (tech: string): string => {
  const normalized = tech.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (techIcons[normalized]) {
    return techIcons[normalized];
  }
  // Generic diamond glyph fallback
  return "M12 3L3 12l9 9 9-9z";
};
