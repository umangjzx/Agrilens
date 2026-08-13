import { useRef, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { uploadScan } from '../../api/scans';
import { useToast } from '../../context/ToastContext';

const STAGES = ['Scanning leaf…', 'Analyzing patterns…', 'Comparing disease database…', 'Generating recommendation…'];

export default function DiseaseDetection() {
  const { showToast } = useToast();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [stageIndex, setStageIndex] = useState(-1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function handleFile(f) {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError('');
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(f);
  }

  async function handleAnalyze() {
    if (!file) return;
    setError('');
    setResult(null);
    let i = 0;
    setStageIndex(0);
    const stageTimer = setInterval(() => {
      i = Math.min(i + 1, STAGES.length - 1);
      setStageIndex(i);
    }, 500);

    try {
      const scan = await uploadScan(file);
      clearInterval(stageTimer);
      setStageIndex(-1);
      setResult(scan);
    } catch (err) {
      clearInterval(stageTimer);
      setStageIndex(-1);
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
      showToast('Scan failed — please try another image.', 'error');
    }
  }

  return (
    <div>
      <div className="page-header">
        <div><h1>Plant Disease Detection</h1><p>Upload a photo of your crop for an AI diagnosis.</p></div>
        <span className="badge badge-amber" title="A real 38-class CNN, but a small community-trained model — treat results as a starting point, not a diagnosis.">EXPERIMENTAL — lightweight trained CNN</span>
      </div>

      <div className="panel-split">
        <div>
          <div
            className={`dropzone ${dragging ? 'drag' : ''}`}
            onClick={() => inputRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
            role="button" tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current.click()}
          >
            {preview ? (
              <img src={preview} alt="Crop preview" style={{ maxHeight: 220, borderRadius: 14, objectFit: 'cover' }} />
            ) : (
              <>
                <Icon name="upload" size={38} />
                <b style={{ fontFamily: 'var(--font-label)', fontSize: 15 }}>Drag & drop a crop photo</b>
                <span className="text-soft" style={{ fontSize: 13 }}>or click to browse — JPG, JPEG, PNG up to 10MB</span>
              </>
            )}
            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
          </div>
          <button className="btn btn-primary btn-block mt-16" disabled={!file || stageIndex >= 0} onClick={handleAnalyze}>
            {stageIndex >= 0 ? 'Analyzing…' : 'Analyze Crop'}
          </button>
        </div>

        <div className="card">
          {stageIndex === -1 && !result && !error && (
            <p className="text-soft">Upload a photo and click Analyze Crop to see the diagnosis here.</p>
          )}
          {stageIndex >= 0 && (
            <div>
              <p style={{ fontFamily: 'var(--font-label)', fontSize: 14, marginBottom: 12 }}>{STAGES[stageIndex]}</p>
              <div style={{ height: 8, borderRadius: 100, background: 'var(--line)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${((stageIndex + 1) / STAGES.length) * 100}%`, background: 'linear-gradient(90deg,var(--emerald),var(--sky))', transition: 'width .4s ease' }} />
              </div>
            </div>
          )}
          {error && <p className="error-text">{error}</p>}
          {result && (
            <>
              <div className="flex-between"><h3 style={{ fontSize: 20 }}>{result.diagnosis}</h3><span className="badge badge-green">{result.confidence}%</span></div>
              <div className="result-row"><b>Affected Area</b><span>{result.affectedArea}</span></div>
              <div className="result-row" style={{ borderBottom: 'none' }}><b>Treatment</b><span style={{ textAlign: 'right', maxWidth: 240 }}>{result.treatment}</span></div>
              <button className="btn btn-primary btn-block mt-16" onClick={() => window.print()}>Download Full Report</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
