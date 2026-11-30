import * as core from '@actions/core';
import { escapers } from '@telegraf/entity';
export const getRefDescription = (repositoryUrl) => {
    const ref = process.env['GITHUB_REF'];
    if (ref.startsWith('refs/tags/')) {
        const tag = ref.replace('refs/tags/', '');
        return `Tag: 🎯 [${escapers.MarkdownV2(tag)}](${escapers.MarkdownV2(`${repositoryUrl}/releases/tag/${tag}`)})`;
    }
    if (ref.startsWith('refs/heads/')) {
        const branch = ref.replace('refs/heads/', '');
        return `Branch: 🔀 [${escapers.MarkdownV2(branch)}](${repositoryUrl}/tree/${branch})`;
    }
    if (ref.startsWith('refs/pull/')) {
        const pullRequest = ref.replace('refs/pull/', '').replace('/merge', '');
        return `PR: 🔀 [${escapers.MarkdownV2(`#${pullRequest}`)}](${repositoryUrl}/pull/${pullRequest})`;
    }
    return '';
};
export const getStatusMessage = (repositoryUrl) => {
    const runId = process.env['GITHUB_RUN_ID'];
    const url = `${repositoryUrl}/actions/runs/${runId}`;
    switch (core.getInput('job-status', { required: true })) {
        case 'success':
            return `✅ [Success](${url})`;
        case 'failure':
            return `🚫 [Failure](${url})`;
        case 'cancelled':
            return `❌ [Cancelled](${url})`;
        default:
            return `⚠️ [Undefined](${url})`;
    }
};
//# sourceMappingURL=message.js.map