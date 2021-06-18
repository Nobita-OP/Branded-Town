const { Collection, Discord, Client } = require('discord.js')
const fs = require('fs')
const client = new Client({
    partials: ['CHANNEL', 'GUILD_MEMBER', 'MESSAGE', 'REACTION']
});
client.commands = new Collection();
client.aliases = new Collection()
client.queue = new Map()
const mongoose = require('mongoose')
const mongoToken = 'mongodb+srv://Lonely:varun917@cluster0.lqkzx.mongodb.net/test'


//-----------------------------------------------------------


mongoose.connect(mongoToken, {
    useUnifiedTopology: false,
    useNewUrlParser: false
}).then(console.log('Connected to mongo'))

//-----------------------------------------------------------

require('./handlers/command')(client)

client.on('ready', () => {
    console.log(`${client.user.tag} is online now`)
    client.user.setPresence({
        activity: { name: '%help', type: 'LISTENING'},
        status: 'dnd'
    })
})



const welcomeSchema = require('./models/welcomeMessage')
client.on('guildMemberAdd', async (member) => {
    welcomeSchema.findOne({ Guild: member.guild.id }, async (e, data) => {
        if (!data) return;
        const channel = client.channels.cache.get(data.Channel)
        channel.send(`Welcome <@${member.user.id}>` + data.Message)  
    })
})

//-----------------------------------------------------------

const PrefixSchema = require('./models/prefixSchema')
client.on('message', async (message) => {
    const prefix = async function(message) {
        let custom;

        const data = await PrefixSchema.findOne({ Guild: message.guild.id })
        if (data) {
            custom = data.Prefix
        } else {
            custom = '%'
        }
        return custom;
    }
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
