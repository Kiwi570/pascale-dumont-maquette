/* Parcours propres à la maquette de Pascale Dumont : demande de devis en trois étapes (Entreprises). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      await page.goto(BASE + '/entreprises#devis', { waitUntil: 'load' });
      await attendrePret(page);
      const visible = async (n) => page.locator(`.etape[data-etape="${n}"]`).isVisible();
      /* Étape 1 sans choix : on reste, avec un message. */
      await page.locator('.etape[data-etape="1"] [data-suivant]').click();
      await attendre(300);
      if (!(await visible(1)) || !(await page.locator('.erreur-etape').count())) R.echec('devis', 'étape 1 franchie sans format, ou sans message', { page: '/entreprises', taille });
      await page.locator('input[name="format"]').nth(1).check({ force: true });
      await page.locator('.etape[data-etape="1"] [data-suivant]').click();
      await attendre(600);
      if (!(await visible(2))) R.echec('devis', 'l’étape 2 ne s’affiche pas', { page: '/entreprises', taille });
      await page.locator('#d-effectif').fill('24');
      await attendre(200);
      const recap = await page.evaluate(() => ({ e: document.querySelector('[data-recap-effectif]').textContent, g: !document.querySelector('[data-recap-groupe]').hidden, f: document.querySelector('[data-recap-format]').textContent }));
      if (!/24/.test(recap.e) || !recap.g || !/collectif/i.test(recap.f)) R.echec('devis', `récapitulatif faux : ${JSON.stringify(recap)}`, { page: '/entreprises', taille });
      await page.locator('.etape[data-etape="2"] [data-suivant]').click();
      await attendre(600);
      if (!(await visible(3))) R.echec('devis', 'l’étape 3 ne s’affiche pas', { page: '/entreprises', taille });
      await page.locator('#d-entreprise').fill('Exemple SARL');
      await page.locator('#d-nom').fill('Camille Martin');
      await page.locator('#d-email').fill('camille@exemple.fr');
      const envoi = page.locator('.etape[data-etape="3"] [type="submit"]');
      await envoi.click(); await envoi.click({ force: true }).catch(() => {});
      await attendre(400);
      const fin = await page.evaluate(() => ({ msg: !document.querySelector('[data-message-envoi]').hidden, off: document.querySelector('.etape[data-etape="3"] [type="submit"]').disabled }));
      if (!fin.msg || !fin.off) R.echec('devis', `envoi simulé incomplet : ${JSON.stringify(fin)}`, { page: '/entreprises', taille });
    } finally { await ctx.close(); }
  }
}
