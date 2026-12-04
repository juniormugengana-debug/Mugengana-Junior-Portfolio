import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface MessageViewProps {
  initialSubject?: string;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const SENDER_ROLES = [
  'Employer or recruiter',
  'Potential client',
  'Student or learner',
  'Professional contact',
  'Other',
];

export const MessageView: React.FC<MessageViewProps> = ({
  initialSubject = '',
  onNavigate,
}) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [preparedBody, setPreparedBody] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const buildFormattedBody = () => {
    const roleText = senderRole || 'Not specified';
    return `From: ${senderName.trim()}
Sender email: ${senderEmail.trim()}
Role: ${roleText}

Message or idea:
${message.trim()}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = buildFormattedBody();
    setPreparedBody(formatted);

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim(),
    )}&body=${encodeURIComponent(formatted)}`;

    window.location.href = mailtoHref;
  };

  const handleCopyPrepared = async () => {
    const textToCopy = `To: ${PROFILE.email}\nSubject: ${subject.trim()}\n\n${
      preparedBody ?? buildFormattedBody()
    }`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  return (
    <section className="bg-[#fffef0] py-16 sm:py-24 min-h-[calc(100vh-140px)]">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52544a] hover:text-[#11120f] cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </button>
          <span aria-hidden="true" className="text-[#11120f]/25">
            ·
          </span>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-sm font-medium text-[#52544a] hover:text-[#11120f] hover:underline underline-offset-4 cursor-pointer min-h-[40px]"
          >
            Contact details
          </button>
        </div>

        <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
          Ideas, questions &amp; opportunities
        </p>

        <h1 className="font-display font-normal tracking-[-0.04em] text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.02] mt-3 mb-5 text-[#11120f] text-balance">
          Send me
          <br />a message.
        </h1>

        <p className="text-base sm:text-lg text-[#4e5047] max-w-[620px] leading-relaxed">
          Share an idea, feedback, question, or opportunity. The form asks who sent the
          message and how to reply.
        </p>

        {/* Clean all-around hairline border notice (no thick left accent border) */}
        <div className="mt-6 max-w-[720px] p-4 rounded-lg border border-[#11120f]/18 bg-[#f4f5dc] text-sm text-[#35362e]">
          <strong className="text-[#11120f]">Note:</strong> Submitting this form opens
          your email app with a prepared message addressed to{' '}
          <span className="font-medium text-[#11120f]">{PROFILE.email}</span>. You can
          also copy the formatted message directly.
        </div>

        <form onSubmit={handleSubmit} className="mt-8 max-w-[720px] space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="senderName"
                className="block text-sm font-semibold text-[#11120f] mb-1.5"
              >
                Your name *
              </label>
              <input
                id="senderName"
                type="text"
                autoComplete="name"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-[#b9bbaa] bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#11120f] placeholder:text-[#7c7e74] focus:outline-2 focus:outline-offset-2 focus:outline-[#555936]"
              />
            </div>

            <div>
              <label
                htmlFor="senderEmail"
                className="block text-sm font-semibold text-[#11120f] mb-1.5"
              >
                Your email address *
              </label>
              <input
                id="senderEmail"
                type="email"
                autoComplete="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[#b9bbaa] bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#11120f] placeholder:text-[#7c7e74] focus:outline-2 focus:outline-offset-2 focus:outline-[#555936]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="senderRole"
                className="block text-sm font-semibold text-[#11120f] mb-1.5"
              >
                Who are you? (optional)
              </label>
              <select
                id="senderRole"
                value={senderRole}
                onChange={(e) => setSenderRole(e.target.value)}
                className="w-full border border-[#b9bbaa] bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#11120f] focus:outline-2 focus:outline-offset-2 focus:outline-[#555936]"
              >
                <option value="">Choose one if relevant</option>
                {SENDER_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-[#11120f] mb-1.5"
              >
                Subject *
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What is your message about?"
                className="w-full border border-[#b9bbaa] bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#11120f] placeholder:text-[#7c7e74] focus:outline-2 focus:outline-offset-2 focus:outline-[#555936]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-[#11120f]"
              >
                Your message or idea *
              </label>
              <span className="font-mono-tabular text-xs text-[#52544a]">
                {message.length} chars
              </span>
            </div>
            <textarea
              id="message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your idea, feedback, question, or opportunity here..."
              className="w-full border border-[#b9bbaa] bg-white rounded-lg px-3.5 py-3 text-sm text-[#11120f] placeholder:text-[#7c7e74] resize-y min-h-[150px] focus:outline-2 focus:outline-offset-2 focus:outline-[#555936]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#eff7a8] text-[#11120f] border border-[#11120f]/18 rounded-full px-6 py-3 text-sm font-semibold hover:bg-[#e5f18b] transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Prepare email</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {senderName && senderEmail && subject && message && (
              <button
                type="button"
                onClick={handleCopyPrepared}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#11120f]/25 bg-white text-sm font-semibold text-[#11120f] hover:bg-[#f4f5dc] transition-colors cursor-pointer min-h-[44px]"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Message copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy formatted message</span>
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-xs text-[#52544a]">
            Do not include passwords, financial details, or other sensitive personal
            information.
          </p>
        </form>

        {preparedBody && (
          <div className="mt-8 max-w-[720px] p-5 rounded-lg border border-[#11120f]/18 bg-[#f4f5dc] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#11120f]">
                Prepared email preview
              </p>
              <button
                type="button"
                onClick={handleCopyPrepared}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#11120f]/20 bg-[#fffef0] text-xs font-semibold text-[#11120f] hover:bg-[#eff7a8] transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy all</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#35362e] bg-[#fffef0] p-4 rounded border border-[#11120f]/12">
              {`To: ${PROFILE.email}\nSubject: ${subject}\n\n${preparedBody}`}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};
