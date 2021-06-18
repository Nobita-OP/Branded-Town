const { Message, Client, MessageEmbed } = require('discord.js')
const Schema = require('../../models/prefixSchema')
module.exports = {
    name: 'prefix',
    category: 'utility',
    aliases: ['setprefix'],
    /**
     * @param {Message} message
     * @param {Client}  client
     * @param {String[]} args 
     */
     run: async (client, message, args) => {
        if (!message.member.hasPermission('ADMINISTRATOR')) return message.reply('You can\'t use this command')

        const res = await args.join(' ')
        if (!res) return message.reply('Provide a prefix to set')

        Schema.findOne({ Guild: message.guild.id }, async (err, data) => {
            if(err) throw err;
            if (data) {
                Schema.findOneAndDelete({ Guild: message.guild.id })
                data = new Schema({
                    Guild: message.guild.id,
                    Prefix: res
                })
                data.save()
                message.channel.send(`Prefix Set To ${res}`)
            } else {
                data = new Schema({
                    Guild: message.guild.id,
                    Prefix: res
                })
                data.save()
                message.channel.send(`Prefix Set To ${res}`)
            }
        })

    }
}