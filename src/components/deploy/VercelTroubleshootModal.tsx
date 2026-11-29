import React, { useState } from 'react';
import { X, CheckCircle2, AlertTriangle, Terminal, GitBranch, FolderGit2, ShieldCheck, Copy, Check, ExternalLink } from 'lucide-react';

interface VercelTroubleshootModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VercelTroubleshootModal: React.FC<VercelTroubleshootModalProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl text-stone-200">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900/95 backdrop-blur border-b border-stone-800 p-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Vercel & GitHub Auto-Deployment Troubleshooting Guide
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  Fix Auto-Sync
                </span>
              </h2>
              <p className="text-xs text-stone-400">
                Diagnose why GitHub pushes aren&apos;t automatically triggering Vercel deployments
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-xs">
          {/* Summary Box */}
          <div className="bg-orange-950/30 border border-orange-500/40 p-4 rounded-2xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-orange-300">
                Why does Vercel sometimes miss GitHub push events?
              </h4>
              <p className="text-stone-300 mt-1 leading-relaxed text-[11px]">
                Even if your repository is connected, Vercel will ignore pushes if the <strong>Root Directory</strong> is misconfigured, an <strong>Ignored Build Step</strong> script is returning exit code 0 (skipping builds), or commits are being made to a branch other than your Vercel Production branch.
              </p>
            </div>
          </div>

          {/* Step 1: Root Directory Settings */}
          <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <FolderGit2 className="w-4 h-4 text-amber-400" />
              <span>1. Check &quot;Root Directory&quot; Configuration</span>
            </div>
            <p className="text-stone-300 leading-relaxed text-[11px]">
              If your app source files are located inside a subfolder or if Vercel is looking at the repository root while your Vite React app is elsewhere, Vercel won&apos;t detect changes correctly.
            </p>
            <div className="bg-stone-900 p-3 rounded-xl border border-stone-700 space-y-2">
              <strong className="text-amber-300 block">How to fix in Vercel Dashboard:</strong>
              <ol className="list-decimal list-inside space-y-1 text-stone-300 pl-1">
                <li>Go to your Vercel Project &gt; <strong>Settings</strong> &gt; <strong>General</strong>.</li>
                <li>Locate the <strong>Root Directory</strong> setting.</li>
                <li>If your project files are in the repository root, leave it empty (<code className="text-amber-300 font-mono">./</code>). If they are in a subfolder, specify the exact path.</li>
                <li>Click <strong>Save</strong>.</li>
              </ol>
            </div>
          </div>

          {/* Step 2: Ignored Build Step */}
          <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>2. Check &quot;Ignored Build Step&quot; Settings</span>
            </div>
            <p className="text-stone-300 leading-relaxed text-[11px]">
              Vercel allows custom shell commands to decide whether to build a commit. If this script evaluates to false or checks for specific directories that don&apos;t match your git commits, Vercel silently skips deploying.
            </p>
            <div className="bg-stone-900 p-3 rounded-xl border border-stone-700 space-y-2">
              <strong className="text-emerald-300 block">How to check in Vercel Dashboard:</strong>
              <ol className="list-decimal list-inside space-y-1 text-stone-300 pl-1">
                <li>Go to Vercel Project &gt; <strong>Settings</strong> &gt; <strong>Git</strong>.</li>
                <li>Scroll down to <strong>Ignored Build Step</strong>.</li>
                <li>Ensure it is set to <strong>Don&apos;t use an Ignored Build Step</strong> (or clear any custom bash script that might be accidentally filtering out your file changes).</li>
                <li>Click <strong>Save</strong>.</li>
              </ol>
            </div>
          </div>

          {/* Step 3: Production Branch Mismatch */}
          <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <GitBranch className="w-4 h-4 text-blue-400" />
              <span>3. Verify Production Branch &amp; Webhook Permissions</span>
            </div>
            <p className="text-stone-300 leading-relaxed text-[11px]">
              Vercel might be listening only to <code className="text-amber-300 font-mono">main</code>, while you are pushing code to <code className="text-amber-300 font-mono">master</code> or a custom feature branch.
            </p>
            <div className="bg-stone-900 p-3 rounded-xl border border-stone-700 space-y-2">
              <strong className="text-blue-300 block">Verification Steps:</strong>
              <ol className="list-decimal list-inside space-y-1 text-stone-300 pl-1">
                <li>Go to Vercel Project &gt; <strong>Settings</strong> &gt; <strong>Git</strong> &gt; <strong>Production Branch</strong>.</li>
                <li>Confirm it matches your active branch name on GitHub.</li>
                <li>If needed, go to your GitHub Repository &gt; <strong>Settings</strong> &gt; <strong>Webhooks</strong> / <strong>GitHub Apps</strong> to verify Vercel has active permissions to receive <code className="text-stone-300 font-mono">push</code> events.</li>
              </ol>
            </div>
          </div>

          {/* Quick Fix Button */}
          <div className="p-4 bg-stone-950 rounded-2xl border border-stone-800 flex items-center justify-between gap-3">
            <div>
              <span className="text-white font-bold block">Need to test a manual deployment right now?</span>
              <span className="text-stone-400 text-[11px]">You can trigger a rebuild instantly from your Vercel Dashboard deployments tab.</span>
            </div>
            <a
              href="https://vercel.com/dashboard"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold rounded-xl flex items-center gap-1.5 transition shrink-0 shadow-md"
            >
              <span>Open Vercel Dashboard</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-white font-bold rounded-xl transition cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
