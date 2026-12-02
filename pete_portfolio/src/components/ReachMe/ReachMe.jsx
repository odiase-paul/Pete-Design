import { useState } from "react";
import displayPicture from "/src/assets/_KTL5580.webp";
import { ArrowUpRight } from "lucide-react";

const RECIPIENT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || "peterodiase8@gmail.com";


const defaultFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
const ReachMe = () => {
  const [formField, setFormField] = useState(defaultFields);
  const [isSending, setIsSending] = useState(false);
  const [successForm, setSuccessForm] = useState(null);
  const [errorForm, setErrorForm] = useState(null);

  const { name, email, subject, message } = formField;
  const isFormFilled = Boolean(
    name.trim() && email.trim() && subject.trim() && message.trim(),
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setErrorForm("Please fill in all fields before sending.");
      return;
    }

    setIsSending(true);
    setErrorForm(null);
    setSuccessForm(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _replyto: payload.email,
            _subject: `[Peete Design] ${payload.subject}`,
            message: payload.message,
          }),
        },
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false || data.success === "false") {
        throw new Error(data.message || "Failed to send message.");
      }

      setSuccessForm("Your message has been sent successfully!");
      setFormField(defaultFields);
      setTimeout(() => setSuccessForm(null), 5000);
    } catch (err) {
      setErrorForm(err.message || "Failed to send message.");
      setTimeout(() => setErrorForm(null), 6000);
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormField({ ...formField, [name]: value });
  };

  return (
    <div id="homeTop" className="mt-24 md:mt-16 text-white">
      <div className="pb-20 mb-10 border-b border-gray-800">
        <div className="flex-centralize gap-5 px-5 mb-20">
          <h1 className="uppercase text-[min(8vw,4rem)] font-helvetica font-semibold text-center leading-10">
            Work with us
          </h1>
          <p className="font-raleway text-[min(5vw,1.1rem)] font-normal text-gray-text text-balance text-center">
            Let’s create designs that aren't just exceptional, but tell your
            story
          </p>
        </div>
        <div className="lg:mx-10 ">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-15">
            <div className="flex items-center p-5">
              <img
                className="brightness-75 w-full rounded-2xl"
                src={displayPicture}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="rounded-2xl p-5">
              <div className="mb-2">
                <p className="uppercase text-[min(5vw,1.5rem)] font-helvetica font-semibold">
                  Get in touch
                </p>
              </div>
              <form
                className="flex flex-col gap-5 w-full font-raleway"
                onSubmit={handleSubmit}
              >
                <input
                  className="capitalize bg-gray-right text-[#ffffff] rounded-sm border border-gray-800 px-3 py-4 text-[min(4vw,14px)] outline-none"
                  type="text"
                  placeholder="Your Name"
                  onChange={handleChange}
                  name="name"
                  value={name}
                  required
                />
                <input
                  className="bg-gray-right text-[#ffffff] rounded-sm border border-gray-800 px-3 py-4 text-[min(4vw,14px)] outline-none"
                  type="email"
                  placeholder="Email"
                  onChange={handleChange}
                  name="email"
                  value={email}
                  required
                />
                <input
                  className="first-letter:capitalize bg-gray-right text-[#ffffff] rounded-sm border border-gray-800 px-3 py-4 text-[min(4vw,14px)] outline-none"
                  type="text"
                  placeholder="Subject"
                  onChange={handleChange}
                  name="subject"
                  value={subject}
                  required
                />
                <textarea
                  className="first-letter:capitalize bg-gray-right h-40 text-[#ffffff] rounded-sm border border-gray-800 px-3 py-2 text-[min(4vw,14px)] outline-none"
                  placeholder="Message"
                  name="message"
                  onChange={handleChange}
                  value={message}
                  required
                />
                {successForm && (
                  <p className="uppercase text-green-500 text-[min(4vw,14px)]">
                    {successForm}
                  </p>
                )}
                {errorForm && (
                  <p className="uppercase text-red-500 text-[min(4vw,14px)]">
                    {errorForm}
                  </p>
                )}
                <button
                  className={`rounded-4xl px-10 py-4 text-[min(4vw,14px)] font-semibold tracking-widest ${isFormFilled && !isSending
                      ? "bg-gray-right cursor-pointer"
                      : "bg-gray-900 text-gray-500 cursor-not-allowed"
                    }`}
                  type="submit"
                  disabled={!isFormFilled || isSending}
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex max-lg:flex-col max-lg:gap-10 justify-center items-center lg:items-start lg:justify-between font-raleway px-5">
          <div className="flex flex-col gap-3 lg:gap-5 text-[min(5vw,1.2rem)]">
            <div className="text-[min(5vw,0.8rem)] text-gray-text font-medium">
              <p className="max-lg:text-center">FOLLOW ME</p>
            </div>
            <div className="flex flex-col gap-3 max-lg:items-center font-medium">
              <div className="flex items-center">
                <a
                  href="https://www.instagram.com/pete_odi?igsh=NTc4MTIwNjQ2YQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100"
                >
                  INSTAGRAM
                </a>
                <ArrowUpRight />
              </div>
              <div className="flex items-center">
                <a
                  href="https://x.com/PeteOdiase?t=J1as9Axny3R_d34k_suqPw&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100"
                >
                  TWITTER
                </a>
                <ArrowUpRight />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:gap-5 text-[min(5vw,1.2rem)]">
            <div className="text-[min(5vw,0.8rem)] text-gray-text font-medium">
              <p className="max-lg:text-center">PHONE</p>
            </div>
            <div className="font-medium">
              <a href="tel:+2349056541364">+2349056541364</a>
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:gap-5 text-[min(5vw,1.2rem)]">
            <div className="text-[min(5vw,0.8rem)] text-gray-text font-medium">
              <p className="max-lg:text-center">EMAIL</p>
            </div>
            <div className="font-medium">
              <a href={`mailto:${RECIPIENT_EMAIL}`}>{RECIPIENT_EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReachMe;
