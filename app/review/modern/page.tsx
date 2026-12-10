import { ModernHome } from "@/components/modern/ModernHome";
import { ReviewProvider } from "@/components/review/ReviewProvider";

export default function ModernPage() {
  return (
    <ReviewProvider direction="modern">
      <ModernHome />
    </ReviewProvider>
  );
}
