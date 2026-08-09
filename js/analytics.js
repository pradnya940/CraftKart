/* Load the Google Analytics 4 library. */
(function () {
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-0585VNYT8Y';
  document.head.appendChild(script);
})();

/* CraftKart GA4 Tracking */
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }

gtag('js', new Date());
gtag('config', 'G-0585VNYT8Y', {
  page_title: document.title,
  page_location: window.location.href
});

function trackEvent(name, params = {}) {
  if (typeof gtag === 'function') {
    gtag('event', name, params);
  }
}

window.trackEvent = trackEvent;

document.addEventListener('DOMContentLoaded', function () {
  // Track important CTA clicks.
  document.querySelectorAll('a[href="products.html"], a[href="products.html?utm_source=google"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackEvent('select_promotion', {
        promotion_name: 'Shop Now',
        destination: 'products.html'
      });
    });
  });

  // Track product searches.
  var searchInput = document.getElementById('searchInput');
  if (searchInput) {
    var lastSearch = '';
    searchInput.addEventListener('change', function () {
      var term = searchInput.value.trim();
      if (term && term !== lastSearch) {
        lastSearch = term;
        trackEvent('search', { search_term: term });
      }
    });
  }

  // Track category filter selections.
  document.querySelectorAll('[data-category-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      trackEvent('filter_category', {
        category: button.getAttribute('data-category-filter')
      });
    });
  });

  // Track contact form submissions as a lead.
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function () {
      trackEvent('generate_lead', {
        form_name: 'contact_form'
      });
    });
  }

  // Track newsletter subscriptions.
  var newsletterButton = document.querySelector('.newsletter button');
  if (newsletterButton) {
    newsletterButton.addEventListener('click', function () {
      var emailInput = document.querySelector('.newsletter input');
      if (emailInput && emailInput.value.trim()) {
        trackEvent('newsletter_signup', { method: 'website' });
      }
    });
  }
});
