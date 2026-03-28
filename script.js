// ===== ENROLMENT FORM SUBMISSION =====
    // Function: handleEnrolmentSubmit()
    // Purpose: Capture enquiry details and redirect with URL parameters for lead attribution
    // Triggers: Form submission from the enrolment section
    function handleEnrolmentSubmit(e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const params = new URLSearchParams({
        parent_name: formData.get('parent_name') || '',
        child_name: formData.get('child_name') || '',
        age: formData.get('age') || '',
        phone: formData.get('phone') || '',
        email: formData.get('email') || '',
        agent: '48257001',
        tags: 'montessori,preschool,enrolment'
      });
      const targetUrl = window.location.href.split('#')[0];
      window.location.href = `${targetUrl}?${params.toString()}#contact`;
    }

    // ===== FORM EVENT BINDING =====
    // Function: bindFormHandlers()
    // Purpose: Attach submission handler to the enrolment form after DOM is ready
    // Triggers: Initial page load
    function bindFormHandlers() {
      const form = document.getElementById('contact-form');
      if (form) form.addEventListener('submit', handleEnrolmentSubmit);
    }

    document.addEventListener('DOMContentLoaded', bindFormHandlers);