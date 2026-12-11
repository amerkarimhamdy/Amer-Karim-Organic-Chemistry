// Amer Karim Organic Chemistry - homologous series, formulas, molar masses and combustion (no DOM)
(function (root) {
  'use strict';
  var AR = { C: 12, H: 1, O: 16 };

  // The series the course covers, with the general formula and the Arabic name
  var SERIES = {
    alkane: { nameAr: 'ألكان', general: 'CnH2n+2', suffixAr: 'ـان', saturated: true, example: 'ميثان CH4' },
    alkene: { nameAr: 'ألكين', general: 'CnH2n', suffixAr: 'ـين', saturated: false, example: 'إيثين C2H4' },
    alkyne: { nameAr: 'ألكاين', general: 'CnH2n-2', suffixAr: 'ـاين', saturated: false, example: 'إيثاين C2H2' },
    alcohol: { nameAr: 'كحول', general: 'CnH2n+1OH', suffixAr: 'ـول', saturated: true, example: 'إيثانول C2H5OH' }
  };

  // How many structural isomers the first few alkanes have, which the course asks for
  var ALKANE_ISOMERS = { 1: 1, 2: 1, 3: 1, 4: 2, 5: 3, 6: 5, 7: 9, 8: 18 };

  function posInt(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n !== Math.round(n) || n < 1) throw new Error('القيمة ' + name + ' لازم تكون عدد صحيح من 1 وطالع');
    return n;
  }
  function series(key) {
    var k = String(key == null ? '' : key).trim().toLowerCase();
    if (!SERIES[k]) throw new Error('السلسلة ' + key + ' مش في الجدول (alkane أو alkene أو alkyne أو alcohol)');
    return Object.assign({}, SERIES[k], { key: k });
  }

  // The molecular formula for a member of a series
  function formula(key, n) {
    var s = series(key), k = posInt(n, 'عدد ذرات الكربون');
    if (k < 1) throw new Error('عدد ذرات الكربون لازم يكون 1 على الأقل');
    if (s.key === 'alkane') return k === 1 ? 'CH4' : 'C' + k + 'H' + (2 * k + 2);
    if (s.key === 'alkene') {
      if (k < 2) throw new Error('الألكين محتاج ذرتين كربون على الأقل');
      return 'C' + k + 'H' + (2 * k);
    }
    if (s.key === 'alkyne') {
      if (k < 2) throw new Error('الألكاين محتاج ذرتين كربون على الأقل');
      return k === 2 ? 'C2H2' : 'C' + k + 'H' + (2 * k - 2);
    }
    // alcohol: CnH2n+1OH
    return 'C' + k + 'H' + (2 * k + 1) + 'OH';
  }

  // Molar mass from a formula of C, H and O only
  function molarMass(text) {
    var t = String(text || '').replace(/\s+/g, '');
    if (!t) throw new Error('اكتب صيغة');
    var i = 0, total = 0;
    while (i < t.length) {
      var sym = t[i];
      if (!AR[sym]) throw new Error('الأداة دي للـ C و H و O بس، ولقيت ' + sym);
      i++;
      var start = i;
      while (i < t.length && /[0-9]/.test(t[i])) i++;
      var n = start === i ? 1 : Number(t.slice(start, i));
      if (!(n > 0)) throw new Error('العدد في الصيغة لازم يكون أكبر من صفر');
      total += AR[sym] * n;
    }
    return total;
  }

  // Combustion of a CxHyOz compound: oxygen needed, and what comes out
  function combustion(text) {
    var t = String(text || '').replace(/\s+/g, '');
    var counts = { C: 0, H: 0, O: 0 }, i = 0;
    while (i < t.length) {
      var sym = t[i];
      if (!AR[sym]) throw new Error('الأداة دي للـ C و H و O بس، ولقيت ' + sym);
      i++;
      var start = i;
      while (i < t.length && /[0-9]/.test(t[i])) i++;
      counts[sym] += start === i ? 1 : Number(t.slice(start, i));
    }
    if (!counts.C) throw new Error('المركّب لازم يحتوي كربون');
    var o2 = counts.C + counts.H / 4 - counts.O / 2;
    if (!(o2 > 0)) throw new Error('الصيغة دي مش محتاجة أكسجين');
    return { oxygenMoles: o2, co2Moles: counts.C, waterMoles: counts.H / 2, molarMass: molarMass(t) };
  }

  // Isomers of an alkane, and the answer said plainly when the table does not go that far
  function alkaneIsomers(n) {
    var k = posInt(n, 'عدد ذرات الكربون');
    if (ALKANE_ISOMERS[k] === undefined) throw new Error('الجدول بيغطي من 1 إلى 8 ذرات كربون بس');
    return ALKANE_ISOMERS[k];
  }

  // The next member up the series, which is what the exam asks for
  function nextMember(key, n) {
    return formula(key, posInt(n, 'عدد ذرات الكربون') + 1);
  }

  function list() {
    return Object.keys(SERIES).map(function (k) {
      return { key: k, nameAr: SERIES[k].nameAr, general: SERIES[k].general, saturated: SERIES[k].saturated, example: SERIES[k].example };
    });
  }

  var api = {
    SERIES: SERIES,
    ALKANE_ISOMERS: ALKANE_ISOMERS,
    series: series,
    formula: formula,
    molarMass: molarMass,
    combustion: combustion,
    alkaneIsomers: alkaneIsomers,
    nextMember: nextMember,
    list: list
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Organic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);