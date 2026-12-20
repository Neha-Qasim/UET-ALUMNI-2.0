// One question. "isOpen" and "onToggle" come from the FAQs page (the parent component).
// The answer is a small piece of HTML from the database (it can contain lists and links),
// so we use dangerouslySetInnerHTML. This is safe here because the text is written by the
// website admin and stored in OUR database - it is never typed in by visitors.
function FAQItem({ faq, isOpen, onToggle }) {
  const id = faq.displayOrder;

  return (
    <div className="panel panel-default">
      <div className="panel-heading" role="tab" id={`heading${id}`}>
        <h4 className="panel-title">
          <a
            role="button"
            href={`#collapse${id}`}
            aria-expanded={isOpen}
            aria-controls={`collapse${id}`}
            className=" font-weight-bold"
            onClick={(e) => { e.preventDefault(); onToggle(); }}
          >
            {id}- {faq.question}
          </a>
        </h4>
      </div>
      <div
        id={`collapse${id}`}
        className={isOpen ? 'panel-collapse collapse in' : 'panel-collapse collapse'}
        role="tabpanel"
        aria-labelledby={`heading${id}`}
      >
        <div className="panel-body" dangerouslySetInnerHTML={{ __html: faq.answer }} />
      </div>
    </div>
  );
}

export default FAQItem;
