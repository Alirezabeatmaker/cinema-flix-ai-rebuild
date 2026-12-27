import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clapperboard } from "lucide-react";

const PLANS = [
  { name: "ماهانه", price: "۹۹٬۰۰۰ تومان", featured: false },
  { name: "سه‌ماهه", price: "۲۴۹٬۰۰۰ تومان", featured: true },
  { name: "سالانه", price: "۷۹۹٬۰۰۰ تومان", featured: false },
];

export default function Subscribe() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-600/10 text-brand-600 dark:text-brand-300">
          <Clapperboard size={32} />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          اشتراک سینمافلیکس به‌زودی
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-ink-light-dim dark:text-ink-dark-dim">
          سرویس اشتراک سینمافلیکس در حال راه‌اندازی است. به‌زودی می‌توانید با
          تهیه اشتراک از امکانات ویژه استفاده کنید. اکنون می‌توانید از مرور
          رایگان هزاران فیلم و سریال لذت ببرید.
        </p>
      </motion.section>

      <section className="mt-12 grid gap-6 sm:grid-cols-3">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            className={`card-surface relative flex flex-col p-7 ${
              plan.featured ? "border-accent-500/60" : ""
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white">
                محبوب‌ترین
              </span>
            )}
            <h2 className="text-lg font-extrabold">{plan.name}</h2>
            <p className="mt-3 text-2xl font-extrabold">{plan.price}</p>
            <p className="mt-4 rounded-lg bg-brand-500/10 px-3 py-2 text-sm font-bold text-brand-600 dark:text-brand-300">
              به‌زودی فعال می‌شود
            </p>
          </motion.div>
        ))}
      </section>

      <p className="mt-10 text-center">
        <Link to="/" className="btn-primary">
          بازگشت به سینمافلیکس
        </Link>
      </p>
    </main>
  );
}
