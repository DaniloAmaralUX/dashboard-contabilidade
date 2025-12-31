import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, FileText } from 'lucide-react';
import { Navbar } from '../../components/Navbar/Navbar';
import { Card } from '../../components/Card/Card';
import { FileUploader } from '../../components/Upload/FileUploader';
import { PrimaryButton, SecondaryButton } from '../../components/Button';
import { DataTable } from '../../components/Table/DataTable';

interface ColumnMapping {
  column: string;
  mappedTo: string;
}

export const SettingsPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileData, setFileData] = useState<any[]>([]);
  const [columnMappings, setColumnMappings] = useState<ColumnMapping[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setIsProcessing(true);

    // Simulação de processamento de arquivo
    // Em produção, isso processaria o CSV/Excel real
    setTimeout(() => {
      // Dados mockados para demonstração
      const mockData = [
        { originalColumn: 'Data', mappedColumn: 'Data' },
        { originalColumn: 'Receita', mappedColumn: 'Receita' },
        { originalColumn: 'Despesa', mappedColumn: 'Despesa' },
        { originalColumn: 'Categoria', mappedColumn: 'Categoria' },
      ];

      setColumnMappings(
        mockData.map((item) => ({
          column: item.originalColumn,
          mappedTo: item.mappedColumn,
        }))
      );

      setIsProcessing(false);
    }, 1500);
  };

  const handleSave = () => {
    // Em produção, salvaria as configurações no backend
    console.log('Salvando configurações:', { columnMappings, selectedFile });
    alert('Configurações salvas com sucesso!');
    navigate('/escritorio');
  };

  const mappingOptions = [
    'Data',
    'Receita',
    'Despesa',
    'Categoria',
    'Faturamento',
    'Lucro Líquido',
    'Margem Líquida',
    'Liquidez Corrente',
    'Endividamento',
  ];

  const columns = [
    {
      header: 'Coluna no Arquivo',
      accessor: 'column' as keyof ColumnMapping,
    },
    {
      header: 'Mapear para',
      accessor: (row: ColumnMapping) => (
        <select
          value={row.mappedTo}
          onChange={(e) => {
            const newMappings = columnMappings.map((m) =>
              m.column === row.column ? { ...m, mappedTo: e.target.value } : m
            );
            setColumnMappings(newMappings);
          }}
          className="px-3 py-1 border border-neutral-light rounded-small text-sm"
        >
          <option value="">-- Selecione --</option>
          {mappingOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <div className="container-padding py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/escritorio')}
            className="p-2 hover:bg-neutral-light rounded-small transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-dark" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-neutral-dark mb-1">
              Configurações
            </h1>
            <p className="text-neutral-dark/60">
              Configure o upload e processamento de dados
            </p>
          </div>
          <div className="flex gap-3">
            <SecondaryButton onClick={() => navigate('/escritorio')}>
              Cancelar
            </SecondaryButton>
            <PrimaryButton onClick={handleSave} disabled={columnMappings.length === 0}>
              <Save className="w-4 h-4 mr-2" />
              Salvar Configurações
            </PrimaryButton>
          </div>
        </div>

        <div className="space-y-6">
          {/* Upload de Arquivo */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-neutral-dark">
                Upload de Dados
              </h2>
            </div>
            <p className="text-sm text-neutral-dark/60 mb-4">
              Faça upload de arquivos CSV ou Excel para importar dados financeiros
            </p>
            <FileUploader onFileSelect={handleFileSelect} />
            {selectedFile && (
              <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-small">
                <p className="text-sm text-success font-semibold">
                  ✓ Arquivo selecionado: {selectedFile.name}
                </p>
                {isProcessing && (
                  <p className="text-sm text-neutral-dark/60 mt-2">
                    Processando arquivo...
                  </p>
                )}
              </div>
            )}
          </Card>

          {/* Mapeamento de Colunas */}
          {columnMappings.length > 0 && (
            <Card>
              <h2 className="text-xl font-semibold text-neutral-dark mb-4">
                Mapeamento de Colunas
              </h2>
              <p className="text-sm text-neutral-dark/60 mb-4">
                Mapeie as colunas do arquivo para os campos do sistema
              </p>
              <DataTable data={columnMappings} columns={columns} />
            </Card>
          )}

          {/* Instruções */}
          <Card>
            <h2 className="text-xl font-semibold text-neutral-dark mb-4">
              Instruções
            </h2>
            <ul className="space-y-2 text-sm text-neutral-dark/60">
              <li>• Formatos aceitos: CSV (.csv), Excel (.xlsx, .xls)</li>
              <li>• O arquivo deve conter colunas com dados financeiros</li>
              <li>• Após o upload, mapeie cada coluna para o campo correspondente</li>
              <li>• Os dados serão processados e disponibilizados no dashboard</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

