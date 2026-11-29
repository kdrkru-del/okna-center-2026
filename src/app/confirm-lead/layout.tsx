import type { Metadata } from 'next';

// Служебная страница подтверждения заявки для менеджера: в поиске ей не место.
export const metadata: Metadata = {
  title: 'Подтверждение заявки',
  robots: { index: false, follow: false },
};

export default function ConfirmLeadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
