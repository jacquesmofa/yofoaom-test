import { useEffect } from 'react';
import Layout from '../../components/base/Layout';
import { Link } from 'react-router-dom';
import { GalleryPreview } from '../../components/feature/PhotoGallery';

export default function ResourcesPage() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);



  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/media/photos/stock-9706154.webp')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/10 via-midnight/5 to-midnight/10 dark:from-black/20 dark:via-black/10 dark:to-black/20"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="inline-block px-8 py-6 rounded-3xl bg-white/5 dark:bg-black/5 backdrop-blur-sm">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-midnight dark:text-white drop-shadow-lg">Resources</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-midnight/90 dark:text-white/90 drop-shadow-md">
              Helpful guides, success stories, and information for our community
            </p>
          </div>
        </div>
      </section>

      {/* Gallery preview: real photos, full gallery on /gallery */}
      <section id="gallery" className="py-20 bg-cream dark:bg-darkmode-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl font-display font-bold text-midnight dark:text-cream">Gallery</h2>
              <p className="mt-2 text-lg text-midnight/75 dark:text-cream/75">Moments from our community food pantry and events.</p>
            </div>
            <Link to="/gallery" className="btn-primary">See the full gallery</Link>
          </div>
          <GalleryPreview count={7} />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white dark:bg-darkmode-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-center text-midnight dark:text-peach mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-600 dark:text-cream/80 mb-12">
            Find answers to common questions about our programs and services
          </p>

          <div className="space-y-6">
            {[
              { q: 'How do I register for programs?', a: 'You can register online through our website, visit our office in person, or call us at -----. Registration forms are also available in the Resources section above.' },
              { q: 'Are your services free?', a: 'Most of our programs are free or offered on a sliding scale based on family income. We believe financial barriers should never prevent access to our services.' },
              { q: 'What age groups do you serve?', a: 'We serve youth ages 6-24 and their families. Some programs are age-specific while others are open to all ages within this range.' },
              { q: 'Do you provide services in multiple languages?', a: 'Yes! We offer services in over 15 languages and have interpretation services available for families who need them.' },
              { q: 'How can I become a volunteer?', a: 'Fill out our volunteer application form, attend an orientation session, and complete any required training. We welcome volunteers of all backgrounds and skill levels.' },
              { q: 'Do you offer transportation assistance?', a: 'Yes, we provide transportation support for families who need help getting to our programs. Contact us to learn more about this service.' },
              { q: 'What mental health services do you provide?', a: 'We offer individual counseling, peer support groups, family therapy, crisis intervention, and referrals to specialized mental health services.' },
              { q: 'How can my organization partner with YAFOAM?', a: 'We welcome partnerships! Contact us through our website or call our office to discuss collaboration opportunities that align with our mission.' }
            ].map((faq, index) => (
              <div key={index} className="bg-cream dark:bg-darkmode-bg p-6 rounded-xl shadow-lux">
                <h3 className="text-lg font-bold text-midnight dark:text-peach mb-3 flex items-start gap-3">
                  <i className="ri-question-line text-2xl text-peach flex-shrink-0"></i>
                  {faq.q}
                </h3>
                <p className="text-gray-700 dark:text-cream/90 pl-11">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies Page */}
      <section id="privacy" className="py-20 bg-cream dark:bg-darkmode-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold text-center text-midnight dark:text-peach mb-12">
            Policies & Legal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white dark:bg-darkmode-card p-8 rounded-2xl shadow-lux">
              <div className="w-16 h-16 bg-peach/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-shield-check-line text-3xl text-midnight dark:text-peach"></i>
              </div>
              <h3 className="text-2xl font-bold text-midnight dark:text-peach mb-4">Privacy Policy</h3>
              <p className="text-gray-700 dark:text-cream/90 mb-4 leading-relaxed">
                We are committed to protecting your privacy and personal information. Our privacy policy outlines how we collect, use, and safeguard your data in compliance with Canadian privacy laws including PIPEDA.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-cream/90 mb-4">
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>We collect only necessary information for program delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>Your data is stored securely and never sold to third parties</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>You have the right to access and correct your information</span>
                </li>
              </ul>
              <button className="text-midnight dark:text-peach hover:underline font-semibold">
                Read Full Privacy Policy <i className="ri-arrow-right-line ml-1"></i>
              </button>
            </div>

            <div id="terms" className="bg-white dark:bg-darkmode-card p-8 rounded-2xl shadow-lux">
              <div className="w-16 h-16 bg-peach/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-file-list-line text-3xl text-midnight dark:text-peach"></i>
              </div>
              <h3 className="text-2xl font-bold text-midnight dark:text-peach mb-4">Terms &amp; Conditions</h3>
              <p className="text-gray-700 dark:text-cream/90 mb-4 leading-relaxed">
                By using our services and participating in our programs, you agree to our terms and conditions. These terms ensure a safe and respectful environment for all community members.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-cream/90 mb-4">
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>Respectful behavior is required from all participants</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>Program attendance and participation expectations</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-peach mt-1"></i>
                  <span>Liability waivers and consent requirements</span>
                </li>
              </ul>
              <button className="text-midnight dark:text-peach hover:underline font-semibold">
                Read Terms &amp; Conditions <i className="ri-arrow-right-line ml-1"></i>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-darkmode-card p-8 rounded-2xl shadow-lux">
              <div className="w-16 h-16 bg-peach/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-shield-user-line text-3xl text-midnight dark:text-peach"></i>
              </div>
              <h3 className="text-2xl font-bold text-midnight dark:text-peach mb-4">Child &amp; Youth Protection Policy</h3>
              <p className="text-gray-700 dark:text-cream/90 mb-4 leading-relaxed">
                The safety and well-being of children and youth in our programs is our highest priority. Our comprehensive protection policy includes background checks, training, and strict protocols.
              </p>
              <button className="text-midnight dark:text-peach hover:underline font-semibold">
                Read Protection Policy <i className="ri-arrow-right-line ml-1"></i>
              </button>
            </div>

            <div className="bg-white dark:bg-darkmode-card p-8 rounded-2xl shadow-lux">
              <div className="w-16 h-16 bg-peach/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-wheelchair-line text-3xl text-midnight dark:text-peach"></i>
              </div>
              <h3 className="text-2xl font-bold text-midnight dark:text-peach mb-4">Accessibility Statement</h3>
              <p className="text-gray-700 dark:text-cream/90 mb-4 leading-relaxed">
                YAFOAM is committed to ensuring accessibility for all community members. Our facilities, programs, and services are designed to be inclusive and accessible to people of all abilities.
              </p>
              <button className="text-midnight dark:text-peach hover:underline font-semibold">
                Read Accessibility Statement <i className="ri-arrow-right-line ml-1"></i>
              </button>
            </div>
          </div>

          <div className="mt-8 bg-white dark:bg-darkmode-card p-8 rounded-2xl shadow-lux">
            <h3 className="text-2xl font-bold text-midnight dark:text-peach mb-4">Governance &amp; Accountability</h3>
            <p className="text-gray-700 dark:text-cream/90 leading-relaxed">
              YAFOAM is governed by a dedicated Board of Directors. We hold ourselves to high standards of transparency, accountability and ethical conduct in everything we do, and we are happy to answer questions about how we work.
            </p>
          </div>
        </div>
      </section>

      {/* Contact for More Info */}
      <section className="py-20 bg-midnight dark:bg-darkmode-bg text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Need More Information?</h2>
          <p className="text-xl mb-8 opacity-90">
            Can't find what you're looking for? Our team is here to help
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-peach text-midnight rounded-xl font-bold hover:bg-gold transition cursor-pointer whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </Layout>
  );
}
