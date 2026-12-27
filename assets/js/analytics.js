// Google Analytics: counts visits on the real website only, not on test copies
if (location.hostname.endsWith('shadedbsa.com.au')) {
  const id = 'G-23FHGY6JV6';
  const script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  script.async = true;
  document.head.append(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
}
