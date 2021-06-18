const client = require('./index.js')
const { Client } = require('discord.js')

const welcomeSchema = require('./models/welcomeMessage')
 client.on('guildMemberAdd', async (member) => {
     welcomeSchema.findOne({ Guild: member.guild.id }, async (e, data) => {
         if (!data) return;
         const channel = client.channels.cache.get(data.Channel)
         channel.send(`<@${member.user.id}>` + data.Message)  
     })
 })