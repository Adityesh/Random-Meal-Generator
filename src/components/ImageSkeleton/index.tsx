import { type ComponentProps, type FC, useState } from "react";
import { Skeleton } from "@heroui/react/skeleton";
import clsx from "clsx";
import { getCachedImageUrl } from "#/utils";

interface ImageSkeletonProps {
  imgUrl: string;
  imgProps?: ComponentProps<"img">;
  skeletonProps?: ComponentProps<typeof Skeleton>;
  widthClassName?: string;
  showLoading?: boolean;
  width?: number;
  priority?: boolean;
}

const ImageSkeleton: FC<ImageSkeletonProps> = ({
  imgUrl,
  imgProps,
  skeletonProps,
  widthClassName,
  showLoading,
  width,
  priority = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full h-full">
      {(showLoading || (!loaded && !error)) && (
        <Skeleton
          {...skeletonProps}
          className={clsx(
            "absolute inset-0 z-10 w-full h-full",
            skeletonProps?.className,
          )}
        />
      )}
      <img
        {...imgProps}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={clsx(
          "absolute inset-0 w-full h-full object-cover",
          imgProps?.className,
          widthClassName,
        )}
        src={getCachedImageUrl(imgUrl, width)}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={{
          opacity: loaded && !error ? 1 : 0,
          transition: "opacity 0.3s ease-in-out",
        }}
        alt={imgProps?.alt || "meal-image"}
      />
    </div>
  );
};

export default ImageSkeleton;
