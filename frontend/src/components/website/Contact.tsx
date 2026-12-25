import React, { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import type { Translations } from '../../translations';

interface ContactProps {
  translations: Translations;
}

const SUBMIT_COOLDOWN_MS = 10_000;

const Contact: React.FC<ContactProps> = ({ translations }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    companyWebsite: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');
  const [isLoading, setIsLoading] = useState(false);
  const lastSubmitRef = useRef<number>(0);

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 4500);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendEmail = async () => {
    const publicKey = import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY;
    if (!publicKey) {
      throw new Error('EmailJS public key is not configured');
    }
    const { default: emailjs } = await import('@emailjs/browser');
    return emailjs.send(
      'service_arcgeodat',
      'template_hc5wtcm',
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        message: formData.message.trim(),
      },
      { publicKey }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silent drop if hidden honeypot field is filled by a bot
    if (formData.companyWebsite) {
      setMessageType('success');
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', service: '', message: '', companyWebsite: '' });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await sendEmail();
      if (response.status === 200) {
        lastSubmitRef.current = now;
        setMessageType('success');
        setFormData({ name: '', email: '', phone: '', service: '', message: '', companyWebsite: '' });
      } else {
        setMessageType('error');
      }
      setIsSubmitted(true);
    } catch {
      setMessageType('error');
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
            {translations.contact.badge}
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            {translations.contact.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {translations.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {translations.contact.info.title}
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl flex-shrink-0">
                    <Phone className="h-6 w-6 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {translations.contact.info.phone}
                    </h3>
                    <a
                      href="tel:+37368534760"
                      className="text-blue-700 hover:text-blue-800 block"
                    >
                      +373 68 534 760
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl flex-shrink-0">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {translations.contact.info.email}
                    </h3>
                    <a
                      href="mailto:arcgeodat@gmail.com"
                      className="text-blue-700 hover:text-blue-800 block"
                    >
                      arcgeodat@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl flex-shrink-0">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {translations.contact.info.address}
                    </h3>
                    <p className="text-gray-600">str. Miron Costin 25, of. 116</p>
                    <p className="text-gray-600">Chișinău, Moldova</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-xl flex-shrink-0">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {translations.contact.info.hours}
                    </h3>
                    <p className="text-gray-600">{translations.contact.info.weekdays}</p>
                    <p className="text-gray-600">{translations.contact.info.weekend}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {translations.contact.form.title}
              </h2>

              {isSubmitted && (
                <div
                  role="alert"
                  className={`mb-6 p-4 border rounded-xl flex items-center transition-all duration-300 ${
                    messageType === 'success'
                      ? 'border-green-200 bg-green-50 text-green-800'
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}
                >
                  {messageType === 'success' ? (
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                  )}
                  <p className="font-medium">
                    {messageType === 'success'
                      ? translations.contact.form.successfulMessage
                      : translations.contact.form.failureMessage}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Hidden anti-spam honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Website</label>
                  <input
                    type="text"
                    id="companyWebsite"
                    name="companyWebsite"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.companyWebsite}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                      {translations.contact.form.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      pattern="^[a-zA-ZăâîșțĂÂÎȘȚа-яА-ЯёЁ\s\-]+$"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      autoComplete="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                      {translations.contact.form.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      autoComplete="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                      {translations.contact.form.phone}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      pattern="^[+\d\s\-()]{8,20}$"
                      placeholder="+373 68 534 760"
                      value={formData.phone}
                      onChange={handleInputChange}
                      autoComplete="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2">
                      {translations.contact.form.service}
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    >
                      <option value="" disabled>
                        {translations.contact.form.selectService}
                      </option>
                      <option value="cadastral">{translations.services.cadastral.title}</option>
                      <option value="surveying">{translations.services.surveying.title}</option>
                      <option value="topographic">{translations.services.topographic.title}</option>
                      <option value="modeling">{translations.services.modeling.title}</option>
                      <option value="consulting">{translations.services.consulting.title}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                    {translations.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white resize-none"
                    placeholder={translations.contact.form.messagePlaceholder}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-800 text-white py-4 px-6 rounded-xl hover:bg-blue-900 disabled:opacity-70 transition-colors flex items-center justify-center font-semibold shadow-lg"
                >
                  <Send className="h-5 w-5 mr-2" />
                  {isLoading ? translations.contact.form.submitting : translations.contact.form.submit}
                </button>
              </form>
            </div>

            {/* Map Section */}
            <div className="mt-8 bg-gray-50 rounded-2xl p-6">
              <div className="bg-gray-200 rounded-xl overflow-hidden">
                <iframe
                  title="Arcgeodat Chișinău Office Location - Strada Miron Costin 25"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3437.0815184728795!2d28.866807876835978!3d47.049736126265145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97cfae9655245%3A0x6be813713ff9a183!2sStrada%20Miron%20Costin%2025%2C%20Chi%C8%99in%C4%83u%2C%20Moldova!5e1!3m2!1sro!2s!4v1754222033240!5m2!1sro!2s"
                  width="100%"
                  height="450"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
