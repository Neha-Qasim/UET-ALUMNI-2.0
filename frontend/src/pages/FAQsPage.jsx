import { useState, useEffect } from 'react';
import { getData, getCached } from '../api.js';
import FAQItem from '../components/FAQItem.jsx';
import Skeleton from '../components/Skeleton.jsx';

function FAQsPage() {
  const [faqs, setFaqs] = useState(getCached('/faqs') || []);
  const [loading, setLoading] = useState(!getCached('/faqs'));
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'FAQs | University of Engineering and Technology, Taxila';
    getData('/faqs')
      .then((data) => setFaqs(data))
      .catch(() => setError('Could not load the FAQs.'))
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section className="pagesection" id="faqpage">
      <div className="container">
        <div className="row nomargin nopadding">
          <h2 className="center pagesectionheading">
            Frequently Asked Questions<i className="fa fa-question-circle"></i>
          </h2>
        </div>
        <div className="row nomargin nopadding">
          {error && <p>{error}</p>}
          {loading && [1, 2, 3, 4, 5, 6, 7].map((n) => <Skeleton key={n} height={48} />)}
          <div className="panel-group" id="accordion" role="tablist" aria-multiselectable="false">
            {faqs.map((faq) => (
              <FAQItem
                key={faq._id}
                faq={faq}
                isOpen={openId === faq._id}
                onToggle={() => toggle(faq._id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQsPage;