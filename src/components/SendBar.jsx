import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { site } from '../config/site';
import { copyText } from '../lib/prompt';
import { useStore } from '../lib/store';
import { useToast } from '../lib/toast';

const primary = site.primaryAI;

// Default action: copy the prompt for the organization's primary AI tool (UnifiedAI),
// and open it if a URL is configured. The hub lives inside UnifiedAI, so no outside tools are offered.
export default function SendBar({ text, id, kind = 'prompt', title }) {
  const [copied, setCopied] = useState(false);
  const { logUse } = useStore();
  const toast = useToast();
  const log = (action) => id && logUse({ id, kind, title, text, action });

  const onPrimary = async () => {
    const ok = await copyText(text);
    if (!ok) return toast('Copy failed. Select the text and copy it manually.');
    setCopied(true);
    log(`Copied for ${primary.name}`);
    toast(`Copied. Paste it into ${primary.name}.`);
    if (primary.url) window.open(primary.url, '_blank', 'noopener,noreferrer');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-3">
      <button type="button" onClick={onPrimary} className="btn-primary w-full py-3 text-base sm:w-auto sm:px-6">
        {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
        {copied ? `Copied for ${primary.name}` : `Copy prompt into ${primary.name}`}
        {primary.url && !copied && <ExternalLink size={15} aria-hidden className="opacity-80" />}
      </button>
    </div>
  );
}
