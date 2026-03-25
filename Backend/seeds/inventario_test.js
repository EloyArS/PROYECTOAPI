/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Borramos los datos existentes para no duplicar cada vez que ejecutemos
  await knex("devices").del();

  // Insertamos dispositivos
  await knex("devices").insert([
    // COMPUTACIÓN (10)
    {
      name: "MacBook Pro 14",
      deviceFamily: "Computación",
      status: "Encendido",
    },
    { name: "Dell XPS 13", deviceFamily: "Computación", status: "Apagado" },
    {
      name: "HP Spectre x360",
      deviceFamily: "Computación",
      status: "Encendido",
    },
    {
      name: "Lenovo ThinkPad X1",
      deviceFamily: "Computación",
      status: "Encendido",
    },
    {
      name: "Asus ROG Zephyrus",
      deviceFamily: "Computación",
      status: "Apagado",
    },
    { name: "iMac 24 M3", deviceFamily: "Computación", status: "Encendido" },
    {
      name: "Surface Laptop 5",
      deviceFamily: "Computación",
      status: "Apagado",
    },
    {
      name: "Acer Swift Edge",
      deviceFamily: "Computación",
      status: "Encendido",
    },
    { name: "Razer Blade 15", deviceFamily: "Computación", status: "Apagado" },
    {
      name: "MSI Stealth 16",
      deviceFamily: "Computación",
      status: "Encendido",
    },

    // TELEFONÍA (10)
    { name: "iPhone 15 Pro", deviceFamily: "Telefonía", status: "Encendido" },
    {
      name: "Samsung Galaxy S24",
      deviceFamily: "Telefonía",
      status: "Encendido",
    },
    { name: "Google Pixel 8", deviceFamily: "Telefonía", status: "Apagado" },
    { name: "Xiaomi 14 Ultra", deviceFamily: "Telefonía", status: "Encendido" },
    { name: "OnePlus 12", deviceFamily: "Telefonía", status: "Encendido" },
    { name: "Motorola Edge 50", deviceFamily: "Telefonía", status: "Apagado" },
    {
      name: "Nothing Phone (2)",
      deviceFamily: "Telefonía",
      status: "Encendido",
    },
    { name: "Sony Xperia 1 V", deviceFamily: "Telefonía", status: "Apagado" },
    { name: "Huawei P60 Pro", deviceFamily: "Telefonía", status: "Encendido" },
    { name: "Oppo Find X7", deviceFamily: "Telefonía", status: "Apagado" },

    // ENERGÍA (10)
    { name: "Panel Solar 400W", deviceFamily: "Energía", status: "Encendido" },
    {
      name: "Inversor Híbrido 5kW",
      deviceFamily: "Energía",
      status: "Encendido",
    },
    { name: "Batería Litio 10kWh", deviceFamily: "Energía", status: "Apagado" },
    {
      name: "Cargador Vehículo Eléctrico",
      deviceFamily: "Energía",
      status: "Encendido",
    },
    {
      name: "Generador Eólico Doméstico",
      deviceFamily: "Energía",
      status: "Apagado",
    },
    {
      name: "Regulador de Carga MPPT",
      deviceFamily: "Energía",
      status: "Encendido",
    },
    { name: "UPS Pro 2000VA", deviceFamily: "Energía", status: "Encendido" },
    {
      name: "Medidor de Energía Inteligente",
      deviceFamily: "Energía",
      status: "Apagado",
    },
    {
      name: "Transformador Aislado",
      deviceFamily: "Energía",
      status: "Encendido",
    },
    {
      name: "Kit Iluminación Solar",
      deviceFamily: "Energía",
      status: "Apagado",
    },
  ]);
};
