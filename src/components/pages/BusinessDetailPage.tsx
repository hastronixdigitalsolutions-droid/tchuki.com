import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, Phone, Sprout, Cpu, Send } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';

interface BusinessDetailPageProps {
  businessSlug: string;
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const BusinessDetailPage: React.FC<BusinessDetailPageProps> = ({ businessSlug, onNavigate }) => {
  const { businesses, services, products, projects, submitInquiry } = useData();
  const business = businesses.find((item) => item.slug === businessSlug);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  if (!business) {
    return (
      <div className="min-h-[65vh] bg-[#F5F7F5] px-5 pt-36 text-center">
        <h1 className="text-2xl font-bold text-[#18251E]">Business profile not found</h1>
        <button type="button" onClick={() => onNavigate('businesses')} className="mt-5 text-sm font-bold text-[#1D6845] underline">
          Return to our businesses
        </button>
      </div>
    );
  }

  const isFarms = business.slug.includes('farm');
  const publishedServices = services.filter((item) => item.business_id === business.id && item.status === 'published');
  const publishedProducts = products.filter((item) => item.business_id === business.id && item.publication_status === 'published');
  const publishedProjects = projects.filter((item) => item.business_id === business.id && item.publication_status === 'published');
  const Icon = isFarms ? Sprout : Cpu;
  const faqs = isFarms
    ? [
        {
          question: 'What is BioKash Organic Fertilizer?',
          answer: 'BioKash is an organic fertilizer for crops including maize, horticulture and legumes. Contact Tchuki Farms for product details and crop-use guidance.',
        },
        {
          question: 'Can you supply livestock and agricultural inputs?',
          answer: 'Tchuki Farms connects farmers with livestock and supplies BioKash, seedlings and other farm inputs. Contact the team to confirm current availability and delivery arrangements.',
        },
        {
          question: 'Do you provide irrigation advice?',
          answer: 'Tchuki Farms provides advisory support for climate-smart farming and water management. Get in touch to discuss your farm requirements.',
        },
      ]
    : [
        {
          question: 'What does Tchuki Digital build?',
          answer: 'Tchuki Digital develops business software, websites, mobile applications and workflow automation tailored to organisational needs.',
        },
        {
          question: 'How does a digital project get started?',
          answer: 'We begin by discussing your goals and requirements, then agree on a practical delivery approach and next steps.',
        },
        {
          question: 'Can you help with brand and marketing work?',
          answer: 'Tchuki Media House provides creative production, brand identity and digital marketing alongside Tchuki Digital’s technology services.',
        },
      ];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      submitInquiry({
        full_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        inquiry_type: isFarms ? 'agricultural' : 'software',
        business_id: business.id,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (submitError) {
      console.error('Unable to submit business inquiry', submitError);
      setError('We could not record your enquiry. Please try again or contact us directly.');
    }
  };

  return (
    <div className="bg-white pt-[76px]">
      <section className="bg-[#F5F7F5]">
        <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16">
          <button type="button" onClick={() => onNavigate('businesses')} className="inline-flex items-center gap-2 text-sm font-semibold text-[#69756D] hover:text-[#103D2B]">
            <ArrowLeft className="h-4 w-4" /> All businesses
          </button>
          <div className="mt-8 grid items-center gap-9 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">
                <Icon className="h-4 w-4" /> {business.category}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#18251E] sm:text-5xl">{business.name}</h1>
              <p className="mt-4 text-lg font-semibold text-[#1D6845]">{business.slogan}</p>
              <p className="mt-6 max-w-xl leading-8 text-[#69756D]">{business.full_description}</p>
              <button type="button" onClick={() => document.getElementById('business-enquiry')?.scrollIntoView({ behavior: 'smooth' })} className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#103D2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#1D6845]">
                Talk to our team <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px]">
              <img src={getAssetUrl(business.cover_image_url)} alt={`${business.name} in action`} width="1200" height="800" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-5 left-5 bg-white px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#69756D]">A Tchuki Group venture</p>
                <p className="mt-1 text-sm font-bold text-[#103D2B]">Malawi · Regional reach</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">Our capabilities</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#18251E]">Expertise with practical impact.</h2>
          <p className="mt-4 leading-7 text-[#69756D]">From day-to-day service to long-term collaboration, we bring the right people and experience to each opportunity.</p>
          <div className="mt-7 space-y-3">
            <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-sm font-semibold text-[#103D2B]"><Phone className="h-4 w-4 text-[#1D6845]" /> {business.phone}</a>
            <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all text-sm font-semibold text-[#103D2B]"><Mail className="h-4 w-4 shrink-0 text-[#1D6845]" /> {business.email}</a>
          </div>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {business.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 border-b border-[#DCE3DD] py-4 text-sm leading-6 text-[#536258]">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#1D6845]" /> {feature}
            </li>
          ))}
        </ul>
      </section>

      {publishedServices.length > 0 && (
        <section className="bg-[#F5F7F5] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">What we do</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#18251E]">Services from {business.name}</h2>
            <div className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
              {publishedServices.map((service) => (
                <article key={service.id} className="border-t border-[#C8D1CA] py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6845]">{service.category}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#18251E]">{service.name}</h3>
                  <p className="mt-2 leading-7 text-[#69756D]">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {publishedProducts.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">Products</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#18251E]">Explore our products</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {publishedProducts.map((product) => (
              <article key={product.id} className="grid gap-5 border-y border-[#DCE3DD] py-6 sm:grid-cols-[180px_1fr]">
                {product.image_urls[0] && <img src={product.image_urls[0]} alt={product.name} width="480" height="480" loading="lazy" className="aspect-square w-full bg-[#F5F7F5] object-contain p-2" />}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6845]">{product.category}</p>
                  <h3 className="mt-2 text-xl font-bold text-[#18251E]">{product.name}</h3>
                  <p className="mt-3 leading-7 text-[#69756D]">{product.description}</p>
                  {product.price && <p className="mt-4 font-bold text-[#103D2B]">{product.price.toLocaleString()} {product.currency}</p>}
                  <button type="button" onClick={() => document.getElementById('business-enquiry')?.scrollIntoView({ behavior: 'smooth' })} className="mt-4 text-sm font-bold text-[#1D6845] underline underline-offset-4">Enquire about this product</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {publishedProjects.length > 0 && (
        <section className="bg-[#F5F7F5] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">Our work</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#18251E]">Projects & case studies</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {publishedProjects.map((project) => (
                <article key={project.id} className="border-b border-[#DCE3DD] pb-6">
                  {project.cover_image_url && <img src={getAssetUrl(project.cover_image_url)} alt={project.title} width="800" height="600" loading="lazy" className="aspect-[4/3] w-full object-cover" />}
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#1D6845]">{project.category}</p>
                  <h3 className="mt-2 text-xl font-bold text-[#18251E]">{project.title}</h3>
                  <p className="mt-2 leading-7 text-[#69756D]">{project.description}</p>
                  {project.before_image_url && project.after_image_url && (
                    <div className="mt-5">
                      <BeforeAfterSlider
                        beforeImage={project.before_image_url}
                        afterImage={project.after_image_url}
                        beforeLabel="Before"
                        afterLabel="After"
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">Common questions</p>
        <h2 className="mt-3 text-3xl font-extrabold text-[#18251E]">About {business.name}</h2>
        <div className="mt-6 max-w-3xl border-t border-[#DCE3DD]">
          {faqs.map((faq) => (
            <details key={faq.question} className="border-b border-[#DCE3DD] py-5">
              <summary className="cursor-pointer text-base font-bold text-[#18251E]">{faq.question}</summary>
              <p className="mt-3 leading-7 text-[#69756D]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="business-enquiry" className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D6845]">Get in touch</p>
        <h2 className="mt-3 text-3xl font-extrabold text-[#18251E]">Talk with {business.name}</h2>
        {submitted ? (
          <p role="status" className="mt-6 border-l-4 border-[#1D6845] bg-[#F5F7F5] p-5 text-[#103D2B]">Thank you. Your enquiry has been received.</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#36473B]">Name *
              <input required autoComplete="name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} className="mt-2 w-full border border-[#DCE3DD] px-4 py-3 font-normal outline-none focus:border-[#1D6845]" />
            </label>
            <label className="text-sm font-semibold text-[#36473B]">Email *
              <input required type="email" autoComplete="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} className="mt-2 w-full border border-[#DCE3DD] px-4 py-3 font-normal outline-none focus:border-[#1D6845]" />
            </label>
            <label className="text-sm font-semibold text-[#36473B]">Phone *
              <input required type="tel" autoComplete="tel" value={formData.phone} onChange={(event) => setFormData({ ...formData, phone: event.target.value })} className="mt-2 w-full border border-[#DCE3DD] px-4 py-3 font-normal outline-none focus:border-[#1D6845]" />
            </label>
            <label className="text-sm font-semibold text-[#36473B] sm:col-span-2">How can we help? *
              <textarea required rows={4} value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} className="mt-2 w-full resize-y border border-[#DCE3DD] px-4 py-3 font-normal outline-none focus:border-[#1D6845]" />
            </label>
            {error && <p role="alert" className="text-sm font-semibold text-[#103D2B] sm:col-span-2">{error}</p>}
            <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#103D2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#1D6845] sm:col-span-2 sm:justify-self-start">
              Send enquiry <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
