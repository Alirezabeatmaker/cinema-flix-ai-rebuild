import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-surface w-full p-12"
      >
        <Ghost size={56} className="mx-auto text-brand-500" aria-hidden />
        <h1 className="mt-6 text-3xl font-extrabold">صفحه پیدا نشد</h1>
        <p className="mt-3 leading-7 text-ink-light-dim dark:text-ink-dark-dim">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.
        </p>
        <Link to="/" className="btn-primary mt-8">
          بازگشت به خانه
        </Link>
      </motion.div>
    </main>
  );
}
