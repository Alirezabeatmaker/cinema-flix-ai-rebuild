import { motion } from "framer-motion";

export default function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-surface w-full p-10"
      >
        <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
        <p className="mt-4 leading-7 text-ink-light-dim dark:text-ink-dark-dim">
          {description}
        </p>
      </motion.div>
    </main>
  );
}
