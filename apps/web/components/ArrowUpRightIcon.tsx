import { ArrowUpRight } from "lucide-react";

type ArrowUpRightIconProps = {
  className?: string;
};

export default function ArrowUpRightIcon({ className }: ArrowUpRightIconProps) {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className={className ?? "inline-block h-[1em] w-[1em] shrink-0 align-middle"}
      strokeWidth={1.8}
    />
  );
}
