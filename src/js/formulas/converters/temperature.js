/**
 * Temperature conversions.
 */
export function celsiusToFahrenheit(c) { return (c * 9 / 5) + 32; }
export function fahrenheitToCelsius(f) { return (f - 32) * 5 / 9; }
export function celsiusToKelvin(c) { return c + 273.15; }
export function kelvinToCelsius(k) { return k - 273.15; }
export function fahrenheitToKelvin(f) { return celsiusToKelvin(fahrenheitToCelsius(f)); }
export function kelvinToFahrenheit(k) { return celsiusToFahrenheit(kelvinToCelsius(k)); }
