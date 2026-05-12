export const chantiersMock = [
  { id: '1', nom: 'Residence Les Pins', code: 'RLP-2026', avancement: 72 },
  { id: '2', nom: 'Extension hangar logistique', code: 'EHL-042', avancement: 38 },
];

export const kpiMock = [
  { label: 'Heures pointees cette semaine', valeur: '1 248 h', delta: '+4,2 %', positif: true },
  { label: 'Taches actives sur chantier', valeur: '86 / 150', delta: 'Budget respecte', positif: true },
  { label: 'Deplacements notes', valeur: '312', delta: '-1,1 %', positif: false },
  { label: 'Exports RH en attente', valeur: '3', delta: 'A traiter', positif: false },
];

export const heuresParJourMock = [
  { jour: 'Lun', heures: 210 },
  { jour: 'Mar', heures: 198 },
  { jour: 'Mer', heures: 245 },
  { jour: 'Jeu', heures: 232 },
  { jour: 'Ven', heures: 218 },
  { jour: 'Sam', heures: 95 },
  { jour: 'Dim', heures: 50 },
];

export const repartitionTachesMock = [
  { nom: 'Gros oeuvre', pct: 42, couleur: '#4A90E2' },
  { nom: 'Second oeuvre', pct: 28, couleur: '#355E3B' },
  { nom: 'Finitions', pct: 18, couleur: '#D2B48C' },
  { nom: 'Coordination', pct: 12, couleur: '#7D7D7D' },
];

export const pointagesRecentsMock = [
  { equipe: 'Equipe facade Nord', chantier: 'Residence Les Pins', debut: '07:02', fin: '16:58', statut: 'Valide' },
  { equipe: 'Coffrage dalle B2', chantier: 'Residence Les Pins', debut: '06:45', fin: '15:30', statut: 'En revision' },
  { equipe: 'Charpente module 4', chantier: 'Extension hangar', debut: '07:15', fin: '17:05', statut: 'Valide' },
  { equipe: 'VRD parking', chantier: 'Residence Les Pins', debut: '07:00', fin: '12:00', statut: 'Brouillon' },
];

export const tachesBudgetMock = [
  { nom: 'Dalle beton niveau 2', budget: 120, consomme: 88 },
  { nom: 'Cloisons techniques', budget: 80, consomme: 76 },
  { nom: 'Ravalement facade Sud', budget: 200, consomme: 142 },
];

export const alertesMock = [
  { type: 'CACES', message: 'Renouvellement grue R44 pour M. Dupont sous 12 jours', niveau: 'warning' },
  { type: 'Habilitation', message: 'Le SST du chantier Les Pins doit etre renouvele avant vendredi', niveau: 'info' },
];
