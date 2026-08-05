import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <section className="flex w-full max-w-md flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Contáctanos</h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Déjanos un mensaje y te responderemos pronto.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
