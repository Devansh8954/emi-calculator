import { useState } from 'react';
import './EMICalculator.css';

const EMICalculator = () => {
  const [inputs, setInputs] = useState({
    principal: '',
    interestRate: '',
    tenure: '',
    tenureUnit: 'years'
  });

  const [errors, setErrors] = useState({});
  const [results, setResults] = useState(null);

  const validateInputs = () => {
    const newErrors = {};

    if (!inputs.principal || inputs.principal.trim() === '') {
      newErrors.principal = 'Loan amount is required';
    } else if (isNaN(inputs.principal) || parseFloat(inputs.principal) <= 0) {
      newErrors.principal = 'Please enter a valid positive amount';
    } else if (parseFloat(inputs.principal) < 1000) {
      newErrors.principal = 'Minimum loan amount is ₹1,000';
    }

    if (!inputs.interestRate || inputs.interestRate.trim() === '') {
      newErrors.interestRate = 'Interest rate is required';
    } else if (isNaN(inputs.interestRate) || parseFloat(inputs.interestRate) <= 0) {
      newErrors.interestRate = 'Please enter a valid positive rate';
    } else if (parseFloat(inputs.interestRate) > 50) {
      newErrors.interestRate = 'Interest rate seems too high (max 50%)';
    }

    if (!inputs.tenure || inputs.tenure.trim() === '') {
      newErrors.tenure = 'Tenure is required';
    } else if (isNaN(inputs.tenure) || parseFloat(inputs.tenure) <= 0) {
      newErrors.tenure = 'Please enter a valid positive tenure';
    } else {
      const tenureInMonths = inputs.tenureUnit === 'years'
        ? parseFloat(inputs.tenure) * 12
        : parseFloat(inputs.tenure);
      if (tenureInMonths > 360) {
        newErrors.tenure = 'Maximum tenure is 30 years (360 months)';
      }
      if (tenureInMonths < 1) {
        newErrors.tenure = 'Minimum tenure is 1 month';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateEMI = () => {
    if (!validateInputs()) return;

    const principal = parseFloat(inputs.principal);
    const annualRate = parseFloat(inputs.interestRate);
    const tenureValue = parseFloat(inputs.tenure);

    // Convert to monthly rate and tenure in months
    const monthlyRate = annualRate / 12 / 100;
    const tenureInMonths = inputs.tenureUnit === 'years'
      ? tenureValue * 12
      : tenureValue;

    // EMI Formula: P * r * (1+r)^n / ((1+r)^n - 1)
    let emi;
    if (monthlyRate === 0) {
      emi = principal / tenureInMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, tenureInMonths);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - principal;

    setResults({
      emi: Math.round(emi * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      tenureInMonths,
      principal,
      annualRate
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleTenureUnitChange = (e) => {
    setInputs(prev => ({ ...prev, tenureUnit: e.target.value }));
    if (errors.tenure) {
      setErrors(prev => ({ ...prev, tenure: '' }));
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatCurrencyWithDecimals = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="emi-calculator">
      <div className="calculator-card">
        <header className="calculator-header">
          <h1>Loan EMI Calculator</h1>
          <p className="subtitle">Calculate your monthly EMI and total interest</p>
        </header>

        <form className="calculator-form" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label htmlFor="principal">Loan Amount (₹)</label>
            <input
              type="number"
              id="principal"
              name="principal"
              value={inputs.principal}
              onChange={handleInputChange}
              placeholder="Enter loan amount"
              min="1000"
              step="1000"
              className={errors.principal ? 'error' : ''}
              aria-describedby={errors.principal ? 'principal-error' : undefined}
              aria-invalid={errors.principal ? 'true' : 'false'}
            />
            {errors.principal && (
              <span id="principal-error" className="error-message" role="alert">
                {errors.principal}
              </span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="interestRate">Annual Interest Rate (%)</label>
            <input
              type="number"
              id="interestRate"
              name="interestRate"
              value={inputs.interestRate}
              onChange={handleInputChange}
              placeholder="Enter interest rate"
              min="0.1"
              max="50"
              step="0.1"
              className={errors.interestRate ? 'error' : ''}
              aria-describedby={errors.interestRate ? 'interestRate-error' : undefined}
              aria-invalid={errors.interestRate ? 'true' : 'false'}
            />
            {errors.interestRate && (
              <span id="interestRate-error" className="error-message" role="alert">
                {errors.interestRate}
              </span>
            )}
          </div>

          <div className="input-group">
            <label>Loan Tenure</label>
            <div className="tenure-inputs">
              <input
                type="number"
                id="tenure"
                name="tenure"
                value={inputs.tenure}
                onChange={handleInputChange}
                placeholder="Enter tenure"
                min="1"
                step="1"
                className={errors.tenure ? 'error' : ''}
                aria-describedby={errors.tenure ? 'tenure-error' : undefined}
                aria-invalid={errors.tenure ? 'true' : 'false'}
              />
              <select
                name="tenureUnit"
                value={inputs.tenureUnit}
                onChange={handleTenureUnitChange}
                className="tenure-unit-select"
                aria-label="Tenure unit"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
            {errors.tenure && (
              <span id="tenure-error" className="error-message" role="alert">
                {errors.tenure}
              </span>
            )}
          </div>

          <button
            type="button"
            className="calculate-btn"
            onClick={calculateEMI}
            aria-label="Calculate EMI"
          >
            Calculate EMI
          </button>
        </form>

        {results && (
          <div className="results-section" role="region" aria-label="EMI Calculation Results">
            <h2>Calculation Results</h2>

            <div className="results-grid">
              <div className="result-card highlight">
                <span className="result-label">Monthly EMI</span>
                <span className="result-value">{formatCurrencyWithDecimals(results.emi)}</span>
              </div>

              <div className="result-card">
                <span className="result-label">Principal Amount</span>
                <span className="result-value">{formatCurrency(results.principal)}</span>
              </div>

              <div className="result-card">
                <span className="result-label">Total Interest</span>
                <span className="result-value">{formatCurrencyWithDecimals(results.totalInterest)}</span>
              </div>

              <div className="result-card">
                <span className="result-label">Total Amount Payable</span>
                <span className="result-value">{formatCurrencyWithDecimals(results.totalAmount)}</span>
              </div>
            </div>

            <div className="summary">
              <p>
                <strong>Loan Summary:</strong> You will pay {formatCurrencyWithDecimals(results.emi)}
                per month for {results.tenureInMonths} months ({results.tenureInMonths / 12} years).
                Total interest payable: {formatCurrencyWithDecimals(results.totalInterest)}.
              </p>
            </div>

            <div className="breakdown">
              <h3>Payment Breakdown</h3>
              <div className="breakdown-bars">
                <div className="bar-container">
                  <div className="bar-label">
                    <span>Principal</span>
                    <span>{Math.round((results.principal / results.totalAmount) * 100)}%</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill principal-bar"
                      style={{ width: `${(results.principal / results.totalAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bar-container">
                  <div className="bar-label">
                    <span>Interest</span>
                    <span>{Math.round((results.totalInterest / results.totalAmount) * 100)}%</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill interest-bar"
                      style={{ width: `${(results.totalInterest / results.totalAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EMICalculator;