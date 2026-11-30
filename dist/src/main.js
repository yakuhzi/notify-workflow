import * as core from '@actions/core';
import axios from 'axios';
import { escapers } from '@telegraf/entity';
import { getRefDescription, getStatusMessage } from './message.js';
export async function run() {
    try {
        const botToken = core.getInput('bot-token', { required: true });
        const chatId = core.getInput('chat-id', { required: true });
        const repository = process.env['GITHUB_REPOSITORY'];
        const [, repositoryName] = repository.split('/');
        const repositoryUrl = `https://github.com/${repository}`;
        core.info(`📧️ Sending Telegram message with workflow status`);
        const message = `*🚀 GitHub Actions Workflow*\n` +
            `Repository: 🔗 [${escapers.MarkdownV2(repositoryName)}](${escapers.MarkdownV2(repositoryUrl)})\n` +
            `${getRefDescription(repositoryUrl)}\n` +
            `Status: ${getStatusMessage(repositoryUrl)}`;
        await axios.get(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            params: {
                chat_id: chatId,
                text: message,
                parse_mode: 'MarkdownV2',
                disable_web_page_preview: true,
            },
        });
    }
    catch (error) {
        if (error instanceof Error) {
            core.setFailed(error);
        }
        else {
            core.setFailed(`⚠️ Unexpected error: '${error}'`);
        }
    }
}
//# sourceMappingURL=main.js.map