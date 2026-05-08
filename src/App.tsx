import { useEffect, useState, useMemo } from "react";
import { Calendar, MapPin, Shirt, Clock } from "lucide-react";
import portrait from "@/assets/grad-portrait.jpg";

function Confetti() {
  const items = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 10 + Math.random() * 8,
        size: 3 + Math.random() * 6,
        color: Math.random() > 0.5 ? "var(--accent)" : "var(--accent-deep)",
        round: Math.random() > 0.5 ? "50%" : "0",
        key: i,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((c) => (
        <span
          key={c.key}
          className="absolute top-0 block"
          style={{
            left: `${c.left}%`,
            width: c.size,
            height: c.size,
            background: c.color,
            borderRadius: c.round,
            opacity: 0.4,
            animation: `confetti-fall ${c.duration}s ${c.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Countdown({ target }: { target: Date }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const items = [
    { v: Math.floor(diff / 86400000), l: "дней" },
    { v: Math.floor((diff / 3600000) % 24), l: "часов" },
    { v: Math.floor((diff / 60000) % 60), l: "минут" },
    { v: Math.floor((diff / 1000) % 60), l: "секунд" },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-8">
      {items.map((it) => (
        <div key={it.l} className="text-center">
          <div className="font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tabular-nums leading-tight">
            {String(it.v).padStart(2, "0")}
          </div>
          <div className="mt-1.5 sm:mt-3 text-xs sm:text-sm font-light uppercase tracking-[0.15em] text-muted-foreground">
            {it.l}
          </div>
        </div>
      ))}
    </div>
  );
}

function Card({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-3xl border border-white/10 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:scale-[1.02] ${className}`}
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)",
        animation: `float-up 1.2s ${delay}s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
      }}
    >
      {children}
    </article>
  );
}

interface RSVPFormData {
  name: string;
  email: string;
  attending: string;
  guests: string;
}

export default function App() {
  const eventDate = new Date("2026-06-25T18:00:00");
  const [rsvpData, setRsvpData] = useState<RSVPFormData>({
    name: "",
    email: "",
    attending: "yes",
    guests: "1",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("RSVP submitted:", rsvpData);
    setSubmitted(true);
    setTimeout(() => {
      setRsvpData({ name: "", email: "", attending: "yes", guests: "1" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,700;0,900;1,400&family=Allura&family=Inter:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <Confetti />

      {/* Layered atmospheric background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* Base gradient glow */}
        <div
          className="absolute -top-40 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
            animation: "glow-pulse 8s ease-in-out infinite",
          }}
        />
        {/* Accent glow */}
        <div
          className="absolute -bottom-32 right-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--accent-deep) 0%, transparent 70%)",
            animation: "glow-pulse 10s ease-in-out infinite 2s",
          }}
        />
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><filter id=\"noise\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\"/></filter><rect width=\"100\" height=\"100\" filter=\"url(%23noise)\"/></svg>')",
        }} />
      </div>

      {/* Header */}
      <header className="relative z-10 pt-12 sm:pt-20 lg:pt-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div style={{ animation: "float-up 1s 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) both" }}>
            <p className="text-xs lg:text-sm font-light uppercase tracking-[0.3em] text-muted-foreground">
              Праздник выпуска
            </p>
            <h1 className="mt-4 sm:mt-6 font-display text-5xl sm:text-6xl lg:text-[120px] font-black leading-[0.9] text-foreground">
              Выпускной
            </h1>
            <p className="mt-3 sm:mt-4 font-script text-3xl sm:text-4xl lg:text-5xl text-accent/80">2026</p>
          </div>
        </div>
      </header>

      {/* Main cinematic grid section */}
      <section className="relative z-10 mt-12 sm:mt-16 lg:mt-24 px-6 pb-8 sm:pb-12">
        <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 lg:space-y-16">
          
          {/* LEFT CARD — Event Details */}
          <Card delay={0.4} className="w-full">
            <div className="h-full p-6 sm:p-8 lg:p-12">
              {/* Desktop: 4 columns, Tablet: 2 columns, Mobile: 1 column */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                
                {/* Date Section */}
                <div>
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 border border-accent/30 mb-3 sm:mb-4">
                    <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                    Дата события
                  </p>
                  <p className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                    25
                  </p>
                  <p className="font-display text-base sm:text-lg text-accent mt-1">Июня 2026</p>
                </div>

                {/* Time Section */}
                <div>
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 border border-accent/30 mb-3 sm:mb-4">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                    Время
                  </p>
                  <p className="mt-3 sm:mt-4 font-display text-2xl sm:text-2xl font-bold text-foreground">
                    18:00
                  </p>
                  <p className="mt-2 font-light text-xs sm:text-sm text-muted-foreground">
                    Начало вечера
                  </p>
                  <p className="mt-3 sm:mt-4 font-light text-xs sm:text-sm text-muted-foreground">
                    <span className="text-accent font-medium">До 23:30</span>
                  </p>
                </div>

                {/* Location Section */}
                <div>
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 border border-accent/30 mb-3 sm:mb-4">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                    Место проведения
                  </p>
                  <p className="mt-3 sm:mt-4 font-display text-base sm:text-lg font-bold text-foreground">
                    Усадьба
                  </p>
                  <p className="mt-2 font-light text-xs text-muted-foreground leading-relaxed">
                    ул. Тверская, 12
                    <br />
                    Москва
                  </p>
                  <p className="mt-2 font-light text-xs text-accent/70">
                    ~25 км от центра
                  </p>
                </div>

                {/* Dress Code + RSVP */}
                <div>
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 border border-accent/30 mb-3 sm:mb-4">
                    <Shirt className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                    Дресс-код
                  </p>
                  <p className="mt-3 sm:mt-4 font-display text-base sm:text-lg font-bold text-foreground">
                    Вечерний наряд
                  </p>
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/10">
                    <p className="text-xs font-light uppercase tracking-[0.2em] text-accent font-semibold">
                      Ответить до
                    </p>
                    <p className="mt-2 font-display text-base sm:text-lg text-accent">
                      15 Июня
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </Card>

          {/* CENTER CARD — Hero Portrait with Info */}
          <Card delay={0.6} className="w-full h-auto overflow-hidden">
            <div className="flex flex-col lg:flex-row items-stretch">
              {/* Left side — Image */}
              <div className="relative w-full lg:w-1/2 h-48 sm:h-56 lg:h-auto lg:min-h-[450px] overflow-hidden">
                <img
                  src={portrait}
                  alt="Выпускница"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ 
                    animation: "subtle-zoom 20s ease-in-out infinite"
                  }}
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30" />
              </div>
              
              {/* Right side — Info */}
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12 w-full lg:w-1/2">
                <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                  Выпускница 2026
                </p>
                <p className="mt-4 sm:mt-6 font-script text-5xl sm:text-6xl lg:text-7xl text-foreground leading-tight">
                  Анна
                </p>
                <p className="mt-2 sm:mt-3 font-display text-lg sm:text-2xl lg:text-3xl text-foreground/70 font-light">
                  Иванова
                </p>
                <p className="mt-6 sm:mt-8 font-light text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Выпускница с отличием, побеждатель олимпиад, мечтательница и вдохновитель
                </p>
                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
                  <p className="text-xs font-light uppercase tracking-[0.2em] text-accent">
                    Девиз
                  </p>
                  <p className="mt-2 sm:mt-3 font-script text-2xl sm:text-3xl text-accent/80 leading-tight">
                    Всё начинается с мечты
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* PROGRAM — Full width */}
          <Card delay={0.8} className="w-full h-auto">
            <div className="p-6 sm:p-8 lg:p-12">
              <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                Программа вечера
              </p>
              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
                {[
                  ["18:00", "Сбор"],
                  ["19:00", "Дипломы"],
                  ["20:00", "Ужин"],
                  ["21:30", "Танцы"],
                  ["23:30", "Фейерверк"],
                ].map(([time, event], i) => (
                  <div
                    key={time}
                    style={{ animation: `float-up 1s ${1.0 + i * 0.1}s cubic-bezier(0.34, 1.56, 0.64, 1) both` }}
                  >
                    <p className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-accent leading-tight">
                      {time}
                    </p>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground font-light">
                      {event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Countdown */}
      <section
        className="relative z-10 mt-16 sm:mt-24 lg:mt-32 px-6 text-center"
        style={{ animation: "float-up 1s 1.6s cubic-bezier(0.34, 1.56, 0.64, 1) both" }}
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
            До события
          </p>
          <div className="mt-8 sm:mt-10">
            <Countdown target={eventDate} />
          </div>
        </div>
      </section>

      {/* RSVP Form — Full width prominent section at bottom */}
      <section className="relative z-10 mt-16 sm:mt-24 lg:mt-32 px-6 pb-24 sm:pb-32">
        <div className="max-w-2xl mx-auto">
          <Card 
            delay={1.8}
            className="w-full h-auto"
          >
            <form
              onSubmit={handleRsvpSubmit}
              className="flex flex-col justify-between p-6 sm:p-8 lg:p-12 gap-6 sm:gap-8"
            >
              <div>
                <p className="text-xs font-light uppercase tracking-[0.2em] text-muted-foreground">
                  Подтвердите присутствие
                </p>
                <p className="mt-4 sm:mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground leading-tight">
                  RSVP
                </p>
                <p className="mt-2 sm:mt-3 font-light text-sm sm:text-base text-muted-foreground">
                  Пожалуйста, ответьте не позднее 15 июня
                </p>
              </div>

              {!submitted ? (
                <div className="w-full space-y-3 sm:space-y-4">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={rsvpData.name}
                    onChange={(e) =>
                      setRsvpData({ ...rsvpData, name: e.target.value })
                    }
                    className="w-full rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-foreground placeholder-muted-foreground text-sm sm:text-base backdrop-blur-sm transition-all hover:bg-white/8 hover:border-white/20 focus:outline-none focus:bg-white/10 focus:border-white/30"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={rsvpData.email}
                    onChange={(e) =>
                      setRsvpData({ ...rsvpData, email: e.target.value })
                    }
                    className="w-full rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-foreground placeholder-muted-foreground text-sm sm:text-base backdrop-blur-sm transition-all hover:bg-white/8 hover:border-white/20 focus:outline-none focus:bg-white/10 focus:border-white/30"
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <select
                      value={rsvpData.attending}
                      onChange={(e) =>
                        setRsvpData({ ...rsvpData, attending: e.target.value })
                      }
                      className="w-full rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-foreground text-sm sm:text-base backdrop-blur-sm transition-all hover:bg-white/8 hover:border-white/20 focus:outline-none focus:bg-white/10 focus:border-white/30"
                    >
                      <option value="yes">Я приду</option>
                      <option value="no">Я не смогу</option>
                      <option value="maybe">Ещё не знаю</option>
                    </select>
                    <select
                      value={rsvpData.guests}
                      onChange={(e) =>
                        setRsvpData({ ...rsvpData, guests: e.target.value })
                      }
                      className="w-full rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-foreground text-sm sm:text-base backdrop-blur-sm transition-all hover:bg-white/8 hover:border-white/20 focus:outline-none focus:bg-white/10 focus:border-white/30"
                    >
                      <option value="1">1 гость</option>
                      <option value="2">2 гостя</option>
                      <option value="3">3 гостя</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 py-4 sm:py-6">
                  <p className="text-5xl sm:text-6xl">✓</p>
                  <div className="text-center">
                    <p className="text-base sm:text-lg text-foreground font-display font-bold">
                      Спасибо за ответ!
                    </p>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                      Мы ждём вас на выпускном
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitted}
                className="w-full rounded-xl px-6 sm:px-8 py-3 sm:py-4 text-center text-xs sm:text-sm uppercase tracking-[0.15em] text-white transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 font-semibold border border-accent/50 backdrop-blur-sm"
                style={{
                  background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
                }}
              >
                {submitted ? "Подтверждено" : "Подтвердить присутствие"}
              </button>
            </form>
          </Card>
        </div>
      </section>

      {/* Closing section */}
      <section
        className="relative z-10 px-6 pb-12 sm:pb-16 lg:pb-20 text-center"
        style={{ animation: "float-up 1s 2.2s cubic-bezier(0.34, 1.56, 0.64, 1) both" }}
      >
        <div className="max-w-2xl mx-auto">
          <p className="font-script text-5xl sm:text-6xl lg:text-7xl text-accent/70 leading-tight">
            Celebration
          </p>
          <p className="mt-6 sm:mt-8 font-display text-lg sm:text-2xl lg:text-3xl text-foreground font-light leading-relaxed">
            Торжественный вечер достижений и новых начинаний
          </p>
          <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-white/10">
            <p className="font-script text-3xl sm:text-4xl lg:text-5xl text-muted-foreground/50 leading-tight">
              Выпуск 2026
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
