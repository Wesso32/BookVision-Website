// Purpose: Validate cover uploads, call recognition, and present match results.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ApiError, recognizeBookCover } from '../api/bookApi.js';

const MAX_UPLOAD_SIZE_MB = 5;
const MAX_UPLOAD_SIZE_BYTES = MAX_UPLOAD_SIZE_MB * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
const ACCEPTED_IMAGE_TYPES = 'image/png, image/jpeg, image/jpg, image/webp';

/* This is the Upload Page component.
   It allows the user to upload a book cover image, then analyze it with the backend API.
   After analyzing, the results are displayed to the user, including title, author,
   publisher, category, and confidence. */

const SLOW_ANALYSIS_DELAY_MS = 8000;
const ANALYSIS_RESULT_STORAGE_KEY =
  'bookvision-analysis-result';

function displayValue(value) {
  if (value === null || value === undefined || value === '') {
    return 'Not available';
  }

  return value;
}

function getSavedAnalysisResult() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const savedResult = window.sessionStorage.getItem(
      ANALYSIS_RESULT_STORAGE_KEY,
    );

    return savedResult
      ? JSON.parse(savedResult)
      : null;
  } catch {
    return null;
  }
}

function UploadPage() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(
    getSavedAnalysisResult,
  );
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [errorKind, setErrorKind] = useState('');
  const [showSlowMessage, setShowSlowMessage] = useState(false);

  // Cleans up the temporary preview URL when the page is closed or the image changes.
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Preserves the recognition result during this browser-tab session.
  useEffect(() => {
    try {
      if (analysisResult) {
        window.sessionStorage.setItem(
          ANALYSIS_RESULT_STORAGE_KEY,
          JSON.stringify(analysisResult),
        );
      } else {
        window.sessionStorage.removeItem(
          ANALYSIS_RESULT_STORAGE_KEY,
        );
      }
    } catch {
      // The page still works when browser storage is unavailable.
    }
  }, [analysisResult]);

  // Saves the uploaded image and creates a preview for the user.
  function saveSelectedFile(file) {
    if (isAnalyzing) {
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrorKind('validation');
      setErrorMessage('Please upload a PNG, JPG, JPEG, or WebP image.');
      return;
    }

    if (file.size > MAX_UPLOAD_SIZE_BYTES) {
      setErrorKind('validation');
      setErrorMessage(`Please upload an image smaller than ${MAX_UPLOAD_SIZE_MB} MB.`);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setErrorKind('');
    setShowSlowMessage(false);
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
    setErrorKind('');
    setShowSlowMessage(false);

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
    setAnalysisResult(null);
    setErrorMessage('');
    setErrorKind('');
    setShowSlowMessage(false);

    const slowMessageTimer = window.setTimeout(() => {
      setShowSlowMessage(true);
    }, SLOW_ANALYSIS_DELAY_MS);

    try {
      const result = await recognizeBookCover(selectedFile);
      setAnalysisResult(result);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 404) {
          setErrorKind('no-match');
        } else if (error.status === null) {
          setErrorKind('network');
        } else if (error.status >= 500) {
          setErrorKind('server');
        } else {
          setErrorKind('validation');
        }
      } else {
        setErrorKind('unexpected');
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not analyze this image.',
      );
    } finally {
      window.clearTimeout(slowMessageTimer);
      setShowSlowMessage(false);
      setIsAnalyzing(false);
    }
  }

  const alternativeMatches = analysisResult?.alternativeMatches ?? [];
  const localBookId = analysisResult?.bookId?.trim() || null;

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
              disabled={isAnalyzing}
              onChange={handleFileChange}
            />
        </label>

        {errorMessage && (
            <p
              className={`upload-error upload-error-${errorKind}`}
              role="alert"
            >
              {errorMessage}
            </p>
        )}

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
                disabled={isAnalyzing}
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
            <div className="empty-result" role="status" aria-live="polite">
              <p>Analyzing the uploaded cover with the backend recognition API.</p>

              {showSlowMessage && (
              <p>
                Recognition is still running. CPU processing may take a little longer.
              </p>
            )}
            </div>
          )}

          {analysisResult && (
            <dl className="result-list">
              <div>
                <dt>Book Title</dt>
                <dd>{displayValue(analysisResult.title)}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>{displayValue(analysisResult.author)}</dd>
              </div>
              <div>
                <dt>Publisher</dt>
                <dd>{displayValue(analysisResult.publisher)}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{displayValue(analysisResult.category)}</dd>
              </div>
              <div>
                <dt>Prototype Match Score</dt>
                <dd>
                  <span className="result-confidence">{analysisResult.confidence}</span>
                </dd>
              </div>
              <div>
                <dt>Extracted Text</dt>
                <dd>{displayValue(analysisResult.extractedText)}</dd>
              </div>
              <div>
                <dt>Match Source</dt>
                <dd>{displayValue(analysisResult.matchSource)}</dd>
              </div>
              <div>
                <dt>Uploaded File</dt>
                <dd>{displayValue(analysisResult.fileName)}</dd>
              </div>
            </dl>
          )}

          {alternativeMatches.length > 0 && (
            <section className="alternative-matches" aria-labelledby="alternative-matches-title">
              <h3 id="alternative-matches-title">Alternative Matches</h3>
              <ul>
                {alternativeMatches.map((match, index) => (
                  <li
                    key={
                      match.bookId ||
                      `${match.title}-${match.author || 'unknown'}-${index}`
                    }
                  >
                    <div>
                      {match.bookId ? (
                        <strong>
                          <Link
                            to={`/book-details?bookId=${encodeURIComponent(match.bookId)}`}
                          >
                            {displayValue(match.title)}
                          </Link>
                        </strong>
                      ) : (
                        <strong>{displayValue(match.title)}</strong>
                      )}
                      <span>{displayValue(match.author)}</span>
                      <span>{displayValue(match.reason)}</span>
                    </div>
                    <span className="result-confidence">
                      {displayValue(match.confidence)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Link to the full details page after the cover analysis is complete. */}
          {analysisResult && (
            <div className="result-actions">
              {localBookId ? (
                <Link
                  className="details-link"
                  to={`/book-details?bookId=${encodeURIComponent(localBookId)}`}
                >
                  View Book Details
                </Link>
              ) : (
                <p className="empty-result">
                  This book was found through an external source but has not
                  been saved in BookVision, so local details are unavailable.
                </p>
              )}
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
