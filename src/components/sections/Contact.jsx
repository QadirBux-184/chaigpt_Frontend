import { useState } from 'react';
import { MdLocationOn, MdPhone, MdEmail, MdSend } from 'react-icons/md';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import AnimatedSection from '../common/AnimatedSection';
import Button from '../ui/Button';
import { CAFE_INFO } from '../../data/constants';
import { validateContact } from '../../utils/validators';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContact(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSent(true);
    setForm(initialForm);
    setTimeout(() => setSent(false), 3500);
  };

  const inputClass = 'w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white text-sm';

  return (
    <section id="contact" className="py-20 bg-cafe-accent/30 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <p className="font-accent text-2xl text-cafe-primary dark:text-dark-primary mb-1">Get In Touch</p>
          <h2 className="fluid-h2 font-heading font-extrabold text-cafe-secondary dark:text-white">Contact Us</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <AnimatedSection direction="left" className="space-y-6">
            <div className="bg-white dark:bg-dark-secondary/60 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-start gap-3">
                <MdLocationOn className="text-cafe-primary dark:text-dark-primary text-xl mt-0.5" />
                <div>
                  <p className="font-semibold text-cafe-secondary dark:text-white">Address</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{CAFE_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MdPhone className="text-cafe-primary dark:text-dark-primary text-xl mt-0.5" />
                <div>
                  <p className="font-semibold text-cafe-secondary dark:text-white">Phone</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{CAFE_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MdEmail className="text-cafe-primary dark:text-dark-primary text-xl mt-0.5" />
                <div>
                  <p className="font-semibold text-cafe-secondary dark:text-white">Email</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{CAFE_INFO.email}</p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                {[
                  { Icon: FaFacebookF, url: CAFE_INFO.social.facebook, label: 'Facebook' },
                  { Icon: FaInstagram, url: CAFE_INFO.social.instagram, label: 'Instagram' },
                  { Icon: FaTwitter, url: CAFE_INFO.social.twitter, label: 'Twitter' },
                ].map(({ Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-cafe-accent dark:bg-white/10 flex items-center justify-center text-cafe-primary dark:text-dark-primary hover:bg-warm-gradient dark:hover:bg-vibrant-gradient hover:text-white transition-all"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md h-64">
              <iframe
                title="ChaiGPT Café Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(CAFE_INFO.mapEmbedQuery)}&z=14&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-secondary/60 rounded-2xl shadow-md p-6 space-y-4">
              <div>
                <input className={inputClass} placeholder="Your Name" value={form.name} onChange={(e) => update('name', e.target.value)} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input type="email" className={inputClass} placeholder="Your Email" value={form.email} onChange={(e) => update('email', e.target.value)} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <input className={inputClass} placeholder="Subject" value={form.subject} onChange={(e) => update('subject', e.target.value)} />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
              </div>
              <div>
                <textarea rows={5} className={inputClass} placeholder="Your Message" value={form.message} onChange={(e) => update('message', e.target.value)} />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <Button type="submit" icon={MdSend} className="w-full">Send Message</Button>
              {sent && <p className="text-green-600 text-sm text-center font-medium">Message sent! We'll get back to you soon.</p>}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
