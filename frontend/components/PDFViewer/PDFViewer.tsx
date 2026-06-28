import React from "react";
import { IoIosClose } from "react-icons/io";


interface PDFViewerProps {
  url: string | undefined;
  onClose: (arg0: boolean) => void;
} 

const PDFViewer = ({ url, onClose }: PDFViewerProps) => {
  if (!url) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40">
      <div className="relative w-full max-w-6xl h-full max-h-[90vh] bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="p-4 flex items-center justify-center cursor-pointer" onClick={() => onClose(false)}><IoIosClose size={24}/></div>
        <iframe
          src={url}
          className="w-full h-full border-0"
          title="PDF Viewer"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default PDFViewer;
