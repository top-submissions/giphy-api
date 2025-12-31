# Giphy GIF Fetcher

A web application that fetches and displays GIFs from the Giphy API. Built as part of The Odin Project's "Working with APIs" lesson.

## 🚀 Features

- **Search Functionality**: Search for GIFs using any search term
- **Fetch Button**: Get new GIFs without refreshing the page
- **Error Handling**: Comprehensive error handling for network issues and invalid responses
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, gradient-based interface with smooth animations

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- **Giphy API Key** - Get one free at [Giphy Developers](https://developers.giphy.com/)

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/giphy-gif-fetcher.git
cd giphy-gif-fetcher
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Add Your Giphy API Key

Open `src/modules/apiLogic.js` and replace `YOUR_GIPHY_API_KEY_HERE` with your actual Giphy API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

**Important**: For production projects, never commit API keys to version control. Use environment variables instead.

### 4. Start Development Server

```bash
npm run dev
```

The application will open at `http://localhost:8080`

### 5. Build for Production

```bash
npm run build
```

Production-optimized files will be in the `dist/` directory.

## 🎯 How It Works

The application demonstrates key concepts from The Odin Project's API lesson:

1. **Fetch API**: Uses modern `fetch()` to make HTTP requests
2. **Promises**: Handles asynchronous operations with async/await
3. **Error Handling**:
   - Uses `.catch()` for network errors
   - Manually checks `response.ok` for HTTP errors (404, 500, etc.)
   - Validates API response data
4. **DOM Manipulation**: Updates the page without refreshing

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run lint` - Check code for errors
- `npm run lint:fix` - Auto-fix linting issues
- `npm run format` - Format code with Prettier
- `npm run deploy` - Deploy to GitHub Pages

## 🌐 Deployment

### GitHub Pages

1. Update repository URLs in `package.json`
2. Run: `npm run deploy`

## 🔑 API Key Security Note

**For Learning Projects**:

- It's acceptable to use API keys in frontend code for free services like Giphy
- Client-side keys are considered public knowledge

**For Production Projects**:

- Never expose paid or sensitive API keys in frontend code
- Use environment variables and backend proxies
- The Odin Project covers backend security in later lessons

## 🙏 Acknowledgments

- [The Odin Project](https://www.theodinproject.com/) for the excellent curriculum
- [Giphy](https://giphy.com/) for providing the free API
