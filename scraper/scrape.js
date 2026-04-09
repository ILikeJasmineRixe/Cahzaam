// all word lists are inside "entry-content single-page"
// MAIN: https://editioncards.com/cards-against-humanity-card-list/

const axios = require('axios');
const fs = require('fs');
const cheerio = require('cheerio');

/*
axios.get('https://editioncards.com/cards-against-humanity-card-list')
    .then(response => {
        fs.writeFile('cardListPage.html', response.data, (err) => {
            if (err) throw err;
            console.log('HTML saved to filename.html');
        });
    })
    .catch(error => {
        console.error('Error fetching the HTML:', error);
});
*/
(async () => {
    const res = await axios.get('https://editioncards.com/cards-against-humanity-card-list')
    let $ = cheerio.load(res.data);
    let containerDiv = $('div.entry-content.single-page');
    
    // gulp, cheerio is weird, but stack overflow & duck duck go are awesome :sob:
    const ols = containerDiv.find('ol').filter((i, el) => $(el).parents('ol').length === 0);
    const lists = [];
    ols.each((i, ol) => {
        const items = [];
        $(ol)
        .find("li")
        .each((j, li) => {
            items.push($(li).text().trim());
        });
        lists.push(items);
    });

    let whiteCards = JSON.stringify(lists[0], null, 2);
    let blackCards = JSON.stringify(lists[1], null, 2);


    fs.writeFileSync('scraper/results/BASE/whiteCards.json', blackCards, 'utf-8');
    fs.writeFileSync('scraper/results/BASE/blackCards.json', whiteCards, 'utf-8');
    // fs.writeFileSync('scraper/results/cardListEntryContent.html', mainDivFullOfCardsListed, 'utf-8');
})();