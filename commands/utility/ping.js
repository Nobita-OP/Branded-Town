const { Message, Client, MessageEmbed } = require('discord.js')

module.exports = {
    name: 'ping',
    category: 'utility',
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        let embed = new MessageEmbed()
        .setAuthor(`My Ping is ${client.ws.ping}ms`, message.author.displayAvatarURL({ dynamic: true }))
        .setColor('YELLOW')
        message.channel.send(embed)
    }
}