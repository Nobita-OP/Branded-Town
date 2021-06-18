const { Message, Client, MessageEmbed } = require('discord.js')
const Schema = require('../../models/welcomeMessage')

module.exports = {
    name: 'setMessage',
    category: 'welcome',
    aliases: ['setmessage'],
    /**
     * @param {Message} message
     * @param {Client}  client
     * @param {String[]} args 
     */
     run: async (client, message, args) => {
        if (!args[0]) return message.reply('You didn\'t Defined a message to set')

        const msg = args.join(' ')
        Schema.findOne({ Guild: message.guild.id }, async (err, data) => {
            if (data) {
                data.Message = msg
                data.save();
            } else {
                new Schema({
                    Guild: message.guild.id,
                    Message: msg
                }).save()
            }
            message.channel.send('Welcome Message is now enabled')
        })
    }
}