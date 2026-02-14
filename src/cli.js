#!/usr/bin/env node
const { Command } = require('commander');
const db = require('./db');

const program = new Command();

program.name('pv').description('Local-first prompt manager').version('0.1.0');

program.command('add <text>').option('-t, --tags <tags>', 'comma-separated tags').action((text, opts) => {
  const tags = opts.tags ? opts.tags.split(',') : [];
  const id = db.addPrompt(text, tags);
  console.log(`Saved prompt #${id}`);
});

program.command('search <query>').action((query) => {
  const results = db.search(query);
  results.forEach(r => console.log(`#${r.id} [${r.tags}] ${r.text.slice(0, 80)}...`));
});

program.command('list').option('-t, --tag <tag>', 'filter by tag').action((opts) => {
  const results = opts.tag ? db.listByTag(opts.tag) : db.listAll();
  results.forEach(r => console.log(`#${r.id} [${r.tags}] ${r.text.slice(0, 80)}`));
});

program.command('export').action(() => {
  console.log(JSON.stringify(db.listAll(), null, 2));
});

program.parse();
