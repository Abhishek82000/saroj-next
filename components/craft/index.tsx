import type { CraftSlug } from "@/lib/craftPages";
import type { CraftPageProps } from "./shared";
import TissueBoxesPage from "./TissueBoxesPage";
import DeskOrganisersPage from "./DeskOrganisersPage";
import DecorativeTraysPage from "./DecorativeTraysPage";
import WallHangingsPage from "./WallHangingsPage";
import JewelleryBoxesPage from "./JewelleryBoxesPage";

/** Each handmade landing page's own layout. Its search copy lives in lib/craftPages (CRAFT_SEO). */
export const CRAFT_PAGES: Record<CraftSlug, (props: CraftPageProps) => React.ReactNode> = {
  "handmade-tissue-boxes": TissueBoxesPage,
  "handmade-desk-organisers": DeskOrganisersPage,
  "handmade-decorative-trays": DecorativeTraysPage,
  "handmade-wall-hangings": WallHangingsPage,
  "handmade-jewellery-boxes-organisers": JewelleryBoxesPage,
};
