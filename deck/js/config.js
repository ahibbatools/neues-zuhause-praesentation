// ============================================================
//  Konfiguration · إعدادات العرض
// ============================================================
window.CONFIG = {
  // Geheimer Kanal, über den Vortragende:r und Publikum synchron bleiben (ntfy.sh, kostenlos, ohne Konto).
  // Zufälliger Name -> nur wer die Seite kennt, kann mithören. Bei Bedarf einfach ändern.
  TOPIC: "alahibba-zuhause-k7q3x9m2vd4w8h5t",
  NTFY: "https://ntfy.sh",

  // Optional: feste öffentliche Adresse der Publikums-Seite für den QR-Code.
  // Leer lassen = automatisch die Adresse, unter der die Präsentator-Seite geöffnet wurde.
  AUDIENCE_URL: "",

  // Letzte Folie: Spendenkonto. Leer lassen, dann erscheint der Platzhalter aus der Originalfolie.
  DONATION: {
    // Quelle: campaign.alahibba.de/donate/mosque-building (offizielle Spendenseite)
    holder: "Muslimisches Kulturforum München e.V.",
    iban: "DE15 5023 4500 0783 6700 01",
    bank: "KTAGDEFFXXX",                      // BIC
    reference: "Alahibba Project",
    qrText: "https://campaign.alahibba.de/donate/mosque-building"   // QR führt zur Online-Spende
  }
};
