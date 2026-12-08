(() => {
  if (parent === window) return;
  const id = 'G-8Q27800EEW';
  const eventNames = new Set([
    'page_view', 'site_engagement', 'album_open', 'single_open', 'music_start',
    'music_listen', 'music_progress', 'music_complete', 'music_outbound', 'guestbook_use',
  ]);
  let started = false;
  function gtag() { window.dataLayer.push(arguments); }
  addEventListener('message', ({origin, source, data}) => {
    if (origin !== location.origin || source !== parent || !data || !eventNames.has(data.name)) return;
    if (!started) {
      if (data.name !== 'page_view') return;
      started = true;
      window.dataLayer = [];
      gtag('consent', 'default', {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      gtag('consent', 'update', {analytics_storage:'granted'});
      gtag('js', new Date());
      gtag('config', id, {
        send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
        cookie_prefix:'c64analytics', cookie_expires:15552000, cookie_update:false, page_location:data.params.page_location, page_referrer:data.params.page_referrer,
        page_title:data.params.page_title, cookie_flags:'SameSite=Lax;Secure',
      });
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
    }
    if (data.name === 'page_view') {
      const {page_location,page_referrer,page_title}=data.params;
      gtag('set', {page_location,page_referrer,page_title});
    }
    gtag('event', data.name, {...data.params,send_to:id});
  });
})();
