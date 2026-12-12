export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: string;
  highlight: string;
  whatsappMessage: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  metric: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  projectDetails: string;
}
