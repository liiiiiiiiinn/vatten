import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { TRENDER, TYPER, STATUSAR, FASER } from '../data/constants'

// Tomt initiativ som utgångsläge när man skapar ett nytt.
const tomtInitiativ = {
  namn: '',
  beskrivning: '',
  trend: TRENDER[0],
  typ: TYPER[1],
  status: STATUSAR[0],
  fas: FASER[0],
  partners: [],
  kontaktperson: '',
  startår: new Date().getFullYear(),
  länk: '',
  anteckningar: '',
}

// Formulär för att lägga till eller redigera ett initiativ.
// Visas som en modal när admin öppnar den.
export default function InitiativeForm() {
  const { adminVy, stangAdmin, laggTill, uppdatera, oppnaDetalj } = useApp()

  // Hooken får inte anropas villkorligt – initiera alltid.
  const redigerar = adminVy?.redigerar || null
  const [form, setForm] = useState(() =>
    redigerar
      ? { ...redigerar, partners: redigerar.partners || [] }
      : tomtInitiativ,
  )

  if (!adminVy) return null

  const sätt = (nyckel, värde) =>
    setForm((prev) => ({ ...prev, [nyckel]: värde }))

  // Partners skrivs som kommaseparerad text och delas upp till en lista.
  const partnersText = form.partners.join(', ')
  const sättPartners = (text) => {
    const lista = text
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
    setForm((prev) => ({ ...prev, partners: lista }))
  }

  const skicka = (e) => {
    e.preventDefault()
    const rensad = {
      ...form,
      namn: form.namn.trim(),
      startår: Number(form.startår) || new Date().getFullYear(),
    }
    if (!rensad.namn) return

    if (redigerar) {
      uppdatera(redigerar.id, rensad)
    } else {
      const nytt = laggTill(rensad)
      // Öppna direkt detaljvyn för det nya initiativet.
      stangAdmin()
      oppnaDetalj(nytt)
      return
    }
    stangAdmin()
  }

  return (
    <div className="modal-overlay" onClick={stangAdmin}>
      <div
        className="modal modal--form"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={redigerar ? 'Redigera initiativ' : 'Nytt initiativ'}
      >
        <button
          className="modal__stäng"
          onClick={stangAdmin}
          aria-label="Stäng"
        >
          ×
        </button>
        <h2 className="modal__rubrik">
          {redigerar ? 'Redigera initiativ' : 'Nytt initiativ'}
        </h2>

        <form onSubmit={skicka} className="form">
          <label className="form__falt">
            <span>Namn *</span>
            <input
              type="text"
              required
              value={form.namn}
              onChange={(e) => sätt('namn', e.target.value)}
            />
          </label>

          <label className="form__falt">
            <span>Beskrivning</span>
            <textarea
              rows={4}
              value={form.beskrivning}
              onChange={(e) => sätt('beskrivning', e.target.value)}
            />
          </label>

          <div className="form__rad">
            <label className="form__falt">
              <span>Trend</span>
              <select
                value={form.trend}
                onChange={(e) => sätt('trend', e.target.value)}
              >
                {TRENDER.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="form__falt">
              <span>Typ</span>
              <select
                value={form.typ}
                onChange={(e) => sätt('typ', e.target.value)}
              >
                {TYPER.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form__rad">
            <label className="form__falt">
              <span>Status</span>
              <select
                value={form.status}
                onChange={(e) => sätt('status', e.target.value)}
              >
                {STATUSAR.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="form__falt">
              <span>Fas</span>
              <select
                value={form.fas}
                onChange={(e) => sätt('fas', e.target.value)}
              >
                {FASER.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="form__falt">
            <span>Partners (kommaseparerade, t.ex. LU, IVL, RISE)</span>
            <input
              type="text"
              value={partnersText}
              onChange={(e) => sättPartners(e.target.value)}
              placeholder="LU, IVL, RISE"
            />
          </label>

          <div className="form__rad">
            <label className="form__falt">
              <span>Kontaktperson</span>
              <input
                type="text"
                value={form.kontaktperson}
                onChange={(e) => sätt('kontaktperson', e.target.value)}
              />
            </label>

            <label className="form__falt">
              <span>Startår</span>
              <input
                type="number"
                min="1990"
                max="2100"
                value={form.startår}
                onChange={(e) => sätt('startår', e.target.value)}
              />
            </label>
          </div>

          <label className="form__falt">
            <span>Länk (valfri)</span>
            <input
              type="url"
              value={form.länk}
              onChange={(e) => sätt('länk', e.target.value)}
              placeholder="https://…"
            />
          </label>

          <label className="form__falt">
            <span>Anteckningar (valfri)</span>
            <textarea
              rows={2}
              value={form.anteckningar}
              onChange={(e) => sätt('anteckningar', e.target.value)}
            />
          </label>

          <div className="form__knappar">
            <button type="button" className="knapp" onClick={stangAdmin}>
              Avbryt
            </button>
            <button type="submit" className="knapp knapp--primär">
              {redigerar ? 'Spara ändringar' : 'Lägg till'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
