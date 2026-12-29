/* ============================================================
   RÉGLAGES — page de vente SaaS Incubator (Thomas).
   Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Enregistrement des leads : table `leads` de la base du CRM
   (../CRM/supabase/INSTALLATION.sql, la même base que le CRM et
   l'espace membre). La clé anon est PUBLIQUE par conception
   (insertion seule, aucune lecture). Jamais la clé service_role ici.
   Vide = le formulaire n'envoie rien et le dit.
   Projet « saas-incubator » (réf. nwpsbtcrspexpxvavjdu), créé le 29/12/2026. */
var SUPABASE_URL      = 'https://nwpsbtcrspexpxvavjdu.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53cHNidGNyc3BleHB4dmF2amR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1NTY5NDUsImV4cCI6MjExNDEzMjk0NX0.OBSB86yLxf4PcN3zUsudDUOFLlcdwiRtcXMdSmXAMPA';

/* Chaque lead part avec cette source. */
var SOURCE = 'saas-incubator';

/* Pixel Meta : vide = rien n'est chargé.
   PageView à l'arrivée, Lead à l'envoi du formulaire.
   [À FOURNIR : ID du pixel Meta] */
var PIXEL_META = '';

/* Lien WhatsApp de la page merci. Vide = « WhatsApp bientôt disponible ».
   [À FOURNIR] */
var WHATSAPP = '';

/* Appelée après l'enregistrement du lead, avec le lead complet.
   Doit renvoyer une promesse ; une erreur ici ne bloque jamais l'élève. */
function sendLeadToCrm(lead){
  return Promise.resolve();
}
