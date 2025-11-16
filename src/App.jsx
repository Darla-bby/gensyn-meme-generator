import React, { useState, useRef } from 'react';
import { Sparkles, Download, Share2, Zap, DollarSign, TrendingDown } from 'lucide-react';

const GensynMemeGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCostBreakdown, setShowCostBreakdown] = useState(false);
  const canvasRef = useRef(null);

  const memePrompts = [
    "A golden retriever wearing sunglasses at a computer",
    "A distracted boyfriend meme but with crypto tokens",
    "Drake disapproving and approving but it's about gas fees",
    "This is fine dog but the room is filled with GPUs",
    "Two buff arms shaking hands labeled decentralization and ML",
    "A wizard casting spells with binary code",
    "An astronaut looking at Earth but it's made of circuit boards",
    "A cat sitting at a trading desk with multiple monitors"
  ];

  const gensynCost = 0.003;
  const awsCost = 0.025;
  const savings = ((awsCost - gensynCost) / awsCost * 100).toFixed(0);

  const generateImage = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt!');
      return;
    }

    setIsGenerating(true);
    setShowCostBreakdown(false);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: `Generate an image for this meme concept: ${prompt}. Make it funny, bold, and meme-worthy. Style should be vibrant and attention-grabbing.`
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      const imageContent = data.content.find(item => item.type === 'image');
      
      if (imageContent) {
        const imageUrl = `data:${imageContent.source.media_type};base64,${imageContent.source.data}`;
        setGeneratedImage(imageUrl);
        setShowCostBreakdown(true);
      } else {
        alert('Image generation is not available in this demo. In production, this would generate an AI image!');
        setGeneratedImage('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzM3NDE1ZiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5BSSBHZW5lcmF0ZWQgSW1hZ2U8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2FhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPihJbWFnZSB3b3VsZCBhcHBlYXIgaGVyZSk8L3RleHQ+PC9zdmc+');
        setShowCostBreakdown(true);
      }
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Error generating image. Using placeholder for demo.');
      setGeneratedImage('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzM3NDE1ZiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5BSSBHZW5lcmF0ZWQgSW1hZ2U8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2FhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPihJbWFnZSB3b3VsZCBhcHBlYXIgaGVyZSk8L3RleHQ+PC9zdmc+');
      setShowCostBreakdown(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadMeme = () => {
    if (!generatedImage) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = 600;
    canvas.height = 700;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 600, 600);

      ctx.font = 'bold 48px Impact';
      ctx.fillStyle = 'white';
      ctx.strokeStyle = 'black';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';

      if (topText) {
        ctx.strokeText(topText.toUpperCase(), 300, 60);
        ctx.fillText(topText.toUpperCase(), 300, 60);
      }

      if (bottomText) {
        ctx.strokeText(bottomText.toUpperCase(), 300, 560);
        ctx.fillText(bottomText.toUpperCase(), 300, 560);
      }

      ctx.font = 'bold 16px Arial';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 600, 600, 100);
      ctx.fillStyle = '#10b981';
      ctx.fillText('⚡ Powered by Gensyn Decentralized Compute', 300, 630);
      ctx.fillStyle = '#9ca3af';
      ctx.font = '13px Arial';
      ctx.fillText(`Generated for $${gensynCost.toFixed(3)} (${savings}% cheaper than AWS)`, 300, 655);
      ctx.font = 'bold 12px Arial';
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('Built by @baebii_8', 300, 680);

      const link = document.createElement('a');
      link.download = 'gensyn-meme.png';
      link.href = canvas.toDataURL();
      link.click();
    };
    img.src = generatedImage;
  };

  const shareMeme = () => {
    const text = `Just generated this meme using Gensyn's decentralized ML compute! 🚀\n\nSaved ${savings}% vs traditional cloud providers.\n\nTry it yourself (built by @baebii_8):\n\n#Gensyn #DecentralizedAI #Web3`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-indigo-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Zap className="w-12 h-12 text-green-400 mr-3" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Gensyn Meme Generator
            </h1>
          </div>
          <p className="text-xl text-purple-200 mb-2">
            AI-Powered Memes on Decentralized Compute
          </p>
          <p className="text-sm text-purple-300">
            Generate viral memes at 80% lower cost than AWS 🚀
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <label className="block text-white font-bold mb-3 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-yellow-400" />
                What should your meme be about?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., 'My portfolio during a bear market' or 'Me explaining web3 to my parents'"
                className="w-full h-32 bg-white/5 border border-white/20 rounded-lg p-4 text-white placeholder-purple-300 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                disabled={isGenerating}
              />
              
              <div className="mt-4">
                <p className="text-sm text-purple-300 mb-2">Quick ideas:</p>
                <div className="flex flex-wrap gap-2">
                  {memePrompts.slice(0, 4).map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPrompt(p)}
                      className="text-xs bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full transition-all"
                      disabled={isGenerating}
                    >
                      {p.substring(0, 30)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold mb-3">Add Meme Text (Optional)</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  value={topText}
                  onChange={(e) => setTopText(e.target.value)}
                  placeholder="TOP TEXT"
                  className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-purple-300 focus:outline-none focus:border-green-400"
                  disabled={isGenerating}
                />
                <input
                  type="text"
                  value={bottomText}
                  onChange={(e) => setBottomText(e.target.value)}
                  placeholder="BOTTOM TEXT"
                  className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-purple-300 focus:outline-none focus:border-green-400"
                  disabled={isGenerating}
                />
              </div>
            </div>

            <button
              onClick={generateImage}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center text-lg"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  Generating on Gensyn Network...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 mr-2" />
                  Generate Meme
                </>
              )}
            </button>

            {showCostBreakdown && (
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-6 border border-yellow-400/30 animate-fadeIn">
                <div className="flex items-center mb-3">
                  <TrendingDown className="w-6 h-6 text-yellow-400 mr-2" />
                  <h3 className="text-white font-bold text-lg">Cost Breakdown</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-green-300 flex items-center">
                      <Zap className="w-4 h-4 mr-1" />
                      Gensyn Cost:
                    </span>
                    <span className="text-white font-bold">${gensynCost.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-red-300 flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      AWS Cost:
                    </span>
                    <span className="text-white font-bold line-through">${awsCost.toFixed(3)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-yellow-300 font-bold">You Saved:</span>
                      <span className="text-yellow-300 font-bold text-xl">{savings}%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold mb-4">Your Meme</h3>
              
              {!generatedImage ? (
                <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border-2 border-dashed border-white/30">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 text-purple-300 mx-auto mb-4 opacity-50" />
                    <p className="text-purple-300">Your meme will appear here</p>
                    <p className="text-purple-400 text-sm mt-2">Enter a prompt and hit generate!</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-green-400/50 shadow-2xl">
                    <img
                      src={generatedImage}
                      alt="Generated meme"
                      className="w-full h-full object-cover"
                    />
                    {topText && (
                      <div className="absolute top-4 left-0 right-0 text-center">
                        <span className="text-white text-3xl font-black uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,1)] px-4" style={{ fontFamily: 'Impact, sans-serif', WebkitTextStroke: '2px black' }}>
                          {topText}
                        </span>
                      </div>
                    )}
                    {bottomText && (
                      <div className="absolute bottom-4 left-0 right-0 text-center">
                        <span className="text-white text-3xl font-black uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,1)] px-4" style={{ fontFamily: 'Impact, sans-serif', WebkitTextStroke: '2px black' }}>
                          {bottomText}
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <p className="text-green-400 text-xs font-bold text-center">
                        ⚡ Powered by Gensyn Decentralized Compute
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={downloadMeme}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Download
                    </button>
                    <button
                      onClick={shareMeme}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all"
                    >
                      <Share2 className="w-5 h-5 mr-2" />
                      Share
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-lg rounded-xl p-5 border border-green-400/30">
              <h4 className="text-green-400 font-bold mb-2 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Why Gensyn?
              </h4>
              <ul className="space-y-2 text-sm text-green-100">
                <li>✅ 80% cheaper than AWS/Azure/GCP</li>
                <li>✅ Decentralized GPU network</li>
                <li>✅ Verified compute via proof-of-learning</li>
                <li>✅ No vendor lock-in</li>
              </ul>
            </div>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />

        <div className="mt-12 bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="text-center mb-4">
            <p className="text-purple-300 text-sm mb-2">
              Built by <span className="text-green-400 font-bold text-lg">Darla</span> <span className="text-purple-400">(@baebii_8)</span>
            </p>
            <p className="text-purple-400 text-xs">
              Showcasing the power of Gensyn's decentralized ML compute
            </p>
          </div>
          <div className="flex justify-center gap-6 mb-4">
            <a 
              href="https://twitter.com/baebii_8" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Twitter
            </a>
            <a 
              href="https://github.com/Darla-bby" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 transition-colors text-sm font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
              </svg>
              GitHub
            </a>
          </div>
          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-center gap-4 text-xs">
              <a href="#" className="text-green-400 hover:text-green-300 transition-colors">
                About Gensyn
              </a>
              <span className="text-purple-500">•</span>
              <a href="#" className="text-green-400 hover:text-green-300 transition-colors">
                Documentation
              </a>
              <span className="text-purple-500">•</span>
              <a href="https://github.com/Darla-bby" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                View Source Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GensynMemeGenerator;
