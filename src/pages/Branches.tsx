import { useState, useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BranchCard } from "@/components/branches/BranchCard";
import { BranchDetailDialog } from "@/components/branches/BranchDetailDialog";
import { BranchMap } from "@/components/branches/BranchMap";
import { BranchExpansionCTA } from "@/components/branches/BranchExpansionCTA";
import { useBranches, type Branch } from "@/hooks/useBranches";
import { Skeleton } from "@/components/ui/skeleton";

const Branches = () => {
  useSEO({
    title: "Our Locations – Soteria Eye Clinic Branches in Nigeria",
    description:
      "Find a Soteria Eye Clinic branch near you in Lagos, Delta, and Uyo. Visit us for eye exams, specialist consultations, and comprehensive eye care.",
  });

  const { data: branches, isLoading, error } = useBranches();
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [highlightedBranch, setHighlightedBranch] = useState<Branch | null>(null);

  const defaultBranch = useMemo(
    () => branches?.find((b) => b.is_head_office) ?? branches?.[0] ?? null,
    [branches],
  );

  const mapBranch = highlightedBranch ?? defaultBranch;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-3">
              Our Locations
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find a Soteria Eye Clinic location across Lagos, Delta and Uyo
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Visit us for comprehensive eye care and specialist consultations
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[4/3] rounded-2xl" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">
                Failed to load branch locations. Please try again later.
              </p>
            </div>
          ) : branches && branches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {branches.map((branch) => (
                <BranchCard
                  key={branch.id}
                  branch={branch}
                  isActive={mapBranch?.id === branch.id}
                  onClick={setHighlightedBranch}
                  onViewDetails={setSelectedBranch}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No branch locations available at this time.
              </p>
            </div>
          )}

          <BranchMap branch={mapBranch} />
          <BranchExpansionCTA />
        </div>
      </div>

      <BranchDetailDialog
        branch={selectedBranch}
        open={!!selectedBranch}
        onOpenChange={(open) => !open && setSelectedBranch(null)}
      />

      <Footer />
    </div>
  );
};

export default Branches;
