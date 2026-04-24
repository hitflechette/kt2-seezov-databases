const fastify = require('fastify')();
const path = require('path');

fastify.register(require('@fastify/view'), {
  engine: { pug: require('pug') },
  root: path.join(__dirname, 'views')
});

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public')
});

fastify.register(require('@fastify/formbody'));

let users = [
  { id: 1, name: 'Иван', email: 'ivan@test.ru' },
  { id: 2, name: 'Мария', email: 'maria@test.ru' },
  { id: 3, name: 'Петр', email: 'petr@test.ru' }
];

let nextId = 4;

fastify.get('/users', (req, reply) => {
  return reply.view('users.pug', { users });
});

fastify.get('/users/create', (req, reply) => {
  return reply.view('create.pug');
});

fastify.post('/users', (req, reply) => {
  const { name, email } = req.body;

  users.push({
    id: nextId++,
    name,
    email
  });

  reply.redirect('/users');
});

fastify.listen({ port: 3000 }, (err) => {
  if (err) throw err;
  console.log('Адрес сервера: http://127.0.0.1:3000');
});