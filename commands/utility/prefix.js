const { Message, Client, MessageEmbed } = require('discord.js')
const prefixSchema = require('../../models/prefixSchema')
module.exports = {
    name: 'prefix',
    category: 'utility',
    aliases: ['setprefix'],
    /**
     * @param {Message} message
     * @param {Client}  client
     * @param {String[]} args 
     */
     run : async(client, message, args) => {
         if (!message.member.permissions.has('ADMINISTRATOR')) return message.reply('You don\'t have enough perms to use this command')
        const res = await args.join(" ")
        if(!res) return message.channel.send('Please specify a prefix to change to.')
        prefixSchema.findOne({ Guild : message.guild.id }, async(err, data) => {
            if(err) throw err;
            if(data) {
                prefixSchema.findOneAndDelete({ Guild : message.guild.id })
                data = new prefixSchema({
                    Guild : message.guild.id,
                    Prefix : res
                })
                data.delete();
                message.channel.send(`Your prefix has been updated to **${res}**`)
            } else {
                data = new prefixSchema({
                    Guild : message.guild.id,
                    Prefix : res
                })
                data.save()
                message.channel.send(`Custom prefix in this server is now set to **${res}**`)
            }
        })
    }
}