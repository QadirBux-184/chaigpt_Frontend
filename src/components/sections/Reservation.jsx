import { useState } from 'react';
import { MdEventAvailable } from 'react-icons/md';
import AnimatedSection from '../common/AnimatedSection';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useOrders } from '../../context/OrderContext';
import { validateReservation } from '../../utils/validators';
import { OCCASIONS } from '../../data/constants';
import { timeSlots } from '../../utils/helpers';

const initialForm = {
  name: '', phone: '', email: '', guests: 2, date: '', time: '', occasion: 'None', requests: '',
};

export default function Reservation() {
  const { addReservation, checkAvailability } = useOrders();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [availabilityMsg, setAvailabilityMsg] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleCheckAvailability = () => {
    if (!form.date || !form.time) {
      setAvailabilityMsg({ ok: false, text: 'Please select a date and time slot first.' });
      return;
    }
    const available = checkAvailability(form.date, form.time);
    setAvailabilityMsg(
      available
        ? { ok: true, text: 'Great! That slot is available.' }
        : { ok: false, text: 'That slot is fully booked. Please try another time.' }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateReservation(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const reservation = addReservation(form);
    setConfirmedReservation(reservation);
    setSuccessOpen(true);
    setForm(initialForm);
    setAvailabilityMsg(null);
    setTimeout(() => setSuccessOpen(false), 3000);
  };

  const inputClass = 'w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white text-sm';
  const labelClass = 'block text-sm font-medium mb-1.5 text-cafe-secondary dark:text-white';

  return (
    <section id="reservation" className="py-20 bg-cafe-bg dark:bg-dark-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-10">
          <p className="font-accent text-2xl text-cafe-primary dark:text-dark-primary mb-1">📅 Reservation</p>
          <h2 className="fluid-h2 font-heading font-extrabold text-cafe-secondary dark:text-white">Book a Table</h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-secondary/60 rounded-2xl shadow-xl p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Customer Name *</label>
                <input className={inputClass} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className={labelClass}>Phone Number *</label>
                <input className={inputClass} value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="0314-0339545" />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Email</label>
                <input type="email" className={inputClass} value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className={labelClass}>Number of Guests *</label>
                <input type="number" min={1} className={inputClass} value={form.guests} onChange={(e) => update('guests', Number(e.target.value))} />
                {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Date *</label>
                <input type="date" className={inputClass} value={form.date} onChange={(e) => update('date', e.target.value)} min={new Date().toISOString().split('T')[0]} />
                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
              </div>
              <div>
                <label className={labelClass}>Time Slot *</label>
                <select className={inputClass} value={form.time} onChange={(e) => update('time', e.target.value)}>
                  <option value="">Select time</option>
                  {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
              </div>
            </div>

            <div>
              <label className={labelClass}>Occasion</label>
              <select className={inputClass} value={form.occasion} onChange={(e) => update('occasion', e.target.value)}>
                {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div>
              <label className={labelClass}>Special Requests</label>
              <textarea rows={3} className={inputClass} value={form.requests} onChange={(e) => update('requests', e.target.value)} placeholder="Window seat, allergy info, etc." />
            </div>

            {availabilityMsg && (
              <p className={`text-sm font-medium ${availabilityMsg.ok ? 'text-green-600' : 'text-red-500'}`}>
                {availabilityMsg.text}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button type="button" variant="outline" icon={MdEventAvailable} className="flex-1" onClick={handleCheckAvailability}>
                Check Availability
              </Button>
              <Button type="submit" className="flex-1">Submit Reservation</Button>
            </div>
          </form>
        </AnimatedSection>
      </div>

      <Modal isOpen={successOpen} onClose={() => setSuccessOpen(false)} title="Reservation Confirmed!">
        {confirmedReservation && (
          <div className="text-center py-2">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Thank you, <strong>{confirmedReservation.name}</strong>! Your table for{' '}
              <strong>{confirmedReservation.guests}</strong> on <strong>{confirmedReservation.date}</strong> at{' '}
              <strong>{confirmedReservation.time}</strong> is confirmed.
            </p>
            <p className="text-sm text-gray-400">Reservation ID: {confirmedReservation.id}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
