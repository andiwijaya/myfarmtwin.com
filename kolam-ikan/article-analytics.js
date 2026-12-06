import {track} from '../hydroponic/analytics.js';

const fromHome = new URLSearchParams(location.search).get('from') === 'home';
track('food_article_view', 'kolam-bertingkat-1x2', fromHome ? 'home' : 'article');
