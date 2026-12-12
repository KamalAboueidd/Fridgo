import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { startScan, scanSuccess, scanFailure } from '../store/inventorySlice';
import { getApiUrl } from '../utils/api';
import { Upload, X } from 'lucide-react';
import Spinner from './ui/Spinner';
import { useLanguage } from '../hooks/LanguageContext';

export default function VisionBox({ uploadedImage, setUploadedImage, selectedFile, setSelectedFile }) {
  const dispatch = useDispatch();
  const { scanning } = useSelector((state) => state.inventory);
  const { t, isRtl } = useLanguage();
  const fileInputRef = useRef(null);
  const [scanNotice, setScanNotice] = useState('');

  const handleFileSelection = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setSelectedFile(file);
    setScanNotice('');
    try {
      const compressed = await compressImageToBase64(file);
      setUploadedImage(compressed);
    } catch {
      setUploadedImage(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFileSelection(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleFileSelection(file);
  };

  const compressImageToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to process image'));
      };
      img.src = objectUrl;
    });

  const triggerScan = async () => {
    if (!selectedFile && !uploadedImage) {
      return;
    }

    dispatch(startScan());
    setScanNotice('');

    const apiUrl = getApiUrl();

    try {
      const imageBase64 = selectedFile
        ? await compressImageToBase64(selectedFile)
        : uploadedImage;
      const minDelay = new Promise((resolve) => setTimeout(resolve, 1500));
      const [res] = await Promise.all([
        fetch(`${apiUrl}/api/detect`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            imageBase64,
            mimeType: 'image/jpeg',
          }),
        }),
        minDelay,
      ]);

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || `Detection failed (${res.status})`);
      }

      if (data?.success && Array.isArray(data.ingredients) && data.ingredients.length > 0) {
        const formatted = data.ingredients.map((ing, index) => ({
          id: ing.id || `det_${Date.now()}_${index}`,
          name: ing.name,
          confidence: ing.confidence ?? 0.9,
          quantity: ing.quantity || '1 unit',
          category: ing.category || 'Other',
          addedAt: ing.addedAt || new Date().toISOString(),
        }));
        dispatch(scanSuccess(formatted));
      } else {
        dispatch(scanFailure('No food detected'));
        setScanNotice(
          isRtl
            ? 'لم يتم العثور على طعام أو مكونات في هذه الصورة. يرجى رفع صورة واضحة لثلاجتك أو لمكونات طعام.'
            : 'No food or ingredients detected in this photo. Please upload a clear photo of food or your fridge.'
        );
      }
    } catch (err) {
      console.error('Detection Error:', err);
      dispatch(scanFailure(err.message));
      setScanNotice(
        isRtl
          ? 'تعذر الاتصال بخدمة الفحص حالياً. تأكد من إعداد GEMINI_API_KEY وإعادة النشر.'
          : 'Could not reach the vision service. Verify GEMINI_API_KEY is set and redeployed.'
      );
    }
  };

  return (
    <div className={`glass-panel p-4 rounded-2xl flex flex-col justify-between shrink-0 ${
      isRtl ? 'text-right' : 'text-left'
    }`}>
      <div>
        <h3 className="font-bold text-sm text-white mb-0.5">
          {t('aiVisionBox')}
        </h3>
        <p className="text-[11px] text-darkMuted mb-3">
          {t('visionBoxDesc')}
        </p>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !scanning && fileInputRef.current?.click()}
        className={`border border-dashed border-zinc-700 rounded-xl bg-[#18181B] hover:border-accent/60 transition-all flex flex-col items-center justify-center p-4 text-center cursor-pointer relative overflow-hidden group h-[120px] ${
          scanning ? 'pointer-events-none' : ''
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
          disabled={scanning}
        />

        {scanning ? (
          <Spinner size="sm" text={t('analyzingVisual')} />
        ) : uploadedImage ? (
          <>
            <img
              src={uploadedImage}
              alt="Fridge scan upload"
              className="absolute inset-0 w-full h-full object-cover opacity-85 dark:opacity-75"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                <Upload className="w-4 h-4" /> {t('tapReplace')}
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center space-y-2.5">
            <Upload className="w-6 h-6 text-lightMuted dark:text-darkMuted group-hover:text-accent transition-colors" />
            <div>
              <p className="text-xs font-semibold text-lightText dark:text-white">{t('dragHere')}</p>
              <p className="text-[11px] text-lightMuted dark:text-darkMuted mt-1">{t('fileLimits')}</p>
            </div>
          </div>
        )}
      </div>

      {scanNotice && (
        <p className="text-[11px] text-amber-400 mt-2.5 leading-snug">
          {scanNotice}
        </p>
      )}

      {/* Action buttons */}
      <div className={`flex gap-2.5 mt-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
        <button
          onClick={triggerScan}
          disabled={scanning || !uploadedImage}
          className="flex-grow py-2.5 px-4 bg-accent hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <span>{t('scanFridgeImage')}</span>
        </button>
        {uploadedImage && !scanning && (
          <button
            onClick={() => {
              setUploadedImage(null);
              setSelectedFile(null);
              setScanNotice('');
            }}
            className="p-2 text-darkMuted hover:text-white cursor-pointer transition-colors focus:outline-none"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
