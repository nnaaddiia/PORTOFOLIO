// Tech stack assets module - consolidates all tech stack icons
import Bootstrap from './Bootstrap.svg';
import CPP from './CPP.svg';
import CSS from './CSS.svg';
import Figma from './figma.png';
import GithubLight from './Github-Light.svg';
import HTML from './HTML.svg';
import JavaLight from './Java-Light.svg';
import JavaScript from './JavaScript.svg';
import Laravel from './laravel.png';
import NotionLight from './Notion-Light.svg';
import NpmLight from './Npm-Light.svg';
import Php from './php.png';
import Python from './python.png';
import ReactLight from './React-Light.svg';
import StackOverflowLight from './StackOverflow-Light.svg';
import TailwindCSSLight from './TailwindCSS-Light.svg';
import VercelLight from './Vercel-Light.svg';
import ViteLight from './Vite-Light.svg';

export const techStackIcons = {
  bootstrap: Bootstrap,
  cpp: CPP,
  css: CSS,
  figma: Figma,
  github: GithubLight,
  html: HTML,
  java: JavaLight,
  javascript: JavaScript,
  laravel: Laravel,
  notion: NotionLight,
  npm: NpmLight,
  php: Php,
  python: Python,
  react: ReactLight,
  stackoverflow: StackOverflowLight,
  tailwindcss: TailwindCSSLight,
  vercel: VercelLight,
  vite: ViteLight,
};

// Export as array for easier iteration if needed
export const techStackArray = Object.entries(techStackIcons).map(([name, icon]) => ({
  name,
  icon,
}));

export default techStackIcons;