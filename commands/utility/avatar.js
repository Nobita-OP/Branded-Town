const { Message, Client, MessageEmbed } = require('discord.js')

module.exports = {
    name: 'avatar',
    category: 'utility',
    aliases: ['av', 'dp'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        let user;
        if (!args[0]) {
            user = message.author
        } else {
            user = message.mentions.users.first() || await message.guild.members.fetch(args[0])
        }
        
        let embed = new MessageEmbed()
        .setAuthor(`${user.username}'s Avatar`, user.displayAvatarURL({ dynamic: true }))
        .setImage(user.displayAvatarURL({ dynamic: true }))
        .setTimestamp(new Date)
        .setColor("YELLOW")
        message.channel.send(embed)
    }
}