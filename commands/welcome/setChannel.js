const Schema = require('../../models/welcomeMessage');
const { Message, Client } = require('discord.js')

module.exports = {
    name: 'setChannel',
    category: 'welcome',
    aliases: ['setchannel', 'sc'],
    /**
     * @param {Message} message 
     * @param {Client}  client
     * @param {String[]} args 
     */
    run: async (client, message, args) => {
        if (!message.member.permissions.has('ADMINISTRATOR')) return message.reply('You Don\t have Enough perms to use this command')

        const channel = message.mentions.channels.first();
        if (!channel) return message.reply('Please Mention A Channel')

        Schema.findOne({ Guild: message.guild.id }, async(err, data) => {
            if (data) {
                data.Channel = channel.id;
                data.save();
            } else {
                new Schema({
                    Guild: message.guild.id,
                    Channel: channel.id
                }).save();
            }
            message.reply(`<#${channel.id}> has been set to welcome channel`)
        })


    }
}