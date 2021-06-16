const { Client, Message, MessageEmbed } = require('discord.js')
const { inspect } = require('util')

module.exports = {
    name: 'eval',
    category: 'owner',
     /**
      * 
      * @param {Client} client 
      * @param {Message} message 
      * @param {String[]} args 
      */
    run: async (client, message, args) => {
        if (message.author.id !== '729383015217627177') return message.channel.send('You Can\'t Execute This Command')

        const code = args.join(' ');
        if (!code) return;

        try {
            const result = await eval(code)
            let output = result;
            if (typeof output !== 'string') {
                output = inspect(result)
            }
            let embed = new MessageEmbed()
            .addField('Input', '```js\n' + args.join(' ') + '\n```')
            .addField('Output', '```js\n' + output + '\n```')
            .setColor("BLACK")
            message.channel.send(embed)
        } catch(e) {
            let embed2 = new MessageEmbed()
            .addField('Input', '```js\n' + args.join(' ') + '\n```')
            .addField('Output', '```js\n' + e + '\n```')
            .setColor("BLACK")
            message.channel.send(embed2)
        }
    }
}