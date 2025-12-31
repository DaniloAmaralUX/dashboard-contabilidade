import { useState } from 'react';
import { Modal } from '../Modal/Modal';
import { PrimaryButton, SecondaryButton } from '../Button';
import { Copy, Check } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  clienteId: string;
}

export const ShareModal = ({ isOpen, onClose, clienteId }: ShareModalProps) => {
  const [copied, setCopied] = useState(false);
  
  // Gerar link compartilhável (em produção, isso viria do backend)
  const shareLink = `${window.location.origin}/cliente/${clienteId}?token=${btoa(clienteId)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Compartilhar Dashboard" size="md">
      <div className="space-y-4">
        <p className="text-sm text-neutral-dark/60">
          Compartilhe este link com seu cliente para que ele possa visualizar o dashboard:
        </p>
        
        <div className="flex items-center gap-2 p-3 bg-neutral-light rounded-small">
          <input
            type="text"
            value={shareLink}
            readOnly
            className="flex-1 bg-transparent text-sm text-neutral-dark outline-none"
          />
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-neutral-dark/10 rounded-small transition-colors"
            title="Copiar link"
          >
            {copied ? (
              <Check className="w-5 h-5 text-success" />
            ) : (
              <Copy className="w-5 h-5 text-neutral-dark" />
            )}
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <PrimaryButton onClick={handleCopy} className="flex-1">
            {copied ? 'Copiado!' : 'Copiar Link'}
          </PrimaryButton>
          <SecondaryButton onClick={onClose} className="flex-1">
            Fechar
          </SecondaryButton>
        </div>
      </div>
    </Modal>
  );
};

