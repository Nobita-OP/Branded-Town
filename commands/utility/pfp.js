const { Message, Client, MessageEmbed } = require('discord.js')

module.exports = {
    name: 'pfp',
    category: 'utility',
    /**
     * 
     * @param {Client} client 
     * @param {Message} message 
     * @param {String[]} args 
     */
    run: async (client, message, args) => {
        let user = client.users.cache.random()
        let embed = new MessageEmbed()
          .setAuthor('Random Avatar')
          .setImage(user.displayAvatarURL({ dynamic: true }))
          .setTimestamp(new Date)
        message.channel.send(embed)
    }
}