const { MessageEmbed } = require("discord.js");
module.exports = {
  name: "help",
  description:
    "Get list of all command and even get to know every command detials",
  usage: "help <cmd>",
  category: "utility",
  aliases: ['h'],
  run: async (client, message, args) => {
    if (args[0]) {
      const command = await client.commands.get(args[0]) || client.aliases.get(args[0]);

      if (!command) {
        return message.channel.send("Unknown Command: " + args[0]);
      }

      let embed = new MessageEmbed()
        .setAuthor(command.name, client.user.displayAvatarURL())
        .addField("Description", command.description || "Not Provided :(")
        .addField("Usage", "`" + command.usage + "`" || "Not Provied")
        .addField("Aliases", "`" + command.aliases + "`"|| "No Aliases")
        .setThumbnail(client.user.displayAvatarURL())
        .setColor("BLACK")
        .setFooter(client.user.username, client.user.displayAvatarURL());

      return message.channel.send(embed);
    } else {
      const commands = await client.commands;
      const p = await client.prefix(message)
      let emx = new MessageEmbed()
        .setColor("BLACK")
        .setFooter(client.user.username, client.user.displayAvatarURL())
        .setDescription(`For Command Help use  \`${p}help <command>\` `)
        .setTitle("Command Menu")
        .setThumbnail(client.user.displayAvatarURL());

      let com = {};
      for (let comm of commands.array()) {
        let category = comm.category || "Unknown";
        let name = comm.name;

        if (!com[category]) {
          com[category] = [];
        }
        com[category].push(name);
      }

      for(const [key, value] of Object.entries(com)) {
        let category = key;

        let desc = "`" + value.join("` | `") + "`";

        emx.addField(`${category.toUpperCase()}`, desc);
              }
      return message.channel.send(emx);
    }
  }
};