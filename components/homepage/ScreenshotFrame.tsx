import Image from "next/image";

type ScreenshotFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
};

export function ScreenshotFrame({
  src,
  alt,
  width,
  height,
  priority = false,
}: ScreenshotFrameProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        priority={priority}
      />
    </div>
  );
}
