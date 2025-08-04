
export class Psus {
  public id?: string;
  public model: string;
  public brand: string;
  public watts: number;
  public format: string;
  public certification: string;
  public modularity: boolean;
  public price: number;
  constructor({
    id,
    model,
    brand,
    watts,
    format,
    certification,
    modularity,
    price
  }: {
    id?: string;
    model: string;
    brand: string;
    watts: number;
    format: string;
    certification:string;
    modularity: boolean;
    price: number;
  }) {
    this.id = id;
    this.model = model;
    this.brand = brand;
    this.watts = watts;
    this.format = format;
    this.certification = certification;
    this.modularity = modularity
    this.price = price;
  }
}
