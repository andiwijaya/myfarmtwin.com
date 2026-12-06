import {track} from '../hydroponic/analytics.js?v=eafb1750ea49';

const fromHome = new URLSearchParams(location.search).get('from') === 'home';
track('food_article_view', 'kolam-bertingkat-1x2', fromHome ? 'home' : 'article');
