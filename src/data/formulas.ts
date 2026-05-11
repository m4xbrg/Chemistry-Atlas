import type { Formula } from "../types/course";

export const formulas: Formula[] = [
  {
    id: "density",
    unitId: "unit-0",
    name: "Density",
    equation: "d = m / V",
    variables: ["d = density", "m = mass", "V = volume"],
    example: "24.5 g / 7.10 mL = 3.45 g/mL",
  },
  {
    id: "celsius-to-kelvin",
    unitId: "unit-0",
    name: "Celsius to Kelvin",
    equation: "K = degrees Celsius + 273.15",
    variables: ["K = temperature in kelvin", "degrees Celsius = temperature in Celsius"],
    example: "23.5 degrees Celsius + 273.15 = 296.65 K",
  },
  {
    id: "kelvin-to-celsius",
    unitId: "unit-0",
    name: "Kelvin to Celsius",
    equation: "degrees Celsius = K - 273.15",
    variables: ["K = temperature in kelvin", "degrees Celsius = temperature in Celsius"],
    example: "310.15 K - 273.15 = 37.00 degrees Celsius",
  },
  {
    id: "percent-error",
    unitId: "unit-0",
    name: "Percent Error",
    equation: "percent error = |experimental - accepted| / accepted x 100%",
    variables: ["experimental = measured result", "accepted = reference or known value"],
    example: "|2.62 - 2.70| / 2.70 x 100% = 2.96%",
  },
  {
    id: "conversion-factor",
    unitId: "unit-0",
    name: "Conversion Factor Setup",
    equation: "given value x desired unit / original unit",
    variables: ["desired unit = unit you want", "original unit = unit you need to cancel"],
    example: "355 mL x 1 L / 1000 mL = 0.355 L",
  },
];
