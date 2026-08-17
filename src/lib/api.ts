import { distributors, faqs, products, testimonials, treatments } from "../data/catalog";

const wait = (ms = 260) => new Promise((resolve) => window.setTimeout(resolve, ms));

export const api = {
  async products() {
    await wait();
    return products;
  },
  async product(slug: string) {
    await wait();
    return products.find((product) => product.slug === slug) ?? products[0];
  },
  async treatments() {
    await wait();
    return treatments;
  },
  async distributors() {
    await wait();
    return distributors;
  },
  async faqs() {
    await wait();
    return faqs;
  },
  async testimonials() {
    await wait();
    return testimonials;
  },
};
