/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {

  return knex.schema.createTable('tareas', (table) => {
    table.increments('id').primary();
    table.string('titulo').notNullable();
    table.text('descripcion');
    table.string('estado').defaultTo('pendiente');
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {

  return knex.schema.dropTable('tareas');
};