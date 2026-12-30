import { MotionAccordion } from "@/components/unlumen-ui/motion-faqs-accordion";

const FAQ_ITEMS = [
  {
    question: "What is Tallyon?",
    answer:
      "Tallyon is a real-time polling platform that lets you create polls, share them with participants, and watch results update live.",
  },
  {
    question: "Do participants need to create an account?",
    answer:
      "No. Participants can join a poll and vote without creating an account. They only need to enter their name.",
  },
  {
    question: "How do I create a poll?",
    answer:
      "Create a poll by entering your question and two answer options, then share it with your participants.",
  },
  {
    question: "Can participants vote more than once?",
    answer: "No. Tallyon allows one vote per participant for each poll.",
  },
  {
    question: "Can participants change their votes?",
    answer:
      "No. Once a participant submits their vote, they cannot change it.",
  },
  {
    question: "Are poll results updated in real time?",
    answer: "Yes. Results update live as participants submit their votes.",
  },
  {
    question: "How long can a poll run?",
    answer:
      "A poll can run for up to 300 seconds. The host can also stop it manually.",
  },
  {
    question: "Can I see who voted?",
    answer:
      "The poll host can see participant names and their voting status. Public participants only see aggregate poll results.",
  },
];

function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="font-primary relative w-full bg-white pt-16 pb-20 text-neutral-950 sm:pt-20 sm:pb-24"
    >
      <div className="relative mx-auto w-full px-5 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <h2
            id="faq-heading"
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.035em] text-neutral-950"
            style={{ fontFamily: '"Boldonse", sans-serif' }}
          >
            FAQs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 sm:mt-4 sm:text-lg">
            Everything you need to know about creating and running polls with
            Tallyon.
          </p>
        </div>

        <MotionAccordion items={FAQ_ITEMS} gap={16} />
      </div>
    </section>
  );
}

export default FAQ;
