import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterSection() {
  return (
    <section id="newsletter" aria-labelledby="newsletter-title">
      <h2 id="newsletter-title">Letters from Jack</h2>
      <p>
        Get Jack’s reflections on work, purpose and life beyond achievement.
      </p>
      <NewsletterForm />
    </section>
  );
}
