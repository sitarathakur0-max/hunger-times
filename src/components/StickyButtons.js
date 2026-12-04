import { SITE } from "@/lib/config";
import { generalOrderLink } from "@/lib/whatsapp";
export default function StickyButtons() {
  return (
    <div className="stick">
      <a className="c" href={`tel:${SITE.phones[0]}`}>Call</a>
      <a className="w" href={generalOrderLink()} target="_blank" rel="noopener">WhatsApp</a>
    </div>
  );
}
