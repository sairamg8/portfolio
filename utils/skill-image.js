import { GiBearFace } from "react-icons/gi";
import {
  SiAntdesign,
  SiAxios,
  SiCypress,
  SiExpress,
  SiFramer,
  SiGithubactions,
  SiJest,
  SiRadixui,
  SiReacthookform,
  SiReactquery,
  SiRedux,
  SiSass,
  SiSocketdotio,
  SiTestinglibrary,
} from "react-icons/si";
import { TbAccessible } from "react-icons/tb";
import css from "../app/assets/svg/skills/css.svg";
import git from "../app/assets/svg/skills/git.svg";
import html from "../app/assets/svg/skills/html.svg";
import javascript from "../app/assets/svg/skills/javascript.svg";
import materialui from "../app/assets/svg/skills/materialui.svg";
import mongoDB from "../app/assets/svg/skills/mongoDB.svg";
import nextJS from "../app/assets/svg/skills/nextJS.svg";
import nodejs from "../app/assets/svg/skills/nodejs.png";
import postgresql from "../app/assets/svg/skills/postgresql.svg";
import react from "../app/assets/svg/skills/react.svg";
import tailwind from "../app/assets/svg/skills/tailwind.svg";
import typescript from "../app/assets/svg/skills/typescript.svg";
import vitejs from "../app/assets/svg/skills/vitejs.svg";

// Keys are the display names used in utils/data/skills.js.
const images = {
  HTML5: html,
  CSS3: css,
  JavaScript: javascript,
  TypeScript: typescript,
  React: react,
  "Next.js": nextJS,
  "Node.js": nodejs,
  "Tailwind CSS": tailwind,
  "Material UI": materialui,
  MongoDB: mongoDB,
  PostgreSQL: postgresql,
  Vite: vitejs,
  Git: git,
};

// Brand icons (react-icons) for skills without an image asset.
const icons = {
  "Redux Toolkit": { Icon: SiRedux, color: "#764ABC" },
  Zustand: { Icon: GiBearFace, color: "#D4A373" },
  "TanStack Query": { Icon: SiReactquery, color: "#FF4154" },
  "React Hook Form": { Icon: SiReacthookform, color: "#EC5990" },
  Axios: { Icon: SiAxios, color: "#5A29E4" },
  WebSockets: { Icon: SiSocketdotio, color: "#FFFFFF" },
  Shadcn: { Icon: SiRadixui, color: "#FFFFFF" },
  "Ant Design": { Icon: SiAntdesign, color: "#1677FF" },
  Sass: { Icon: SiSass, color: "#CC6699" },
  "Framer Motion": { Icon: SiFramer, color: "#0055FF" },
  Jest: { Icon: SiJest, color: "#C21325" },
  "Testing Library": { Icon: SiTestinglibrary, color: "#E33332" },
  Cypress: { Icon: SiCypress, color: "#69D3A7" },
  "WCAG 2.1": { Icon: TbAccessible, color: "#16f2b3" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  "CI/CD": { Icon: SiGithubactions, color: "#2088FF" },
};

export const skillsImage = (skill) => images[skill];
export const skillIcon = (skill) => icons[skill];
