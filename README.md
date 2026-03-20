# Prompt Compiler

A web application for generating production-ready prompts for image style conversion workflows.

Upload an image, select a conversion direction, and receive a carefully structured prompt optimized for your target output format.

## Supported Conversion Modes

| Mode | Output Type | Prompt Family |
|------|------------|---------------|
| 3D → 2D | Clean 2D illustration | Standard Prompt |
| 2D → Pixel Art | Pixel art sprite | Pixel Labs Prompt |
| Pixel Art → 3D | Stylized 3D render | Standard Prompt |
| Pixel Art → 2D | 2D concept art | Standard Prompt |
| 3D → Pixel Art | Pixel art sprite | Pixel Labs Prompt |

## Getting Started

### Prerequisites

- Node.js 18+
- An AI Gateway API key (set as `AI_GATEWAY_API_KEY`)

### Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add your API key
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Vercel AI SDK
- Zod (schema validation)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `AI_GATEWAY_API_KEY` | API key for the Vercel AI Gateway |

## Architecture

The app acts as a **prompt compiler**: image + conversion mode → analyzed image → correct prompt family → final prompt.

- **Frontend**: Upload, preview, mode selection, settings, and result display
- **API Route** (`/api/generate-prompt`): Validates input, calls the vision model, returns structured JSON
- **System Prompt**: Strict rules for prompt generation based on mode and detected image content
- **Schema Validation**: Zod-enforced response shape ensures consistent output
