import React, { useState, useRef } from 'react';
import styles from './FileUploadModal.module.css';

interface FileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File) => void;
}

export default function FileUploadModal({ isOpen, onClose, onUpload }: FileUploadModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onUpload(selectedFile);
      setSelectedFile(null);
      onClose();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={`${styles.modal} glass-panel animate-fade-in`}>
        <div className={styles.header}>
          <h3>Upload Data Source</h3>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        
        <div 
          className={`${styles.dropZone} ${dragActive ? styles.active : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input 
            ref={inputRef}
            type="file" 
            className={styles.fileInput} 
            onChange={handleChange}
            accept=".csv,.json"
          />
          <div className={styles.uploadIcon}>📁</div>
          {selectedFile ? (
            <p className={styles.fileName}>{selectedFile.name}</p>
          ) : (
            <>
              <p>Drag and drop your dataset here</p>
              <span className={styles.subText}>Supports CSV, JSON</span>
            </>
          )}
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button 
            className={`${styles.submitBtn} ${!selectedFile ? styles.disabled : ''}`} 
            onClick={handleSubmit}
            disabled={!selectedFile}
          >
            Process Data
          </button>
        </div>
      </div>
    </div>
  );
}
