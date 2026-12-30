import { CloudShader } from "@/components/ui/cloud-shader";

const CLOUD_TOP_FADE =
  "linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.25) 6%, rgba(0, 0, 0, 0.65) 12%, black 20%)";

function CloudBackground() {
  return (
    <section
      aria-hidden="true"
      className="relative mt-5 h-[clamp(20rem,48svh,30rem)] w-full overflow-hidden bg-white sm:h-[clamp(26rem,55svh,36rem)]"
    >
      <div
        className="h-full w-full"
        style={{
          WebkitMaskImage: CLOUD_TOP_FADE,
          maskImage: CLOUD_TOP_FADE,
        }}
      >
        <CloudShader className="h-full min-h-0" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-white sm:h-20"
      />
    </section>
  );
}

export default CloudBackground;
