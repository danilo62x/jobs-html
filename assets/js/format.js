/* ===== Format helpers — ports React src/lib/format.ts =====
   Locale-aware currency (BRL default), salary ranges, dates, relative time. */
(function (global) {
  const LOCALE_MAP = {
    'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
    en: { locale: 'en-US', currency: 'USD' },
    es: { locale: 'es-ES', currency: 'EUR' },
  };

  function cfg(lang) {
    return LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
  }

  function formatCurrency(value, lang) {
    const c = cfg(lang);
    return new Intl.NumberFormat(c.locale, {
      style: 'currency',
      currency: c.currency,
      maximumFractionDigits: 0,
    }).format(value);
  }

  // formatSalary(from, to) — e.g. "R$ 9.000 – R$ 12.000".
  function formatSalary(from, to, lang) {
    return `${formatCurrency(from, lang)} – ${formatCurrency(to, lang)}`;
  }

  function formatCompact(value, lang) {
    const c = cfg(lang);
    return new Intl.NumberFormat(c.locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
  }

  function formatDate(iso, lang) {
    const c = cfg(lang);
    return new Intl.DateTimeFormat(c.locale, { dateStyle: 'medium' }).format(new Date(iso));
  }

  function formatDayMonth(iso, lang) {
    const c = cfg(lang);
    return new Intl.DateTimeFormat(c.locale, { day: '2-digit', month: 'short' }).format(new Date(iso));
  }

  // timeAgo(iso) — relative "time ago", localized.
  function timeAgo(iso, lang) {
    const c = cfg(lang);
    const rtf = new Intl.RelativeTimeFormat(c.locale, { numeric: 'auto' });
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.round(diff / 60000);
    if (Math.abs(mins) < 60) return rtf.format(-mins, 'minute');
    const hours = Math.round(mins / 60);
    if (Math.abs(hours) < 24) return rtf.format(-hours, 'hour');
    const days = Math.round(hours / 24);
    if (Math.abs(days) < 30) return rtf.format(-days, 'day');
    const months = Math.round(days / 30);
    return rtf.format(-months, 'month');
  }

  global.Format = {
    formatCurrency,
    formatSalary,
    formatCompact,
    formatDate,
    formatDayMonth,
    timeAgo,
    fromNow: timeAgo,
  };
})(window);
