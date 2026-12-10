import { ElegantHome } from "@/components/elegant/ElegantHome";
import { ReviewProvider } from "@/components/review/ReviewProvider";

export default function ElegantPage() {
  return (
    <ReviewProvider direction="elegant">
      <ElegantHome />
    </ReviewProvider>
  );
}
