import { useState } from "react";
import {
  BookOpen,
  CalendarCheck2,
  Mail,
  MapPin,
  Music,
  PenLine,
  Send,
  Sparkles,
  Video,
} from "lucide-react";

type View = "professional" | "personal";

const companies = [
  { company: "Accenture", city: "Coimbatore", current: true },
  { company: "Sopra Steria", city: "Chennai", current: false },
  { company: "Genix Technologies", city: "Chennai", current: false },
  { company: "BloomfieldX Analytics", city: "Thanjavur", current: false },
  { company: "Fiserv", city: "Bengaluru", current: false },
  { company: "Extramarks", city: "Bengaluru", current: false },
];

const interests = [
  { title: "Music Direction", description: "Shaping how a song feels from its first sound to its last.", icon: Music },
  { title: "Writing Lyrics", description: "Turning everyday thoughts and feelings into words that sing.", icon: PenLine },
  { title: "Content Creation", description: "Making ideas people can watch, read, and return to.", icon: Video },
  { title: "Productivity Planning", description: "Building simple routines that keep the important work moving.", icon: CalendarCheck2 },
  { title: "Dancing", description: "Moving to music and enjoying rhythm for its own sake.", icon: Sparkles },
  { title: "Journaling", description: "Writing things down to reflect, clear the mind, and remember.", icon: BookOpen },
];

export default function App() {
  const [view, setView] = useState<View>("professional");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [formNote, setFormNote] = useState("");

  function handleSend(event: React.FormEvent) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setFormError("Please add your name and a message before sending.");
      setFormNote("");
      return;
    }
    setFormError("");
    const subject = `New message from ${cleanName} via website`;
    const body = `${cleanMessage}\n\n— ${cleanName}`;
    const mailto = `mailto:prasannamanikandan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement("a");
    link.href = mailto;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setFormNote("Your email app should have opened with your message ready to send.");
  }

  return (
    <div
      data-safe-area-inset-root
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      className="min-h-screen bg-[var(--surface)] text-[var(--ink)] overflow-x-clip"
    >
      <main className="mx-auto w-full max-w-5xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
        <header className="mx-auto max-w-2xl text-center">
          <div className="mx-auto h-36 w-36 rounded-full p-[4px] gradient-bg sm:h-40 sm:w-40" aria-label="Profile photo placeholder">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--gradient-soft)]">
              <span className="font-display text-5xl font-bold gradient-text sm:text-6xl">PM</span>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
            Replace with your photo: assets/profile.jpg
          </p>
          <p className="mt-5 text-[clamp(2.25rem,7vw,3.75rem)] font-extrabold leading-[1.04] tracking-tight [overflow-wrap:anywhere]">
            Prasanna Manikandan
          </p>
          <p className="mt-3 text-lg font-bold sm:text-xl">Data Engineer</p>
          <p className="mt-2 text-base text-[var(--muted)] sm:text-lg">Building in data, creating in music.</p>
        </header>

        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-2 rounded-full bg-[#f3f1f6] p-2 sm:flex-row" role="tablist" aria-label="Choose a view">
          <button
            type="button"
            role="tab"
            aria-selected={view === "professional"}
            onClick={() => setView("professional")}
            className={`flex-1 rounded-full px-6 py-3.5 text-base font-bold transition sm:text-lg ${
              view === "professional" ? "text-white gradient-bg shadow-lg" : "text-[var(--ink)] hover:bg-white"
            }`}
          >
            Professional
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "personal"}
            onClick={() => setView("personal")}
            className={`flex-1 rounded-full px-6 py-3.5 text-base font-bold transition sm:text-lg ${
              view === "personal" ? "text-white gradient-bg shadow-lg" : "text-[var(--ink)] hover:bg-white"
            }`}
          >
            Personal
          </button>
        </div>

        <section className="mt-12" aria-live="polite">
          {view === "professional" ? (
            <>
              <h1 className="font-display text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-tight [overflow-wrap:anywhere]">
                Where I&apos;ve worked
              </h1>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                The teams and cities that have shaped my work in data.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {companies.map((item) => (
                  <article key={item.company} className="card-shadow rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-[#c52f7d]" aria-hidden="true">
                        <MapPin size={22} />
                      </span>
                      {item.current && (
                        <span className="shrink-0 rounded-full px-3 py-1 text-xs font-extrabold text-white gradient-bg">Current</span>
                      )}
                    </div>
                    <h2 className="mt-5 text-xl font-extrabold leading-snug [overflow-wrap:anywhere]">{item.company}</h2>
                    <p className="mt-1 text-[var(--muted)] [overflow-wrap:anywhere]">{item.city}</p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-tight [overflow-wrap:anywhere]">
                What I love outside work
              </h1>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                The creative and everyday pursuits that keep me curious.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {interests.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="card-shadow rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-soft)] text-[#c52f7d]" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <h2 className="mt-5 text-xl font-extrabold leading-snug [overflow-wrap:anywhere]">{item.title}</h2>
                      <p className="mt-2 leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </section>

        <section className="mt-16 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface-soft)] sm:mt-20">
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_1.15fr] lg:p-11">
            <div>
              <h2 className="font-display text-[clamp(1.9rem,5vw,2.75rem)] font-semibold leading-tight [overflow-wrap:anywhere]">Contact / Get in touch</h2>
              <p className="mt-3 leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">
                Have a question, an idea, or just want to say hello? Send a message and I&apos;ll get back to you.
              </p>
              <a
                href="mailto:prasannamanikandan@gmail.com"
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex max-w-full items-center gap-2 font-bold text-[#b82f78] [overflow-wrap:anywhere]"
              >
                <Mail size={20} className="shrink-0" aria-hidden="true" />
                <span className="[overflow-wrap:anywhere]">prasannamanikandan@gmail.com</span>
              </a>
            </div>
            <form onSubmit={handleSend} noValidate>
              <label className="block text-sm font-bold" htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3.5 text-base"
              />
              <label className="mt-5 block text-sm font-bold" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your message here…"
                rows={5}
                className="mt-2 w-full resize-y rounded-2xl border border-[var(--line)] bg-white px-4 py-3.5 text-base"
              />
              <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white gradient-bg shadow-lg sm:w-auto">
                <Send size={18} aria-hidden="true" />
                Send
              </button>
              {formError && <p role="alert" className="mt-4 text-sm font-semibold text-[#c0265e] [overflow-wrap:anywhere]">{formError}</p>}
              {formNote && <p role="status" className="mt-4 text-sm font-semibold text-[#21745a] [overflow-wrap:anywhere]">{formNote}</p>}
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">
                This opens your email app — no backend needed, works on GitHub Pages.
              </p>
            </form>
          </div>
        </section>

        <footer className="mt-10 border-t border-[var(--line)] pt-6 text-center text-sm leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">
          Photo: replace assets/profile.jpg with your square photo (800×800 recommended) to update the round profile picture.
        </footer>
      </main>
    </div>
  );
}
