const { Collection, Discord, Client } = require('discord.js')
const fs = require('fs')
const client = new Client();
client.commands = new Collection();
client.aliases = new Collection()
client.queue = new Map()
const { readdirSync } = require('fs');

const ascii = require('ascii-table');
const table = new ascii('Commands');
table.setHeading('Command', 'Load status');
readdirSync('./commands/').forEach(dir => {

    const commands = readdirSync(`./commands/${dir}/`).filter(file => file.endsWith('.js'));

    for (const file of commands) {
        const pull = require(`./commands/${dir}/${file}`);

        if (pull.name) {
            client.commands.set(pull.name, pull);
            table.addRow(file, '✅');
        }
        else {
            table.addRow(file, '❌  -> missing a help.name, or help.name is not a string.');
            continue;
        }

        if (pull.aliases && Array.isArray(pull.aliases)) pull.aliases.forEach(alias => client.aliases.set(alias, pull.name));
    }
});

console.log(table.toString());

client.on('ready', () => {
    console.log(`${client.user.tag} is online now`)
    client.user.setPresence({
        activity: { name: 'discord.gg/brndop | b.help', type: 'LISTENING'},
        status: 'dnd'
    })
})

client.on('message', async (message) => {
    let prefix = 'b.'
    if (message.author.bot) return;
    if (!message.guild) return;
    if (!message.content.startsWith(prefix)) return;
    if (!message.member) message.member = await message.guild.fetchMember(message);

    const args = message.content.slice(prefix.length).trim().split(/ +/g);
    const cmd = args.shift().toLowerCase();
    
    if (cmd.length === 0) return;
    
    let command = client.commands.get(cmd);
    if (!command) command = client.commands.get(client.aliases.get(cmd));
    if (command) 
      command.run(client, message, args);
})


client.login('ODU0MjQ4MjYwMjM5MjI4OTM4.YMhKsA.37gnP7hqsiRwCcbztTesOF2-v3A')