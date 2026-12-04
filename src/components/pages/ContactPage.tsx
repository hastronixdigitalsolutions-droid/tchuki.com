import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Inquiry } from '../../types';

type InquiryType = Inquiry['inquiry_type'];
type InquiryForm = {
  full_name: string;
  email: string;
  phone: string;
  organization: string;
  inquiry_type: InquiryType;
  business_id: string;
  message: string;
  consent: boolean;
};

const emptyForm: InquiryForm = {
  full_name: '',
  email: '',
  phone: '',
  organization: '',
  inquiry_type: 'general',
  business_id: '',
  message: '',
  consent: true,
};

const fieldClass = 'mt-2 w-full border border-[#DCE3DD] bg-white px-4 py-3 text-sm text-[#18251E] outline-none transition focus:border-[#1D6845] focus:ring-2 focus:ring-[#1D6845]/10';

export const ContactPage: React.FC = () => {
  const { settings, businesses, submitInquiry } = useData();
  const [formData, setFormData] = useState<InquiryForm>({ ...emptyForm });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateForm = <K extends keyof InquiryForm>(key: K, value: InquiryForm[K]) => {
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const saved = submitInquiry({
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        organization: formData.organization || undefined,
        inquiry_type: formData.inquiry_type,
        business_id: formData.business_id || undefined,
        message: formData.message,
      });

      if (!saved) {
        setError('We could not record your enquiry. Please try again or contact us directly.');
        return;
      }

      setSubmitted(true);
      setFormData({ ...emptyForm });
    } catch (submitError) {
      console.error('Unable to submit business inquiry', submitError);
      setError('We could not send your enquiry. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-[76px]">
      <section className="bg-[#F5F7F5]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">Contact Tchuki Group</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#18251E] sm:text-5xl">
            Let’s talk about what you’re building.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#69756D]">
            Tell us about your enquiry, project or partnership opportunity. Our team will be in touch.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <aside>
            <h2 className="text-xl font-bold text-[#18251E]">We’re here to help</h2>
            <p className="mt-3 leading-7 text-[#69756D]">
              Reach our team directly or send a note using the enquiry form.
            </p>
            <div className="mt-8 border-t border-[#DCE3DD]">
              <a href={`tel:${settings.contact_phone}`} className="flex items-start gap-4 border-b border-[#DCE3DD] py-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#1D6845]" />
                <span><span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#69756D]">Telephone</span><span className="mt-1 block font-semibold text-[#18251E]">{settings.contact_phone}</span></span>
              </a>
              <a href={`mailto:${settings.contact_email}`} className="flex items-start gap-4 border-b border-[#DCE3DD] py-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#1D6845]" />
                <span><span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#69756D]">Email</span><span className="mt-1 block break-all font-semibold text-[#18251E]">{settings.contact_email}</span></span>
              </a>
              <div className="flex items-start gap-4 border-b border-[#DCE3DD] py-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#1D6845]" />
                <span><span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#69756D]">Based in</span><span className="mt-1 block font-semibold text-[#18251E]">Malawi · Working internationally</span></span>
              </div>
            </div>
          </aside>

          <div>
            {submitted ? (
              <div role="status" className="border-l-4 border-[#1D6845] bg-[#F5F7F5] p-7 sm:p-10">
                <h2 className="text-2xl font-bold text-[#103D2B]">Thank you for getting in touch.</h2>
                <p className="mt-3 leading-7 text-[#69756D]">Your enquiry has been recorded. Our team will review it and follow up with you.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-bold text-[#1D6845] underline underline-offset-4">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border-t border-[#DCE3DD] pt-7 sm:pt-9">
                <h2 className="text-2xl font-bold text-[#18251E]">Send an enquiry</h2>
                <p className="mt-2 text-sm leading-6 text-[#69756D]">Fields marked * are required.</p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-[#36473B]">Full name *
                    <input className={fieldClass} autoComplete="name" required value={formData.full_name} onChange={(event) => updateForm('full_name', event.target.value)} />
                  </label>
                  <label className="text-sm font-semibold text-[#36473B]">Organisation
                    <input className={fieldClass} autoComplete="organization" value={formData.organization} onChange={(event) => updateForm('organization', event.target.value)} />
                  </label>
                  <label className="text-sm font-semibold text-[#36473B]">Email address *
                    <input className={fieldClass} type="email" autoComplete="email" required value={formData.email} onChange={(event) => updateForm('email', event.target.value)} />
                  </label>
                  <label className="text-sm font-semibold text-[#36473B]">Phone number *
                    <input className={fieldClass} type="tel" autoComplete="tel" required value={formData.phone} onChange={(event) => updateForm('phone', event.target.value)} />
                  </label>
                  <label className="text-sm font-semibold text-[#36473B]">Enquiry type
                    <select className={fieldClass} value={formData.inquiry_type} onChange={(event) => updateForm('inquiry_type', event.target.value as InquiryType)}>
                      <option value="general">General</option>
                      <option value="product">Product</option>
                      <option value="software">Software and technology</option>
                      <option value="agricultural">Agriculture</option>
                      <option value="marketing">Media and marketing</option>
                      <option value="partnership">Partnership</option>
                      <option value="livestock">Livestock</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold text-[#36473B]">Business
                    <select className={fieldClass} value={formData.business_id} onChange={(event) => updateForm('business_id', event.target.value)}>
                      <option value="">Tchuki Group</option>
                      {businesses.map((business) => <option key={business.id} value={business.id}>{business.name}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-semibold text-[#36473B] sm:col-span-2">How can we help? *
                    <textarea className={`${fieldClass} min-h-36 resize-y`} required rows={5} value={formData.message} onChange={(event) => updateForm('message', event.target.value)} />
                  </label>
                  <label className="flex items-start gap-3 text-sm leading-6 text-[#69756D] sm:col-span-2">
                    <input type="checkbox" className="mt-1 accent-[#1D6845]" checked={formData.consent} required onChange={(event) => updateForm('consent', event.target.checked)} />
                    <span>I agree to the use of this information to respond to my business enquiry.</span>
                  </label>
                </div>

                {error && <p role="alert" className="mt-5 text-sm font-semibold text-[#103D2B]">{error}</p>}
                <button type="submit" disabled={isSubmitting} className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#103D2B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D6845] disabled:cursor-wait disabled:opacity-60">
                  {isSubmitting ? 'Sending…' : 'Send enquiry'} <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
