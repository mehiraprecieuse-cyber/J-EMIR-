import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const stitchRoot = path.join(
  __dirname,
  'stitch_boutique_mode_et_accessoires',
  'stitch_boutique_mode_et_accessoires'
);

const pages = {
  accueil: path.join(stitchRoot, 'j_emir_accueil_vitrine', 'code.html'),
  catalogue: path.join(stitchRoot, 'j_emir_catalogue_filtres', 'code.html'),
  produit: path.join(stitchRoot, 'j_emir_fiche_produit', 'code.html'),
  paiement: path.join(stitchRoot, 'j_emir_paiement_en_ligne', 'code.html'),
};

app.get('/', (_req, res) => {
  res.sendFile(pages.accueil);
});

app.get('/accueil-vitrine/AccueilVitrine.html', (_req, res) => {
  res.sendFile(pages.accueil);
});

app.get('/catalogue-filtres/CatalogueFiltres.html', (_req, res) => {
  res.sendFile(pages.catalogue);
});

app.get('/fiche-produit/FicheProduit.html', (_req, res) => {
  res.sendFile(pages.produit);
});

app.get('/paiement-en-ligne/PaiementEnLigne.html', (_req, res) => {
  res.sendFile(pages.paiement);
});

app.use(express.static(stitchRoot));

app.use((_req, res) => {
  res.status(404).sendFile(pages.accueil);
});

app.listen(PORT, HOST, () => {
  console.log(`J~EMIR boutique listening on http://${HOST}:${PORT}`);
});
