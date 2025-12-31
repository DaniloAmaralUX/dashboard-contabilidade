import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (clienteNome: string) => {
  try {
    // Mostrar loading
    const loadingElement = document.createElement('div');
    loadingElement.textContent = 'Gerando PDF...';
    loadingElement.style.position = 'fixed';
    loadingElement.style.top = '50%';
    loadingElement.style.left = '50%';
    loadingElement.style.transform = 'translate(-50%, -50%)';
    loadingElement.style.padding = '20px';
    loadingElement.style.background = 'white';
    loadingElement.style.border = '2px solid #2E7D32';
    loadingElement.style.borderRadius = '8px';
    loadingElement.style.zIndex = '9999';
    document.body.appendChild(loadingElement);

    // Selecionar o conteúdo principal do dashboard
    const element = document.querySelector('.container-padding');
    
    if (!element) {
      throw new Error('Elemento não encontrado');
    }

    // Criar canvas do conteúdo
    const canvas = await html2canvas(element as HTMLElement, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');

    // Criar PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 30;

    // Adicionar título
    pdf.setFontSize(20);
    pdf.setTextColor(46, 125, 50); // Verde primário
    pdf.text(`Dashboard Financeiro - ${clienteNome}`, pdfWidth / 2, 20, { align: 'center' });

    // Adicionar data
    pdf.setFontSize(10);
    pdf.setTextColor(33, 33, 33);
    const date = new Date().toLocaleDateString('pt-BR');
    pdf.text(`Gerado em: ${date}`, pdfWidth / 2, 27, { align: 'center' });

    // Adicionar imagem
    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);

    // Remover loading
    document.body.removeChild(loadingElement);

    // Salvar PDF
    pdf.save(`dashboard-${clienteNome.replace(/\s+/g, '-')}-${date.replace(/\//g, '-')}.pdf`);
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    alert('Erro ao gerar PDF. Por favor, tente novamente.');
  }
};

