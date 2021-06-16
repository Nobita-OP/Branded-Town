const { Message, Client, MessageEmbed } = require('discord.js');

module.exports = {
    name: 'serverinfo',
    category: 'utility',
    aliases: ['server', 'si'],
    /**
     * @param {Message} message
     * @param {Client} client
     * @param {String[]} args
     */
    run: async (client, message, args) => {
        let emotes = {
            total: message.guild.emojis.cache.size,
            animated: message.guild.emojis.cache.filter(m => m.animated).size,
            unanimated: message.guild.emojis.cache.filter(m => !m.animated).size
        }
        let channels = {
            voice: message.guild.channels.cache.filter(m => m.type === 'voice').size,
            text: message.guild.channels.cache.filter(k => k.type === 'text').size,
            categories: message.guild.channels.cache.filter(c => c.type == 'category').size,
            total: message.guild.channels.cache.filter(c => !c.type == 'category').size
        }
        let members = {
            total: message.guild.memberCount,
            online: message.guild.members.cache.filter(m => !m.presence.status === 'offline').size,
            offline: message.guild.members.cache.filter(m => m.presence.status === 'offline').size,
            bots: message.guild.members.cache.filter(m => m.user.bot).size
        }
        let boosts = {
            level: message.guild.premiumTier,
            count: message.guild.premiumSubscriptionCount
        }
        const guild = message.guild
        const Embed = new MessageEmbed()
        .setAuthor(message.guild.name)
        .setThumbnail(message.guild.iconURL({ dynamic: true }))
        .addField('ID', message.guild.id)
        .addField('Owner', `${message.guild.owner.user.username}\n${message.guild.ownerID}`)
        .addField('Region', guild.region)
        .addField('Verification Level', guild.verificationLevel)
        .addField('Members', `**Total:** ${members.total}\n**Online:** ${members.online}\n**Offline:** ${members.offline}\n**Bots:** ${members.bots}`)
        .addField('Channels', `**Total:** ${channels.total}\n**Text:** ${channels.text}\n**Voice:** ${channels.voice}\n**Categories:** ${channels.categories}`)
        .addField('Emojis', `**Total:** ${emotes.total}\n**Animated:** ${emotes.animated}\n**UnAnimated**: ${emotes.unanimated}`)
        .addField('Boosts', `**Boosts Count:** ${boosts.count}\n**Boost Level:** ${boosts.level}`)
        .setColor('BLACK')
        .setTimestamp(new Date)
        message.channel.send(Embed)
    }
}