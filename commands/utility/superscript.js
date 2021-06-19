const { Message, Client, MessageEmbed } = require('discord.js')
const supr = require('superscript-text')

module.exports = {
    name: 'superscript',
    category: 'utility',
    aliases: ['sup'],
    /**
     * @param {Message} message
     * @param {Client}  client
     * @param {String[]} args 
     */
     run: async (client, message, args) => {
        const toSup = args.join(' ')
        if (!toSup) return message.reply('Provide Some text to convert it to superscript')
        const supp = supr(toSup)
        message.channel.send(supp)
    }
}