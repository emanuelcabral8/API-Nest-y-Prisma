export class Gpu {
  public id?: string;
  public model: string;
  public brand: string;
  public ram: number;
  public teraflops: number;
  public price: number;
  constructor({
    id,
    model,
    brand,
    ram,
    teraflops,
    price,
  }: {
    id?: string;
    model: string;
    brand: string;
    ram: number;
    teraflops: number;
    price: number;
  }) {
    this.id = id;
    this.model = model;
    this.brand = brand;
    this.ram = ram;
    this.teraflops = teraflops;
    this.price = price;
  }
}
