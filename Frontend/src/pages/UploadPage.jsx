// Purpose: Validate cover uploads, call recognition, and present match results.

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const MAX_UPLOAD_SIZE_MB = 5;
const MAX_UPLOAD_SIZE_BYTES = MAX_UPLOAD_SIZE_MB * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
const ACCEPTED_IMAGE_TYPES = 'image/png, image/jpeg, image/jpg, image/webp';

/* This is the Upload Page component.
   It allows the user to upload a book cover image, then analyze it with the backend API.
   After analyzing, the results are displayed to the user, including title, author,
   publisher, category, and confidence. */

function UploadPage() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Cleans up the temporary preview URL when the page is closed or the image changes.
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Saves the uploaded image and creates a preview for the user.
  function saveSelectedFile(file) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrorMessage('Please upload a PNG, JPG, JPEG, or WebP image.');
      return;
    }

    if (file.size > MAX_UPLOAD_SIZE_BYTES) {
      setErrorMessage(`Please upload an image smaller than ${MAX_UPLOAD_SIZE_MB} MB.`);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setAnalysisResult(null);
    setErrorMessage('');
  }

  // Handles the book cover image selected by the user.
  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    saveSelectedFile(file);
  }

  // Lets the user drag an image over the upload area.
  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  // Resets the upload area style when the dragged image leaves it.
  function handleDragLeave() {
    setIsDragging(false);
  }

  // Handles an image dropped directly into the upload area.
  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    if (!file) {
      return;
    }

    saveSelectedFile(file);
  }

  // Removes the uploaded image, preview, and any displayed analysis result.
  function handleRemoveImage() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(null);
    setPreviewUrl('');
    setIsAnalyzing(false);
    setAnalysisResult(null);
    setErrorMessage('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  // Sends the uploaded book cover to the backend recognition API.
  async function handleAnalyzeCover() {
    if (!selectedFile) {
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage('');

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/recognition/book-cover', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Could not analyze this image.');
      }

      const result = await response.json();
      setAnalysisResult(result);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <main className="upload-page">
      {/* Page title and short instruction for the user. */}
      <section className="upload-intro">
        <p className="eyebrow">Book Cover Analysis</p>
        <h1>Upload a Book Cover</h1>
        <p>
          Select a clear image of a book cover, then run the analysis to extract
          book details.
        </p>
      </section>

      <section className="upload-layout">
        {/* Upload area where the user selects the book cover image. */}
        <div className="upload-panel">
          <label
            className={`upload-box ${isDragging ? 'drag-over' : ''}`}
            htmlFor="book-cover"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <span className="upload-title">Choose or drop book cover</span>
            <span className="upload-text">
              Drag and drop PNG, JPG, JPEG, or WebP image up to {MAX_UPLOAD_SIZE_MB} MB
            </span>
            <input
              ref={fileInputRef}
              id="book-cover"
              type="file"
              accept={ACCEPTED_IMAGE_TYPES}
              onChange={handleFileChange}
            />
          </label>

          {errorMessage && <p className="upload-error">{errorMessage}</p>}

          {/* Preview of the uploaded image. */}
          {previewUrl && (
            <div className="cover-preview">
              <img src={previewUrl} alt="Selected book cover preview" />
              <p>{selectedFile.name}</p>
            </div>
          )}

          <div className="upload-actions">
            {/* Button that starts the backend recognition request. */}
            <button
              className="cta-button"
              type="button"
              disabled={!selectedFile || isAnalyzing}
              onClick={handleAnalyzeCover}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Cover'}
            </button>

            {/* Button that deletes the selected image after uploading. */}
            {selectedFile && (
              <button
                className="secondary-button"
                type="button"
                onClick={handleRemoveImage}
              >
                Delete Image
              </button>
            )}
          </div>
        </div>

        {/* Results area where the extracted book information appears. */}
        <div className="result-panel">
          <h2>{analysisResult ? 'Best Match' : 'Analysis Result'}</h2>

          {!analysisResult && !isAnalyzing && (
            <p className="empty-result">
              The detected book title, author, and details will appear here.
            </p>
          )}

          {isAnalyzing && (
            <p className="empty-result">
              Analyzing the uploaded cover with the backend recognition API.
            </p>
          )}

          {analysisResult && (
            <dl className="result-list">
              <div>
                <dt>Book Title</dt>
                <dd>{analysisResult.title}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>{analysisResult.author}</dd>
              </div>
              <div>
                <dt>Publisher</dt>
                <dd>{analysisResult.publisher}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{analysisResult.category}</dd>
              </div>
              <div>
                <dt>Confidence</dt>
                <dd>
                  <span className="result-confidence">{analysisResult.confidence}</span>
                </dd>
              </div>
              <div>
                <dt>Extracted Text</dt>
                <dd>{analysisResult.extractedText}</dd>
              </div>
              <div>
                <dt>Match Source</dt>
                <dd>{analysisResult.matchSource}</dd>
              </div>
              <div>
                <dt>Uploaded File</dt>
                <dd>{analysisResult.fileName}</dd>
              </div>
            </dl>
          )}

          {analysisResult && (
            <section className="alternative-matches" aria-labelledby="alternative-matches-title">
              <h3 id="alternative-matches-title">Alternative Matches</h3>
              <ul>
                {analysisResult.alternativeMatches.map((match) => (
                  <li key={match.bookId}>
                    <div>
                      <strong>{match.title}</strong>
                      <span>{match.author}</span>
                      <span>{match.reason}</span>
                    </div>
                    <span className="result-confidence">{match.confidence}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Link to the full details page after the cover analysis is complete. */}
          {analysisResult && (
            <div className="result-actions">
              <Link className="details-link" to={`/book-details?bookId=${analysisResult.bookId}`}>
                View Book Details
              </Link>
              <button className="secondary-button" type="button" onClick={handleRemoveImage}>
                Analyze Another Cover
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default UploadPage;
