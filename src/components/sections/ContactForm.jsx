import { useState } from 'react';
import { Send, CircleCheck, LoaderCircle } from 'lucide-react';
import FormField from '../ui/FormField.jsx';
import Button from '../ui/Button.jsx';
import { services } from '../../data/content.js';

const initialValues = { name: '', email: '', company: '', service: '', message: '' };

const serviceOptions = [
  { value: '', label: 'Select a service', disabled: true },
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: 'Other', label: 'Something else' },
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.service) errors.service = 'Please choose a service.';
  if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    // No backend in this demo: simulate a network request.
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1200);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className="contact-form contact-form--success" role="status">
        <div className="contact-form__success-icon">
          <CircleCheck size={36} aria-hidden="true" />
        </div>
        <h3>Thanks, {values.name.split(' ')[0]}!</h3>
        <p>
          Your message has been received. A NovaTech specialist will reply to{' '}
          <strong>{values.email}</strong> within one business day.
        </p>
        <Button variant="ghost" onClick={reset}>
          Send another message
        </Button>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <FormField
          id="name"
          label="Full name"
          required
          autoComplete="name"
          placeholder="Jane Cooper"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          id="email"
          type="email"
          label="Work email"
          required
          autoComplete="email"
          placeholder="jane@company.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>
      <div className="contact-form__row">
        <FormField
          id="company"
          label="Company"
          autoComplete="organization"
          placeholder="Acme Inc."
          value={values.company}
          onChange={handleChange}
        />
        <FormField
          id="service"
          as="select"
          label="Service of interest"
          required
          options={serviceOptions}
          value={values.service}
          onChange={handleChange}
          error={errors.service}
        />
      </div>
      <FormField
        id="message"
        as="textarea"
        label="Project details"
        required
        placeholder="Tell us about your goals, timeline and budget..."
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <Button
        type="submit"
        size="lg"
        className="contact-form__submit"
        icon={submitting ? LoaderCircle : Send}
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? 'Sending...' : 'Send message'}
      </Button>
      <p className="contact-form__note">We usually respond within one business day.</p>
    </form>
  );
}
