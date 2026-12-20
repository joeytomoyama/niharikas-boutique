const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible') })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

const menu = document.querySelector('.menu')
menu.addEventListener('click', () => {
  const nav = document.querySelector('nav')
  const open = menu.getAttribute('aria-expanded') === 'true'
  menu.setAttribute('aria-expanded', String(!open))
  if (!open) {
    nav.style.cssText = 'display:flex;position:absolute;top:70px;left:0;right:0;padding:24px;background:#f7f0df;flex-direction:column;border-bottom:1px solid rgba(36,21,14,.16)'
  } else nav.removeAttribute('style')
})

const english = {
  announcement: 'Fresh produce every Tuesday & Friday • Open today until 8 pm', navSelection: 'Our selection', navFashion: 'Fashion', navAbout: 'About us', navVisit: 'Visit', directions: 'Get directions',
  eyebrow: 'Indian groceries & Bollywood fashion in Hamburg', heroTitle: 'Where flavour meets<br><i>glamour.</i>', heroText: 'Fragrant spices, familiar favourites and colourful Indian fashion — all under one roof, just steps from Hamburg Hauptbahnhof.',
  explore: 'Explore our selection', findStore: 'Find the store', statProducts: 'groceries & fashion', statStation: 'from Hauptbahnhof', statFreshTitle: 'Fresh', statFresh: 'produce twice a week', statLocalTitle: 'Local', statLocal: 'personal & welcoming',
  selectionKicker: 'A world of flavour', selectionTitle: 'For your kitchen.<br><i>For your moment.</i>', selectionText: 'From pantry essentials to the perfect outfit: discover trusted classics, new favourites and Bollywood-inspired looks.',
  cat1: 'Spices & Masalas', cat1Text: 'Whole, ground and perfectly blended.', cat2: 'Rice, Dal & Atta', cat2Text: 'Everyday staples, plenty of choice.', cat3: 'Fresh & Frozen', cat3Text: 'Vegetables, herbs, breads and more.',
  fashionKicker: 'Bollywood style', fashionTitle: 'Colour, sparkle &<br><i>grand entrances.</i>', fashionText: 'Discover saris, lehengas, festive sets, dupattas and accessories in radiant colours. For weddings, celebrations, dance nights — or simply your own Bollywood moment.', tagSaris: 'Saris', tagLehengas: 'Lehengas', tagAccessories: 'Accessories', tagFestive: 'Festive looks', fashionCta: 'Discover in store',
  aboutKicker: 'The joy of India', aboutTitle: 'Great taste comes in <i>many colours.</i>', aboutText: 'We bring together two things that connect people: good food and beautiful clothing. Find everyday Indian groceries, festive fashion and personal service in a warm atmosphere.', quote: '“Come for the masala. Stay for the Bollywood sparkle.”',
  visitKicker: 'Come say namaste', visitTitle: 'Right in<br><i>St. Georg.</i>', visitText: 'A quick stop on your way home — easy to reach by S-Bahn, U-Bahn and bus.', addressLabel: 'Address', hoursLabel: 'Opening hours', hours: 'Mon–Sat · 09:00–20:00<br>Sunday · Closed', openMaps: 'Open in Google Maps', demoNote: 'Demo: Please confirm opening hours before publishing.', walk: '2 min walk', footerTag: 'Indian groceries & Bollywood fashion. Hamburg heart.', demoWebsite: 'Demo website'
}
const german = {}
document.querySelectorAll('[data-i18n]').forEach(el => german[el.dataset.i18n] = el.innerHTML)
const language = document.querySelector('.language')
let locale = 'de'
language.addEventListener('click', () => {
  locale = locale === 'de' ? 'en' : 'de'
  const strings = locale === 'de' ? german : english
  document.querySelectorAll('[data-i18n]').forEach(el => el.innerHTML = strings[el.dataset.i18n])
  language.innerHTML = locale === 'de' ? '<b>DE</b><span>/</span> EN' : 'DE <span>/</span><b>EN</b>'
  document.documentElement.lang = locale
})
