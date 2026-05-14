import { motion } from "framer-motion";

export function PageSkeleton() {
  return (
    <div className="pt-24 pb-16 min-h-screen" aria-label="Loading page..." role="status" data-testid="page-skeleton">
      <div className="container mx-auto px-4 max-w-6xl animate-pulse">
        {/* Page title skeleton */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4 mb-12"
        >
          <div className="h-12 md:h-16 bg-muted rounded-2xl w-2/3" />
          <div className="h-5 bg-muted rounded-xl w-1/2" />
        </motion.div>

        {/* Content block skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-muted h-48" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-muted h-32" />
          ))}
        </div>
      </div>
    </div>
  );
}
