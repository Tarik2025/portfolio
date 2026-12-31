import { Award, CircuitBoard, Code2, Cpu } from "lucide-react";
import type { IconType } from "react-icons";
import { FaAws, FaFileExcel, FaMicrosoft } from "react-icons/fa6";
import { SiArduino, SiC, SiCplusplus, SiCss, SiDocker, SiExpress, SiGit, SiGithub, SiGraphql, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNodedotjs, SiPostman, SiPython, SiReact, SiTypescript } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// Official logos in their brand colours. "currentColor" is for black logos, so they show on dark themes.
const logos: Record<string, [IconType, string]> = {
  "c": [SiC, "#5C6BC0"], "c++": [SiCplusplus, "#00599C"], "embedded c": [SiC, "#00897B"],
  "python": [SiPython, "#3776AB"], "html": [SiHtml5, "#E34F26"], "css": [SiCss, "#1572B6"],
  "javascript": [SiJavascript, "#E5B800"], "typescript": [SiTypescript, "#3178C6"], "react": [SiReact, "#149ECA"],
  "node.js": [SiNodedotjs, "#5FA04E"], "express.js": [SiExpress, "currentColor"], "graphql": [SiGraphql, "#E10098"],
  "mysql": [SiMysql, "#4479A1"], "mongodb": [SiMongodb, "#47A248"], "sql": [SiMysql, "#4479A1"],
  "git": [SiGit, "#F05032"], "github": [SiGithub, "currentColor"], "docker": [SiDocker, "#2496ED"], "aws": [FaAws, "#FF9900"],
  "postman": [SiPostman, "#FF6C37"], "vs code": [VscVscode, "#007ACC"], "arduino ide": [SiArduino, "#00979D"],
  "ms excel": [FaFileExcel, "#217346"], "ms office": [FaMicrosoft, "#D83B01"],
};
// No official logo is available for these, so they get a matching symbol.
const hardware: Record<string, typeof Cpu> = { "verilog": Cpu, "vhdl": Cpu, "keil": CircuitBoard, "proteus": CircuitBoard, "matlab": Code2 };

export default function SkillIcon({ name, category, color }: { name: string; category: string; color: string }) {
  const key = name.trim().toLowerCase();
  const logo = logos[key];
  const Symbol = hardware[key] ?? (category.toLowerCase().includes("soft") ? Award : Code2);
  const tint = logo ? logo[1] : color;
  return (
    <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl border border-[var(--page-border)] bg-[var(--page-panel)]" style={{ color: tint }}>
      {logo ? logo[0]({ size: 22 }) : <Symbol size={20} />}
    </span>
  );
}
