import { useState } from 'react';
import { sanitizeInput } from '../utils/sanitize';
import { getCsrfToken, isValidCsrfToken } from '../utils/csrf';

function NewTripForm({ onCreate }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [csrfToken] = useState(getCsrfToken);

  const handleSubmit = (e) => {
    e.preventDefault();

    // CSRF check: the form must send back the token this page created
    if (!isValidCsrfToken(e.target.elements.csrfToken.value)) {
      setError('Your session has expired. Please refresh the page and try again.');
      return;
    }

    // Clean the trip name before using it
    const cleanName = sanitizeInput(name);

    // Validation rules
    if (!cleanName) {
      setError('Please enter a trip name.');
      setSuccess('');
      return;
    }
    if (cleanName.length > 40) {
      setError('Trip name must be 40 characters or less.');
      setSuccess('');
      return;
    }

    onCreate(cleanName);
    setError('');
    setSuccess(`${cleanName} was created! Add countries to it from any country page.`);
    setName('');
  };

  return (
    <form className="new-trip-form" onSubmit={handleSubmit} noValidate>
      {/* Hidden CSRF token sent with the form */}
      <input type="hidden" name="csrfToken" value={csrfToken} />

      <label htmlFor="tripName">New trip name</label>
      <div className="new-trip-row">
        <input
          id="tripName"
          type="text"
          placeholder="e.g. Summer in Brazil"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">+ Create trip</button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}
    </form>
  );
};

export default NewTripForm;