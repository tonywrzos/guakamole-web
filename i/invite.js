const STORES = { ios: "", android: "" };
const TEXTS = {
  en: { title: "A friend invites you to dig!", lead: "Up to 10 moles on a tiny planet, three minutes, the best score wins.", label: "Your friend's code", copy: "Copy the code", copied: "Copied!", hint: "Enter it in the game after the tutorial, or in Friends: you can play together.", hintAndroid: "The game recognises your friend by itself. If it does not, enter this code after the tutorial or in Friends.", hintIos: "After the tutorial, tap “Allow Paste”: the game recognises your friend. Otherwise, enter this code there or in Friends.", open: "I already have the game", iosSoon: "Coming soon to iOS", androidSoon: "Coming soon to Android", iosReady: "Download on iPhone and iPad", androidReady: "Download on Android" },
  fr: { title: "Un ami t'invite à creuser !", lead: "Jusqu'à 10 taupes sur une mini-planète, trois minutes, le meilleur score gagne.", label: "Le code de ton ami", copy: "Copier le code", copied: "Copié !", hint: "Saisis-le dans le jeu après le tutoriel, ou dans Amis : vous pourrez jouer ensemble.", hintAndroid: "Le jeu reconnaît ton ami tout seul. Sinon, saisis ce code après le tutoriel ou dans Amis.", hintIos: "Après le tutoriel, touche « Autoriser le collage » : le jeu reconnaît ton ami. Sinon, saisis ce code à ce moment-là ou dans Amis.", open: "J'ai déjà le jeu", iosSoon: "Bientôt sur iOS", androidSoon: "Bientôt sur Android", iosReady: "Télécharger sur iPhone et iPad", androidReady: "Télécharger sur Android" },
  es: { title: "¡Un amigo te invita a cavar!", lead: "Hasta 10 topos en un miniplaneta, tres minutos, gana la mejor puntuación.", label: "El código de tu amigo", copy: "Copiar el código", copied: "¡Copiado!", hint: "Escríbelo en el juego después del tutorial, o en Amigos: podréis jugar juntos.", hintAndroid: "El juego reconoce a tu amigo solo. Si no, escribe este código después del tutorial o en Amigos.", hintIos: "Después del tutorial, toca «Permitir pegar»: el juego reconocerá a tu amigo. Si no, escribe este código en ese momento o en Amigos.", open: "Ya tengo el juego", iosSoon: "Próximamente en iOS", androidSoon: "Próximamente en Android", iosReady: "Descargar en iPhone y iPad", androidReady: "Descargar en Android" },
  de: { title: "Ein Freund lädt dich zum Graben ein!", lead: "Bis zu 10 Maulwürfe auf einem Miniplaneten, drei Minuten, die beste Punktzahl gewinnt.", label: "Der Code deines Freundes", copy: "Code kopieren", copied: "Kopiert!", hint: "Gib ihn nach dem Tutorial im Spiel ein, oder unter Freunde: Dann könnt ihr zusammen spielen.", hintAndroid: "Das Spiel erkennt deinen Freund von selbst. Falls nicht, gib diesen Code nach dem Tutorial oder unter Freunde ein.", hintIos: "Tippe nach dem Tutorial auf „Einsetzen erlauben“: Das Spiel erkennt deinen Freund. Sonst gib diesen Code dort oder unter Freunde ein.", open: "Ich habe das Spiel schon", iosSoon: "Bald für iOS", androidSoon: "Bald für Android", iosReady: "Für iPhone und iPad laden", androidReady: "Für Android laden" }
};
const language = (navigator.languages || [navigator.language]).map(tag => tag.slice(0, 2).toLowerCase()).find(tag => TEXTS[tag]) || "en";
const texts = TEXTS[language];
document.documentElement.lang = language;
document.querySelector(".logo").parentElement.href = language === "en" ? "/" : `/${language}/`;
for (const element of document.querySelectorAll("[data-t]")) {
  element.textContent = texts[element.dataset.t];
}

const agent = navigator.userAgent;
const android = /Android/i.test(agent);
const ios = /iPhone|iPad|iPod/i.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
const asked = (new URLSearchParams(location.search).get("c") || "").trim().toUpperCase();
const code = /^[2-9A-HJKMNP-Z]{5}$/.test(asked) ? asked : "";
const invitation = `https://guakamole.app/i/?c=${code}`;

if (code) {
  document.getElementById("code").textContent = code;
  document.getElementById("code-box").hidden = false;
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code);
      copy.textContent = texts.copied;
      setTimeout(() => { copy.textContent = texts.copy; }, 2000);
    } catch {
      getSelection().selectAllChildren(document.getElementById("code"));
    }
  });
}

for (const name of ["ios", "android"]) {
  const link = document.getElementById(name);
  link.textContent = texts[STORES[name] ? link.dataset.ready : link.dataset.soon];
  if (STORES[name]) {
    link.href = STORES[name];
    link.removeAttribute("aria-disabled");
  }
  link.hidden = name === "ios" ? android : ios;
}

if (code && STORES.android) {
  const link = document.getElementById("android");
  const store = `${STORES.android}&referrer=${encodeURIComponent(`invite=${code}`)}`;
  const embedded = /; wv\)/.test(agent);
  link.href = android && !embedded
    ? `intent://i/?c=${code}#Intent;scheme=guakamole;package=fr.keub.GuakaMole;S.browser_fallback_url=${encodeURIComponent(store)};end`
    : store;
}

if (code && STORES.ios && ios) {
  document.getElementById("ios").addEventListener("click", async event => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(invitation);
    } catch {}
    location.href = STORES.ios;
  });
  const open = document.getElementById("open");
  open.href = `guakamole://i/?c=${code}`;
  open.hidden = false;
}

if (android ? STORES.android : ios && STORES.ios) {
  document.getElementById("hint").textContent = android ? texts.hintAndroid : texts.hintIos;
}
