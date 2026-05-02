interface ChangelogSection {
  title: string;
  items: string[];
}

interface ChangelogContributor {
  name: string;
  url: string;
  description: string;
}

interface ChangelogEntry {
  version: string;
  sections: ChangelogSection[];
  contributors: ChangelogContributor[];
}

/** Extract "major.minor" from a semver string (e.g. "1.1.1" → "1.1") */
export function toMajorMinor(version: string): string {
  const parts = version.split('.');
  return parts.length >= 2 ? `${parts[0]}.${parts[1]}` : version;
}

export const CHANGELOG_REPO_URL = 'https://github.com/LinYiXin123/Pixel-Agents-Chinese';

export const changelogEntries: ChangelogEntry[] = [
  {
    version: '1.3',
    sections: [
      {
        title: '功能',
        items: [
          '以 Hooks 优先的会话管理，采用双模式架构（hooks + 规则兜底）',
          'Claude Code hooks 实现代理状态即时检测',
          '支持外部会话和 Agent 工具识别',
          '支持跨所有工作区文件夹的多根工作区代理检测',
          '可从外部素材目录加载自定义角色',
          'Webview UI 迁移到 Tailwind CSS v4',
        ],
      },
      {
        title: '修复',
        items: ['防止重复恢复，修复工具状态重连，并改进代理工具识别'],
      },
      {
        title: '维护',
        items: ['将 shared/ 纳入 lint、format 和 lint-staged', 'Dependabot 开发依赖分组升级'],
      },
    ],
    contributors: [
      {
        name: '@drewf',
        url: 'https://github.com/drewf',
        description: '外部会话支持与 Agent 工具识别',
      },
      {
        name: '@Commandershadow9',
        url: 'https://github.com/Commandershadow9',
        description: '多根工作区代理检测',
      },
      {
        name: '@mitre88',
        url: 'https://github.com/mitre88',
        description: '重复恢复、工具状态重连和工具识别修复',
      },
      {
        name: '@noam971',
        url: 'https://github.com/noam971',
        description: 'Duplicate restore, tool status reconnect, tool detection fixes',
      },
      {
        name: '@itsManeka',
        url: 'https://github.com/itsManeka',
        description: '来自外部素材目录的自定义角色',
      },
      {
        name: '@pablodelucca',
        url: 'https://github.com/pablodelucca',
        description: 'Claude Code hooks 集成，Tailwind v4 迁移',
      },
      {
        name: '@NNTin',
        url: 'https://github.com/NNTin',
        description: 'Claude Code hooks 集成，Tailwind v4 迁移',
      },
      {
        name: '@florintimbuc',
        url: 'https://github.com/florintimbuc',
        description: '以 Hooks 优先的双模式架构与评审协作',
      },
    ],
  },
  {
    version: '1.2',
    sections: [
      {
        title: '功能',
        items: [
          '绕过权限模式 - 右键“+ 代理”即可跳过工具审批',
          '外部素材包 - 从用户自定义目录加载家具',
          '优化座位、子代理生成和后台代理支持',
          '代理标签始终显示设置',
          '代理连接诊断与 JSONL 解析健壮性',
          '用于开发和评审的浏览器预览模式',
        ],
      },
      {
        title: '修复',
        items: ['在未打开文件夹时，Linux Mint/macOS 上代理不显示的问题'],
      },
      {
        title: '测试',
        items: ['使用模拟 Claude CLI 的 Playwright 端到端测试'],
      },
      {
        title: '维护',
        items: ['升级 Vite 8.0、ESLint 10 及多项依赖更新', '改进 Dependabot 与徽章更新的 CI'],
      },
    ],
    contributors: [
      {
        name: '@marctebo',
        url: 'https://github.com/marctebo',
        description: '外部素材包支持',
      },
      {
        name: '@dankadr',
        url: 'https://github.com/dankadr',
        description: '绕过权限模式',
      },
      {
        name: '@d4rkd0s',
        url: 'https://github.com/d4rkd0s',
        description: 'Linux/macOS 无文件夹工作区修复',
      },
      {
        name: '@daniel-dallimore',
        url: 'https://github.com/daniel-dallimore',
        description: '始终显示覆盖层设置',
      },
      {
        name: '@NNTin',
        url: 'https://github.com/NNTin',
        description: 'Playwright 端到端测试、浏览器预览模式',
      },
      {
        name: '@florintimbuc',
        url: 'https://github.com/florintimbuc',
        description: '代理诊断、JSONL 健壮性、CI 改进',
      },
    ],
  },
];
