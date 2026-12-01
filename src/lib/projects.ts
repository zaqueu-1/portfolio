import type { LocalizedString } from "@/types/profile"

export interface ProjectPreview {
  src: string
  poster: string
  width: number
  height: number
  label: LocalizedString
}

export interface Project {
  id: string
  name: string
  description: LocalizedString
  url: string
  urlLabel: string
  preview: ProjectPreview
}

// The StayCloud deploy CLI drops video files, so previews come from the public repo via jsDelivr.
// Pinned to the commit that added them; bump the SHA after re-recording a preview.
const VIDEO_CDN = "https://cdn.jsdelivr.net/gh/zaqueu-1/portfolio@9f9107fc9f311e31502a9d7b6226bbd87000d230/public/showcase"

export const PROJECTS: Project[] = [
  {
    id: "nutrispace",
    name: "NutriSpace",
    description: {
      pt: "Plataforma de nutrição para pacientes: consultas, progresso, exames e um feed social de refeições e treinos.",
      en: "Nutrition platform for patients: appointments, progress, lab results and a social feed of meals and workouts.",
    },
    url: "https://nutrispace.fit/",
    urlLabel: "nutrispace.fit",
    preview: {
      src: `${VIDEO_CDN}/nutrispace.mp4`,
      poster: "/showcase/nutrispace-poster.jpg",
      width: 1280,
      height: 800,
      label: {
        pt: "Prévia em vídeo do NutriSpace: rolagem pela página inicial e clique em Entrar, abrindo a tela de login.",
        en: "Video preview of NutriSpace: scrolling the home page, then clicking Entrar to open the login screen.",
      },
    },
  },
]
