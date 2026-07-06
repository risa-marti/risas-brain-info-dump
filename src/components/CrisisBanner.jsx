import { useState } from 'react'

export default function CrisisBanner() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-sm text-plum/60 underline underline-offset-2 hover:text-rose"
      >
        Need support right now?
      </button>
      {open && (
        <div className="fixed inset-0 bg-plum/40 flex items-end sm:items-center justify-center z-50" onClick={() => setOpen(false)}>
          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl p-6 max-w-md w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl display font-semibold">Support resources</h2>
            <p className="text-sm text-plum/70">If things feel unmanageable right now, these are here any time — not just when you log an urge.</p>
            <ul className="space-y-2 text-sm">
              <li><strong>UK — Samaritans:</strong> call 116 123 (free, 24/7)</li>
              <li><strong>UK — text SHOUT</strong> to 85258 (24/7 crisis text line)</li>
              <li><strong>US — 988 Suicide & Crisis Lifeline:</strong> call or text 988</li>
              <li><strong>Elsewhere:</strong> findahelpline.com lists local services by country</li>
            </ul>
            <button
              onClick={() => setOpen(false)}
              className="w-full mt-2 rounded-xl bg-rose text-white py-2 font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
