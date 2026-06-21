import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md";
};

const logoSizes = {
  sm: { image: 28, text: "text-base" },
  md: { image: 36, text: "text-logo" },
} as const;

export function Logo({ size = "md" }: LogoProps) {
  const { image, text } = logoSizes[size];

  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/logo.png"
        alt="JobPilot"
        width={image}
        height={image}
        className={size === "md" ? "rounded-logo" : "rounded-md"}
      />
      <span className={`font-bold text-text-darkest ${text}`}>JobPilot</span>
    </Link>
  );
}
