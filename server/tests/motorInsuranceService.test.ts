import { describe, expect, it } from "@jest/globals";
import {
  MotorInsuranceServiceError,
  calculateMotorInsurancePremium,
} from "../src/services/motorInsuranceService.js";

describe("calculateMotorInsurancePremium", () => {
  it("calculates a standard third-party premium", () => {
    expect(
      calculateMotorInsurancePremium(
        {
          vehicleModel: "Toyota Corolla",
          vehicleYear: 2024,
          driverAge: 30,
          coverageType: "third-party",
        },
        2024,
      ),
    ).toEqual({ amount: 500, currency: "AUD" });
  });

  it("applies model, age, and coverage factors", () => {
    expect(
      calculateMotorInsurancePremium(
        {
          vehicleModel: "Performance SUV",
          vehicleYear: 2020,
          driverAge: 20,
          coverageType: "comprehensive",
        },
        2024,
      ),
    ).toEqual({ amount: 1518.75, currency: "AUD" });
  });

  it("rejects an invalid request", () => {
    expect(() =>
      calculateMotorInsurancePremium({
        vehicleModel: "",
        vehicleYear: 2024,
        driverAge: 30,
        coverageType: "comprehensive",
      }),
    ).toThrow(MotorInsuranceServiceError);
  });

  it("rejects unsupported vehicle years and driver ages", () => {
    expect(() =>
      calculateMotorInsurancePremium(
        {
          vehicleModel: "Toyota Corolla",
          vehicleYear: 1899,
          driverAge: 30,
          coverageType: "third-party",
        },
        2024,
      ),
    ).toThrow("Vehicle year or driver age is outside the supported range.");
  });
});
