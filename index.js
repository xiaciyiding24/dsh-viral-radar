import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { BUNDLED_SKILL_RANK } from "@deepseek-ai/dsh-skill";

export const name = "viral-radar";
export const inject = ["skills"];

const PROVIDER_NAME = "dsh-viral-radar";
const INVOCATION = { modelInvocable: true, userInvocable: true };

const DEFINITIONS = [
  {
    name: "viral-content-radar",
    description: "全平台爆款内容监控雷达，把「全网什么在爆、为什么爆、我能不能跟」做成可复用流水线：环境探测→扫描→去重聚类→打分→拆解爆点与受众→复刻出品（文案/视频/图片）→落盘→长期监控→发布效果回填。覆盖 B站、抖音、快手、微博、知乎、今日头条、西瓜视频、微信公众号、小红书、美篇、百家号、贴吧、微信视频号 13 个平台，支持昨天/一周/两周/一个月/三个月/半年/一年七个时间窗。当用户提到爆款、爆点、热点监控、热点选题、选题荒、不知道拍什么/写什么、蹭热点、爆款拆解、这个为什么火、趋势分析、行业风向、竞品追踪、对标账号、作者追踪、逆向复刻、照这个做一条/拍一条、帮我盯一下这个号、涨粉参考、什么内容值得做时使用。",
  },
];

const CANDIDATES = DEFINITIONS.map((definition) => {
  const url = new URL(`./skills/${definition.name}/SKILL.md`, import.meta.url);
  return {
    ...definition,
    invocation: INVOCATION,
    provider: PROVIDER_NAME,
    source: "bundled",
    resourceBase: {
      kind: "directory",
      path: fileURLToPath(new URL(`./skills/${definition.name}/`, import.meta.url)),
    },
    rank: BUNDLED_SKILL_RANK,
    locator: url,
  };
});

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve(CANDIDATES),
  async get(candidate) {
    if (!(candidate.locator instanceof URL)) {
      throw new Error("viral-radar skill locator must be a URL");
    }
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: candidate.provider,
      source: candidate.source,
      ...(candidate.resourceBase === undefined ? {} : { resourceBase: candidate.resourceBase }),
      content: stripFrontmatter(await readFile(candidate.locator, "utf8")),
    };
  },
};

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}

function stripFrontmatter(value) {
  if (!value.startsWith("---\n")) return value;
  const end = value.indexOf("\n---\n", 4);
  return end === -1 ? value : value.slice(end + 5);
}
