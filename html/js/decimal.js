"use strict";

/* =========================================================================
 * 100-DIGIT ARBITRARY-PRECISION DECIMAL ENGINE & SI FORMATTING
 * Context: prec = 100, rounding = ROUND_HALF_EVEN (matching Python decimal)
 * ========================================================================= */
(() => {
  const PREC = 100;

  class Dec {
    constructor(sign, coeff, exp) {
      if (coeff === 0n) {
        this.sign = 0;
        this.coeff = 0n;
        this.exp = 0;
      } else {
        this.sign = sign ? 1 : 0;
        this.coeff = coeff < 0n ? -coeff : coeff;
        this.exp = exp | 0;
      }
    }

    static from(input) {
      if (input instanceof Dec) return input;
      if (typeof input === "bigint") {
        return input < 0n ? new Dec(1, -input, 0) : new Dec(0, input, 0);
      }
      let s = String(input).replace(/,/g, "").trim();
      if (!s) return Dec.ZERO;
      let sign = 0;
      if (s[0] === "-") { sign = 1; s = s.slice(1); }
      else if (s[0] === "+") { s = s.slice(1); }

      let expPart = 0;
      const eIdx = s.search(/[eE]/);
      if (eIdx !== -1) {
        expPart = parseInt(s.slice(eIdx + 1), 10);
        s = s.slice(0, eIdx);
      }

      const dotIdx = s.indexOf(".");
      let digits = s;
      let fracLen = 0;
      if (dotIdx !== -1) {
        fracLen = s.length - dotIdx - 1;
        digits = s.slice(0, dotIdx) + s.slice(dotIdx + 1);
      }
      digits = digits.replace(/^0+/, "") || "0";
      const coeff = BigInt(digits);
      return new Dec(sign, coeff, expPart - fracLen);
    }

    static pow10(n) {
      return new Dec(0, 1n, n);
    }

    static round(sign, coeff, exp, prec = PREC) {
      if (coeff === 0n) return Dec.ZERO;
      const s = coeff.toString();
      if (s.length <= prec) return new Dec(sign, coeff, exp);
      const drop = s.length - prec;
      const div = 10n ** BigInt(drop);
      let q = coeff / div;
      const rem = coeff % div;
      const half = div >> 1n;
      if (rem > half || (rem === half && (q & 1n) === 1n)) {
        q += 1n;
      }
      let newExp = exp + drop;
      if (q.toString().length > prec) {
        q /= 10n;
        newExp += 1;
      }
      return new Dec(sign, q, newExp);
    }

    isZero() {
      return this.coeff === 0n;
    }

    abs() {
      return new Dec(0, this.coeff, this.exp);
    }

    neg() {
      return this.isZero() ? Dec.ZERO : new Dec(this.sign ^ 1, this.coeff, this.exp);
    }

    add(other) {
      const b = Dec.from(other);
      if (this.isZero()) return Dec.round(b.sign, b.coeff, b.exp, PREC);
      if (b.isZero()) return Dec.round(this.sign, this.coeff, this.exp, PREC);

      const magA = this.coeff.toString().length + this.exp;
      const magB = b.coeff.toString().length + b.exp;
      if (magA - magB > PREC + 5) {
        const sticky = b.sign === this.sign ? 1n : -1n;
        const shift = PREC + 3 - this.coeff.toString().length;
        const scaled = shift > 0 ? this.coeff * (10n ** BigInt(shift)) : this.coeff;
        const exp = shift > 0 ? this.exp - shift : this.exp;
        return Dec.round(this.sign, scaled + sticky, exp, PREC);
      }
      if (magB - magA > PREC + 5) {
        return b.add(this);
      }

      const minExp = Math.min(this.exp, b.exp);
      const ca = this.coeff * (10n ** BigInt(this.exp - minExp));
      const cb = b.coeff * (10n ** BigInt(b.exp - minExp));
      const va = this.sign ? -ca : ca;
      const vb = b.sign ? -cb : cb;
      const sum = va + vb;
      if (sum === 0n) return Dec.ZERO;
      return sum < 0n
        ? Dec.round(1, -sum, minExp, PREC)
        : Dec.round(0, sum, minExp, PREC);
    }

    sub(other) {
      return this.add(Dec.from(other).neg());
    }

    mul(other) {
      const b = Dec.from(other);
      if (this.isZero() || b.isZero()) return Dec.ZERO;
      return Dec.round(this.sign ^ b.sign, this.coeff * b.coeff, this.exp + b.exp, PREC);
    }

    pow2() {
      return this.mul(this);
    }

    div(other) {
      const b = Dec.from(other);
      if (b.isZero()) throw new Error("Division by zero");
      if (this.isZero()) return Dec.ZERO;

      const la = this.coeff.toString().length;
      const lb = b.coeff.toString().length;
      const shift = (PREC + 2) - (la - lb);
      let num = this.coeff;
      let den = b.coeff;
      if (shift > 0) {
        num = num * (10n ** BigInt(shift));
      } else if (shift < 0) {
        den = den * (10n ** BigInt(-shift));
      }
      const q = num / den;
      const rem = num % den;
      const stickyQ = q * 10n + (rem !== 0n ? 1n : 0n);
      const newExp = this.exp - b.exp - shift - 1;
      return Dec.round(this.sign ^ b.sign, stickyQ, newExp, PREC);
    }

    idiv(other) {
      const b = Dec.from(other);
      if (b.isZero()) throw new Error("Division by zero");
      if (this.isZero()) return Dec.ZERO;
      const minExp = Math.min(this.exp, b.exp, 0);
      const ca = this.coeff * (10n ** BigInt(this.exp - minExp));
      const cb = b.coeff * (10n ** BigInt(b.exp - minExp));
      const q = ca / cb;
      return Dec.round(this.sign ^ b.sign, q, 0, PREC);
    }

    cmp(other) {
      const b = Dec.from(other);
      if (this.isZero() && b.isZero()) return 0;
      if (this.sign !== b.sign) return this.sign ? -1 : 1;
      if (this.isZero()) return b.sign ? 1 : -1;
      if (b.isZero()) return this.sign ? -1 : 1;

      const sA = this.coeff.toString();
      const sB = b.coeff.toString();
      const magA = sA.length + this.exp;
      const magB = sB.length + b.exp;
      if (magA !== magB) {
        const r = magA > magB ? 1 : -1;
        return this.sign ? -r : r;
      }
      const maxLen = Math.max(sA.length, sB.length);
      const pA = sA.padEnd(maxLen, "0");
      const pB = sB.padEnd(maxLen, "0");
      if (pA === pB) return 0;
      const r = pA > pB ? 1 : -1;
      return this.sign ? -r : r;
    }

    gt(other) { return this.cmp(other) > 0; }
    gte(other) { return this.cmp(other) >= 0; }
    lt(other) { return this.cmp(other) < 0; }

    static max(...vals) {
      let m = Dec.from(vals[0]);
      for (let i = 1; i < vals.length; i++) {
        const v = Dec.from(vals[i]);
        if (v.gt(m)) m = v;
      }
      return m;
    }

    static min(...vals) {
      let m = Dec.from(vals[0]);
      for (let i = 1; i < vals.length; i++) {
        const v = Dec.from(vals[i]);
        if (v.lt(m)) m = v;
      }
      return m;
    }

    log10Approx() {
      if (this.isZero()) return -Infinity;
      const s = this.coeff.toString();
      const lead = Number(s.slice(0, 15));
      return Math.log10(lead) + (s.length - Math.min(15, s.length)) + this.exp;
    }

    orderOfMagnitude() {
      if (this.isZero()) return 0;
      return this.coeff.toString().length - 1 + this.exp;
    }

    toFixed(precision = 0, withCommas = false) {
      const shift = this.exp + precision;
      let scaled = this.coeff;
      if (shift >= 0) {
        scaled = scaled * (10n ** BigInt(shift));
      } else {
        const div = 10n ** BigInt(-shift);
        let q = scaled / div;
        const rem = scaled % div;
        const half = div >> 1n;
        if (rem > half || (rem === half && (q & 1n) === 1n)) {
          q += 1n;
        }
        scaled = q;
      }
      const neg = this.sign && scaled !== 0n ? "-" : "";
      let str = scaled.toString();
      if (precision === 0) {
        if (withCommas) {
          str = str.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        return neg + str;
      }
      if (str.length <= precision) {
        str = str.padStart(precision + 1, "0");
      }
      let intPart = str.slice(0, str.length - precision);
      const fracPart = str.slice(str.length - precision);
      if (withCommas) {
        intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
      return `${neg}${intPart}.${fracPart}`;
    }

    toSciPython(precision = 3) {
      if (this.isZero()) {
        return `0.${"0".repeat(precision)}e+00`;
      }
      const r = Dec.round(this.sign, this.coeff, this.exp, precision + 1);
      let s = r.coeff.toString();
      const e = r.exp + s.length - 1;
      s = s.padEnd(precision + 1, "0");
      const neg = r.sign ? "-" : "";
      const signChar = e >= 0 ? "+" : "-";
      return `${neg}${s[0]}.${s.slice(1)}e${signChar}${Math.abs(e)}`;
    }
  }

  Dec.ZERO = new Dec(0, 0n, 0);
  const num = (v) => Dec.from(v);

  function formatNotation(value, precision = 3) {
    const v = num(value);
    if (v.isZero()) {
      return `0.${"0".repeat(precision)}e+00`;
    }
    const mag = v.abs().orderOfMagnitude();
    const exponent = Math.floor(mag / 3) * 3;
    const main = v.div(Dec.pow10(exponent));
    const expSign = exponent >= 0 ? "+" : "-";
    const expDigits = String(Math.abs(exponent)).padStart(2, "0");
    return `${main.toFixed(precision, false)}e${expSign}${expDigits}`;
  }

  const SI_PREFIXES = [
    [Dec.pow10(30), "Q"],
    [Dec.pow10(27), "R"],
    [Dec.pow10(24), "Y"],
    [Dec.pow10(21), "Z"],
    [Dec.pow10(18), "E"],
    [Dec.pow10(15), "P"],
    [Dec.pow10(12), "T"],
    [Dec.pow10(9), "G"],
    [Dec.pow10(6), "M"],
    [Dec.pow10(3), "k"]
  ];

  function formatSI(value, unit = "N", precision = 3) {
    const v = num(value);
    const absV = v.abs();
    if (absV.gte(SI_PREFIXES[0][0])) {
      const [factor, prefix] = SI_PREFIXES[0];
      const scaled = v.div(factor);
      return `${formatNotation(scaled, precision)} ${prefix}${unit}`;
    }
    for (let i = 1; i < SI_PREFIXES.length; i++) {
      const [factor, prefix] = SI_PREFIXES[i];
      if (absV.gte(factor)) {
        return `${v.div(factor).toFixed(precision, true)} ${prefix}${unit}`;
      }
    }
    return `${v.toFixed(precision, true)} ${unit}`;
  }

  globalThis.SteveCalc = Object.assign(globalThis.SteveCalc || {}, {
    PREC,
    Dec,
    num,
    formatNotation,
    formatSI
  });
})();
