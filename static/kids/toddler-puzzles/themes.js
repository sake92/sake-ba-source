// Teme puzzle.
//   ground, road, roadEdge, clearing: boje tla, puta, ivice puta i kruga u kojem stoji lik
//   surface: od čega je put (dirt, asphalt, water, rails); od toga zavisi kako se crta
//   horizon: visina na kojoj počinje tlo (0 je gornja ivica dijelova)
//   block: prepreka koja zatvara put; traveller: ko ide kroz krivine
//   pieces: početni raspored 3 × 3, kao "lik:strane", a strane (N, E, S, W) su zatvoreni putevi

export const THEMES = {
  tuneli: {
    name: "Tuneli",
    surface: "dirt",
    ground: "#B47A48",
    road: "#F8DFB4",
    roadEdge: "#6b4226",
    clearing: "#F8DFB4",
    horizon: -13,
    traveller: "mrav",
    blockName: "Kamen",
    block: `<path d="M-2.7,3C-3.2,0 -2.6,-4 -.3,-4.6C2.4,-4.8 3,-1 2.8,2C2.6,5 -2,5.4 -2.7,3Z" fill="#a7abb5"/>`,
    pieces: "zec:W krtica mrkve:E lisica:S krivina1 jez mis:N medo:NS blago:NE",
  },
  cesta: {
    name: "Cesta",
    surface: "asphalt",
    ground: "#9ED36A",
    road: "#8d93a1",
    roadEdge: "#3b3b46",
    clearing: "#f3ead6",
    horizon: -25,
    traveller: "auto",
    blockName: "Rampa",
    block: `
      <path d="M-1.4,-5H1.4V5H-1.4Z" fill="#fff"/>
      <path d="M-1.4,-5H1.4V-3H-1.4ZM-1.4,-1H1.4V1H-1.4ZM-1.4,3H1.4V5H-1.4Z" fill="#e63e36"/>`,
    pieces: "kuca:W auto drvo:E ovca:S krivina2 zamak pas:N macka:NS dino:E",
  },
  rijeka: {
    name: "Rijeka",
    surface: "water",
    ground: "#a9d977",
    road: "#6ccaf2",
    roadEdge: "#2f7fb0",
    clearing: "#6ccaf2",
    horizon: -25,
    traveller: "riba",
    blockName: "Brana",
    block: `<path d="M-2.7,-6H-.9V6H-2.7ZM-.9,-5.6H.9V6.3H-.9ZM.9,-6H2.7V5.8H.9Z" fill="#c67a3c"/>`,
    pieces: "patka:W camac kuca:E zaba:S krivina1 riba drvo:N medo:NS blago:NE",
  },
  pruga: {
    name: "Pruga",
    surface: "rails",
    ground: "#9ED36A",
    road: "#e9dcc2",
    roadEdge: "#8a7a5e",
    clearing: "#f6e7c8",
    horizon: -25,
    traveller: "vagon",
    blockName: "Branik",
    block: `
      <path d="M-1.5,-4.8H1.5V4.8H-1.5Z" fill="#e63e36"/>
      <path d="M-1.5,-1.2H1.5V1.2H-1.5Z" fill="#fff"/>`,
    pieces: "voz vagon:N kuca:E ovca:S krivina2 vagon drvo:N zamak:W voz:E",
  },
};
