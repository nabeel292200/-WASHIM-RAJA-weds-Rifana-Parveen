/* =====================================================================
   WEDDING DETAILS — the only file you need to edit.
   Leave a field as "" to hide it on the page.
   ===================================================================== */
window.WEDDING = {
  /* Whose family is sending this invitation: "groom" or "bride".
     The host's name is shown first everywhere. */
  hostSide: "groom",

  /* parents: e.g. "Mr. X & Mrs. Y" — shown as "S/o …" (groom) / "D/o …" (bride) */
  groom: { name: "M. Ahamed Washim Raja", parents: "" },
  bride: { name: "A. Rifana Parveen", parents: "" },

  /* Main wedding date & time — drives the calendar, countdown and
     "Add to Calendar". Format: YYYY-MM-DDTHH:MM:SS+TZ (+05:30 = IST). */
  date: "2027-01-24T11:00:00+05:30",

  /* Text on the invitation pages (worded for the groom's family) */
  heroEyebrow: "The Nikkah Of",
  connector: "with",
  blessingLine: "With the blessings of Almighty Allah",
  inviteNote: "We joyfully invite you to share in the happiness of our beloved son's Nikkah",
  invitationLine: "We cordially invite you and your family to grace the Nikkah ceremony of our beloved son",
  hostLine: "With best compliments from the groom's family",
  quote: {
    text: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.",
    source: "Surah Ar-Rum 30:21"
  },

  /* Events — add or remove entries freely. "mapsUrl" may be a Google Maps
     share link; if empty, the map button searches venue + address. */
  events: [
    {
      title: "Nikkah",
      date: "2027-01-24T11:00:00+05:30",
      endTime: "2027-01-24T12:00:00+05:30",
      venue: "Sangamam Marriage Hall",
      address: "Podanur, Coimbatore",
      mapsUrl: ""
    }
  ],

  /* RSVP: WhatsApp number in international format, digits only
     (e.g. "919876543210"). If empty, WhatsApp opens its contact picker. */
  rsvp: {
    whatsapp: "",
    deadline: ""
  },

  /* Contact people shown on the RSVP page (optional) */
  contacts: [
    /* { name: "Name", phone: "+91 98765 43210" } */
  ],

  closingLine: "Your presence and prayers will be the greatest blessing on our special day",
  hashtag: ""
};
