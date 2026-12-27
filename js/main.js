/**
 * ApplianceCare 24x7 - Core Interactive & Conversion Logic
 * Handles booking form validation, safe WhatsApp dispatch,
 * FAQ accordions, and direct-to-form navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const BUSINESS_CONFIG = {
    brandName: 'ApplianceCare 24x7',
    primaryPhone: '+917888699566',
    displayPhone: '7888699566',
    whatsappNumber: '917888699566'
  };

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Menu Toggle (uses aria-expanded + CSS icons; no innerHTML)
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');

  function setDrawerState(isOpen) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const nextState = !mobileDrawer.classList.contains('active');
      setDrawerState(nextState);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  // 2. FAQ Accordion Interaction
  const faqItems = document.querySelectorAll('.faq-pill-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-pill-btn');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isAlreadyActive = item.classList.contains('active');

      faqItems.forEach((otherItem) => {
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

  // 3. Toast Notifications (textContent only; state styled via CSS classes)
  const toastNotice = document.getElementById('toastNotice');
  let toastTimer = null;

  function showToast(title, message, isSuccess = true) {
    if (!toastNotice) return;
    const titleEl = toastNotice.querySelector('.toast-title');
    const descEl = toastNotice.querySelector('.toast-desc');

    if (titleEl) titleEl.textContent = (isSuccess ? '✓ ' : '⚠ ') + title;
    if (descEl) descEl.textContent = message;

    toastNotice.classList.toggle('toast-notice--error', !isSuccess);
    toastNotice.classList.toggle('toast-notice--success', isSuccess);
    toastNotice.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 4500);
  }

  function normalizeIndianMobile(rawValue) {
    let digits = (rawValue || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith('0')) {
      digits = digits.slice(1);
    }
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  }

  // 4. Booking Form Validation & Safe Synchronous WhatsApp Dispatch
  const bookingForm = document.getElementById('heroBookingForm');
  const formFallbackBox = document.getElementById('waFallbackLinkWrap');
  const formFallbackAnchor = document.getElementById('waFallbackLink');

  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('custName');
      const phoneInput = document.getElementById('custPhone');
      const warrantySelect = document.getElementById('custWarranty');
      const citySelect = document.getElementById('serviceCity');
      const serviceSelect = document.getElementById('serviceType');

      const fullName = nameInput ? nameInput.value.trim() : '';
      const rawPhone = phoneInput ? phoneInput.value.trim() : '';
      const warranty = warrantySelect ? warrantySelect.value : 'Out of Warranty';
      const city = citySelect ? citySelect.value : 'Chandigarh';
      const serviceType =
        (serviceSelect &&
          serviceSelect.options[serviceSelect.selectedIndex] &&
          serviceSelect.options[serviceSelect.selectedIndex].text) ||
        (serviceSelect && serviceSelect.value) ||
        'Home Appliance Repair';

      if (nameInput) nameInput.removeAttribute('aria-invalid');
      if (phoneInput) phoneInput.removeAttribute('aria-invalid');

      if (!fullName || fullName.length < 2) {
        if (nameInput) {
          nameInput.setAttribute('aria-invalid', 'true');
          nameInput.focus();
        }
        showToast('Name Required', 'Please enter your full name.', false);
        return;
      }

      const validMobile = normalizeIndianMobile(rawPhone);
      if (!validMobile) {
        if (phoneInput) {
          phoneInput.setAttribute('aria-invalid', 'true');
          phoneInput.focus();
        }
        showToast(
          'Valid Mobile Number Required',
          'Enter a valid 10-digit Indian mobile number (starting 6-9).',
          false
        );
        return;
      }

      if (e.submitter?.value !== 'whatsapp') {
        const button = bookingForm.querySelector('[value="email"]');
        if (button.disabled) return;
        const status = document.getElementById('emailStatus');
        button.disabled = true;
        status.textContent = 'Sending your enquiry…';
        try {
          const response = await fetch('https://formsubmit.co/ajax/tricityrepairservices@gmail.com', {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: fullName,
              phone: validMobile,
              service: serviceType,
              city,
              warranty,
              _subject: 'ApplianceCare booking enquiry'
            }),
            signal: AbortSignal.timeout(25000)
          });
          const result = await response.json();
          if (!response.ok || String(result.success) !== 'true') {
            throw new Error('Submission unconfirmed');
          }
          status.textContent = 'Enquiry submitted. Our team will confirm the visit by phone.';
        } catch {
          status.textContent = 'Submission unconfirmed. Please use WhatsApp or call 78886 99566.';
        } finally {
          button.disabled = false;
        }
        return;
      }

      const waMessage =
        `*New Doorstep Appliance Repair Booking*\n\n` +
        `Customer Name: ${fullName}\n` +
        `Contact Number: ${validMobile}\n` +
        `Service City: ${city}\n` +
        `Required Service: ${serviceType}\n` +
        `Warranty Status: ${warranty}\n` +
        `Arrival: Earliest available doorstep slot (45 Mins)\n\n` +
        `Please confirm my booking slot and dispatch a technician.`;

      const waUrl = `https://api.whatsapp.com/send?phone=${BUSINESS_CONFIG.whatsappNumber}&text=${encodeURIComponent(waMessage)}`;

      if (formFallbackAnchor && formFallbackBox) {
        formFallbackAnchor.href = waUrl;
        formFallbackBox.hidden = false;
      }

      showToast(
        'Booking Request Ready',
        'Opening WhatsApp to send your request to our technician...'
      );

      bookingForm.reset();

      // Synchronous open preserves user gesture & isolates opener/referrer
      const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!opened && formFallbackBox) {
        showToast(
          'Action Needed',
          'Pop-up was blocked. Tap "Open WhatsApp Booking" below the button.',
          true
        );
      }
    });
  }

  // 5. Shared Smooth Scroll & Form Focus Helper
  function scrollToBooking(preselectService) {
    setDrawerState(false);

    const serviceSelect = document.getElementById('serviceType');
    if (serviceSelect && preselectService) {
      serviceSelect.value = preselectService;
      serviceSelect.classList.add('field-highlight');
      setTimeout(() => {
        serviceSelect.classList.remove('field-highlight');
      }, 2000);
    }

    const bookingCard = document.getElementById('bookingCard');
    if (bookingCard) {
      bookingCard.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center'
      });
      bookingCard.classList.add('card-attention');
      setTimeout(() => {
        bookingCard.classList.remove('card-attention');
      }, 1800);
    }

    const nameInput = document.getElementById('custName');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), prefersReducedMotion() ? 0 : 500);
    }
  }

  // Bind "Book Now" service card buttons & "Schedule a Service" CTAs
  document.querySelectorAll('a[href="#bookingCard"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToBooking(btn.getAttribute('data-service'));
    });
  });
});
