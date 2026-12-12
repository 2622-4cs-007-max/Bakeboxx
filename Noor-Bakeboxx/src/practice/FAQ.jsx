
import { useState } from "react";

// Four FAQ objects
const faqs = [
  {
    id: 1,
    question: "What products do you offer?",
    answer: "We offer brownies, nankhatai, cinnamon rolls and other freshly baked treats."
  },
  {
    id: 2,
    question: "Do you offer delivery?",
    answer: "Yes! We offer delivery for Rs 100."
  },
  {
    id: 3,
    question: "Can I place a custom order?",
    answer: "Yes! You can contact us for custom bakery orders."
  },
  {
    id: 4,
    question: "Where can I find your stall?",
    answer: "You can find us at the Campus Bazaar on Saturday at 10:00 AM."
  }
];

// Individual FAQ item
function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "faq-card open" : "faq-card"}>

      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span>{open ? "-" : "+"}</span>
      </button>

      {open && (
        <p className="faq-answer">
          {answer}
        </p>
      )}

    </div>
  );
}

// FAQ component
function FAQ() {
  return (
    <section className="faq-section">

      <h2>Frequently Asked Questions</h2>

      <p className="faq-subtitle">
        Everything you need to know about our bakery.
      </p>

      <div className="faq-container">
        {faqs.map((item) => (
          <FAQItem
            key={item.id}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>

    </section>
  );
}

export default FAQ;
