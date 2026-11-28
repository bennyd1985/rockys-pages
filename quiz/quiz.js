(function () {
  'use strict';
  var BASE = 'https://rockyshotsauce.com/product/';
  var QUIZ_URL = 'https://bennyd1985.github.io/rockys-pages/quiz/';

  // Heat levels follow the current rockyshotsauce.com listings (verified Nov 27, 2026).
  var SAUCES = {
    bacon: {
      name: 'Bacon', tag: 'Smoky, easygoing and always welcome at brunch.',
      heat: 2, heatWord: 'Mild', url: BASE + 'rockys-bacon-hot-sauce/',
      desc: 'You bring big smoky flavor without the sweat. Rocky\u2019s Bacon is pork free, mild and made for eggs, burgers and anything that could use a little swagger.',
      pack: 'best3'
    },
    garlic: {
      name: 'Garlic', tag: 'Bold, savory and the one everybody asks about.',
      heat: 3, heatWord: 'Medium', url: BASE + 'rockys-garlic-hot-sauce/',
      desc: 'You do not do anything halfway. Cayenne and plenty of garlic make Rocky\u2019s Garlic a natural on wings, pizza and burgers, and it works as a marinade too.',
      pack: 'best3'
    },
    honey: {
      name: 'Honey Hot', tag: 'Sweet, smooth and a little bit sneaky.',
      heat: 1, heatWord: 'Mild', url: BASE + 'rockys-honey-hot-sauce/',
      desc: 'You like a gentle kick with your charm. Honey Hot is our mildest, sweet honey with a little cayenne, and it is a hit on wings, fried chicken and pizza.',
      pack: 'best3'
    },
    original: {
      name: 'Original', tag: 'The classic. Never goes out of style.',
      heat: 3, heatWord: 'Medium', url: BASE + 'rockys-original-hot-sauce/',
      desc: 'You know what you like and you stick with it. Original is the sauce that started it all, thick cayenne with a tangy kick that goes on wings, eggs and tacos.',
      pack: 'exp6'
    },
    nashville: {
      name: 'Nashville Style', tag: 'Loud, proud and ready for the main event.',
      heat: 5, heatWord: 'Hot', url: BASE + 'rockys-nashville-style-hot-sauce/',
      desc: 'You are here for the heat and you are not shy about it. Nashville Style is our hottest, with a tangy hot chicken flavor that was made for fried foods.',
      pack: 'exp6'
    },
    taco: {
      name: 'Taco', tag: 'The life of every party and the first to say yes to tacos.',
      heat: 3, heatWord: 'Medium', url: BASE + 'rockys-taco-hot-sauce/',
      desc: 'You are always up for a good time. Chili peppers, garlic and onion at medium heat make Taco perfect for tacos, nachos and chili night.',
      pack: 'exp6'
    }
  };

  var PACKS = {
    best3: {
      name: 'Best Seller 3 Pack', url: BASE + 'best-seller-3-pack/', img: 'best3',
      note: 'Honey Hot, Bacon and Garlic, our top rated trio. A great gift too.'
    },
    exp6: {
      name: 'Experience 6 Pack', url: BASE + 'the-rockys-experience-6-pack/', img: 'lineup',
      note: 'One of every flavor, including yours. A great gift too.'
    }
  };
  var BYO_URL = BASE + 'build-your-own-6-pack/';

  // Each answer adds points to sauces. Question 1 (heat) counts the most.
  var QUESTIONS = [
    { q: 'How much heat can you handle?', a: [
      { t: 'Just a hint of warmth, please', s: { honey: 3, bacon: 2 } },
      { t: 'Mild and happy', s: { bacon: 3, honey: 2, garlic: 1 } },
      { t: 'Medium, give me a kick', s: { garlic: 3, original: 3, taco: 3 } },
      { t: 'Hot. I like to sweat', s: { nashville: 5, taco: 1, original: 1 } }
    ] },
    { q: 'Pick a meal for tonight.', a: [
      { t: 'Eggs and a breakfast sandwich', s: { bacon: 3, original: 1 } },
      { t: 'Wings, obviously', s: { garlic: 2, original: 2, honey: 1, nashville: 1 } },
      { t: 'Tacos or nachos', s: { taco: 3, original: 1 } },
      { t: 'Pizza', s: { garlic: 2, honey: 2 } },
      { t: 'A big juicy burger', s: { bacon: 2, garlic: 1, original: 1 } },
      { t: 'Crispy fried chicken', s: { nashville: 3, honey: 2 } }
    ] },
    { q: 'Which flavor sounds best?', a: [
      { t: 'Smoky', s: { bacon: 3 } },
      { t: 'Sweet', s: { honey: 3 } },
      { t: 'Garlicky', s: { garlic: 3 } },
      { t: 'Classic and tangy', s: { original: 3 } },
      { t: 'Zesty, with chili and onion', s: { taco: 3 } },
      { t: 'Big and bold', s: { nashville: 3, garlic: 1 } }
    ] },
    { q: 'Perfect Friday night?', a: [
      { t: 'Breakfast for dinner at home', s: { bacon: 3, honey: 1 } },
      { t: 'Taco night with friends', s: { taco: 3 } },
      { t: 'Game day with a pile of wings', s: { nashville: 1, original: 2, garlic: 1 } },
      { t: 'Pizza and a movie', s: { garlic: 2, honey: 2 } },
      { t: 'Cookout in the backyard', s: { bacon: 1, original: 2, garlic: 1 } }
    ] },
    { q: 'How do you sauce your food?', a: [
      { t: 'A little dash, I like to taste the food', s: { honey: 2, bacon: 1 } },
      { t: 'A good splash on everything', s: { original: 2, taco: 1, garlic: 1 } },
      { t: 'I marinate it first', s: { garlic: 3 } },
      { t: 'I dunk it. Sauce is the point', s: { nashville: 2, original: 1, taco: 1 } }
    ] },
    { q: 'In your friend group, you are...', a: [
      { t: 'The comfort food expert', s: { bacon: 2, honey: 1 } },
      { t: 'The one who brings the snacks', s: { taco: 2, original: 1 } },
      { t: 'The adventurous one', s: { nashville: 3 } },
      { t: 'The reliable classic', s: { original: 3 } },
      { t: 'The cook', s: { garlic: 2, bacon: 1 } },
      { t: 'The sweet talker', s: { honey: 3 } }
    ] }
  ];

  var ORDER = ['original', 'garlic', 'bacon', 'honey', 'taco', 'nashville'];
  var $ = function (id) { return document.getElementById(id); };
  var answers = [];
  var current = 0;

  var started = false;
  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();

  function init() {
    if (started) return; started = true;
    $('heroImg').src = window.RS_IMG.lineup;
    $('startBtn').addEventListener('click', start);
    $('backBtn').addEventListener('click', back);
    $('againBtn').addEventListener('click', restart);
    $('shareBtn').addEventListener('click', share);
  }

  function show(id) {
    ['intro', 'question', 'result'].forEach(function (s) { $(s).hidden = (s !== id); });
    window.scrollTo(0, 0);
  }

  function start() { answers = []; current = 0; renderQ(); show('question'); focusEl('qText'); }
  function restart() { show('intro'); }
  function back() {
    if (current === 0) return;
    current--; answers.length = current; renderQ();
  }
  function focusEl(id) { try { $(id).focus({ preventScroll: true }); } catch (e) {} }

  function renderQ() {
    var q = QUESTIONS[current];
    $('count').textContent = (current + 1) + ' of ' + QUESTIONS.length;
    $('bar').setAttribute('aria-valuenow', current + 1);
    $('barFill').style.width = (((current + 1) / QUESTIONS.length) * 100) + '%';
    $('backBtn').disabled = (current === 0);
    $('qText').textContent = q.q;
    var box = $('options');
    box.innerHTML = '';
    q.a.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'opt'; b.textContent = opt.t;
      b.addEventListener('click', function () { choose(i); });
      box.appendChild(b);
    });
  }

  function choose(i) {
    answers[current] = i;
    if (current < QUESTIONS.length - 1) { current++; renderQ(); window.scrollTo(0, 0); }
    else { showResult(score(answers)); }
  }

  // Returns sauce keys ranked best match first.
  function score(ans) {
    var tot = {}, heatPts = {}, flavorPts = {};
    ORDER.forEach(function (k) { tot[k] = 0; heatPts[k] = 0; flavorPts[k] = 0; });
    ans.forEach(function (ai, qi) {
      var s = QUESTIONS[qi].a[ai].s;
      Object.keys(s).forEach(function (k) {
        tot[k] += s[k];
        if (qi === 0) heatPts[k] += s[k];
        if (qi === 2) flavorPts[k] += s[k];
      });
    });
    // Heat guard rails: only the "Hot" answer can land on Nashville Style,
    // and the "Hot" answer never lands on Honey Hot (our mildest).
    if (ans[0] !== 3) tot.nashville = -1;
    if (ans[0] === 3) tot.honey = -1;
    return ORDER.slice().sort(function (a, b) {
      return (tot[b] - tot[a]) || (heatPts[b] - heatPts[a]) || (flavorPts[b] - flavorPts[a]) || (ORDER.indexOf(a) - ORDER.indexOf(b));
    });
  }

  function showResult(rank) {
    var key = rank[0], s = SAUCES[key], p = PACKS[s.pack];
    $('rName').textContent = s.name;
    $('rImg').src = window.RS_IMG[key];
    $('rImg').alt = 'Rocky\u2019s ' + s.name + ' hot sauce bottle';
    $('rTag').textContent = s.tag;
    $('rHeat').textContent = 'Heat: ' + s.heat + ' of 5';
    var m = $('rMeter'); m.innerHTML = '';
    for (var i = 1; i <= 5; i++) { var d = document.createElement('i'); if (i <= s.heat) d.className = 'on'; m.appendChild(d); }
    $('rDesc').textContent = s.desc;
    $('rBest').textContent = 'Rocky\u2019s ' + s.name + ' is a 5 oz bottle, from Oreland, PA.';
    $('packMain').href = p.url;
    $('packImg').src = window.RS_IMG[p.img];
    $('packImg').alt = p.name === 'Experience 6 Pack' ? 'All six Rocky\u2019s bottles' : 'Rocky\u2019s Bacon, Garlic and Honey Hot bottles';
    $('packName').textContent = p.name;
    $('packNote').textContent = p.note;
    $('packAlt').href = BYO_URL;
    $('altNote').textContent = 'Pick any six, doubles welcome. Load up on ' + s.name + '.';
    $('sauceLink').href = s.url;
    $('sauceLink').textContent = 'Or grab a single bottle of ' + s.name;
    var r = SAUCES[rank[1]];
    $('rrName').textContent = r.name;
    $('rrLink').href = r.url;
    $('rrLink').textContent = 'See Rocky\u2019s ' + r.name;
    $('runner').hidden = false;
    $('shareMsg').textContent = '';
    $('shareBtn').dataset.sauce = s.name;
    show('result');
    focusEl('rName');
  }

  function share() {
    var name = $('shareBtn').dataset.sauce || '';
    var text = 'I am ' + name + '! Which Rocky\u2019s sauce are you?';
    var msg = $('shareMsg');
    if (navigator.share) {
      navigator.share({ title: 'Which Rocky\u2019s sauce are you?', text: text, url: QUIZ_URL }).catch(function () {});
      return;
    }
    var full = text + ' ' + QUIZ_URL;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(function () { msg.textContent = 'Link copied. Paste it anywhere to share.'; },
        function () { fallbackCopy(full, msg); });
    } else { fallbackCopy(full, msg); }
  }
  function fallbackCopy(txt, msg) {
    var t = document.createElement('textarea');
    t.value = txt; t.setAttribute('readonly', ''); t.style.position = 'absolute'; t.style.left = '-9999px';
    document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t);
    msg.textContent = ok ? 'Link copied. Paste it anywhere to share.' : 'Copy this link: ' + QUIZ_URL;
  }

  // Exposed only so the result logic can be tested locally.
  window.RS_TEST = { score: score, QUESTIONS: QUESTIONS, SAUCES: SAUCES };
})();
