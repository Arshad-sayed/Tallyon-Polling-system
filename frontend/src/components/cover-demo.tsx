import { Cover } from "@/components/ui/cover";

export default function CoverDemo() {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl lg:text-6xl font-semibold max-w-7xl mx-auto text-center mt-6 relative z-20 py-6 leading-[1.35] lg:leading-[1.35] bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white mb-40">
        Built by Arshad sayed <br /> at <Cover>Chai code</Cover>
      </h1>
    </div>
  );
}
