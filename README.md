# Timilehin Commerce

A responsive React e-commerce storefront for modern furniture, lighting and home accessories.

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
- Product search, category filtering and sorting
- Product quick view
- Shopping cart with quantity controls
- Wishlist with local storage persistence
- Multi-step checkout preview
- Newsletter form feedback
- AI shopping assistant interface

## TensorPass AI Connect Integration

I integrated the TensorPass AI Connect SDK into the project and attempted to connect an AI shopping assistant.

During testing, wallet connection and Gemini authentication succeeded. However, chat completion requests returned HTTP 503 provider errors, preventing me from verifying successful AI responses.

I documented my observations and submitted a related feature request to the TensorPass AI Connect repository:

[Issue #1623 – Improve error feedback and recovery guidance for AI provider failures](https://github.com/tensorpass/aiconnect/issues/1623)

## Run Locally

```bash
npm install
```

Create a `.env` file in the project root and configure your TensorPass site key:

```env
REACT_APP_TENSORPASS_SITE_KEY=your_site_key
```

Then run:

```bash
npm start
```

## Production Build

```bash
npm run build
```

The production files are created in the `build` folder.

## Project Status

The storefront interface and shopping features have been developed. The AI assistant integration remains experimental because successful AI chat responses could not be verified during testing.