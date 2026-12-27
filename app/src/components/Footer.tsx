export default function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-500/15 py-8 text-center text-sm text-ink-light-dim dark:text-ink-dark-dim">
      <p>
        داده‌ها از{" "}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-brand-600 hover:text-brand-700 dark:text-brand-300"
        >
          TMDB
        </a>{" "}
        تأمین می‌شود. این وب‌سایت توسط TMDB تأیید یا ساخته نشده است.
      </p>
      <p className="mt-2">سینمافلیکس © ۱۴۰۴</p>
    </footer>
  );
}
