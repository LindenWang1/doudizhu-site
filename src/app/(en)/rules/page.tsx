import { RulesPage } from "@/components/RulesPage";
import { en } from "@/i18n/en";
import { metadataFor } from "../../site";

export const metadata = metadataFor({ copy: en, page: "rules", title: en.meta.rulesTitle, description: en.meta.rulesDescription });

export default function Rules() {
  return <RulesPage locale="en" />;
}
