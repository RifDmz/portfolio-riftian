import React from 'react';
import {
  siAndroidstudio,
  siArduino,
  siCodeigniter,
  siDart,
  siDocker,
  siEspressif,
  siExpress,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siJavascript,
  siKotlin,
  siLaravel,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

const simpleIconMap: Record<string, SimpleIcon> = {
  siFlutter,
  siDart,
  siPhp,
  siMysql,
  siFirebase,
  siSupabase,
  siReact,
  siTypescript,
  siGit,
  siCodeigniter,
  siLaravel,
  siNodedotjs,
  siExpress,
  siPostgresql,
  siSqlite,
  siJavascript,
  siTailwindcss,
  siKotlin,
  siEspressif,
  siArduino,
  siGithub,
  siAndroidstudio,
  siDocker,
};

interface ToolLogoSvgProps {
  iconKey: string;
  color: string;
  className?: string;
}

export const ToolLogoSvg: React.FC<ToolLogoSvgProps> = ({
  iconKey,
  color,
  className = 'h-6 w-6',
}) => {
  if (iconKey === 'customOracle') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect
          x="2"
          y="7"
          width="20"
          height="10"
          rx="5"
          stroke={color}
          strokeWidth="2.8"
        />
      </svg>
    );
  }

  const icon = simpleIconMap[iconKey];
  if (!icon) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={color}
      role="img"
      aria-label={icon.title}
    >
      <path d={icon.path} />
    </svg>
  );
};
