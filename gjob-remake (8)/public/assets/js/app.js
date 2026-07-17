// GJob.in - Production App JS

document.addEventListener('DOMContentLoaded', () => {
  // Search box enter key
  const searchBox = document.getElementById('searchBox');
  if (searchBox) {
    searchBox.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const q = searchBox.value.trim();
        if (q) window.location.href = '/search/?q=' + encodeURIComponent(q);
      }
    });
  }

  // Mobile menu
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.main-nav').classList.remove('active');
    });
  });

  // Active nav link
  const currentPath = window.location.pathname;
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath.startsWith('/jobs/') && href === '/jobs/') ||
        (currentPath.startsWith('/results/') && href === '/results/') ||
        (currentPath.startsWith('/admit-card/') && href === '/admit-card/') ||
        (currentPath.startsWith('/answer-key/') && href === '/answer-key/') ||
        (currentPath.startsWith('/syllabus/') && href === '/syllabus/')) {
      link.classList.add('active');
    }
  });

  // Scroll to top button
  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) scrollTop.classList.add('visible');
      else scrollTop.classList.remove('visible');
    });
  }

  // Register service worker for PWA & Push
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => {
        console.log('SW registered');
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
          setTimeout(() => {
            Notification.requestPermission().then(permission => {
              if (permission === 'granted') {
                console.log('Notification permission granted');
              }
            });
          }, 5000);
        }
      })
      .catch(err => console.log('SW error', err));
  }
});

// Subscribe to push notifications
function subscribeNotification() {
  if (!('Notification' in window)) {
    alert('Notifications not supported in your browser');
    return;
  }

  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      alert('✅ You will receive job alerts!');
      // Show welcome notification
      new Notification('GJob.in', {
        body: 'Welcome! You will now receive instant job alerts.',
        icon: '/assets/images/icon-192.png'
      });
    } else {
      alert('Please allow notifications to get job alerts');
    }
  });
}

// Share functions
function shareWhatsApp(url, text) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
}

function shareTelegram(url, text) {
  window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
}

function copyLink(url) {
  navigator.clipboard.writeText(url).then(() => {
    alert('✅ Link copied to clipboard!');
  });
}
