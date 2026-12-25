import React, { createContext, useContext, useState } from 'react';

const EnquiryContext = createContext();

export const EnquiryProvider = ({ children }) => {
  const [selectedCourse, setSelectedCourse] = useState(() => {
    try {
      return sessionStorage.getItem('appstack_selected_course') || '';
    } catch {
      return '';
    }
  });

  const openEnquiry = (courseName = '') => {
    if (courseName) {
      setSelectedCourse(courseName);
      try {
        sessionStorage.setItem('appstack_selected_course', courseName);
      } catch {
        // ignore storage errors
      }
    }

    // Scroll directly to the "Send an Enquiry" form or the contact section
    const target =
      document.getElementById('enquiry-form') ||
      document.getElementById('enquiry') ||
      document.getElementById('contact');

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // If the section is not on the active page, navigate cleanly to the home page with session intent
      try {
        sessionStorage.setItem('scroll_to_enquiry', 'true');
      } catch {
        // ignore
      }
      window.location.href = '/';
    }
  };

  const closeEnquiry = () => {
    setSelectedCourse('');
    try {
      sessionStorage.removeItem('appstack_selected_course');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <EnquiryContext.Provider
      value={{
        isOpen: false, // Modal is completely disabled
        openEnquiry,
        closeEnquiry,
        selectedCourse
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
};
