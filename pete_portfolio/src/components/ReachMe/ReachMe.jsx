import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import displayPicture from "/src/assets/largeProfileImage.jpg";
const defaultFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
const ReachMe = () => {
  const [formField, setFormField] = useState(defaultFields);
  const [successForm, setSuccessForm] = useState(null);
  const [errorForm, setErrorForm] = useState(null);

  const { name, email, subject, message } = formField;
  const isFormFilled =
    formField.name && formField.email && formField.subject && formField.message;

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("public key", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    console.log("SERVICE key", import.meta.env.VITE_EMAILJS_SERVICE);
    console.log("TEMPLATE key", import.meta.env.VITE_EMAILJS_TEMPLATE);
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE,
        import.meta.env.VITE_EMAILJS_TEMPLATE,
        formField,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY

        // "service_vgobmd9",
        // "template_593t4pl",
        // formField,
        // "GHAcj-X_o2y5wFjlE",
      )
      .then(
        (result) => {
          setSuccessForm("Your message has been sent successully!");
          setFormField(defaultFields);
          setTimeout(() => setSuccessForm(null), 5000);
          console.log("result", result);
        },
        (error) => {
          setErrorForm("Failed to send message");
          setTimeout(() => setErrorForm(null), 5000);
          console.log("error", error);
        }
      );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormField({ ...formField, [name]: value });
  };

  return (
    <div className="mt-50 text-white">
      <div className="lg:mx-25">
        <div className="flex gap-10 flex-col max-md:flex-col-reverse md:flex-row ">
          <div className="w-3/6 flex items-center max-md:hidden">
            <img className="w-96" src={displayPicture} alt="" />
          </div>
          <div className="p-5 py-10 bg-[#f8f9fa] w-full lg:p-10 md:w-3/6 rounded-lg max-sm:me-5 md:me-20">
            <form
              className="flex flex-col gap-5 w-full"
              onSubmit={handleSubmit}
            >
              <input
                className="capitalize bg-white text-[#000] border-1 rounded-sm border-grey px-3 py-2 text-[min(4vw,14px)] outline-none"
                type="text"
                placeholder="Your Name"
                onChange={handleChange}
                name="name"
                value={name}
                required
              />
              <input
                className="bg-white text-[#000] border-1 rounded-sm border-grey px-3 py-2 text-[min(4vw,14px)] outline-none"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                name="email"
                value={email}
                required
              />
              <input
                className="first-letter:capitalize bg-white text-black border-1 rounded-sm border-grey px-3 py-2 text-[min(4vw,14px)] outline-none"
                type="text"
                placeholder="Subject"
                onChange={handleChange}
                name="subject"
                value={subject}
                required
              />
              <textarea
                className=" first-letter:capitalize bg-white h-40 text-black border-1 rounded-sm border-grey px-3 py-2 text-[min(4vw,14px)] outline-none"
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
                className={`rounded-4xl px-10 py-4 text-[min(4vw,14px)] font-semibold tracking-widest ${
                  isFormFilled
                    ? "bg-gradient-to-r from-button-left to-button-right cursor-pointer"
                    : "bg-gray-500 cursor-not-allowed"
                }`}
                type="submit"
                disabled={!isFormFilled}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReachMe;
