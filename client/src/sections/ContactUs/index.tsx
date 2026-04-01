import React, { useState } from 'react';
import type { ContactUsProps, ContactField } from '../types';
import { JioButton, JioLabel, JioInputField, JioDropdown } from '../Foundation';
import { CheckCircle } from 'lucide-react';

export function ContactUs({
  label,
  heading,
  subheading,
  fields,
  submitLabel = 'Request a Demo',
  onSubmit,
  infoItems = [],
  imageUrl,
  background = 'white',
}: ContactUsProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit?.(formData);
      setSubmitted(true);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const updateField = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (submitted) {
    return (
      <section className={`${bg} py-20`}>
        <div className="max-w-[1184px] mx-auto px-6">
          <div className="max-w-lg mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-[#131313] mb-3" style={{ fontFamily: 'var(--jio-font)', fontSize: '2rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
              Thank you!
            </h2>
            <p className="text-[#4B4F56] mb-8" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.6 }}>
              We've received your request and will be in touch within 24 hours.
            </p>
            <JioButton label="Back to Home" href="/" type="primary" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className={`grid grid-cols-1 ${imageUrl ? 'lg:grid-cols-2' : ''} gap-12 items-start`}>
          {/* Left panel: image + info */}
          {imageUrl && (
            <div className="relative rounded-[32px] overflow-hidden">
              <img src={imageUrl} alt="Contact" className="w-full h-auto" />
              {infoItems.length > 0 && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
                  <div className="space-y-4">
                    {infoItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white flex-shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs text-white/60" style={{ fontFamily: 'var(--jio-font)' }}>{item.label}</p>
                          <p className="text-sm text-white font-medium" style={{ fontFamily: 'var(--jio-font)' }}>{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Right panel: form */}
          <div>
            {label && <JioLabel label={label} size="small" className="mb-4" />}
            <h2
              className="mb-3 text-[#131313]"
              style={{
                fontFamily: 'var(--jio-font)',
                fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
                fontWeight: 500,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              {heading}
            </h2>
            {subheading && (
              <p className="mb-8 text-[#4B4F56]" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5 }}>
                {subheading}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {fields.map((field, i) => {
                if (field.type === 'select') {
                  return (
                    <div key={i}>
                      {field.label && (
                        <label className="block text-sm font-medium text-[#1C1E21] mb-1.5" style={{ fontFamily: 'var(--jio-font)' }}>
                          {field.label}{field.required && <span className="text-red-500 ml-0.5">*</span>}
                        </label>
                      )}
                      <JioDropdown
                        options={field.options || []}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={val => updateField(field.name, val)}
                        device="desktop"
                        state="default"
                      />
                    </div>
                  );
                }
                return (
                  <JioInputField
                    key={i}
                    type={field.type === 'textarea' ? 'text-area' : field.type === 'tel' ? 'contact' : 'text-field'}
                    label={field.label}
                    placeholder={field.placeholder}
                    required={field.required}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={val => updateField(field.name, val)}
                    device="desktop"
                    state="default"
                  />
                );
              })}

              <div className="pt-2">
                <JioButton
                  label={loading ? 'Sending…' : submitLabel}
                  type="primary"
                  size="large"
                  state={loading ? 'disabled' : 'default'}
                  className="w-full justify-center"
                  onClick={() => {}}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
