require('dotenv').config();
const {
  Client,
  Events,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes,
  ApplicationCommandOptionType,
  ChannelType,
} = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const THUMBNAIL_COMMAND = {
  name: 'thumbnail',
  description: 'Create a thread for one thumbnail with left image, right image, mid image and tagline',
  options: [
    {
      name: 'title',
      type: ApplicationCommandOptionType.String,
      description: 'Thread title (and thumbnail title)',
      required: true,
    },
    {
      name: 'left_image',
      type: ApplicationCommandOptionType.Attachment,
      description: 'Left image for the thumbnail',
      required: true,
    },
    {
      name: 'right_image',
      type: ApplicationCommandOptionType.Attachment,
      description: 'Right image for the thumbnail',
      required: true,
    },
    {
      name: 'mid_image',
      type: ApplicationCommandOptionType.Attachment,
      description: 'Middle image for the thumbnail',
      required: true,
    },
    {
      name: 'tagline',
      type: ApplicationCommandOptionType.String,
      description: 'Tagline text for the thumbnail',
      required: true,
    },
  ],
};

async function registerCommands() {
  const token = process.env.DISCORD_TOKEN;
  const clientId = process.env.CLIENT_ID;
  if (!token || !clientId) {
    console.warn('DISCORD_TOKEN or CLIENT_ID missing in .env — slash commands may not be registered.');
    return;
  }
  const rest = new REST({ version: '10' }).setToken(token);
  try {
    await rest.put(Routes.applicationCommands(clientId), { body: [THUMBNAIL_COMMAND] });
    console.log('Slash command /thumbnail registered.');
  } catch (err) {
    console.error('Failed to register slash command:', err);
  }
}

client.once(Events.ClientReady, async (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
  await registerCommands();
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'thumbnail') return;

  const title = interaction.options.getString('title');
  const leftAttachment = interaction.options.getAttachment('left_image');
  const rightAttachment = interaction.options.getAttachment('right_image');
  const midAttachment = interaction.options.getAttachment('mid_image');
  const tagline = interaction.options.getString('tagline');

  await interaction.deferReply({ ephemeral: true });

  try {
    const channel = interaction.channel;

    // Threads in normal text channels are created from a message
    const starterMessage = await channel.send({
      content: `**Thumbnail:** ${title}`,
    });

    const thread = await starterMessage.startThread({
      name: title.length > 100 ? title.slice(0, 97) + '...' : title,
      reason: 'Thumbnail feedback thread',
    });

    // Post in order: title (already in starter), then in thread: left (label), right (label), tagline, mid
    await thread.send({
      content: '**Left image**',
      files: [{ attachment: leftAttachment.url, name: leftAttachment.name || 'left.png' }],
    });
    await thread.send({
      content: '**Right image**',
      files: [{ attachment: rightAttachment.url, name: rightAttachment.name || 'right.png' }],
    });
    await thread.send({
      content: `**Tagline**\n${tagline}`,
    });
    await thread.send({
      content: '**Mid image**',
      files: [{ attachment: midAttachment.url, name: midAttachment.name || 'mid.png' }],
    });

    await interaction.editReply({
      content: `Done. Thread **${thread.name}** created with left image, right image, tagline, and mid image.`,
    });
  } catch (err) {
    console.error(err);
    await interaction.editReply({
      content: `Something went wrong: ${err.message}`,
    }).catch(() => {});
  }
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('Missing DISCORD_TOKEN in .env');
  process.exit(1);
}
client.login(token);
