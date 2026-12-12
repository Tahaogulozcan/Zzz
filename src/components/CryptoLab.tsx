import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, RotateCcw } from 'lucide-react';

type CipherMode = 'base64' | 'hex' | 'binary' | 'rot13';
type Direction = 'encode' | 'decode';

const CIPHER_OPTIONS: { id: CipherMode; label: string }[] = [
  { id: 'base64', label: 'Base64' },
  { id: 'hex', label: 'Hexadecimal' },
  { id: 'binary', label: 'Binary (0/1)' },
  { id: 'rot13', label: 'ROT13' },
];

const SAMPLE_TEXT = '2019 dan beri karanlik agdayiz - @q1wyn / @xantivac / @misukiyan';

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeUtf8Base64(text: string): string {
  const binary = atob(text.trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeHex(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(' ');
}

function decodeHex(text: string): string {
  const cleaned = text.replace(/[^0-9a-fA-F]/g, '');
  if (cleaned.length === 0 || cleaned.length % 2 !== 0) {
    throw new Error('Geçersiz Hex formatı');
  }
  const bytes = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < cleaned.length; i += 2) {
    bytes[i / 2] = parseInt(cleaned.slice(i, i + 2), 16);
  }
  return new TextDecoder().decode(bytes);
}

function encodeBinary(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return Array.from(bytes)
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
}

function decodeBinary(text: string): string {
  const tokens = text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0 || tokens.some((t) => !/^[01]{8}$/.test(t))) {
    throw new Error('Her bayt 8 bit (0 ve 1) olmalıdır');
  }
  const bytes = Uint8Array.from(tokens, (t) => parseInt(t, 2));
  return new TextDecoder().decode(bytes);
}

function applyRot13(text: string): string {
  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export function CryptoLab() {
  const [mode, setMode] = useState<CipherMode>('base64');
  const [direction, setDirection] = useState<Direction>('encode');
  const [input, setInput] = useState(SAMPLE_TEXT);
  const [copied, setCopied] = useState(false);

  const { output, error } = useMemo(() => {
    if (!input.trim()) {
      return { output: '', error: null };
    }
    try {
      if (mode === 'base64') {
        return {
          output: direction === 'encode' ? encodeUtf8Base64(input) : decodeUtf8Base64(input),
          error: null,
        };
      }
      if (mode === 'hex') {
        return {
          output: direction === 'encode' ? encodeHex(input) : decodeHex(input),
          error: null,
        };
      }
      if (mode === 'binary') {
        return {
          output: direction === 'encode' ? encodeBinary(input) : decodeBinary(input),
          error: null,
        };
      }
      return { output: applyRot13(input), error: null };
    } catch {
      return {
        output: '',
        error: 'Girilen metin seçili formatta çözülemedi. Kodlama türünü veya girişi kontrol et.',
      };
    }
  }, [input, mode, direction]);

  const handleSwap = () => {
    if (output && !error) {
      setInput(output);
    }
    setDirection((prev) => (prev === 'encode' ? 'decode' : 'encode'));
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = output;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-800/90 bg-[#0a0a0c] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 border-b border-zinc-900 pb-6 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-white">
            Kripto Kodlayıcı ve Çözücü
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Mesajlarını tarayıcı içinde anlık olarak Base64, Hex, Binary veya ROT13 formatına
            çevir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Kodlama formatı"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1"
          >
            {CIPHER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                  mode === opt.id
                    ? 'bg-rose-600 text-white'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-rose-400" />
            <span>{direction === 'encode' ? 'Şifrele' : 'Çöz'}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Input */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="crypto-input" className="text-xs font-medium text-zinc-400">
              {direction === 'encode' ? 'Düz Metin Girişi' : 'Şifreli Metin Girişi'}
            </label>
            <button
              type="button"
              onClick={() => {
                setDirection('encode');
                setInput(SAMPLE_TEXT);
              }}
              className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Örneği Yükle</span>
            </button>
          </div>
          <textarea
            id="crypto-input"
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Kodlamak veya çözmek istediğin metni buraya yaz..."
            className="w-full flex-1 resize-none rounded-lg border border-zinc-800 bg-[#050505] p-4 font-mono text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-rose-500/70 focus:outline-none"
          />
        </div>

        {/* Output */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">
              {direction === 'encode' ? 'Kodlanmış Çıktı' : 'Çözülmüş Metin'}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Çıktıyı Kopyala</span>
                </>
              )}
            </button>
          </div>
          <div className="min-h-[144px] flex-1 overflow-auto rounded-lg border border-zinc-800 bg-[#050505] p-4 font-mono text-sm leading-relaxed break-all">
            {error ? (
              <p className="text-rose-400">{error}</p>
            ) : output ? (
              <p className="text-emerald-300">{output}</p>
            ) : (
              <p className="text-zinc-600">Çıktı burada görünecek.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
