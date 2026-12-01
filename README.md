# DiveSea: NFT Marketplace

A responsive NFT marketplace page built on the public CoinGecko API.

## Stack

- **React 19**: UI library
- **TypeScript**: static typing
- **Redux Toolkit**: state management
- **SCSS Modules**: styles with modules
- **Framer Motion**: animations
- **Vite**: bundler
- **Axios**: HTTP client

## Features

- Responsive layout (desktop / tablet / mobile)
- NFT card slider with drag and swipe
- CoinGecko API integration for the NFT list
- Smooth animations with Framer Motion
- Countdown timer on auction cards
- Random bids and auction end times

## Getting started

### Local development

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build the project
npm run build

# Preview the production build
npm run preview
```

### With Docker

```bash
# Build the image
docker build -t nft-marketplace .

# Run the container
docker run -p 80:80 nft-marketplace
```

The app is then available at:
- Local development: http://localhost:5173
- Docker: http://localhost

## API

The project uses the public CoinGecko API:
- Endpoint: `https://api.coingecko.com/api/v3/nfts/list`
- It uses the `name` field from the response
- Images and bid data are generated on the client

## Design

Based on the DiveSea NFT Marketplace mock-up:
- Light colour scheme (#F8F8F8 background)
- Fonts: Poppins, Inter, Public Sans, Outfit
- Cards with shadows and hover animations
- Gradient blur effects on images

## Author

Evgeny Nekrasov
