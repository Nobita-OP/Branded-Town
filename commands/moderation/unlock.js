const { Message, Client } = require('discord.js');

module.exports = {
    name: 'unlock',
    category: 'moderation',
    aliases: ['unlockdown'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        let channel = message.channel || message.mentions.channels.first()
        if (!message.guild.me.permissions.has('MANAGE_CHANNELS')) {
            return message.channel.send('uh, i don\'t have Manage Channels permisiions to use this command')
        }
        if (!message.member.permissions.has('MANAGE_CHANNELS')) {
            return message.channel.send('uh, You don\'t have Manage Channels permisiions to use this command')
        }

        channel.updateOverwrite(
            message.guild.roles.everyone, {
                SEND_MESSAGES: true
            }
        )
        message.channel.send(`🔓 UnLocked <#${channel.id}>`)
    }
}
