import React, { useState } from 'react';
import './Quetions.css';

function FAQ() {
  const faqs = [
    {
      question: "What is the school's curriculum?",
      answer: "G.S GACUBA 2A follows the Rwanda Education Board (REB) curriculum, including subjects like Mathematics, Physics, Computer Science, Food & Beverage Operations, and Building Construction. We emphasize practical, hands-on learning.G.S GACUBA 2A follows the Rwanda Education Board (REB) curriculum, including subjects like Mathematics, Physics, Computer Science, Food & Beverage Operations, and Building Construction. We emphasize practical, hands-on learning."
    },
    {
      question: "How do I apply for admission?",
      answer: "Applications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo."
    },
    {
      question: "What are the school fees?",
      answer: "Fees vary by level. Contact the administration for the latest fee structure. Scholarships are available for needy students.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo."
    },
    {
      question: "Does the school provide boarding facilities?",
      answer: "Yes, we offer boarding for both boys and girls with modern dormitories and meals.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo."
    },
    {
      question: "What extracurricular activities are available?",
      answer: "We have clubs for sports (football, volleyball), music, debate, scouts, and STEM projects.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo.pplications are open annually. Visit the school office or our website to download the form. Required documents: birth certificate, previous school report, and passport photo."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? 'open' : ''}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <p>{faq.question}</p>
              <span className="faq-icon">{openIndex === index ? '▲' : '▼'}</span>
            </div>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;