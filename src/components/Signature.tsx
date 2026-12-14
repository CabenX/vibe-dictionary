export function Signature({ label }: { label: string }) {
  return (
    <p className="signature">
      <span>{label}</span>
      <a href="https://x.com/cabenX" target="_blank" rel="noopener noreferrer">
        <img src={`${import.meta.env.BASE_URL}avatar-cabenx.jpg`} alt="" width="26" height="26" />
        @cabenX
      </a>
    </p>
  )
}
