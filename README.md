# Timilehin Commerce

A responsive React storefront for modern furniture, lighting and home accessories.

## Project Overview

Timilehin Commerce is a demonstration e-commerce storefront designed to provide a clean and intuitive online shopping experience. It combines product discovery and shopping interfaces with an experimental AI shopping assistant using the TensorPass AI Connect SDK.

## Technology Stack

- React 18
- JavaScript
- CSS
- TensorPass AI Connect SDK
- Gemini AI Wallet integration

## Features

- Responsive navigation
- Product search, category filters and sorting
- Product quick view
- Shopping cart with quantity controls
- Wishlist with local storage persistence
- Multi-step checkout preview
- Newsletter form feedback
- AI shopping assistant interface

## AI Integration and Testing

TensorPass AI Connect was integrated into the project to explore AI-powered shopping assistance.

During testing:
- AI Wallet connection was established.
- Gemini account authentication was completed.
- Chat completion requests returned HTTP 503 errors, including `provider_down` and `plan_unavailable`.
- Successful AI response generation could not be verified.

The integration remains a work in progress.

The provider error and proposed improvements were documented in the TensorPass repository:

[Issue #1623 – Improve error feedback and recovery guidance for AI provider failures](https://github.com/tensorpass/aiconnect/issues/1623)

## Run Locally

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
REACT_APP_TENSORPASS_SITE_KEY=your_site_key
```

4. Start the development server:

```bash
npm start
```

5. Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

The production files are created in the `build` folder.

## Project Status

The storefront and shopping interface have been developed. The TensorPass AI Connect integration has been attempted and tested, but AI chat functionality remains unverified because of the provider errors described above.

This is a demonstration project. The checkout is a preview and does not process real payments.