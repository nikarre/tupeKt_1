class Visa {
  private _country: string;
  private _isValid: boolean;
  private _year: number;

  constructor() {
    const countries = ["Арстоцка", "Колечия", "Орбистан"];
    this._country = countries[Math.floor(Math.random() * countries.length)];
    this._isValid = Math.random() < 0.5;
    this._year = Math.floor(Math.random() * (2050 - 2000 + 1)) + 2000;
  }
  get Country(): string {
    return this._country;
  }
  get IsValid(): boolean {
    return this._isValid;
  }
  get Year(): number {
    return this._year;
  }
  ShowInfo(): void {
    console.log(`Страна: ${this._country}`);
    console.log(`Подлинность: ${this._isValid ? "Подлинная" : "Подделка"}`);
    console.log(`Год выдачи: ${this._year}`);
  }
}

class BorderGuard {
  CheckVisa(visa: Visa): string {
    if (visa.Country !== "Арстоцка" && visa.Country !== "Орбистан") {
      return "❌ Враждебная страна";
    }
    if (!visa.IsValid) {
      return "🚨 ПОДДЕЛКА!";
    }
    const currentYear = new Date().getFullYear();
    if (visa.Year > currentYear || visa.Year < currentYear - 5) {
      return "🕐 Некорректный год выпуска";
    }
    return "✅ Въезд разрешён";
  }
}

function Main(): void {
  console.log("=== СИМУЛЯТОР ПОГРАНИЧНИКА ===\n");
  const visas: Visa[] = [
    new Visa(),
    new Visa(),
    new Visa(),
    new Visa(),
    new Visa(),
  ];
  const guard = new BorderGuard();
  visas.forEach((visa, index) => {
    console.log(`\n--- Виза #${index + 1} ---`);
    visa.ShowInfo();
    console.log(`Результат проверки: ${guard.CheckVisa(visa)}`);
  });
}

Main();
