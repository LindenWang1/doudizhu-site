import { RulesPage } from "@/components/RulesPage";
import { zh } from "@/i18n/zh";
import { metadataFor } from "../../../site";

export const metadata = metadataFor({ copy: zh, page: "rules", title: zh.meta.rulesTitle, description: zh.meta.rulesDescription });

export default function ChineseRules() {
  return <RulesPage locale="zh" />;
}
