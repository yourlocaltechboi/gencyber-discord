import { ContainerBuilder, UserSelectMenuBuilder, ButtonStyle, MessageFlags, SlashCommandBuilder, StringSelectMenuOptionBuilder, StringSelectMenuBuilder, ButtonBuilder, ComponentType } from 'discord.js';
import config from '../../config.json' with { type: 'json' };


export const data = new SlashCommandBuilder().setName('menusetup').setDescription('Replies with the menu example!');
export async function execute(interaction) {
    const menu = new ContainerBuilder()
        .setAccentColor(0x0099ff)
        .addTextDisplayComponents((textDisplay) =>
            textDisplay.setContent(
                'Need to add another to-do to the list? Use the options below.',
            ),
        )
        .addActionRowComponents((actionRow) =>
            actionRow.setComponents(
                new StringSelectMenuBuilder().setCustomId('select').addOptions(
                    new StringSelectMenuOptionBuilder().setLabel('Add New Todo').setValue('add').setDescription('Add a new to-do to the list!').setDefault(true), 
                    new StringSelectMenuOptionBuilder().setLabel('View Todos').setValue('view').setDescription('View the current to-do list!'),
                    new StringSelectMenuOptionBuilder().setLabel('Remove Todo').setValue('remove').setDescription('Remove a to-do from the list!'),
                    new StringSelectMenuOptionBuilder().setLabel('Clear Todos').setValue('clear').setDescription('Clear the entire to-do list!')
                ),
            ),
        )

    const response = await interaction.reply({
        components: [menu],
        flags: MessageFlags.IsComponentsV2,
        withResponse: true, 
    });

    const collector = response.resource.message.createMessageComponentCollector({
        componentType: ComponentType.StringSelect,
    });

    collector.on('collect', async (i) => {
        switch (i.values[0]) {
            case 'add':
                await i.reply('You selected to add a new to-do!');
                break;
            case 'view':
                await i.reply('You selected to view the current to-do list!');
                break;
            case 'remove':
                await i.reply('You selected to remove a to-do from the list!');
                break;
            case 'clear':
                if (interaction.user.id != config.admin) {
                    await i.reply('You do not have permission to clear the to-do list!', { flags: MessageFlags.Ephemeral });
                    return;
                }
                console.log('[ADMIN] Clearing the to-do list!');
                await i.reply('You selected to clear the entire to-do list!');
                break;
        }
    });
}