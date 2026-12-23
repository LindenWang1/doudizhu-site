import { HomePage } from "@/components/HomePage";
import { zh } from "@/i18n/zh";
import { metadataFor } from "../../site";

export const metadata = metadataFor({ copy: zh, page: "home", title: zh.meta.title, description: zh.meta.description });

export default function ChineseHome() {
  return <HomePage locale="zh" />;
}
