/**
 * ApplianceCare 24x7 - Core Interactive & Conversion Logic
 * Handles booking form, WhatsApp direct dispatch, FAQ accordion,
 * and service prefill across all 9 appliances.
 */

document.addEventListener('DOMContentLoaded', () => {
  const BUSINESS_CONFIG = {
    brandName: 'ApplianceCare 24x7',
    primaryPhone: '+917888699566',
    displayPhone: '7888699566',
    whatsappNumber: '917888699566',
    defaultCity: 'Chandigarh'
  };

  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isActive = mobileDrawer.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isActive);
      menuToggle.innerHTML = isActive 
        ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
        : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        }
      });
    });
  }

  // 2. FAQ Accordion Interaction
  const faqItems = document.querySelectorAll('.faq-pill-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-pill-btn');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isAlreadyActive = item.classList.contains('active');

      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const btn = otherItem.querySelector('.faq-pill-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isAlreadyActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Toast Notifications
  const toastNotice = document.getElementById('toastNotice');
  function showToast(title, message, isSuccess = true) {
    if (!toastNotice) return;
    toastNotice.querySelector('.toast-title').innerHTML = isSuccess 
      ? '✓ ' + title 
      : '⚠ ' + title;
    toastNotice.querySelector('.toast-desc').textContent = message;
    toastNotice.style.borderLeftColor = isSuccess ? '#F6E303' : '#ef4444';
    toastNotice.classList.add('show');

    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 4500);
  }

  // 4. Booking Form Submission Handling with WhatsApp Direct Dispatch
  const bookingForm = document.getElementById('heroBookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('custName')?.value.trim();
      const phone = document.getElementById('custPhone')?.value.trim();
      const warranty = document.getElementById('custWarranty')?.value || 'Out of Warranty';
      const city = document.getElementById('serviceCity')?.value || 'Chandigarh';
      const serviceSelect = document.getElementById('serviceType');
      const serviceType = serviceSelect?.options[serviceSelect.selectedIndex]?.text || serviceSelect?.value || 'General Appliance Repair';

      if (!fullName) {
        showToast('Name Required', 'Please enter your name.', false);
        document.getElementById('custName')?.focus();
        return;
      }

      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        showToast('Invalid Mobile Number', 'Please enter a valid 10-digit mobile number.', false);
        document.getElementById('custPhone')?.focus();
        return;
      }

      // Build structured WhatsApp inquiry message
      const waMessage = 
        `*New Doorstep Appliance Repair Booking*\n\n` +
        `👤 *Customer Name:* ${fullName}\n` +
        `📞 *Contact Number:* ${cleanPhone}\n` +
        `📍 *Service City:* ${city}\n` +
        `🔧 *Required Service:* ${serviceType}\n` +
        `🛡 *Warranty Status:* ${warranty}\n` +
        `⚡ *Arrival:* Earliest available doorstep slot in 45 Mins.\n\n` +
        `Please confirm my booking slot and dispatch a technician.`;

      const waUrl = `https://api.whatsapp.com/send?phone=${BUSINESS_CONFIG.whatsappNumber}&text=${encodeURIComponent(waMessage)}`;

      showToast(
        'Booking Request Received!', 
        'Redirecting you to WhatsApp to confirm your technician visit...'
      );

      // Reset form fields
      bookingForm.reset();

      // Dispatch directly to WhatsApp
      setTimeout(() => {
        window.open(waUrl, '_blank') || (window.location.href = waUrl);
      }, 1000);
    });
  }

  // 5. Quick Service Card Selector (All 9 Appliances)
  document.querySelectorAll('[data-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetService = btn.getAttribute('data-service');
      const serviceSelect = document.getElementById('serviceType');
      
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
        serviceSelect.classList.add('field-highlight');
        setTimeout(() => {
          serviceSelect.classList.remove('field-highlight');
        }, 2000);
      }

      const bookingCard = document.getElementById('bookingCard');
      if (bookingCard) {
        bookingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        bookingCard.style.boxShadow = '0 0 0 3px #F6E303, 0 20px 45px rgba(0,0,0,0.3)';
        setTimeout(() => {
          bookingCard.style.boxShadow = '';
        }, 1800);
      }

      const nameInput = document.getElementById('custName');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 600);
      }
    });
  });

  // 6. "Schedule a Service" Direct Form Scroll & Focus
  document.querySelectorAll('a[href="#bookingCard"]:not([data-service])').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Close mobile drawer if open
      if (mobileDrawer && mobileDrawer.classList.contains('active')) {
        mobileDrawer.classList.remove('active');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        }
      }

      const bookingCard = document.getElementById('bookingCard');
      if (bookingCard) {
        bookingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        bookingCard.style.boxShadow = '0 0 0 3px #F6E303, 0 20px 45px rgba(0,0,0,0.3)';
        setTimeout(() => {
          bookingCard.style.boxShadow = '';
        }, 1800);
      }

      const nameInput = document.getElementById('custName');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 550);
      }
    });
  });
});
