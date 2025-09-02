import React, { useState } from 'react';

const GeneratorPage = () => {
  const [idea, setIdea] = useState("");
  const [sitemap, setSitemap] = useState([]); 
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
            "HTTP-Referer": "http://localhost:5173/",
            "X-Title": "AI Sitemap Builder",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "anthropic/claude-3-haiku:beta",
            messages: [
              {
                role: "user",
                content: `Generate a React project folder structure as a valid JSON object for the following idea: "${idea}"

                        ⚡ Output Rules:
                        1. Return ONLY valid JSON, no explanations, no comments.
                        2. Folders must be JSON objects with their name as the key, and their contents as an array of files/folders.
                        3. Files must be plain strings inside the array.
                        4. Do NOT use the words "folder" or "file" as keys.

                        ✅ Example:
                        {
                        "src": [
                            { "components": ["Header.jsx", "Footer.jsx"] },
                            { "pages": ["Home.jsx", "About.jsx"] }
                        ],
                        "public": ["index.html", "favicon.ico"],`        
              },
            ],
          }),
        }
      );

      const data = await response.json();
      const text = data?.choices?.[0]?.message?.content?.trim() || "";

      try {
        const parsed = JSON.parse(text);

        console.log("AI Sitemap:", JSON.stringify(parsed, null, 2)); // Debug log

        if (Array.isArray(parsed)) {
          setSitemap(parsed);
        } else {
          setSitemap([parsed]);
        }
      } catch (err) {
        console.error("JSON Parse Error:", err);
        alert("Couldn't parse AI response.");
        setSitemap([]);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
      setIdea("");
    }
  };

  const renderTree = (node, depth = 0) => {
    if (node == null) return null; // ✅ Skip null/undefined safely

    if (typeof node === "string") {
      return (
        <div key={node} className={`pl-${depth * 4} flex items-center gap-2 flex-wrap`}>
          <span>📄</span>
          <span className='text-green-200'>{node}</span>
        </div>
      );
    }

    if (typeof node === "object" && !Array.isArray(node)) {
      return Object.entries(node).map(([folder, children], i) => {
        const childArray = Array.isArray(children) ? children : [children];

        return (
          <div key={folder + i} className={`pl-${depth * 4} border border-white/20 ml-2 p-1`}>
            <div className="flex items-center gap-2 my-1">
              <span>📂</span>
              <span className="font-semibold">{folder}</span>
            </div>
            <div className="ml-4">
              {childArray.map((child, index) => (
                <div key={index}>{renderTree(child, depth + 1)}</div>
              ))}
            </div>
          </div>
        );
      });
    }

    // If node is something unexpected, just ignore it
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#15162C] to-[#0F0C29] text-white text-center p-6">
      <h2 className="text-3xl font-bold mb-4">🧠 Describe your app</h2>

      <textarea
        value={idea}
        placeholder="E.g A Travel booking website with user dashboard"
        onChange={(e) => setIdea(e.target.value)}
        className="w-full max-w-2xl p-4 rounded border border-white/20 bg-white/20 mb-4"
      />

      <div>
        <button
          className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full"
          onClick={generate}
          disabled={loading}
        >
          {loading ? "Generating...🙈" : "Generate sitemap 🙉"}
        </button>
      </div>

      <div className="mt-10 max-w-2xl mx-auto flex items-center flex-col">
        <h3>📦 Generated Sitemap</h3>
        <ul className="list-disc list-inside text-white/90 mt-3">
          {sitemap.length > 0 ? (
            sitemap.map((node, i) => (
              <div key={i}>{renderTree(node)}</div>
            ))
          ) : (
            <p className="text-white/60 mt-2">No sitemap generated yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default GeneratorPage;
