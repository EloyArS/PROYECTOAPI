exports.up = function(knex) {
  return knex.schema.createTable('devices', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('deviceFamily');
    table.string('status').defaultTo('inactive'); // 'active' o 'inactive'
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('devices');
};
