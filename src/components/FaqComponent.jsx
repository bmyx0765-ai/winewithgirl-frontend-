// Components/FaqComponent.js
import { useState } from 'react';

// Standard icons for consistency (can be replaced with SVG files if needed)
const ExpandMoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1rem', height: '1rem' }}>
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

const ExpandLessIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1rem', height: '1rem', transform: 'rotate(180deg)' }}>
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

// Style definitions mimicking the reference image for spacing and borders
const styles = {
  container: {
    maxWidth: '1160px', // or a preferred maximum width
    margin: '2rem auto', // 2rem top/bottom, auto left/right
    padding: '0 1rem', // internal side padding
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingBottom: '4rem', // Extra space at the bottom
  },
  title: {
    fontSize: '1.75rem', // ~28px
    fontWeight: '600',
    color: '#000000',
    marginBottom: '2.5rem', // Spacing below title
    textAlign: 'center',
  },
  wrapper: {
    border: '1px solid #C4C4C4', // Fine border
    borderRadius: '12px', // Rounded corners for the container
    width: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden', // to keep internal items within rounded corners
  },
  accordionItem: {
    backgroundColor: '#FFFFFF',
    cursor: 'pointer',
  },
  accordionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.25rem 1.5rem', // Good internal padding
    borderBottom: '1px solid #C4C4C4', // Divider line
  },
  questionGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem', // Space between number and text
  },
  number: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#000000',
  },
  question: {
    fontSize: '1.1rem',
    fontWeight: '500',
    color: '#000000',
  },
  icon: {
    transition: 'transform 0.3s ease',
  },
  accordionContent: {
    maxHeight: '0',
    overflow: 'hidden',
    transition: 'max-height 0.3s ease-out, padding 0.3s ease',
    padding: '0 1.5rem',
  },
};

const FaqComponent = ({ questions }) => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  if (!questions || questions.length === 0) {
    return null; // Don't render if there's no data
  }

  return (
    <div  style={styles.container}>
      <h1 style={styles.title}>Frequently Asked Questions (FAQs)
</h1>
      
      <div style={styles.wrapper}>
        {questions.map((faq, index) => {
          const isOpen = activeQuestion === index;
          
          return (
            <div key={index} style={styles.accordionItem}>
              {/* Question Header (Toggle Bar) */}
              <div style={styles.accordionHeader} onClick={() => toggleQuestion(index)}>
                <div style={styles.questionGroup}>
                  <span style={styles.number}>{index + 1}.</span>
                  <span style={styles.question}>{faq.question}</span>
                </div>
                <div style={{ ...styles.icon, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <ExpandMoreIcon />
                </div>
              </div>

              {/* Collapsible Answer Content */}
              <div 
                style={{ 
                  ...styles.accordionContent, 
                  maxHeight: isOpen ? '1000px' : '0', // Sufficient max-height for content
                  padding: isOpen ? '1.25rem 1.5rem 1.5rem 1.5rem' : '0 1.5rem', // Internal padding when open
                  borderBottom: isOpen && index !== questions.length - 1 ? '1px solid #F3F4F6' : 'none', // Divider only when open, and not on the last item
                }}
              >
                {/* Check if content has answer text or other potential components */}
                {typeof faq.answer === 'string' ? (
                  <p style={{ margin: 0, color: '#374151', lineHeight: '1.6' }}>{faq.answer}</p>
                ) : (
                  faq.answer // Render as-is if it's already structured content
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FaqComponent;