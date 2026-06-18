// Helsingborgs stads officiella logotyp (vapensköld + ordbild).
// Filen ligger i public/ och refereras via BASE_URL så att sökvägen
// fungerar både lokalt och vid deploy.
const logoUrl = `${import.meta.env.BASE_URL}Helsingborg_Logo_A1_RGB_03.png`

export default function Logo({ height = 46 }) {
  return (
    <img
      src={logoUrl}
      alt="Helsingborgs stad"
      className="logo-bild"
      style={{ height, width: height }}
    />
  )
}
