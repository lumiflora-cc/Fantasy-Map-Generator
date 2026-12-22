import { getPlaceTrees } from "@/model/society/place-trees";
import { getFileName } from "@/services/io/file-name";
import { savedMessage } from "@/services/platform";
import { toast } from "@/ui/toasts";
import { downloadFile } from "@/utils/file-utils";
import { t } from "@/utils/i18n";

/** The map's places as a gazetteer: two nested trees, the political one and the physical one */
export const PlaceTrees = {
  /** The trees as they are, for a caller that shows or saves them itself */
  get: getPlaceTrees,

  /** Download the trees as JSON */
  download(): void {
    const record = getPlaceTrees();
    const name = `${getFileName("Places")}.json`;
    downloadFile(JSON.stringify(record, null, 2), name, "application/json");
    toast(savedMessage(name), "success");
  },

  /** Tell the user where to find the trees */
  explain(): string {
    return t("The places of the map as nested trees: who rules what, and what the ground is made of");
  }
};
