import { HomePage } from "@/components/HomePage";
import { en } from "@/i18n/en";
import { metadataFor } from "../site";

export const metadata = metadataFor({ copy: en, page: "home", title: en.meta.title, description: en.meta.description });

export default function Home() {
  return <HomePage locale="en" />;
}
