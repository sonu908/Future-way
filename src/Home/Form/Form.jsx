import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const PROGRAM_OPTIONS = [
  { value: 'Diploma', id: 'program-diploma' },
  { value: 'Bachelors Degree', id: 'program-bachelors' },
  { value: 'Masters Degree', id: 'program-masters' },
  { value: 'Medical', id: 'program-medical' },
  { value: 'Engineering', id: 'program-engineering' },
];

const INITIAL_FORM_DATA = {
  name: '',
  phoneNumber: '',
  email: '',
  dateOfBirth: '',
  address: '',
  twelfthStatus: 'NA',
  twelfthPercentage: '',
  twelfthStream: '',
  tenthResult: 'pass',
  gender: '',
  ugCollege: '',
  ugBranch: '',
  ugPercentage: '',
  selectedOption: '',
};

const API_ENDPOINT = 'https://backend-futureway.vercel.app/submitForm';

function getMaxDateOfBirth() {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 10);
  return date.toISOString().split('T')[0];
}

function validatePercentage(value) {
  if (!value.trim()) return 'Percentage is required.';
  const num = Number(value);
  if (Number.isNaN(num) || num < 0 || num > 100) {
    return 'Enter a valid percentage between 0 and 100.';
  }
  return '';
}

function validateFormData(data) {
  const errors = {};
  const nameRegex = /^[A-Za-z][A-Za-z\s.'-]*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name.trim()) {
    errors.name = 'Full name is required.';
  } else if (!nameRegex.test(data.name.trim())) {
    errors.name = 'Name should only contain letters, spaces, and punctuation.';
  }

  if (!data.phoneNumber.trim()) {
    errors.phoneNumber = 'Contact number is required.';
  } else if (!/^\d{10}$/.test(data.phoneNumber)) {
    errors.phoneNumber = 'Enter a valid 10-digit phone number.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  }

  if (!data.gender) {
    errors.gender = 'Please select your gender.';
  }

  if (!data.address.trim()) {
    errors.address = 'Address is required.';
  }

  if (!data.selectedOption) {
    errors.selectedOption = 'Please select the program you are looking for.';
  }

  if (
    data.selectedOption === 'Bachelors Degree' ||
    data.selectedOption === 'Medical' ||
    data.selectedOption === 'Engineering'
  ) {
    if (!data.twelfthStream.trim()) {
      errors.twelfthStream = '12th stream is required.';
    }
    const pctError = validatePercentage(data.twelfthPercentage);
    if (pctError) {
      errors.twelfthPercentage = pctError;
    }
  } else if (data.selectedOption === 'Masters Degree') {
    if (!data.ugCollege.trim()) {
      errors.ugCollege = 'Undergraduate college is required.';
    }
    if (!data.ugBranch.trim()) {
      errors.ugBranch = 'Undergraduate stream is required.';
    }
    const pctError = validatePercentage(data.ugPercentage);
    if (pctError) {
      errors.ugPercentage = pctError;
    }
  }

  return errors;
}

const inputBaseClass =
  'block w-full rounded-xl border px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 sm:text-base';

function getInputClass(hasError, surfaceClass = 'bg-sand-cream/40') {
  return `${inputBaseClass} ${surfaceClass} ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-sand-border hover:border-bronze focus:border-bronze-dark focus:ring-sand'
  }`;
}

function Form({ preselectedProgram }) {
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  useEffect(() => {
    if (preselectedProgram) {
      setFormData((prev) => ({
        ...prev,
        selectedOption: preselectedProgram,
      }));
      setFormErrors((prev) => {
        if (!prev.selectedOption) return prev;
        const next = { ...prev };
        delete next.selectedOption;
        return next;
      });
    }
  }, [preselectedProgram]);

  const clearFieldError = (name) => {
    setFormErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phoneNumber') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
      clearFieldError(name);
      return;
    }

    if (name === 'twelfthPercentage' || name === 'ugPercentage') {
      if (value === '' || /^\d{0,3}(\.\d{0,2})?$/.test(value)) {
        const numeric = Number(value);
        if (value === '' || numeric <= 100) {
          setFormData((prev) => ({ ...prev, [name]: value }));
          clearFieldError(name);
        }
      }
      return;
    }

    if (name === 'twelfthStatus' && !['NA', 'pass', 'fail'].includes(value)) {
      return;
    }

    if (name === 'tenthResult' && !['pass', 'fail'].includes(value)) {
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleOptionChange = (value) => {
    setFormData((prev) => ({ ...prev, selectedOption: value }));
    clearFieldError('selectedOption');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const validationErrors = validateFormData(formData);
    setFormErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          twelfthStream: formData.twelfthStream.trim(),
          ugCollege: formData.ugCollege.trim(),
          ugBranch: formData.ugBranch.trim(),
        }),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Thank you! Your inquiry has been sent successfully. Our counselors will contact you shortly.',
        });
        setFormData(INITIAL_FORM_DATA);
        setFormErrors({});
      } else {
        setStatusMessage({
          type: 'error',
          text: 'We could not send your inquiry right now. Please try again in a moment.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error while sending your message. Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const renderConditionalFields = () => {
    if (
      formData.selectedOption === 'Bachelors Degree' ||
      formData.selectedOption === 'Medical' ||
      formData.selectedOption === 'Engineering'
    ) {
      return (
        <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl bg-sand-light/60 p-5 ring-1 ring-sand-border sm:grid-cols-2">
          <div>
            <label
              htmlFor="twelfthStream"
              className="block text-sm font-semibold text-ink"
            >
              12th Stream <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="twelfthStream"
              id="twelfthStream"
              placeholder="e.g. Science, Commerce"
              value={formData.twelfthStream}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(formErrors.twelfthStream, 'bg-white')}`}
            />
            {formErrors.twelfthStream && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.twelfthStream}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="twelfthPercentage"
              className="block text-sm font-semibold text-ink"
            >
              12th Percentage <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              inputMode="decimal"
              name="twelfthPercentage"
              id="twelfthPercentage"
              placeholder="e.g. 88.5"
              value={formData.twelfthPercentage}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(formErrors.twelfthPercentage, 'bg-white')}`}
            />
            {formErrors.twelfthPercentage && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {formErrors.twelfthPercentage}
              </p>
            )}
          </div>
        </div>
      );
    }

    if (formData.selectedOption === 'Masters Degree') {
      return (
        <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl bg-sand-light/60 p-5 ring-1 ring-sand-border sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="ugCollege"
              className="block text-sm font-semibold text-ink"
            >
              Undergraduate College <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="ugCollege"
              id="ugCollege"
              placeholder="College or university name"
              value={formData.ugCollege}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(formErrors.ugCollege, 'bg-white')}`}
            />
            {formErrors.ugCollege && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.ugCollege}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="ugBranch"
              className="block text-sm font-semibold text-ink"
            >
              Undergraduate Stream <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="ugBranch"
              id="ugBranch"
              placeholder="e.g. Computer Science, B.Com"
              value={formData.ugBranch}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(formErrors.ugBranch, 'bg-white')}`}
            />
            {formErrors.ugBranch && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.ugBranch}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="ugPercentage"
              className="block text-sm font-semibold text-ink"
            >
              Undergraduate Percentage <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              inputMode="decimal"
              name="ugPercentage"
              id="ugPercentage"
              placeholder="e.g. 79.2"
              value={formData.ugPercentage}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(formErrors.ugPercentage, 'bg-white')}`}
            />
            {formErrors.ugPercentage && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.ugPercentage}</p>
            )}
          </div>
        </div>
      );
    }

    if (formData.selectedOption === 'Diploma') {
      return (
        <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl bg-sand-light/60 p-5 ring-1 ring-sand-border sm:grid-cols-2">
          <div>
            <label
              htmlFor="tenthResult"
              className="block text-sm font-semibold text-ink"
            >
              10th Result
            </label>
            <select
              id="tenthResult"
              name="tenthResult"
              value={formData.tenthResult}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(false, 'bg-white')}`}
            >
              <option value="pass">Pass</option>
              <option value="fail">Fail</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="twelfthStatus"
              className="block text-sm font-semibold text-ink"
            >
              12th Status
            </label>
            <select
              id="twelfthStatus"
              name="twelfthStatus"
              value={formData.twelfthStatus}
              onChange={handleInputChange}
              className={`mt-1.5 ${getInputClass(false, 'bg-white')}`}
            >
              <option value="NA">Not Applicable</option>
              <option value="pass">Pass</option>
              <option value="fail">Fail</option>
            </select>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-border">
      {/* Top accent strip */}
      <div className="h-2 bg-gradient-to-r from-sand via-bronze to-sand" aria-hidden="true" />

      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 lg:p-10">
        <div className="mb-8 border-b border-sand pb-5">
          <h3 className="font-display text-2xl text-ink sm:text-3xl">
            Student Inquiry Form
          </h3>
          <p className="mt-1.5 text-sm text-ink-muted">
            Your future journey begins with a simple message. Fill in your details below.
          </p>
        </div>

        {/* Basic fields */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-ink">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              autoComplete="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              aria-invalid={Boolean(formErrors.name)}
              className={`mt-1.5 ${getInputClass(formErrors.name)}`}
            />
            {formErrors.name && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-semibold text-ink">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-1.5 flex">
              <span className="inline-flex items-center rounded-l-xl border border-r-0 border-sand-border bg-sand-light px-3 text-sm font-semibold text-bronze-dark">
                +91
              </span>
              <input
                type="tel"
                name="phoneNumber"
                id="phoneNumber"
                autoComplete="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.phoneNumber)}
                className={`${getInputClass(formErrors.phoneNumber)} rounded-l-none`}
              />
            </div>
            {formErrors.phoneNumber && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.phoneNumber}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-ink">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleInputChange}
              aria-invalid={Boolean(formErrors.email)}
              className={`mt-1.5 ${getInputClass(formErrors.email)}`}
            />
            {formErrors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-ink">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="dateOfBirth"
              id="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              max={getMaxDateOfBirth()}
              min="1920-01-01"
              aria-invalid={Boolean(formErrors.dateOfBirth)}
              className={`mt-1.5 ${getInputClass(formErrors.dateOfBirth)}`}
            />
            {formErrors.dateOfBirth && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.dateOfBirth}</p>
            )}
          </div>

          {/* Gender */}
          <fieldset className="sm:col-span-2">
            <legend className="block text-sm font-semibold text-ink">
              Gender <span className="text-red-500">*</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' },
              ].map((option) => {
                const selected = formData.gender === option.value;
                return (
                  <label
                    key={option.value}
                    htmlFor={`gender-${option.value}`}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ring-1 transition-all ${
                      selected
                        ? 'bg-sand text-ink ring-bronze-dark'
                        : 'bg-sand-cream/50 text-ink-muted ring-sand-border hover:bg-sand-light hover:text-ink'
                    }`}
                  >
                    <input
                      type="radio"
                      id={`gender-${option.value}`}
                      name="gender"
                      value={option.value}
                      checked={selected}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center ${
                        selected ? 'border-forest' : 'border-bronze/60'
                      }`}
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-forest" />}
                    </span>
                    {option.label}
                  </label>
                );
              })}
            </div>
            {formErrors.gender && (
              <p className="mt-1.5 text-xs font-medium text-red-600">{formErrors.gender}</p>
            )}
          </fieldset>

          {/* Address */}
          <div className="sm:col-span-2">
            <label htmlFor="address" className="block text-sm font-semibold text-ink">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              name="address"
              id="address"
              rows={3}
              placeholder="City, district, state, PIN code"
              value={formData.address}
              onChange={handleInputChange}
              aria-invalid={Boolean(formErrors.address)}
              className={`mt-1.5 resize-y ${getInputClass(formErrors.address)}`}
            />
            {formErrors.address && (
              <p className="mt-1 text-xs font-medium text-red-600">{formErrors.address}</p>
            )}
          </div>
        </div>

        {/* Looking for */}
        <fieldset className="mt-6">
          <legend className="block text-sm font-semibold text-ink">
            Looking For <span className="text-red-500">*</span>
          </legend>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {PROGRAM_OPTIONS.map((option) => {
              const selected = formData.selectedOption === option.value;
              return (
                <label
                  key={option.id}
                  htmlFor={option.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold ring-1 transition-all duration-150 ${
                    selected
                      ? 'bg-sand text-ink shadow-sm ring-bronze-dark'
                      : 'bg-sand-cream/50 text-ink-muted ring-sand-border hover:bg-sand-light hover:text-ink'
                  }`}
                >
                  <input
                    id={option.id}
                    type="radio"
                    value={option.value}
                    name="selectedOption"
                    checked={selected}
                    onChange={() => handleOptionChange(option.value)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? 'border-forest' : 'border-bronze/60'
                    }`}
                  >
                    {selected && <span className="h-2 w-2 rounded-full bg-forest" />}
                  </span>
                  <span>{option.value}</span>
                </label>
              );
            })}
          </div>
          {formErrors.selectedOption && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{formErrors.selectedOption}</p>
          )}
        </fieldset>

        {/* Conditional academic details */}
        {renderConditionalFields()}

        {/* Submit */}
        <div className="mt-8">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bronze-dark px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all duration-200 hover:bg-forest-deep hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-forest disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm" aria-hidden="true" />
                Sending your inquiry...
              </>
            ) : (
              <>
                Send Inquiry
                <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          {statusMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-start gap-2.5 rounded-xl p-4 text-sm font-medium ring-1 ${
                statusMessage.type === 'success'
                  ? 'bg-forest/10 text-forest-deep ring-forest/30'
                  : 'bg-red-50 text-red-700 ring-red-200'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

Form.propTypes = {
  preselectedProgram: PropTypes.string,
};

Form.defaultProps = {
  preselectedProgram: '',
};

export default Form;
