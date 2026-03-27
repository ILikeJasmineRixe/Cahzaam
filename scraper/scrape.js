// all word lists are inside "entry-content single-page"
// MAIN: https://editioncards.com/cards-against-humanity-card-list/

const axios = require('axios');
const fs = require('fs');
const cheerio = require('cheerio');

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