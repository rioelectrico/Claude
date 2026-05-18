"use client";

import { motion, type Variants, type Easing } from "framer-motion";

const services = [
  { icon: "🛁", title: "Baño & Secado", desc: "Baño con productos premium, secado profesional y perfume especial." },
  { icon: "✂️", title: "Corte de Pelo", desc: "Estilo personalizado según la raza y preferencia del dueño." },
  { icon: "💅", title: "Corte de Uñas", desc: "Limado y corte seguro para la comodidad de tu mascota." },
  { icon: "🦷", title: "Limpieza Dental", desc: "Higiene bucal para un aliento fresco y encías sanas." },
];

const testimonials = [
  { name: "María G.", pet: "Labrador 🐕", text: "¡Increíble servicio! Mi perro sale feliz cada vez. El equipo es súper cariñoso." },
  { name: "Carlos R.", pet: "Gato Persa 🐈", text: "Nunca pensé que mi gato toleraría el baño, pero aquí lo hacen con mucha paciencia." },
  { name: "Sofía M.", pet: "Poodle 🐩", text: "El corte quedó perfecto. Ya somos clientes fieles desde hace 2 años." },
];

const easeOut: Easing = [0.25, 0.1, 0.25, 1];

function fadeUp(i = 0): Variants {
  return {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: easeOut },
    },
  };
}

export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50 font-sans overflow-x-hidden">

      {/* NAV */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2 text-2xl font-extrabold text-amber-500">
          🐾 PawSpa
        </div>
        <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
          {["Servicios", "Nosotros", "Testimonios", "Contacto"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-amber-500 transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#reservar"
          className="bg-amber-400 hover:bg-amber-500 text-white font-bold px-5 py-2 rounded-full transition-colors shadow"
        >
          Reservar ahora
        </a>
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-b from-amber-100 to-amber-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="text-8xl mb-6 select-none"
        >
          🐶
        </motion.div>
        <motion.h1
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight max-w-3xl"
        >
          Tu mascota merece el{" "}
          <span className="text-amber-500">mejor cuidado</span>
        </motion.h1>
        <motion.p
          variants={fadeUp(1)}
          initial="hidden"
          animate="visible"
          className="mt-6 text-xl text-gray-500 max-w-xl"
        >
          Grooming profesional con amor, dedicación y los mejores productos para que tu peludo brille.
        </motion.p>
        <motion.div
          variants={fadeUp(2)}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#reservar"
            className="bg-amber-400 hover:bg-amber-500 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            🐾 Reservar cita
          </a>
          <a
            href="#servicios"
            className="border-2 border-amber-400 text-amber-500 text-lg font-bold px-8 py-4 rounded-full hover:bg-amber-50 transition-all hover:scale-105"
          >
            Ver servicios
          </a>
        </motion.div>

        {["top-10 left-10", "top-20 right-16", "bottom-10 left-1/4", "bottom-16 right-1/3"].map((pos, i) => (
          <motion.span
            key={i}
            className={`absolute ${pos} text-3xl opacity-20 select-none`}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            🐾
          </motion.span>
        ))}
      </section>

      {/* STATS */}
      <section className="bg-amber-400 py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { num: "2,500+", label: "Mascotas atendidas" },
            { num: "5★", label: "Calificación promedio" },
            { num: "8 años", label: "De experiencia" },
            { num: "100%", label: "Clientes felices" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp(i)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="text-4xl font-extrabold">{stat.num}</div>
              <div className="mt-1 text-amber-100 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-center text-gray-800 mb-4"
          >
            Nuestros servicios
          </motion.h2>
          <motion.p
            variants={fadeUp(1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center text-gray-500 mb-14 text-lg"
          >
            Todo lo que tu mascota necesita en un solo lugar
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp(i)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="bg-white rounded-3xl p-8 shadow-md text-center cursor-default"
              >
                <div className="text-5xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="nosotros" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-14">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-9xl select-none"
          >
            🐕‍🦺
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-extrabold text-gray-800 mb-6">
              Cuidamos a tu mascota <span className="text-amber-500">como propia</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-4">
              En PawSpa creemos que cada mascota es única. Nuestro equipo de groomers certificados usa técnicas suaves y productos 100% naturales para garantizar una experiencia positiva y sin estrés.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Trabajamos con amor y paciencia, porque sabemos lo importante que es tu compañero peludo para ti.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Productos naturales 🌿", "Sin estrés 💛", "Groomers certificados 🏅", "Ambiente seguro 🔒"].map((tag) => (
                <span key={tag} className="bg-amber-100 text-amber-700 font-semibold px-4 py-2 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonios" className="py-24 px-6 bg-amber-50">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-center text-gray-800 mb-14"
          >
            Lo que dicen nuestros clientes 💬
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp(i)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 shadow-md"
              >
                <div className="flex gap-1 mb-4 text-amber-400 text-xl">★★★★★</div>
                <p className="text-gray-600 italic mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="font-bold text-gray-800">{t.name}</div>
                <div className="text-sm text-gray-400">{t.pet}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section id="reservar" className="py-28 px-6 bg-gradient-to-br from-amber-400 to-orange-400 text-white text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-6">🐾</div>
          <h2 className="text-5xl font-extrabold mb-4">¿Listo para reservar?</h2>
          <p className="text-xl text-amber-100 mb-10 max-w-xl mx-auto">
            Agenda la cita de tu mascota en minutos. Disponibilidad de lunes a sábado.
          </p>
          <motion.a
            href="tel:+1234567890"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-amber-500 font-extrabold text-xl px-12 py-5 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
          >
            📅 Reservar mi cita ahora
          </motion.a>
          <p className="mt-6 text-amber-100 text-sm">
            También puedes llamarnos al <strong>(123) 456-7890</strong>
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="bg-gray-800 text-gray-400 py-10 px-6 text-center">
        <div className="text-2xl font-extrabold text-amber-400 mb-3">🐾 PawSpa</div>
        <p className="text-sm mb-2">Calle Principal 123, Ciudad • (123) 456-7890 • hola@pawspa.com</p>
        <p className="text-xs mt-4">© 2026 PawSpa. Todos los derechos reservados. Hecho con 💛 para las mascotas.</p>
      </footer>
    </main>
  );
}
