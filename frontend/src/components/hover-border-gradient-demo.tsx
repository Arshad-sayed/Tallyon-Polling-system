"use client";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

interface HostedByCardProps {
  hostName: string;
}

export default function HostedByCard({ hostName }: HostedByCardProps) {
  return (
    <div className="flex w-full justify-start sm:w-auto">
      <HoverBorderGradient
        as="div"
        containerClassName="w-full rounded-full sm:w-fit"
        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm text-black sm:w-auto dark:bg-black dark:text-white"
      >
        <span className="font-bold">Hosted by</span>
        <span>{hostName}</span>
      </HoverBorderGradient>
    </div>
  );
}
