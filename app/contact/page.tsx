import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactFormCard from '../components/ContactFormCard';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../config/constants';

export const metadata: Metadata = {
  title: 'Contact Us | Duck Book Writers',
  description: 'Get in touch with Duck Book Writers about writing, editing, publishing and marketing your book.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="max-w-xl mx-auto px-4 sm:px-6 pt-28 pb-16 sm:pb-20">
        <h1 className="font-['Poppins'] font-bold text-3xl sm:text-4xl text-[#1A1A1A] text-center mb-3">
          Contact <span className="text-yellow-500">Us</span>
        </h1>
        <p className="font-['Poppins'] text-gray-600 text-center mb-8">
          Fill in the form below, or reach us at {CONTACT_EMAIL} or {CONTACT_PHONE}.
        </p>
        <ContactFormCard source="Contact Page" />
      </section>
      <Footer />
    </main>
  );
}
