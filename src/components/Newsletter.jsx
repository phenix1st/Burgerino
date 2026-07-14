import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for signing up with: ${email}`);
    setEmail('');
  };

  return (
    <section className="primary-gradient py-stack-lg border-y-8 border-heading">
      <div className="max-w-4xl mx-auto px-margin-mobile text-center">
        {/* Title badge */}
        <div className="inline-block bg-white px-8 py-4 border-4 border-heading retro-shadow-hard mb-8 -rotate-2">
          <h2 className="font-display-lg text-headline-lg text-heading uppercase italic">JOIN THE ORDER</h2>
        </div>

        <p className="font-body-lg text-white mb-8 max-w-2xl mx-auto drop-shadow-sm">
          GET THE SECRET MENU DROPS AND VIP DISCOUNTS STRAIGHT TO YOUR INBOX. NO SPAM, JUST SPICE.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-stretch justify-center">
          <input
            className="bg-white border-4 border-heading p-4 font-label-bold text-heading focus:outline-none focus:ring-4 focus:ring-primary/50 md:w-96 placeholder:text-body-text/50"
            placeholder="YOUR EMAIL ADDRESS"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-heading text-white font-label-bold px-12 py-4 border-4 border-heading retro-shadow-hard hard-press uppercase text-xl"
          >
            SIGN ME UP!
          </button>
        </form>
      </div>
    </section>
  );
}
