import {
  siCelery, siDocker, siFastapi, siGit, siGithub, siHuggingface, siJupyter,
  siLangchain, siLanggraph, siLinux, siMongodb, siNumpy, siOllama, siOwasp,
  siPandas, siPostgresql, siPython, siPytorch, siReact, siRedis, siScikitlearn,
  siScipy, siVite,
} from "simple-icons";

// Keys are normalised names (lowercase, alphanumerics only).
// Technologies without an official mark render as text-only chips —
// never a placeholder glyph.
const icons: Record<string, string> = {
  python: siPython.path,
  pytorch: siPytorch.path,
  scikitlearn: siScikitlearn.path,
  pandas: siPandas.path,
  numpy: siNumpy.path,
  scipy: siScipy.path,
  jupyter: siJupyter.path,
  fastapi: siFastapi.path,
  docker: siDocker.path,
  celery: siCelery.path,
  redis: siRedis.path,
  git: siGit.path,
  github: siGithub.path,
  linux: siLinux.path,
  postgresql: siPostgresql.path,
  postgres: siPostgresql.path,
  mongodb: siMongodb.path,
  langchain: siLangchain.path,
  langgraph: siLanggraph.path,
  huggingface: siHuggingface.path,
  ollama: siOllama.path,
  owasp: siOwasp.path,
  react: siReact.path,
  vite: siVite.path,
};

export function getIconPath(tech: string): string | null {
  return icons[tech.toLowerCase().replace(/[^a-z0-9]/g, "")] ?? null;
}
