import { useRef } from 'react';

export interface CopyType {
  id: string;
  barcode: string;
  status: string;
}

export default function useGetBarcode(copies: CopyType[] | undefined) {
  // Simpan referensi div pembungkus setiap <Barcode />
  const barcodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const downloadSingleBarcode = (id: string, barcode: string) => {
    const wrapper = barcodeRefs.current.get(id);
    const svgElement = wrapper?.querySelector('svg');
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      // Canvas persegi panjang resolusi tinggi sesuai bentuk barcode 1D
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = 1200;
      canvas.height = 600;

      // Background putih bersih sebagai quiet zone scanner
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Hitung skala proporsional agar barcode tidak gepeng
      const padding = 80;
      const maxWidth = canvas.width - padding * 2;
      const maxHeight = canvas.height - padding * 2;
      const scale = Math.min(maxWidth / image.width, maxHeight / image.height);

      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;
      const offsetX = (canvas.width - drawWidth) / 2;
      const offsetY = (canvas.height - drawHeight) / 2;

      ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);

      // Unduh file PNG
      const pngURL = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngURL;
      downloadLink.download = `BARCODE-${barcode}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(blobURL);
    };

    image.src = blobURL;
  };

  const downloadAllBarcode = () => {
    if (!copies) return;
    copies.forEach((copy, index) => {
      // Beri jeda kecil agar browser tidak memblokir unduhan massal sekaligus
      setTimeout(() => {
        downloadSingleBarcode(copy.id, copy.barcode);
      }, index * 150);
    });
  };

  // Helper cetak label barcode
  const printCopies = (targetCopies: CopyType[]) => {
    const printArea = document.createElement('div');
    printArea.id = 'library-print-area';

    targetCopies.forEach((copy) => {
      const wrapper = barcodeRefs.current.get(copy.id);
      const originalSvg = wrapper?.querySelector('svg');
      if (!originalSvg) return;

      const itemContainer = document.createElement('div');
      itemContainer.className = 'print-item';

      // Duplikat SVG barcode (teks kode sudah menyatu di dalam SVG)
      const clonedSvg = originalSvg.cloneNode(true) as SVGElement;
      clonedSvg.style.width = '180px';
      clonedSvg.style.height = 'auto';

      itemContainer.appendChild(clonedSvg);
      printArea.appendChild(itemContainer);
    });

    document.body.appendChild(printArea);
    window.print();
    document.body.removeChild(printArea);
  };

  const handlePrintSingle = (copyId: string) => {
    const copy = copies?.find((item) => item.id === copyId);
    if (!copy) return;
    printCopies([copy]);
  };

  const handlePrintAll = () => {
    if (!copies?.length) return;
    printCopies(copies);
  };

  return {
    downloadSingleBarcode,
    downloadAllBarcode,
    handlePrintSingle,
    handlePrintAll,
    barcodeRefs,
  };
}
