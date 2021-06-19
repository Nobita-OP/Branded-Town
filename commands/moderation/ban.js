const { Message, Client, MessageEmbed } = require('discord.js')

module.exports = {
    name: 'ban',
    category: 'moderation',
    aliases: ['bon', 'ben'],
    /**
     * @param {Message} message
     * @param {Client}  client
     * @param {String[]} args 
     */
     run: async (client, message, args) => {
        const user = message.mentions.members.first() || client.users.cache.get(args[0]) || client.users.cache.find(n => n.username == args.join(' ')) || message.guild.members.cache.find(n => n.displayName === args[0])
        if (!user) return message.channel.send('i can\'t find this user')
        if (!message.member.roles.highest <= user.roles.highest) return message.channel.send('You can\'t ban this user')
        if (!message.guild.me.roles.highest <= user.roles.highest) return message.channel.send('i cant ban this user')
        if (!message.guild.me.permissions.has('BAN_MEMBERS')) return message.channel.send("i don't have ban members perm to use this command")
        if (!message.member.permissions.has('BAN_MEMBERS')) return message.channel.send('You must have ban members permissions to use this command')
        const reas = `${args.slice(1).join(' ')}` || 'No Reason';
        user.ban({
            reason: `${message.author.tag}: ` + reas
        })
        let embed = new MessageEmbed()
        .setAuthor(message.member.displayName || message.member.user.username, message.author.displayAvatarURL({ dynamic: true }))
        .addField('Ban', `User: ${user.username}\Moderator: ${message.author.tag}\nReason: ${reas}`)
        
    }
}