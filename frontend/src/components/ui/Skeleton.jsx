// src/components/ui/Skeleton.jsx
import { cn } from '../../lib/utils.js';

export const Skeleton = ({ className = '', ...props }) => (
  <div className={cn('skeleton', className)} {...props} />
);

export const PostCardSkeleton = () => (
  <div className="card p-5 space-y-4">
    <div className="flex items-center gap-3">
      <Skeleton className="w-9 h-9 rounded-full" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-3.5 w-32 rounded" />
        <Skeleton className="h-2.5 w-24 rounded" />
      </div>
    </div>
    <div className="flex gap-2">
      <Skeleton className="h-5 w-14 rounded-full" />
      <Skeleton className="h-5 w-16 rounded-full" />
    </div>
    <Skeleton className="h-5 w-3/4 rounded" />
    <div className="space-y-2">
      <Skeleton className="h-3.5 w-full rounded" />
      <Skeleton className="h-3.5 w-5/6 rounded" />
    </div>
    <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border)]">
      <div className="flex gap-4">
        <Skeleton className="h-6 w-12 rounded" />
        <Skeleton className="h-6 w-12 rounded" />
      </div>
      <Skeleton className="h-6 w-8 rounded" />
    </div>
  </div>
);

export const ProfileCardSkeleton = () => (
  <div className="card p-5 flex items-center gap-4">
    <Skeleton className="w-12 h-12 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-36 rounded" />
      <Skeleton className="h-3 w-24 rounded" />
      <Skeleton className="h-3 w-48 rounded" />
    </div>
    <Skeleton className="h-8 w-20 rounded-lg" />
  </div>
);

export default Skeleton;
