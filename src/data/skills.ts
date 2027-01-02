import claudeCodeIcon from "@/assets/claude.png";
import nextJSIcon from "@/assets/next_JS.png";
import TypeScriptIcon from "@/assets/typeScript.png";
import yarnIcon from "@/assets/yarn.svg";
import mongodbIcon from "@/assets/mongodb.svg";

export interface Skill {
  name: string;
  icon: string;
}

export const skills: Skill[] = [
  // Web Development
  {
    name: "React JS",
    icon: "/img/logos/react.png"
  },
  {
    name: "Vue.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
  },
  {
    name: "TypeScript ",
    icon: TypeScriptIcon
  },
  {
    name: "Redux",
    icon: "/img/logos/redux.png"
  },
  { name: "Vite", icon: "https://vitejs.dev/logo.svg" },
  { name: "Next.js", icon: nextJSIcon },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
  },
  {
    name: "Claude Code",
    icon: claudeCodeIcon
  },
  {
    name: "GitHub Copilot",
    icon: "https://github.githubassets.com/images/modules/site/copilot/copilot.png"
  },
  {
    name: "Cursor",
    icon: "https://www.cursor.com/assets/images/logo.svg"
  },
  { name: "Lovable", icon: "https://lovable.dev/icon.svg" },
  {
    name: "Google Gemini",
    icon: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg"
  },
  {
    name: "ChatGPT",
    icon: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
  },
  {
    name: "JavaScript ES6",
    icon: "/img/logos/js.png"
  },
  {
    name: "Node.js",
    icon: "/img/logos/node.png"
  },
  // {
  //   name: "HTML 5",
  //   icon: "/img/logos/html.png",
  //   category: "web",
  // },
  {
    name: "CSS 3",
    icon: "/img/logos/css.png"
  },
  {
    name: "SASS",
    icon: "/img/logos/sass.png"
  },
  // {
  //   name: "React Hooks",
  //   icon: "/img/logos/hooks.png",
  //   category: "web",
  // },
  {
    name: "GitHub",
    icon: "https://skillicons.dev/icons?i=github&theme=dark"
  },
  {
    name: "npm",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg"
  },
  {
    name: "yarn",
    icon: yarnIcon
  },
  {
    name: "MongoDB",
    icon: mongodbIcon
  },
  {
    name: "SQL Server",
    icon: "/img/logos/sql.png"
  },
];
