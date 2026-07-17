export const assets = {
  city: '/assets/naiit/hero-dubai-night-rain.png',
  bottle: '/assets/naiit/bottle-signature.png',
  stone: '/assets/naiit/hero-volcanic-stone.png',
  packaging: '/assets/naiit/packaging-luxury-box.png',
  concepts: '/assets/naiit/bottle-concepts.png',
}

export const navigation = [
  ['Fragrance', '#fragrance'], ['Story', '#story'], ['Details', '#details'], ['Experience', '#experience'], ['Contact', '#contact'],
] as const

export const details = [
  ['THE CAP', 'A precise black form,\nfinished with a fine gold edge.', assets.bottle],
  ['THE GLASS', 'Heavy. Dark. Architectural.', assets.stone],
  ['THE MARK', 'naiit fragrance\nReduced to what matters.', assets.concepts],
  ['THE SPRAY', 'A fine mist.\nA lasting presence.', assets.city],
] as const

export const phases = [
  ['01', 'OPENING', ['Bergamot', 'Pink Pepper', 'Cardamom'], 'BRIGHT. ELECTRIC. IMMEDIATE.', 'city'],
  ['02', 'HEART', ['Oud', 'Geranium', 'Lavender'], 'DEEP. REFINED. MAGNETIC.', 'bottle'],
  ['03', 'BASE', ['Amber', 'Vanilla', 'Patchouli'], 'WARM. LASTING. UNFORGETTABLE.', 'stone'],
] as const
