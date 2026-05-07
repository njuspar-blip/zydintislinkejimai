import {
  Clock,
  Flower2,
  Heart,
  Instagram,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Star,
  Truck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/flower-shop-hero.jpg";

const phoneHref = "tel:+37060085400";
const instagramHref = "https://www.instagram.com/zydintys.linkejimai";
const facebookHref =
  "https://www.facebook.com/p/%C5%BDydintys-Link%C4%97jimai-100090797105797/";

const badges = [
  {
    icon: Truck,
    title: "Nemokamas pristatymas",
    text: "Gėlės į namus Tauragėje, į darbą ar šventės vietą.",
  },
  {
    icon: Sparkles,
    title: "Dirbame nuo 2010 m.",
    text: "Patirtis, kuri jaučia progą ir žmogų.",
  },
  {
    icon: Star,
    title: "70 laimingų atsiliepimų",
    text: "5★ Google įvertinimas ir šilti sugrįžimai.",
  },
  {
    icon: Heart,
    title: "Individualus požiūris",
    text: "Kiekviena puokštė kuriama kaip asmeninis linkėjimas.",
  },
];

const services = [
  [
    "Puokštės",
    "Puokštės užsakymas Tauragėje tampa paprastas: paskambink, papasakok ką jauti, o mes paversime jį žiedais.",
  ],
  [
    "Vestuvinė floristika",
    "Vestuvinė floristika Tauragėje poroms, kurios nori švelnios, romantiškos ir iki detalių apgalvotos dienos.",
  ],
  [
    "Stabilizuotos gėlės",
    "Ilgai išliekantis grožis namams, biurui ar dovanai, kai norisi prisiminimo ne vienai savaitei.",
  ],
  [
    "Vintažo dekoras",
    "Pirmasis vintage + flowers salonas Lietuvoje: vintažo salonas Lietuva estetikai su istorija.",
  ],
  [
    "Valgomos puokštės",
    "Netikėta dovana, kuri pradžiugina akį, širdį ir skonį — kai įprastos gėlės per mažai.",
  ],
  [
    "Dirbtuvės",
    "Jaukūs kūrybiniai susitikimai, kuriuose gimsta puokštės, pokalbiai ir gražūs prisiminimai.",
  ],
];

const reviews = [
  {
    name: "Rasa",
    quote:
      "Nuostabi puokštė ir labai šiltas bendravimas. Dovana atvyko laiku, o emocijos buvo neįkainojamos.",
  },
  {
    name: "Indrė",
    quote:
      "Tauragėje gražesnio gėlių salono nežinau. Kiekvieną kartą jaučiasi skonis, rūpestis ir meilė detalėms.",
  },
  {
    name: "Marius",
    quote:
      "Paskambinau paskutinę minutę, o rezultatas pranoko lūkesčius. Nemokamas gėlių pristatymas labai patogu.",
  },
];

function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 16 }).map((_, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: `${(index * 7) % 100}%`,
            animationDelay: `${index * 0.7}s`,
            animationDuration: `${10 + (index % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>

      {/* HERO */}
      <section className="relative min-h-[92vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Romantiškas Žydintys Linkėjimai gėlių salono interjeras Tauragėje"
          className="absolute inset-0 h-full w-full object-cover"
          width={1600}
          height={1000}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(30,15,10,0.75), rgba(30,15,10,0.35), transparent)" }} />
        <Petals />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-between px-5 py-6 sm:px-8 lg:px-10">
          <nav className="flex items-center justify-between rounded-full border px-5 py-3 text-white backdrop-blur-md" style={{ borderColor: "rgba(255,255,255,0.25)", backgroundColor: "rgba(255,255,255,0.2)" }}>
            <a href="#pradzia" className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Žydintys Linkėjimai
            </a>
            <a href={phoneHref} className="hidden items-center gap-2 text-sm font-semibold sm:flex">
              <Phone className="size-4" /> +370 600 85400
            </a>
          </nav>
          <div id="pradzia" className="max-w-3xl pb-10 pt-24 text-white sm:pb-16">
            <p className="mb-5 inline-flex rounded-full px-4 py-2 text-sm font-semibold" style={{ backgroundColor: "hsl(10 45% 38% / 85%)" }}>
              Užsakymų skaičius ribotas šiandien
            </p>
            <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl lg:text-8xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Padovanok jausmą, kuris lieka
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8" style={{ color: "rgba(255,255,255,0.92)" }}>
              Žydintys Linkėjimai — gėlių salonas Tauragė nuo 2010 m., kuriantis puokštes, vestuvinę
              floristiką ir stabilizuotas gėles su nemokamu gėlių pristatymu.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="romantic" size="xl">
                <a href={phoneHref}>
                  <Phone className="size-5" /> Skambink dabar
                </a>
              </Button>
              <Button asChild variant="botanical" size="xl">
                <a href={facebookHref} target="_blank" rel="noreferrer">
                  <Users className="size-5" /> Rašyk Facebook
                </a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-white">
              <span>5★ Google</span>
              <span>•</span>
              <span>70+ patenkintų klientų</span>
              <span>•</span>
              <span>Gėlių pristatymas Tauragė</span>
            </div>
          </div>
        </div>
      </section>

      {/* BADGES */}
      <section className="romantic-surface px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border p-6 shadow-romantic transition-transform hover:-translate-y-1"
              style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card) / 80%)" }}
            >
              <Icon className="mb-5 size-8" style={{ color: "hsl(var(--primary))" }} />
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h2>
              <p className="mt-3 text-sm leading-6" style={{ color: "hsl(var(--muted-foreground))" }}>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-semibold" style={{ color: "hsl(var(--primary))" }}>Paslaugos</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Ne tik gėlės — mažos šventės tavo žmogui
            </h2>
            <p className="mt-5 text-lg leading-8" style={{ color: "hsl(var(--muted-foreground))" }}>
              Kai reikia nudžiuginti dabar, gėlės į namus Tauragėje ar į darbo vietą atkeliauja nemokamai.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, text]) => (
              <a
                key={title}
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-romantic"
                style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}
              >
                <Flower2 className="mb-6 size-8 transition-transform group-hover:rotate-12" style={{ color: "hsl(var(--primary))" }} />
                <h3 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h3>
                <p className="mt-4 leading-7" style={{ color: "hsl(var(--muted-foreground))" }}>{text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-5 py-20 sm:px-8 lg:px-10" style={{ backgroundColor: "hsl(var(--sage-soft) / 35%)" }}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-semibold" style={{ color: "hsl(var(--primary))" }}>Atsiliepimai</p>
              <h2 className="mt-3 text-4xl font-bold sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Prisijunk prie 70+ laimingų klientų
              </h2>
            </div>
            <div className="flex gap-1" style={{ color: "hsl(var(--primary))" }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-6 fill-current" />
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-2xl p-7 shadow-romantic" style={{ backgroundColor: "hsl(var(--card))" }}>
                <Quote className="mb-5 size-8" style={{ color: "hsl(var(--accent))" }} />
                <p className="leading-7">„{review.quote}"</p>
                <p className="mt-6 font-bold">— {review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div
          className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] p-8 text-white shadow-romantic md:grid-cols-[1.2fr_0.8fr] md:p-12"
          style={{ backgroundColor: "hsl(var(--primary))" }}
        >
          <div>
            <p className="font-semibold opacity-80">Artėja proga?</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Nepaleisk progos nudžiuginti!
            </h2>
            <p className="mt-5 text-lg leading-8 opacity-85">
              Užsakymų skaičius ribotas, todėl paskambink šiandien — pasirūpinsime dovana, kuri
              kalba švelniau nei žodžiai.
            </p>
          </div>
          <Button asChild variant="botanical" size="xl">
            <a href={phoneHref}>
              <Phone className="size-5" /> Skambink dabar
            </a>
          </Button>
        </div>
      </section>

      {/* CONTACTS */}
      <section className="romantic-surface px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-semibold" style={{ color: "hsl(var(--primary))" }}>Kontaktai</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Užsuk į Stoties g. 31, Tauragė
            </h2>
            <div className="mt-8 space-y-5 text-lg">
              <a
                className="flex items-center gap-3 transition-colors hover:text-primary"
                href={phoneHref}
                style={{ color: "inherit" }}
              >
                <Phone className="size-5" /> +370 600 85400
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="size-5" /> Stoties g. 31, Tauragė
              </p>
              <a
                className="flex items-center gap-3 transition-colors"
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit" }}
              >
                <Instagram className="size-5" /> zydintys.linkejimai
              </a>
              <a
                className="flex items-center gap-3 transition-colors"
                href={facebookHref}
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit" }}
              >
                <Users className="size-5" /> Žydintys Linkėjimai Facebook
              </a>
              <p className="flex items-center gap-3">
                <Clock className="size-5" />
                <span>
                  Pirmadienis–penktadienis: 8:00–18:00
                  <br />
                  Šeštadienis: 10:00–16:00
                  <br />
                  Sekmadienis: pagal išankstinį užsakymą
                </span>
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="romantic" size="xl">
                <a href={instagramHref} target="_blank" rel="noreferrer">
                  <Instagram className="size-5" /> Žiūrėk Instagram
                </a>
              </Button>
              <Button asChild variant="botanical" size="xl">
                <a href={facebookHref} target="_blank" rel="noreferrer">
                  <Users className="size-5" /> Žiūrėk Facebook
                </a>
              </Button>
            </div>
          </div>
          <iframe
            title="Žydintys Linkėjimai žemėlapis Tauragėje"
            src="https://www.google.com/maps?q=Stoties%20g.%2031,%20Taurag%C4%97,%20Lithuania&output=embed"
            className="min-h-[26rem] w-full rounded-[2rem] border shadow-romantic"
            style={{ borderColor: "hsl(var(--border))" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 px-5 text-center text-sm" style={{ borderColor: "hsl(var(--border))", color: "hsl(var(--muted-foreground))" }}>
        <p>© {new Date().getFullYear()} Žydintys Linkėjimai · Stoties g. 31, Tauragė</p>
      </footer>
    </main>
  );
}
