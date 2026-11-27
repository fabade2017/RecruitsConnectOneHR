import { getApiUrl } from './api';

export type ContactContent = {
  visible: boolean;
  headline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  whatsapp: string;
  formTitle: string;
  formDescription: string;
  badges: string[];
};

export const DEFAULT_CONTACT: ContactContent = {
  visible: true,
  headline: 'Talk to us',
  description: 'Book a 15-minute demo, or ask about migrating from your current payroll system.',
  email: 'hello@recruitconnect.ng',
  phone: '+234 800 123 4567 (Lagos)',
  address: 'Victoria Island, Lagos • Remote worldwide',
  whatsapp: '2348001234567',
  formTitle: 'Book your demo',
  formDescription: 'Tell us a little about your workforce and we will come prepared.',
  badges: ['₦0 setup fee', '48-hour migration', 'Works on any device', 'Guided onboarding'],
};

export async function loadContactContent(): Promise<ContactContent> {
  try {
    const res = await fetch(`${getApiUrl()}/site-content/contact/public`);
    if (!res.ok) return DEFAULT_CONTACT;
    const data = await res.json();
    return {
      ...DEFAULT_CONTACT,
      ...data,
      badges: Array.isArray(data?.badges) && data.badges.length ? data.badges : DEFAULT_CONTACT.badges,
    };
  } catch {
    return DEFAULT_CONTACT;
  }
}
