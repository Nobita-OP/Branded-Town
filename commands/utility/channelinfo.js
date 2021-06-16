const { Message, Client, MessageEmbed } = require('discord.js')

module.exports = {
    name: 'channelinfo',
    category: 'utility',
    aliases: ['channelstats', 'ci', 'cs'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        let channel = message.mentions.channels.first() || message.channel || message.guild.channels.cache.get(args[0])
        let embed = new MessageEmbed()
        .setTitle(channel.name)
        .addField('ID', channel.id)
        .addField('Type', channel.type)
        .addField('Position', channel.position)
        .addField('Hidden`?`', channel.viewable)
        message.channel.send(embed)
    }
}