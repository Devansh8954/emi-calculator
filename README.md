# Loan EMI Calculator

A modern, accessible React web component for calculating loan EMIs (Equated Monthly Installments) with input validation and visual payment breakdown.

## Features

- **Input Fields**: Loan amount, annual interest rate, and tenure (years/months)
- **Real-time Validation**: Instant feedback with clear error messages
- **Accurate Calculations**: Uses standard EMI formula with monthly compounding
- **Results Display**: Monthly EMI, total interest, total amount payable
- **Visual Breakdown**: Color-coded bar chart showing principal vs interest ratio
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Accessibility**: WCAG AA compliant with proper ARIA labels, keyboard navigation, and color contrast
- **Dark Mode Support**: Automatically adapts to system preference

## EMI Formula

```
EMI = P × r × (1+r)^n / ((1+r)^n - 1)
```

Where:
- P = Principal loan amount
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Number of monthly installments

## Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd emi-calculator

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

The calculator accepts:
- **Loan Amount**: Minimum ₹1,000
- **Interest Rate**: 0.1% to 50% per annum
- **Tenure**: 1 month to 30 years (360 months)

Enter values and click "Calculate EMI" to see results.

## Project Structure

```
emi-calculator/
├── src/
│   ├── components/
│   │   ├── EMICalculator.jsx    # Main calculator component
│   │   └── EMICalculator.css    # Component styles
│   ├── App.jsx                  # App entry point
│   ├── App.css                  # App-level styles
│   ├── index.css                # Global styles
│   └── main.jsx                 # React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Vanilla CSS** - No external CSS frameworks (lightweight)

## Accessibility Features

- Semantic HTML structure
- ARIA labels and descriptions
- Error messages linked via `aria-describedby`
- Focus management and visible focus states
- Sufficient color contrast ratios
- Reduced motion support
- High contrast mode support
- Keyboard navigable

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for personal or commercial projects.