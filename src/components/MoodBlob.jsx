// The one deliberately expressive element in the app. Rather than a generic
// gradient hero, the blob's colour and gentle motion respond to the most
// recent mood score (0-20, 10 = baseline) so the dashboard opens with an
// at-a-glance feel for "where things are" before any numbers are read.
export default function MoodBlob({ mood = 10, size = 140 }) {
  const colour = moodToColour(mood)
  return (
    <div
      className="rounded-blob animate-pulse-slow"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 35% 30%, ${colour.light}, ${colour.deep})`,
        boxShadow: `0 12px 40px -12px ${colour.deep}88`
      }}
      aria-hidden="true"
    />
  )
}

function moodToColour(mood) {
  if (mood >= 15) return { light: '#FFD3E6', deep: '#FF6FA5' } // bright, warm pink
  if (mood >= 11) return { light: '#FFE3EE', deep: '#FFB4CE' } // soft warm pink
  if (mood >= 8) return { light: '#F3D6E6', deep: '#C9A8C4' } // baseline lavender-pink
  if (mood >= 4) return { light: '#D9CDE8', deep: '#8B7BA8' } // cooler lavender
  return { light: '#C7C4DE', deep: '#5C5680' } // muted, low
}
