import { useRef, useState } from 'react';
import { Upload, File } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  label?: string;
}

export const FileUploader = ({ 
  onFileSelect, 
  accept = '.csv,.xlsx,.xls',
  label = 'Selecionar arquivo'
}: FileUploaderProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      
      <button
        type="button"
        onClick={handleClick}
        className="
          w-full 
          border-2 border-dashed border-neutral-light
          rounded-card
          p-8
          hover:border-primary
          transition-colors
          flex flex-col items-center justify-center gap-3
          bg-surface
        "
      >
        {selectedFile ? (
          <>
            <File className="w-10 h-10 text-primary" />
            <div className="text-center">
              <p className="text-sm font-semibold text-neutral-dark">
                {selectedFile.name}
              </p>
              <p className="text-xs text-neutral-dark/60 mt-1">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </>
        ) : (
          <>
            <Upload className="w-10 h-10 text-neutral-dark/40" />
            <div className="text-center">
              <p className="text-sm font-semibold text-neutral-dark">
                {label}
              </p>
              <p className="text-xs text-neutral-dark/60 mt-1">
                CSV ou Excel
              </p>
            </div>
          </>
        )}
      </button>
    </div>
  );
};

