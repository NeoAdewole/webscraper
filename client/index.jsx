import React, { useState } from 'react';
import ReactDOM from 'react-dom';

function ScraperApp() {
    const [url, setUrl] = useState("");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleScrape = async () => {
        setError("");
        setResult("");
        if (!/^https?:\/\//i.test(url.trim())) {
            setError("Invalid URL. Must start with http:// or https://");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch('/scrape', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: url.trim() })
            });
            if (!response.ok) {
                let msg = 'Failed to scrape the page.';
                try {
                    const data = await response.json();
                    if (data.error) msg += ' Server error: ' + data.error;
                } catch {}
                msg += ` (HTTP ${response.status})`;
                setError(msg);
                setLoading(false);
                return;
            }
            const data = await response.json();
            setResult(data.html);
        } catch (err) {
            setError('Failed to scrape the page.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ margin: '30px' }}>
            <h1>This is the Front End</h1>
            <input
                type="text"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="Enter target web page URL"
                style={{ width: 300 }}
            />
            <button onClick={handleScrape} disabled={loading} style={{ marginLeft: 8 }}>
                {loading ? 'Scraping...' : 'Scrape'}
            </button>
            <div style={{ marginTop: 20 }}>
                {error && <span style={{ color: 'red' }}>{error}</span>}
                {result && <pre>{result}</pre>}
            </div>
        </div>
    );
}

ReactDOM.render(<ScraperApp />, document.getElementById('root'));