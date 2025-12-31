import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Share2, Upload, Settings } from 'lucide-react';
import { Navbar } from '../../components/Navbar/Navbar';
import { ClientCard } from '../../components/ClientCard/ClientCard';
import { PrimaryButton, SecondaryButton } from '../../components/Button';
import { Modal } from '../../components/Modal/Modal';
import { FileUploader } from '../../components/Upload/FileUploader';
import { ShareModal } from '../../components/ShareModal/ShareModal';
import { mockClientes } from '../../data/mockData';
import { Cliente } from '../../types';

export const Escritorio = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);

  const handleClienteClick = (cliente: Cliente) => {
    navigate(`/escritorio/cliente/${cliente.cliente_id}`);
  };

  const handleShare = (cliente: Cliente) => {
    setSelectedCliente(cliente);
    setShowShareModal(true);
  };

  const handleFileSelect = (file: File) => {
    console.log('Arquivo selecionado:', file.name);
    // Aqui você implementaria a lógica de upload
    // Por enquanto, apenas fecha o modal
    setTimeout(() => {
      setShowUploadModal(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <div className="container-padding py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-dark mb-2">
              Meus Clientes
            </h1>
            <p className="text-neutral-dark/60">
              Gerencie os dashboards dos seus clientes
            </p>
          </div>
          <div className="flex gap-3">
            <SecondaryButton onClick={() => navigate('/escritorio/settings')}>
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </SecondaryButton>
            <SecondaryButton onClick={() => setShowUploadModal(true)}>
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </SecondaryButton>
            <PrimaryButton>
              <Plus className="w-4 h-4 mr-2" />
              Novo Cliente
            </PrimaryButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockClientes.map((cliente) => (
            <div key={cliente.cliente_id} className="relative group">
              <ClientCard 
                cliente={cliente} 
                onClick={() => handleClienteClick(cliente)}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare(cliente);
                }}
                className="absolute top-4 right-4 p-2 bg-background rounded-small shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neutral-light"
                title="Compartilhar"
              >
                <Share2 className="w-4 h-4 text-primary" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Upload */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Upload de Dados"
      >
        <div className="space-y-4">
          <FileUploader onFileSelect={handleFileSelect} />
          <div className="flex gap-3 pt-4">
            <PrimaryButton onClick={() => setShowUploadModal(false)} className="flex-1">
              Confirmar
            </PrimaryButton>
            <SecondaryButton onClick={() => setShowUploadModal(false)} className="flex-1">
              Cancelar
            </SecondaryButton>
          </div>
        </div>
      </Modal>

      {/* Modal de Compartilhamento */}
      {selectedCliente && (
        <ShareModal
          isOpen={showShareModal}
          onClose={() => {
            setShowShareModal(false);
            setSelectedCliente(null);
          }}
          clienteId={selectedCliente.cliente_id}
        />
      )}
    </div>
  );
};

