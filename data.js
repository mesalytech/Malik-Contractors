/* ==========================================================
   MALIK CONTRACTORS — EDITABLE DATA
   Is file ko edit kr ke "Currently Working" projects, takhmeena rates
   aur contact numbers badal sakte hain. HTML ko chhene ki zaroorat nahi.
   ========================================================== */
window.MC = {
  whatsapp: "923292504951",
  phones: ["0306 7608083", "0302 7877049"],
  email: "org.malikcontractors@gmail.com",

  /* Takhmeena rates: Rs per sq.ft (covered area). Apne mutabiq badlein. */
  rates: {
    grey:     { eco: 2400, std: 2800, pre: 3300 },   // grey structure
    complete: { eco: 4300, std: 5300, pre: 6800 },   // mukammal tameer + finishing
    reno:     { eco: 1500, std: 2200, pre: 3200 }    // tazeen o aarayish
  },
  commercialFactor: 1.1,   // commercial/plaza ke liye multiplier
  range: 0.08,             // +/- 8% range

  /* CURRENTLY WORKING — jari projects.
     stage: 1=بنیاد  2=اسٹرکچر  3=فنشنگ  4=حوالگی
     type: house | commercial | shop | reno      eta: "YYYY-MM"
     NOTE: ye sample entries hain, asal projects se replace kr dein. */
  works: [
    { type:"house", ur:"۵ مرلہ رہائشی گھر", en:"5 Marla Residential House", cityUr:"ملتان", cityEn:"Multan", progress:65, stage:2, eta:"2027-02", img:"11.jpg" },
    { type:"commercial", ur:"کمرشل پلازہ", en:"Commercial Plaza", cityUr:"مظفرگڑھ", cityEn:"Muzaffargarh", progress:40, stage:2, eta:"2027-06", img:"9.jpg" },
    { type:"shop", ur:"دکانوں کی تعمیر", en:"Shops Construction", cityUr:"ڈیرہ غازی خان", cityEn:"Dera Ghazi Khan", progress:80, stage:3, eta:"2027-01", img:"4.jpg" },
    { type:"reno", ur:"گھر کی تزئین و آرائش", en:"House Renovation", cityUr:"جھنگ", cityEn:"Jhang", progress:55, stage:3, eta:"2027-01", img:"2.jpg" }
  ]
};
