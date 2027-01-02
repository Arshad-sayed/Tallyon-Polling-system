import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useReducedMotion, type Variants } from "motion/react";

import SlideToConfirmButton from "@/components/ui/slide-to-confirm-button";
import { TextAnimate } from "@/components/ui/text-animate";
import { useSound } from "@/lib/sound";
import { errorSound } from "@/lib/sounds/error";
import { cn } from "@/lib/utils";

import { createPoll } from "@/polls/polls.api";
import { getApiErrorMessage, isNotifiedApiError } from "@/lib/api-error";
import { notifyError } from "@/lib/notifications";

const MIN_DURATION = 120;
const MAX_DURATION = 300;
const DEFAULT_DURATION = "180";
const TEXT_ANIMATION_DURATION = 0.4;

const reducedMotionItemVariants: Variants = {
  hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0 },
  },
  exit: { opacity: 0, transition: { duration: 0 } },
};

interface PollFormValues {
  question: string;
  option1: string;
  option2: string;
  duration: string;
}

type PollField = keyof PollFormValues;

type PollFormErrors = Partial<Record<PollField, string>>;

interface CreatePollPayload {
  question: string;
  duration: number;
  options: [string, string];
}

const initialValues: PollFormValues = {
  question: "",
  option1: "",
  option2: "",
  duration: DEFAULT_DURATION,
};

function validate(values: PollFormValues) {
  const errors: PollFormErrors = {};

  if (!values.question.trim()) {
    errors.question = "Question is required";
  }
  if (!values.option1.trim()) {
    errors.option1 = "Option 1 is required";
  }
  if (!values.option2.trim()) {
    errors.option2 = "Option 2 is required";
  }

  const rawDuration = values.duration.trim();
  const duration = Number(rawDuration);
  if (!rawDuration) {
    errors.duration = "Duration is required";
  } else if (!/^\d+$/.test(rawDuration) || !Number.isInteger(duration)) {
    errors.duration = "Duration must be a whole number of seconds";
  } else if (duration < MIN_DURATION) {
    errors.duration = "Duration must be at least 120 seconds";
  } else if (duration > MAX_DURATION) {
    errors.duration = "Maximum poll duration is 300 seconds";
  }

  return { errors, duration };
}

const inputStyles =
  "w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}

function PollForm() {
  const [values, setValues] = useState<PollFormValues>(initialValues);
  const [errors, setErrors] = useState<PollFormErrors>({});
  const prefersReducedMotion = useReducedMotion();
  const playErrorSound = useSound(errorSound);
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const submitApprovedRef = useRef(false);
  const submitSucceededRef = useRef(false);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
        redirectTimerRef.current = null;
      }
    };
  }, []);

  const updateField = (field: PollField, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      const { errors: nextErrors } = validate(nextValues);
      setErrors((current) => {
        const next = { ...current };
        if (nextErrors[field]) next[field] = nextErrors[field];
        else delete next[field];
        return next;
      });
    }
  };

  const validateField = (field: PollField) => {
    const { errors: nextErrors } = validate(values);
    const message = nextErrors[field];

    setErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });

    if (message) playErrorSound();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!submitApprovedRef.current) return;

    submitSucceededRef.current = false;

    const { errors: nextErrors, duration } = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return;
    }

    const payload: CreatePollPayload = {
      question: values.question.trim(),
      duration,
      options: [values.option1.trim(), values.option2.trim()],
    };

    try {
      const response = await createPoll(payload);
      submitSucceededRef.current = true;
      return response;
    } catch (error) {
      if (!isNotifiedApiError(error)) {
        notifyError(
          getApiErrorMessage(error, "Unable to create poll, please try again"),
        );
      }
    }
    playErrorSound();
    return;
  };

  const handleConfirm = () => {
    if (redirectTimerRef.current) return true;

    const { errors: nextErrors } = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      playErrorSound();
      return false;
    }

    submitApprovedRef.current = true;
    try {
      formRef.current?.requestSubmit();
    } catch {
      submitSucceededRef.current = false;
    } finally {
      submitApprovedRef.current = false;
    }

    if (!submitSucceededRef.current) return false;
    if (redirectTimerRef.current) return true;

    redirectTimerRef.current = setTimeout(() => {
      redirectTimerRef.current = null;
      navigate({ to: "/dashboard" });
    }, 2000);

    return true;
  };

  const parsedDuration = Number(values.duration);
  const rangeValue =
    Number.isInteger(parsedDuration) &&
    parsedDuration >= MIN_DURATION &&
    parsedDuration <= MAX_DURATION
      ? parsedDuration
      : DEFAULT_DURATION;

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto mt-6 w-full max-w-2xl">
        <TextAnimate
          as="h1"
          animation="blurInUp"
          by="word"
          duration={TEXT_ANIMATION_DURATION}
          startOnView={false}
          once
          variants={
            prefersReducedMotion ? reducedMotionItemVariants : undefined
          }
          className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Create Poll
        </TextAnimate>

        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6"
        >
          <div>
            <label
              htmlFor="poll-question"
              className="text-sm font-medium text-foreground"
            >
              Question
            </label>
            <textarea
              id="poll-question"
              name="question"
              rows={3}
              required
              value={values.question}
              onChange={(event) => updateField("question", event.target.value)}
              onBlur={() => validateField("question")}
              aria-invalid={errors.question ? true : undefined}
              aria-describedby={
                errors.question ? "poll-question-error" : undefined
              }
              placeholder="Which frontend framework do you prefer?"
              className={cn(inputStyles, "mt-2 min-h-24 resize-y py-2.5")}
            />
            <FieldError id="poll-question-error" message={errors.question} />
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-foreground">
              Options
            </legend>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["option1", "Option 1", "React"],
                  ["option2", "Option 2", "Vue"],
                ] as const
              ).map(([field, label, placeholder]) => (
                <div key={field}>
                  <label
                    htmlFor={`poll-${field}`}
                    className="text-xs font-medium text-muted-foreground"
                  >
                    {label}
                  </label>
                  <input
                    id={`poll-${field}`}
                    name={field}
                    type="text"
                    required
                    value={values[field]}
                    onChange={(event) => updateField(field, event.target.value)}
                    onBlur={() => validateField(field)}
                    aria-invalid={errors[field] ? true : undefined}
                    aria-describedby={
                      errors[field] ? `poll-${field}-error` : undefined
                    }
                    placeholder={placeholder}
                    className={cn(inputStyles, "mt-1.5 h-11")}
                  />
                  <FieldError
                    id={`poll-${field}-error`}
                    message={errors[field]}
                  />
                </div>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="poll-duration"
                className="text-sm font-medium text-foreground"
              >
                Duration
              </label>
              <output
                htmlFor="poll-duration"
                aria-live="polite"
                className="text-sm font-medium text-foreground tabular-nums"
              >
                {values.duration ? `${values.duration} secondss` : "— seconds"}
              </output>
            </div>

            <div className="mt-3 flex items-center gap-4">
              <input
                id="poll-duration-range"
                type="range"
                min={MIN_DURATION}
                max={MAX_DURATION}
                step={1}
                value={rangeValue}
                aria-label="Poll duration in seconds"
                onChange={(event) =>
                  updateField("duration", event.target.value)
                }
                className="h-2 min-w-0 flex-1 cursor-pointer accent-foreground"
              />
              <div className="relative w-24 shrink-0">
                <input
                  id="poll-duration"
                  name="duration"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  required
                  value={values.duration}
                  onChange={(event) =>
                    updateField(
                      "duration",
                      event.target.value.replace(/\D/g, ""),
                    )
                  }
                  onBlur={() => validateField("duration")}
                  aria-invalid={errors.duration ? true : undefined}
                  aria-describedby={
                    errors.duration ? "poll-duration-error" : undefined
                  }
                  className={cn(inputStyles, "h-11 pr-10 tabular-nums")}
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">
                  sec
                </span>
              </div>
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-muted-foreground tabular-nums">
              <span>{MIN_DURATION} seconds</span>
              <span>{MAX_DURATION} seconds</span>
            </div>
            <FieldError id="poll-duration-error" message={errors.duration} />
          </div>

          <div className="mt-6 flex justify-end sm:justify-center">
            <SlideToConfirmButton
              label="Slide to create poll"
              confirmedLabel="Poll created"
              onConfirm={handleConfirm}
              className="sm:w-80"
            />
          </div>
        </form>

        <div aria-hidden="true" className="h-[30vh]" />
      </div>
    </main>
  );
}

export default PollForm;
