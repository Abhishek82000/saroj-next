import type { CraftSlug } from "@/lib/craftPages";
import type { CraftPageProps } from "./shared";
import TissueBoxesPage from "./TissueBoxesPage";
import DeskOrganisersPage from "./DeskOrganisersPage";
import DecorativeTraysPage from "./DecorativeTraysPage";
import WallHangingsPage from "./WallHangingsPage";
import JewelleryBoxesPage from "./JewelleryBoxesPage";

/** Each handmade landing page: its own layout, plus the title and description used when the admin leaves the meta empty. */
export const CRAFT_PAGES: Record<CraftSlug, {
  Page: (props: CraftPageProps) => React.ReactNode;
  title: string;
  description: string;
}> = {
  "handmade-tissue-boxes": {
    Page: TissueBoxesPage,
    title: "Handmade Tissue Boxes",
    description: "Handmade tissue boxes crafted with hard cardboard and decorated with elegant fabric — everyday functionality with creativity. 100% customisation for wholesale orders.",
  },
  "handmade-desk-organisers": {
    Page: DeskOrganisersPage,
    title: "Handmade Desk Organisers",
    description: "Handmade desk organisers wrapped in hand-printed textiles — traditional Indian textile techniques with practical contemporary design. Custom bulk orders welcome.",
  },
  "handmade-decorative-trays": {
    Page: DecorativeTraysPage,
    title: "Handmade Decorative Trays",
    description: "Fabric-covered cardboard trays combining practical utility with attractive designs — for home organisation, decorative displays, gifting and retail. Wholesale orders made easy.",
  },
  "handmade-wall-hangings": {
    Page: WallHangingsPage,
    title: "Handmade Wall Hangings",
    description: "Unique handmade wall hangings crafted with beautiful fabrics and patterns that bring colour and creativity to your wall. 100% customisation available.",
  },
  "handmade-jewellery-boxes-organisers": {
    Page: JewelleryBoxesPage,
    title: "Handmade Jewellery Boxes/Organisers",
    description: "Handmade jewellery boxes with paper-based structures covered in traditional print fabrics. 100% customisation for retailers and wholesalers.",
  },
};
