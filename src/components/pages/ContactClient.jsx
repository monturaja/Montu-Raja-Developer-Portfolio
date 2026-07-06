'use client';

import { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, CheckCircle, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/common/Button';
import { DEVELOPER_INFO } from '@/utils/constants';
import { submitContactForm } from '@/services/contactService';
import { validateContactForm } from '@/lib/validations';

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    // Clear field-specific error as user types
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setErrors({});
    
    // Client-side validations
    const { isValid, errors: validationErrors } = validateContactForm(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    const result = await submitContactForm(form);
    setLoading(false);

    if (result.success) {
      setSubmitStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      
      // Beautiful visual feedback confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setSubmitStatus('error');
      setErrors({ api: result.error });
    }
  };

  return (
    <main className="py-8 bg-slate-950/40 min-h-screen">
      <Container>
        <SectionTitle
          title="Get in Touch"
          subtitle="Get in touch for consultations, freelance quotes, or general fullstack employment queries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Contact coordinates */}
          <section id="contact-coordinates" aria-label="Contact Credentials" className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl font-bold font-display text-white mb-2">
              Let's create something great
            </h3>
            
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              I am open to contract roles, software consulting, and developer employment. Send me your details and I will reply within 24 hours.
            </p>

            <Card className="bg-glass border-white/5 p-6 flex items-center gap-4 hover:border-primary/25">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase font-bold text-gray-500">Email Address</h4>
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  className="text-sm font-semibold text-white hover:text-primary transition-colors mt-1 block"
                >
                  {DEVELOPER_INFO.email}
                </a>
              </div>
            </Card>

            <Card className="bg-glass border-white/5 p-6 flex items-center gap-4 hover:border-primary/25">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase font-bold text-gray-500">Location</h4>
                <p className="text-sm font-semibold text-white mt-1">
                  {DEVELOPER_INFO.location}
                </p>
              </div>
            </Card>
          </section>

          {/* Form */}
          <section id="contact-form-section" aria-label="Direct message client form" className="lg:col-span-7">
            <Card className="bg-glass border-white/5 p-8 relative overflow-hidden">
              {submitStatus === 'success' ? (
                <div className="flex flex-col items-center text-center py-8">
                  <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-gray-400 max-w-sm mb-6">
                    Thank you for writing. Your message has been safely logged in our database, and I will be in touch shortly.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitStatus(null)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {submitStatus === 'error' && (
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                      <AlertTriangle className="w-5 h-5" />
                      <span>{errors.api || 'Failed to submit form. Please try again.'}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      label="Full Name"
                      id="name"
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={handleChange}
                      error={errors.name}
                      disabled={loading}
                      className="text-white"
                    />
                    <Input
                      label="Email Address"
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                      disabled={loading}
                      className="text-white"
                    />
                  </div>

                  <Input
                    label="Subject"
                    id="subject"
                    placeholder="Project Consultation Quote"
                    value={form.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    disabled={loading}
                    className="text-white"
                  />

                  <Input
                    label="Message Content"
                    id="message"
                    type="textarea"
                    placeholder="Write details about your project requirements..."
                    value={form.message}
                    onChange={handleChange}
                    error={errors.message}
                    disabled={loading}
                    className="text-white"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full mt-2 gap-2"
                    isLoading={loading}
                  >
                    <Send className="w-4 h-4" />
                    Submit Message
                  </Button>
                </form>
              )}
            </Card>
          </section>

        </div>
      </Container>
    </main>
  );
}
