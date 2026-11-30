"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";

const iconProps = { className: "w-6 h-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", "aria-hidden": true } as const;

const contactInfo = [
  {
    label: "Email",
    value: "hello@syncflow.vn",
    href: "mailto:hello@syncflow.vn",
    icon: (
      <svg {...iconProps}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+84 839 888 188 (Vietnam)",
    href: "tel:+84839888188",
    icon: (
      <svg {...iconProps}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Ho Chi Minh City, Vietnam",
    href: null,
    icon: (
      <svg {...iconProps}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const consultation = [
  "An analysis of your current process",
  "A specific automation recommendation",
  "An estimate of cost and implementation time",
  "A live demo of the real product",
];

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all";

export default function EnglishContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const field = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement).value;
    const body = `Name: ${field("name")}\nEmail: ${field("email")}\nPhone: ${field("phone") || "-"}\nCompany: ${field("company") || "-"}\n\n${field("message")}`;
    window.location.href = `mailto:hello@syncflow.vn?subject=${encodeURIComponent("SyncFlow demo request")}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Contact"
            title="Book a Free Demo"
            description="Fill in the form below or contact us directly. We'll reply within 24 working hours. Our service is delivered remotely."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center">
                  <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">Thanks for getting in touch!</h3>
                  <p className="text-green-700">
                    We&apos;ll reply within 24 working hours. In the meantime, feel free to look through our services.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full name *</label>
                      <input type="text" id="name" name="name" required className={inputClass} placeholder="Jane Smith" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input type="email" id="email" name="email" required className={inputClass} placeholder="email@company.com" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone number</label>
                      <input type="tel" id="phone" name="phone" className={inputClass} placeholder="+1 202 555 0123" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company name</label>
                      <input type="text" id="company" name="company" className={inputClass} placeholder="Your company name" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">What do you need to automate? *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className={`${inputClass} resize-none`}
                      placeholder="Briefly describe your business and the process you want to automate..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors shadow-lg shadow-primary/25"
                  >
                    Send Consultation Request
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Contact information</h3>
              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const inner = (
                    <>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{info.label}</p>
                        <p className="font-medium text-gray-900">{info.value}</p>
                      </div>
                    </>
                  );
                  return info.href ? (
                    <a key={info.label} href={info.href} className="flex items-start gap-4 group">{inner}</a>
                  ) : (
                    <div key={info.label} className="flex items-start gap-4 group">{inner}</div>
                  );
                })}
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3">The free consultation includes:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  {consultation.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-gray-600">
                  Our service is delivered remotely, so we can work with you from anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
