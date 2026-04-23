/**
 * Converter formula tests — Temperature, Length, Weight, Area, Number System.
 */
import { describe, it, expect } from "vitest";
import {
  celsiusToFahrenheit, fahrenheitToCelsius,
  celsiusToKelvin, kelvinToCelsius,
  fahrenheitToKelvin, kelvinToFahrenheit,
} from "../../../src/js/formulas/converters/temperature.js";
import { convertLength } from "../../../src/js/formulas/converters/length.js";
import { convertWeight } from "../../../src/js/formulas/converters/weight.js";
import { convertArea } from "../../../src/js/formulas/converters/area.js";
import { convertBase } from "../../../src/js/formulas/converters/number-system.js";

// ──────────────────────────────────────────
// Temperature
// ──────────────────────────────────────────
describe("Temperature Converter", () => {
  it("0°C = 32°F", () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  it("100°C = 212°F", () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });

  it("32°F = 0°C", () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });

  it("0°C = 273.15K", () => {
    expect(celsiusToKelvin(0)).toBe(273.15);
  });

  it("273.15K = 0°C", () => {
    expect(kelvinToCelsius(273.15)).toBe(0);
  });

  it("roundtrip: C→F→C", () => {
    expect(fahrenheitToCelsius(celsiusToFahrenheit(37))).toBeCloseTo(37, 10);
  });

  it("roundtrip: F→K→F", () => {
    expect(kelvinToFahrenheit(fahrenheitToKelvin(98.6))).toBeCloseTo(98.6, 10);
  });

  it("-40 is the same in C and F", () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });
});

// ──────────────────────────────────────────
// Length
// ──────────────────────────────────────────
describe("Length Converter", () => {
  it("1 km = 1000 m", () => {
    expect(convertLength(1, "km", "m")).toBe(1000);
  });

  it("1 inch = 2.54 cm", () => {
    expect(convertLength(1, "inch", "cm")).toBeCloseTo(2.54, 2);
  });

  it("1 mile ≈ 1609.344 m", () => {
    expect(convertLength(1, "mi", "m")).toBeCloseTo(1609.344, 1);
  });

  it("roundtrip: m→ft→m", () => {
    expect(convertLength(convertLength(100, "m", "ft"), "ft", "m")).toBeCloseTo(100, 5);
  });

  it("1 ft = 12 inches", () => {
    expect(convertLength(1, "ft", "inch")).toBeCloseTo(12, 1);
  });

  it("1 gaj = 1 yard (Indian unit)", () => {
    expect(convertLength(1, "gaj", "yard")).toBeCloseTo(1, 5);
  });

  it("1 hath ≈ 0.4572 m", () => {
    expect(convertLength(1, "hath", "m")).toBeCloseTo(0.4572, 4);
  });

  it("1 angul ≈ 0.01905 m", () => {
    expect(convertLength(1, "angul", "m")).toBeCloseTo(0.01905, 5);
  });

  it("returns null for invalid unit", () => {
    expect(convertLength(1, "foo", "m")).toBeNull();
    expect(convertLength(1, "m", "bar")).toBeNull();
  });
});

// ──────────────────────────────────────────
// Weight
// ──────────────────────────────────────────
describe("Weight Converter", () => {
  it("1 kg = 1000 g", () => {
    expect(convertWeight(1, "kg", "g")).toBe(1000);
  });

  it("1 lb ≈ 453.592 g", () => {
    expect(convertWeight(1, "lb", "g")).toBeCloseTo(453.592, 1);
  });

  it("1 tola ≈ 11.6638 g", () => {
    expect(convertWeight(1, "tola", "g")).toBeCloseTo(11.6638, 2);
  });

  it("roundtrip: kg→lb→kg", () => {
    expect(convertWeight(convertWeight(70, "kg", "lb"), "lb", "kg")).toBeCloseTo(70, 3);
  });

  it("1 masha ≈ 0.97198 g", () => {
    expect(convertWeight(1, "masha", "g")).toBeCloseTo(0.97198, 3);
  });

  it("1 ratti ≈ 0.121498 g", () => {
    expect(convertWeight(1, "ratti", "g")).toBeCloseTo(0.121498, 4);
  });

  it("returns null for invalid unit", () => {
    expect(convertWeight(1, "foo", "kg")).toBeNull();
  });
});

// ──────────────────────────────────────────
// Area
// ──────────────────────────────────────────
describe("Area Converter", () => {
  it("1 sqkm = 1,000,000 sqm", () => {
    expect(convertArea(1, "sqkm", "sqm")).toBe(1e6);
  });

  it("1 acre ≈ 4046.856 sqm", () => {
    expect(convertArea(1, "acre", "sqm")).toBeCloseTo(4046.856, 1);
  });

  it("1 hectare = 10,000 sqm", () => {
    expect(convertArea(1, "hectare", "sqm")).toBe(10000);
  });

  it("roundtrip: sqft→sqm→sqft", () => {
    expect(convertArea(convertArea(1000, "sqft", "sqm"), "sqm", "sqft")).toBeCloseTo(1000, 1);
  });

  it("1 gunta ≈ 101.17 sqm", () => {
    expect(convertArea(1, "gunta", "sqm")).toBeCloseTo(101.17, 1);
  });

  it("1 cent ≈ 40.4686 sqm", () => {
    expect(convertArea(1, "cent", "sqm")).toBeCloseTo(40.4686, 2);
  });

  it("1 kanal ≈ 505.857 sqm", () => {
    expect(convertArea(1, "kanal", "sqm")).toBeCloseTo(505.857, 1);
  });

  it("1 marla ≈ 25.2929 sqm", () => {
    expect(convertArea(1, "marla", "sqm")).toBeCloseTo(25.2929, 2);
  });

  it("returns null for invalid unit", () => {
    expect(convertArea(1, "foo", "sqm")).toBeNull();
  });
});

// ──────────────────────────────────────────
// Number System
// ──────────────────────────────────────────
describe("Number System Converter", () => {
  it("decimal 255 → hex FF", () => {
    expect(convertBase("255", 10, 16)).toBe("FF");
  });

  it("binary 11111111 → decimal 255", () => {
    expect(convertBase("11111111", 2, 10)).toBe("255");
  });

  it("hex FF → binary 11111111", () => {
    expect(convertBase("FF", 16, 2)).toBe("11111111");
  });

  it("octal 17 → decimal 15", () => {
    expect(convertBase("17", 8, 10)).toBe("15");
  });

  it("invalid input returns null", () => {
    expect(convertBase("XYZ", 2, 10)).toBeNull();
  });

  it("decimal 0 → binary 0", () => {
    expect(convertBase("0", 10, 2)).toBe("0");
  });
});
