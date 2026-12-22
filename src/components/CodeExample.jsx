import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import { Check, Code2, Copy } from 'lucide-react';
import { useState } from 'react';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);

export default function CodeExample({ code, name = 'JavaScript', allowCopy = true }) {
  const [copyStatus, setCopyStatus] = useState('');
  const highlighted = hljs.highlight(code, { language: 'javascript', ignoreIllegals: true }).value;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable');
    }
  }

  return (
    <div className="code-example">
      <div className="code-head">
        <span><Code2 size={16} /> {name}</span>
        {allowCopy && <button type="button" onClick={copyCode} className="copy-button">{copyStatus === 'Copied' ? <Check size={14} /> : <Copy size={14} />} <span aria-live="polite">{copyStatus || 'Copy code'}</span></button>}
      </div>
      <pre tabIndex={0} aria-label={`${name} code`}><code dangerouslySetInnerHTML={{ __html: highlighted }} /></pre>
    </div>
  );
}