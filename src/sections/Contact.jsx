import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import CvDownloadButton from "../components/CvDownloadButton";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";

const inputClass =
  "w-full bg-transparent border-0 border-b border-white/30 py-4 text-base md:text-xl text-white/90 placeholder:text-white/30 focus:outline-none focus:border-white/70 transition-colors duration-300 font-light tracking-wide normal-case";

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const text = `Have a platform to scale, a product to launch,
    or an engineering challenge worth solving?
    Let's discuss building something refined,
    resilient, and built to last.`;
  const items = [
    "engineered with intent",
    "built for production",
    "designed to endure",
    "engineered with intent",
    "built for production",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setForm({ name: "", email: "", message: "" });
      setStatus("success");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".social-link",
      },
    });
  }, []);

  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Where Vision Meets Execution"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />
        <div className="flex px-10 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            <div className="social-link">
              <h2>E-mail</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href="mailto:atharquilmoon@gmail.com"
                className="text-xl tracking-wider lowercase md:text-2xl lg:text-3xl text-white/90 hover:text-white transition-colors duration-300"
              >
                atharquilmoon@gmail.com
              </a>
            </div>

            <div className="social-link">
              <h2>Resume</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <CvDownloadButton />
            </div>

            <div className="social-link">
              <h2>Social Media</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-wrap gap-2">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-xs leading-loose tracking-wides uppercase md:text-sm hover:text-white/80 transition-colors duration-200"
                  >
                    {"{ "}
                    {social.name}
                    {" }"}
                  </a>
                ))}
              </div>
            </div>

            <div className="social-link">
              <h2>Send a Message</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex flex-col gap-8 pt-2 normal-case"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-3 text-xs tracking-[0.35rem] uppercase text-white/50"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block mb-3 text-xs tracking-[0.35rem] uppercase text-white/50"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block mb-3 text-xs tracking-[0.35rem] uppercase text-white/50"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity"
                    rows={5}
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-4 text-sm tracking-[0.35rem] uppercase border border-white/30 text-white/90 hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                  {status === "success" && (
                    <p className="text-sm tracking-widest lowercase text-white/70">
                      Message sent — I'll get back to you soon.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-sm tracking-widest lowercase text-white/50">
                      Something went wrong. Try emailing me directly.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Marquee items={items} className="text-white bg-transparent" />
    </section>
  );
};

export default Contact;
