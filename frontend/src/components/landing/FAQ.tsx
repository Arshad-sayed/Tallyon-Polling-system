import { MinusIcon, PlusIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/base-ui/accordion";

const FAQ_ITEMS = [
  {
    value: "what-is-tallyon",
    title: "What is Tallyon?",
    content:
      "Tallyon is a real-time polling platform that lets you create polls, share them with participants, and watch results update live.",
  },
  {
    value: "participant-account",
    title: "Do participants need to create an account?",
    content:
      "No. Participants can join a poll and vote without creating an account. They only need to enter their name.",
  },
  {
    value: "create-a-poll",
    title: "How do I create a poll?",
    content:
      "Create a poll by entering your question and two answer options, then share it with your participants.",
  },
  {
    value: "multiple-votes",
    title: "Can participants vote more than once?",
    content: "No. Tallyon allows one vote per participant for each poll.",
  },
  {
    value: "change-votes",
    title: "Can participants change their votes?",
    content:
      "No. Once a participant submits their vote, they cannot change it.",
  },
  {
    value: "real-time-results",
    title: "Are poll results updated in real time?",
    content: "Yes. Results update live as participants submit their votes.",
  },
  {
    value: "poll-duration",
    title: "How long can a poll run?",
    content:
      "A poll can run for up to 300 seconds. The host can also stop it manually.",
  },
  {
    value: "voter-visibility",
    title: "Can I see who voted?",
    content:
      "The poll host can see participant names and their voting status. Public participants only see aggregate poll results.",
  },
] as const;

function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="font-primary relative w-full bg-neutral-950 pt-16 pb-20 text-white sm:pt-20 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b/srgb from-[#90c5ef] to-neutral-950 sm:h-16"
      />
      <div className="relative mx-auto w-full px-5 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <h2
            id="faq-heading"
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white"
            style={{ fontFamily: '"Jost", sans-serif' }}
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-400 sm:mt-4 sm:text-lg">
            Everything you need to know about creating and running polls with
            Tallyon.
          </p>
        </div>

        <Accordion
          multiple
          defaultValue={[FAQ_ITEMS[0].value]}
          className="grid w-full grid-cols-1 items-start gap-4 lg:grid-cols-2"
        >
          {FAQ_ITEMS.map((item) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="rounded-sm border-b-0 not-last:border-b-0 bg-neutral-900 shadow-sm ring-1 ring-white/10 transition-shadow data-open:shadow-lg"
            >
              <AccordionTrigger className="px-5 text-base leading-snug font-semibold tracking-[-0.01em] text-white focus-visible:ring-white/30 sm:text-lg [&_[data-slot=accordion-trigger-icon]]:hidden">
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="min-w-0 text-start">{item.title}</span>
                  <span className="relative size-3 shrink-0 text-neutral-300">
                    <PlusIcon className="absolute inset-0 size-3 group-aria-expanded/accordion-trigger:hidden" />
                    <MinusIcon className="absolute inset-0 hidden size-3 group-aria-expanded/accordion-trigger:block" />
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQ;
