import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { X } from "lucide-react";
import { TOUR_STEPS } from "../../tour/steps.js";

const PAD = 8; // spotlight breathing room around the target
const GAP = 16; // distance between spotlight and tooltip card
const CARD_W = 380;

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

function cardStyle(rect, placement) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (!rect) {
    return { left: "50%", top: "50%", transform: "translate(-50%, -50%)" };
  }

  switch (placement) {
    case "right":
      return {
        left: clamp(rect.right + PAD + GAP, 16, vw - CARD_W - 16),
        top: clamp(rect.top + PAD, 16, vh - 260),
      };
    case "bottom":
      return {
        top: rect.bottom + PAD + GAP,
        left: clamp(rect.left + rect.width / 2 - CARD_W / 2, 16, vw - CARD_W - 16),
      };
    case "above-right":
      return {
        right: clamp(vw - rect.right - PAD, 16, vw - CARD_W - 16),
        bottom: vh - rect.top + PAD + GAP,
      };
    case "center":
    default:
      // centered over the target region (e.g. the chart)
      return {
        left: clamp(rect.left + rect.width / 2 - CARD_W / 2, 16, vw - CARD_W - 16),
        top: clamp(rect.top + rect.height / 2 - 130, 16, vh - 280),
      };
  }
}

export default function Tour({ open, onClose, onAction }) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const step = TOUR_STEPS[index];
  const isLast = index === TOUR_STEPS.length - 1;

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const measure = useCallback(() => {
    if (!step?.target) {
      setRect(null);
      return;
    }
    const el = document.querySelector(`[data-tour="${step.target}"]`);
    setRect(el ? el.getBoundingClientRect() : null);
  }, [step]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    // let layout settle (panels opening/closing) before measuring
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [open, measure]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && !isLast) setIndex((i) => i + 1);
      if (e.key === "ArrowLeft" && index > 0) setIndex((i) => i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, isLast, onClose]);

  if (!open || !step) return null;

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label="Walkthrough">
      {rect ? (
        <div
          className="tour__spotlight"
          style={{
            left: rect.left - PAD,
            top: rect.top - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
          }}
        />
      ) : (
        <div className="tour__dim" />
      )}

      <div className="tour__card" style={cardStyle(rect, step.placement)}>
        <button className="tour__close" onClick={onClose} title="Skip walkthrough">
          <X size={16} />
        </button>

        {step.eyebrow && (
          <span className={`tour__pill tour__pill--${step.pill ?? "navy"}`}>
            {step.eyebrow}
          </span>
        )}
        {step.title && <h3 className="tour__title">{step.title}</h3>}
        <p className="tour__body">{step.body}</p>

        <div className="tour__footer">
          <span className="tour__progress">
            {index + 1} / {TOUR_STEPS.length}
          </span>
          <div className="tour__nav">
            {index > 0 && (
              <button
                className="btn-secondary tour__btn"
                onClick={() => setIndex((i) => i - 1)}
              >
                Back
              </button>
            )}
            {isLast ? (
              <>
                <button className="btn-secondary tour__btn" onClick={onClose}>
                  Finish
                </button>
                {step.action && (
                  <button className="btn-create tour__btn" onClick={onAction}>
                    {step.action.label}
                  </button>
                )}
              </>
            ) : (
              <button
                className="btn-create tour__btn"
                onClick={() => setIndex((i) => i + 1)}
              >
                {index === 0 ? "Start Tour" : "Next"}
              </button>
            )}
          </div>
        </div>

        <div className="tour__dots">
          {TOUR_STEPS.map((s, i) => (
            <button
              key={s.id}
              className={`tour__dot${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Step ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
