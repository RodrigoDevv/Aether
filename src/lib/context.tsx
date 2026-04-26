import { createContext, useContext, useState, ReactNode } from 'react';

export type ModalType = 'none' | 'search' | 'portal' | 'detail';

export interface DetailData {
  type: 'destination' | 'fleet' | 'package' | 'experience';
  title: string;
  subtitle?: string;
  image: string;
  description: string;
  stats?: Record<string, string>;
  features?: string[];
  tags?: string[];
}

interface AppContextType {
  modal: ModalType;
  setModal: (m: ModalType) => void;
  detailData: DetailData | null;
  setDetailData: (data: DetailData | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalType>('none');
  const [detailData, setDetailData] = useState<DetailData | null>(null);

  // Lock body scroll when modal is open
  if (typeof window !== 'undefined') {
    if (modal !== 'none') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }

  return (
    <AppContext.Provider value={{ modal, setModal, detailData, setDetailData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
