const { Message, Client, MessageEmbed } = require('discord.js');

module.exports = {
    name: 'addrole',
    category: 'moderation',
    aliases: ['role+'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        const msg = message;
        let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[1])
        let user = message.mentions.users.first() || message.guild.members.cache.get(args[0])
        if (!message.guild.me.permissions.has('MANAGE_ROLES')) {
            return msg.reply('Uh, i don\'t have Manage Roles Permissions')
        }
        if (!message.member.permissions.has('MANAGE_ROLES')) {
            return msg.reply('Uh, you don\'t have Manage Roles Permissions')
        }


        if (!message.guild.me.roles.highest.position <= role.position) {
            return msg.reply('My role isn\'t Higher Enough To Assign This Role')
        }

        if (!msg.member.roles.highest.position <= role.position) {
            return msg.reply('Your role isn\'t Higher Enough To Assign This Role')
        }

        if (!role) {
            return msg.reply("Couldn't Find This Role")
        }

        switch (args[0]) {
            case `bots`:
                if (!args[1]) {
                    return message.reply('Oh no, You Forgot To Specify role to give')
                }
                message.reply('Adding...').then(m => m.delete({ timeout: 5000, reason: 'idk why?'}))
                let embed = new MessageEmbed()
                .setColor("BLACK")
                .setDescription('Added Role' + role.name + 'To All Bots')
                message.guild.members.cache.filter(m => m.user.bot).forEach(m => m.roles.add(role))
                message.channel.send(embed)
                break;
            case `humans`:
                if (!args[1]) {
                    return message.reply('Oh no, You Forgot To Specify role to give')
                }
                message.reply('Adding..').then(m => m.delete({ timeout: 5000, reason: 'idk why?' }))
                let embed1 = new MessageEmbed()
                .setColor("BLACK")
                .setDescription('Added Role' + role.name + 'To All humans')
                message.guild.members.cache.filter(m => !m.user.bot).forEach(m => m.roles.add(role))
                message.channel.send(embed1)
                break;
            case 'all':
                if (!args[1]) {
                    return message.reply('Oh no, You Forgot To Specify role to give')
                }
                message.reply('Adding...').then(m => m.delete({ timeout: 5000, reason: 'idk why?' }))
                let embed2 = new MessageEmbed()
                .setColor('BLACK')
                .setDescription('Added Role' + role.name + 'To All Members')
                message.guild.members.cache.forEach(m => m.roles.add(role))
                message.channel.send(embed2)
                break;
            default:
                user.roles.add(role)
                message.channel.send({ embed: {
                    color: "BLACK",
                    description: 'Added Role' + role.name + 'To' + user.username
                }})
                console.error()

        }

    }
}