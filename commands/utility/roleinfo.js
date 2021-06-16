const { Message, Client, MessageEmbed } = require('discord.js');

module.exports = {
    name: 'roleinfo',
    category: 'utility',
    aliases: ['ri', 'aboutrole'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        if (!args[0]) {
            return message.reply('Oh no, You Must Mention a Role or you can give its id')
        }
        let role;
        if(args[0] && isNaN(args[0]) && message.mentions.roles.first()) role = message.mentions.roles.first()
        if(args[0] && isNaN(args[0]) && !message.mentions.roles.first()){
          role = message.guild.roles.cache.find(e => e.name.toLowerCase().trim() == args.slice(0).join(" ").toLowerCase().trim())
        }
        if(args[0] && !isNaN(args[0])){
          role = message.guild.roles.cache.find(e => e.id == args[0])
          if(!message.guild.roles.cache.has(args[0])) return message.reply("I Couldn\' Find This Role")
        }
        try {
            let embed = new MessageEmbed()
            .setTitle(role.name)
            .addField('ID', role.id)
            .addField('Hoisted?', role.hoist)
            .addField('Position', role.position)
            .addField('Mentionable', role.mentionable)
            .addField('Members', role.members.size)
            .setColor("BLACK")
            message.channel.send(embed)
        } catch(err) {
            console.log(err)
            return message.reply('i couldn\'t find this role')
        }
    }
}