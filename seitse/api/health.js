// health.js – Vercel'i funktsioon GET /api/health: kas Planeerija on üleval (front-end kontrollib enne igat küsimust ja AI-pausi ajal)
export default function handler(_req, res) {
  res.status(200).json({ ok: true });
}
