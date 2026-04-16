function Contact() {
  return (
    <section className="bg-stone-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            Contact Us
          </p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Reserve Your Table or Send Us a Message
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We would love to hear from you. Reach out for reservations,
            questions, or special dining requests.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900">Get In Touch</h3>
            <p className="mt-3 text-gray-600">
              Fill out the form below and our team will get back to you soon.
            </p>

            <form className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-orange-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900">
                Restaurant Information
              </h3>

              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  <span className="font-semibold text-gray-900">Address:</span>{" "}
                  123 Flavor Street, Cairo, Egypt
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Phone:</span>{" "}
                  +20 123 456 7890
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Email:</span>{" "}
                  hello@savorybites.com
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Opening Hours:</span>{" "}
                  Daily from 12:00 PM to 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-gray-200 p-8 text-center text-gray-600 shadow-lg">
              Map Placeholder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
