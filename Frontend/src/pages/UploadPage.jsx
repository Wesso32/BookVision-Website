import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBookById } from '../data/books.js';

/* This is the Upload Page component.
   It allows the user to upload a book cover image, then analyze it with the CV model.
   After analyzing, the results are displayed to the user, including title, author,
   publisher, category, and confidence. */

function UploadPage() {
  const fileInputRef = useRef(null);
  const analyzeTimerRef = useRef(null);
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

      if (analyzeTimerRef.current) {
        clearTimeout(analyzeTimerRef.current);
      }
    };
  }, [previewUrl]);

  // Saves the uploaded image and creates a preview for the user.
  function saveSelectedFile(file) {
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload an image file only.');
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

    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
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

  // Simulates sending the uploaded book cover to a CV model.
  function handleAnalyzeCover() {
    if (!selectedFile) {
      return;
    }

    setIsAnalyzing(true);

    // Replace this simulated result with a real API request when the backend is ready.
    analyzeTimerRef.current = setTimeout(() => {
      const detectedBook = getBookById('sample-001');

      setAnalysisResult({
        id: detectedBook.id,
        title: detectedBook.title,
        author: detectedBook.author,
        publisher: detectedBook.publisher,
        category: detectedBook.category,
        confidence: detectedBook.confidence,
        fileName: selectedFile.name,
      });
      setIsAnalyzing(false);
      analyzeTimerRef.current = null;
    }, 1200);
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
            <span className="upload-text">Drag and drop PNG, JPG, or JPEG image here</span>
            <input
              ref={fileInputRef}
              id="book-cover"
              type="file"
              accept="image/png, image/jpeg, image/jpg"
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
            {/* Button that starts the CV model analysis. */}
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
          <h2>Analysis Result</h2>

          {!analysisResult && (
            <p className="empty-result">
              The detected book title, author, and details will appear here.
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
                <dd>{analysisResult.confidence}</dd>
              </div>
              <div>
                <dt>Uploaded File</dt>
                <dd>{analysisResult.fileName}</dd>
              </div>
            </dl>
          )}

          {/* Link to the full details page after the cover analysis is complete. */}
          {analysisResult && (
            <Link className="details-link" to={`/book-details?bookId=${analysisResult.id}`}>
              View Book Details
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}

export default UploadPage;
