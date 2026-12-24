// Says hello to new visitors and closes their issue. Runs after the new picture is up.
import { api, visits } from './guests.mjs';
for (const v of (await visits()).filter((v) => v.open)) {
  await api(`/issues/${v.number}/comments`, 'POST', { body: `You're on [the street](https://github.com/${process.env.GITHUB_REPOSITORY_OWNER}) as the ${v.as}, and you brought your weather with you. It can take about five minutes to show. Thanks for the visit!` });
  await api(`/issues/${v.number}`, 'PATCH', { state: 'closed', state_reason: 'completed' }); console.log(`#${v.number} ${v.as}`);
}
